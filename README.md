# Saxophone Society: Agent Skill and MCP

Official agent skill, MCP configuration and agent rules of the [Saxophone Society by Marjan Markelj](https://marjanmarkelj.de), online saxophone coaching for adults in German.

With it, an AI assistant can answer questions about learning the saxophone as an adult with sources: the programs Academy (beginners) and Circle (advanced players), workshops in Hilden near Düsseldorf, articles on fingerings, sheet music and embouchure, and all 33 saxophone fingerings. With the person's consent it can also reserve the free first call, send a message to Marjan or request a workshop seat. The person always confirms by email.

## Install

Skill (skills.sh):

```
npx skills add MarjanMarkelj/saxophone-society-agents
```

MCP server, for example in Claude Code:

```
claude mcp add --transport http saxsoc https://marjanmarkelj.de/wp-json/saxsoc/v1/mcp
```

Client, command line tool and MCP bridge over stdio (npm, folder [`npm/`](npm/)):

```
npx saxsoc-public-info programs
```

The repository is also an [Agent Plugin](https://agent-plugins.org) (`plugin.json`, `mcp.json`, `skills/`).

## Contents

| File | Purpose |
| --- | --- |
| [`AGENTS.md`](AGENTS.md) | Rules for coding agents that build on the API and MCP |
| `CLAUDE.md`, `.cursorrules`, `.windsurfrules`, `.github/copilot-instructions.md` | The same rules for Claude Code, Cursor, Windsurf and GitHub Copilot |
| [`skills/saxsoc-public-info/SKILL.md`](skills/saxsoc-public-info/SKILL.md) | Agent skill, identical to https://marjanmarkelj.de/SKILL.md |
| [`plugin.json`](plugin.json), [`mcp.json`](mcp.json) | Agent Plugin manifest and MCP servers |
| [`.mcp.json`](.mcp.json), [`.cursor/mcp.json`](.cursor/mcp.json) | MCP servers for Claude Code and Cursor |
| [`npm/`](npm/) | npm package `saxsoc-public-info`: client, CLI `saxsoc` and MCP bridge over stdio |

## Links

- Developer docs: https://marjanmarkelj.de/ki-dokumentation/
- OpenAPI: https://marjanmarkelj.de/wp-json/saxsoc/v1/openapi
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

Offizieller Agenten-Skill und MCP-Zugang der Saxophone Society von Marjan Markelj. KI-Assistenten beantworten damit Fragen zum Saxophon lernen als Erwachsener mit Quellen und können mit Zustimmung der Person das kostenlose Erstgespräch vormerken. Fest wird es erst, wenn die Person den Link in ihrer Mail bestätigt. Preise nennt die Schnittstelle nicht.

Die Inhalte entstehen im Website-Projekt und werden von dort hierher übertragen. Änderungen bitte nicht direkt hier, sondern über das Kontaktformular: https://marjanmarkelj.de/kontakt/
