// Client für die öffentliche Schnittstelle der Saxophone Society (marjanmarkelj.de).
// Ohne Schlüssel, ohne Abhängigkeiten. Liefert die JSON-Antworten der API unverändert.
export const VERSION = '0.4.0';
export const BASE_URL = 'https://marjanmarkelj.de/wp-json/saxsoc/v1';
export const MCP_URLS = {
  public: `${BASE_URL}/mcp`,
  docs: `${BASE_URL}/docs-mcp`,
  booking: `${BASE_URL}/booking-mcp`,
};

export class SaxsocError extends Error {
  constructor(message, { status, code, data } = {}) {
    super(message);
    this.name = 'SaxsocError';
    this.status = status;
    this.code = code;
    this.data = data;
  }
}

export function createClient(options = {}) {
  const baseUrl = (options.baseUrl || BASE_URL).replace(/\/+$/, '');
  const fetchFn = options.fetch || globalThis.fetch;
  if (typeof fetchFn !== 'function') throw new Error('No fetch available. Use Node 18 or newer, or pass options.fetch.');
  const userAgent = options.userAgent || `saxsoc-public-info/${VERSION}`;

  async function call(method, path, { query, body } = {}) {
    const url = new URL(baseUrl + path);
    for (const [k, v] of Object.entries(query || {})) if (v !== undefined && v !== null && v !== '') url.searchParams.set(k, String(v));
    const headers = { Accept: 'application/json', 'User-Agent': userAgent };
    if (body !== undefined) headers['Content-Type'] = 'application/json';
    const res = await fetchFn(url.toString(), { method, headers, body: body === undefined ? undefined : JSON.stringify(body) });
    const text = await res.text();
    let json;
    try { json = text ? JSON.parse(text) : null; } catch { json = null; }
    if (!res.ok) {
      const msg = (json && json.message) || `HTTP ${res.status}`;
      throw new SaxsocError(msg, { status: res.status, code: json && json.code, data: json && json.data });
    }
    if (json === null) throw new SaxsocError('Answer is not JSON', { status: res.status });
    return json;
  }
  const seg = (id) => encodeURIComponent(String(id));

  return {
    baseUrl,
    /** Facts about the Saxophone Society and Marjan Markelj. */
    company: () => call('GET', '/company'),
    /** All programs (Academy, Circle, workshops, free offers). */
    programs: () => call('GET', '/programs'),
    /** One program by id. */
    program: (id) => call('GET', `/programs/${seg(id)}`),
    /** Comparison of the programs. */
    compare: () => call('GET', '/compare'),
    /** Full text search over articles and pages. */
    search: (query, { limit } = {}) => call('GET', '/search', { query: { query, limit } }),
    /** The next step for an intent: consultation, freebie or webinar. */
    nextStep: (intent) => call('GET', '/next-step', { query: { intent } }),
    /** Question in natural language, answer with sources. */
    ask: (query) => call('POST', '/ask', { body: { query } }),
    /** All 33 saxophone fingerings. */
    griffe: () => call('GET', '/griffe'),
    /** One fingering by id, for example "hohes-fis". */
    griff: (id) => call('GET', `/griffe/${seg(id)}`),
    /** Free times for the free first call: consultation or play-analysis. */
    availability: (type) => call('GET', '/availability', { query: { type } }),
    /** Workshop dates with free seats and links. */
    workshops: () => call('GET', '/workshops'),
  };
}

export default createClient;
