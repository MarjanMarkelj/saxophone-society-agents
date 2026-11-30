# saxsoc-public-info

Client, command line tool and MCP bridge for the public API of the [Saxophone Society by Marjan Markelj](https://marjanmarkelj.de), online saxophone coaching for adults in German. No API key, no account, no dependencies. Node 18 or newer.

What you get: the programs Academy (beginners) and Circle (advanced players), workshops in Hilden near Düsseldorf, a full text search over the articles on fingerings, sheet music and embouchure, answers with sources, all 33 saxophone fingerings and free times for the free first call. Prices are never part of the API.

## Command line

```
npx saxsoc-public-info programs
npx saxsoc-public-info griff hohes-fis
npx saxsoc-public-info search "tiefe Töne" --limit 3
npx saxsoc-public-info ask "Kann ich mit 50 noch Saxophon lernen?"
```

After `npm install -g saxsoc-public-info` the command is `saxsoc`. Run `saxsoc help` for all commands. Output is JSON.

## Library

```js
import { createClient } from 'saxsoc-public-info';

const sax = createClient();
const { fingering } = await sax.griff('hohes-fis');
const answer = await sax.ask('Wie lange dauert es, Saxophon zu lernen?');
```

Methods: `company`, `programs`, `program(id)`, `compare`, `search(query, { limit })`, `ask(query)`, `nextStep(intent)`, `griffe`, `griff(id)`, `availability(type)`, `workshops`. Errors are thrown as `SaxsocError` with `status` and `code`.

## MCP over stdio

For MCP clients that only start local servers:

```json
{
  "mcpServers": {
    "saxsoc": { "command": "npx", "args": ["-y", "saxsoc-public-info", "mcp"] }
  }
}
```

`saxsoc mcp docs` connects the docs server, `saxsoc mcp booking` the booking server. Clients that speak streamable HTTP can use the servers directly: https://marjanmarkelj.de/wp-json/saxsoc/v1/mcp

## Rules

- Cite the `sources` you get back. Link a next step only when `nextStep.available` is true.
- Never quote or invent prices. Never pay.
- Book, write or request a workshop seat only with the explicit consent of the person and with their own data. Every action is a reservation; the person confirms by email.
- At most 240 requests per minute. On 429 wait for `Retry-After`.

Full rules: [AGENTS.md](https://github.com/MarjanMarkelj/saxophone-society-agents/blob/main/AGENTS.md). Docs: https://marjanmarkelj.de/ki-dokumentation/

## Auf Deutsch

Werkzeug für die öffentliche Schnittstelle der Saxophone Society: Programme, Workshops, Ratgeber-Suche, Antworten mit Quellen und alle 33 Saxophon-Griffe, als Bibliothek, Kommandozeile und MCP-Brücke. Ohne Schlüssel. Preise nennt die Schnittstelle nicht. Vormerkungen nur mit Zustimmung der Person, fest erst nach ihrer Bestätigung per Mail.

## License

MIT for the code. Content delivered by the API stays with Marjan Markelj.
