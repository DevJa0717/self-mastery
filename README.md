# Self-mastery

A daily self-study course: nine paths, hard problems, a library, a Mirror page and a logbook. Private.

- **App:** plain HTML, CSS and JavaScript. It is published as a private Claude artifact, where it saves progress per person. Opened anywhere else, it saves on that device only.
- **Connector:** `mcp/`, a read-only MCP server with the course content.

## Change the content
Edit `content/src/`, then run `node tools/build.mjs`. It checks every lesson and writes `content/*.json` and `mcp/generated/content.json`.

| File | Holds |
|---|---|
| `content/src/p<n>.txt` | lessons, one path per file |
| `content/src/library.mjs` | texts, pictures, music |
| `content/src/challenges.mjs` | hard problems |
| `content/src/mirror.mjs` | the personal page, which never goes to the connector |
| `content/readings/` | public-domain full texts |

## Test
- `node tools/build.mjs && node mcp/test.mjs`
- `CHROME=/path/to/chrome node test/app.test.mjs [screenshot folder]` (needs `playwright`)

## Put the connector online
1. At vercel.com choose Add New, Project, and import this repository.
2. Set **Root Directory** to `mcp` and the framework to **Other**. Deploy.
3. In Claude: Settings, Connectors, Add custom connector. Paste `https://<your-project>.vercel.app/mcp`.

The address is public to anyone who has it. It serves course content only.
Vercel redeploys whenever `main` changes.

## Credits
Images: The Metropolitan Museum of Art (Open Access, CC0) and the Art Institute of Chicago (CC0). Texts: public domain, mostly Project Gutenberg. Each has its source in the app.
