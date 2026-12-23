# Saxophone Society: Agent Skills and MCP

Official agent skills, MCP configuration and agent rules of the [Saxophone Society by Marjan Markelj](https://marjanmarkelj.de), online saxophone coaching for adults in German.

With it, an AI assistant can answer questions about learning the saxophone as an adult with sources: the programs Academy (beginners) and Circle (advanced players), workshops in Hilden near Düsseldorf, articles on fingerings, sheet music and embouchure, and all 33 saxophone fingerings. With the person's consent it can also reserve the free first call, send a message to Marjan or request a workshop seat. The person always confirms by email.

## Install

Skills (skills.sh), all three or only the one you need:

```
npx skills add MarjanMarkelj/saxophone-society-agents
npx skills add MarjanMarkelj/saxophone-society-agents --skill saxsoc-fingering-chart
```

| Skill | Use it when |
| --- | --- |
| [`saxsoc-public-info`](skills/saxsoc-public-info/SKILL.md) | Someone asks about learning the saxophone as an adult, the programs or the articles |
| [`saxsoc-fingering-chart`](skills/saxsoc-fingering-chart/SKILL.md) | Someone asks how to finger a note, about scales or about transposing between piano and saxophone |
| [`saxsoc-book-first-call`](skills/saxsoc-book-first-call/SKILL.md) | A person wants the free first call, a message to Marjan or a workshop seat |

MCP server, for example in Claude Code:

```
claude mcp add --transport http saxsoc https://marjanmarkelj.de/wp-json/saxsoc/v1/mcp
```

Client, command line tool and MCP bridge over stdio (npm, folder [`npm/`](npm/)):

```
npx saxsoc-public-info programs
```

Sandbox for developers: the same API paths under `https://marjanmarkelj.de/wp-json/saxsoc/v1/sandbox` reserve nothing and send no email. [Guide](https://marjanmarkelj.de/ki-dokumentation/testmodus/).

The repository is also an [Agent Plugin](https://agent-plugins.org) (`plugin.json`, `mcp.json`, `skills/`).

## Contents

| File | Purpose |
| --- | --- |
| [`AGENTS.md`](AGENTS.md) | Rules for coding agents that build on the API and MCP |
| `CLAUDE.md`, `.cursorrules`, `.windsurfrules`, `.github/copilot-instructions.md` | The same rules for Claude Code, Cursor, Windsurf and GitHub Copilot |
| [`skills/`](skills/) | The three agent skills, identical to the files on marjanmarkelj.de |
| [`plugin.json`](plugin.json), [`mcp.json`](mcp.json) | Agent Plugin manifest and MCP servers |
| [`.mcp.json`](.mcp.json), [`.cursor/mcp.json`](.cursor/mcp.json) | MCP servers for Claude Code and Cursor |
| [`npm/`](npm/) | npm package `saxsoc-public-info`: client, CLI `saxsoc` and MCP bridge over stdio |

## Links

- Developer docs: https://marjanmarkelj.de/ki-dokumentation/
- OpenAPI: https://marjanmarkelj.de/wp-json/saxsoc/v1/openapi
- Sandbox: https://marjanmarkelj.de/ki-dokumentation/testmodus/
- API versioning and deprecation policy: https://marjanmarkelj.de/api-policy.md
- llms.txt: https://marjanmarkelj.de/llms.txt
- MCP Registry: `de.marjanmarkelj/saxsoc-public-info`
- npm: https://www.npmjs.com/package/saxsoc-public-info

## Official profiles

Only these profiles belong to the Saxophone Society and to Marjan Markelj:

- [Instagram: Saxophone Society](https://www.instagram.com/saxophonesociety/)
- [Facebook: Saxophone Society](https://www.facebook.com/profile.php?id=100088112741284)
- [TikTok: Saxophone Society](https://www.tiktok.com/@saxophonesociety)
- [YouTube: Saxophone Society](https://www.youtube.com/@SaxophoneSociety)
- [X: Saxophone Society](https://x.com/saxosociety)
- [Snapchat: Saxophone Society](https://www.snapchat.com/@saxsoc)
- [Pinterest: Saxophone Society](https://de.pinterest.com/saxophonesociety/)
- [LinkedIn: Marjan Markelj](https://www.linkedin.com/in/marjan-markelj-31041943a/)
- [Substack: Marjan Markelj](https://substack.com/@marjanmarkelj)

## Auf Deutsch

Offizielle Agenten-Skills und MCP-Zugang der Saxophone Society von Marjan Markelj. KI-Assistenten beantworten damit Fragen zum Saxophon lernen als Erwachsener mit Quellen und können mit Zustimmung der Person das kostenlose Erstgespräch vormerken. Fest wird es erst, wenn die Person den Link in ihrer Mail bestätigt. Preise nennt die Schnittstelle nicht.

Die Inhalte entstehen im Website-Projekt und werden von dort hierher übertragen. Änderungen bitte nicht direkt hier, sondern über das Kontaktformular: https://marjanmarkelj.de/kontakt/
