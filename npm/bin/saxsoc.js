#!/usr/bin/env node
// Kommandozeile für die öffentliche Schnittstelle der Saxophone Society.
// Gibt JSON aus. "saxsoc mcp" verbindet einen MCP-Client über stdio mit den MCP-Servern.
import { createClient, MCP_URLS, VERSION, SaxsocError } from '../index.js';
import { createInterface } from 'node:readline';

const HELP = `saxsoc ${VERSION}: public API of the Saxophone Society by Marjan Markelj (marjanmarkelj.de)

Usage: saxsoc <command> [arguments]

  company                         Facts about the Saxophone Society
  programs                        All programs (Academy, Circle, workshops, free offers)
  program <id>                    One program, for example academy
  compare                         Compare the programs
  search <words> [--limit n]      Search articles and pages (limit 1 to 10)
  ask <question>                  Question in natural language, answer with sources
  next-step [intent]              consultation, freebie or webinar
  griffe                          All 33 saxophone fingerings
  griff <id>                      One fingering, for example hohes-fis
  availability [type]             Free times: consultation or play-analysis
  workshops                       Workshop dates
  mcp [public|docs|booking]       stdio bridge to the MCP server (default public)
  help                            This text

Output is JSON. No API key needed. Limit 240 requests per minute.
Booking only with the explicit consent of the person, and the person confirms by email.
Docs: https://marjanmarkelj.de/ki-dokumentation/
`;

function out(data) { process.stdout.write(JSON.stringify(data, null, 2) + '\n'); }
function fail(msg, code = 1) { process.stderr.write(msg + '\n'); process.exit(code); }

function takeOption(args, name) {
  const i = args.indexOf(name);
  if (i === -1) return undefined;
  const v = args[i + 1];
  args.splice(i, 2);
  return v;
}

export async function run(argv, client = createClient({ baseUrl: process.env.SAXSOC_BASE_URL })) {
  const args = [...argv];
  const cmd = args.shift();
  const rest = () => args.join(' ').trim();
  const need = (what) => { const v = rest(); if (!v) fail(`Missing ${what}. See: saxsoc help`, 2); return v; };
  switch (cmd) {
    case undefined: case 'help': case '--help': case '-h': process.stdout.write(HELP); return;
    case 'version': case '--version': case '-v': process.stdout.write(VERSION + '\n'); return;
    case 'company': return out(await client.company());
    case 'programs': return out(await client.programs());
    case 'program': return out(await client.program(need('program id')));
    case 'compare': return out(await client.compare());
    case 'search': {
      const limit = takeOption(args, '--limit');
      return out(await client.search(need('search words'), { limit: limit ? Number(limit) : undefined }));
    }
    case 'ask': return out(await client.ask(need('question')));
    case 'next-step': return out(await client.nextStep(rest() || undefined));
    case 'griffe': return out(await client.griffe());
    case 'griff': return out(await client.griff(need('fingering id')));
    case 'availability': return out(await client.availability(rest() || undefined));
    case 'workshops': return out(await client.workshops());
    case 'mcp': {
      const name = rest() || 'public';
      const url = MCP_URLS[name];
      if (!url) fail(`Unknown MCP server "${name}". Use public, docs or booking.`, 2);
      return bridge(url);
    }
    default: fail(`Unknown command "${cmd}". See: saxsoc help`, 2);
  }
}

// stdio zu Streamable HTTP: jede Zeile auf stdin ist eine JSON-RPC-Nachricht.
export function bridge(url, { input = process.stdin, output = process.stdout, fetchFn = globalThis.fetch } = {}) {
  let session = null;
  let protocol = null;
  let queue = Promise.resolve();
  const write = (msg) => output.write(JSON.stringify(msg) + '\n');
  const errorFor = (msg, text) => {
    for (const m of Array.isArray(msg) ? msg : [msg]) {
      if (m && m.id !== undefined && m.method) write({ jsonrpc: '2.0', id: m.id, error: { code: -32603, message: text } });
    }
  };

  async function send(line) {
    let msg;
    try { msg = JSON.parse(line); } catch { return write({ jsonrpc: '2.0', id: null, error: { code: -32700, message: 'Parse error' } }); }
    const headers = { 'Content-Type': 'application/json', Accept: 'application/json, text/event-stream', 'User-Agent': `saxsoc-public-info/${VERSION}` };
    if (session) headers['Mcp-Session-Id'] = session;
    if (protocol) headers['MCP-Protocol-Version'] = protocol;
    let res;
    try { res = await fetchFn(url, { method: 'POST', headers, body: JSON.stringify(msg) }); } catch (e) { return errorFor(msg, `Network error: ${e.message}`); }
    const sid = res.headers.get('mcp-session-id');
    if (sid) session = sid;
    if (res.status === 202 || res.status === 204) return;
    const text = await res.text();
    if (!res.ok) {
      let parsed = null;
      try { parsed = JSON.parse(text); } catch {}
      if (parsed && parsed.jsonrpc) return write(parsed);
      return errorFor(msg, `HTTP ${res.status}`);
    }
    const type = res.headers.get('content-type') || '';
    const answers = [];
    if (type.includes('text/event-stream')) {
      for (const block of text.split(/\r?\n\r?\n/)) {
        const data = block.split(/\r?\n/).filter((l) => l.startsWith('data:')).map((l) => l.slice(5).trimStart()).join('\n');
        if (data) try { answers.push(JSON.parse(data)); } catch {}
      }
    } else if (text.trim()) {
      try { answers.push(JSON.parse(text)); } catch { return errorFor(msg, 'Answer is not JSON'); }
    }
    for (const a of answers) {
      const v = a && a.result && a.result.protocolVersion;
      if (v) protocol = v;
      write(a);
    }
  }

  const rl = createInterface({ input, crlfDelay: Infinity });
  rl.on('line', (line) => { if (line.trim()) queue = queue.then(() => send(line)); });
  return new Promise((resolve) => rl.on('close', () => queue.then(resolve)));
}

const direkt = process.argv[1] && import.meta.url === new URL(`file://${process.argv[1]}`).href;
const ueberLink = process.argv[1] && /saxsoc(\.js)?$/.test(process.argv[1]);
if (direkt || ueberLink) {
  run(process.argv.slice(2)).catch((e) => {
    if (e instanceof SaxsocError) fail(`Error ${e.status ?? ''} ${e.code ?? ''}: ${e.message}`.replace(/\s+/g, ' '));
    fail(e && e.message ? e.message : String(e));
  });
}
