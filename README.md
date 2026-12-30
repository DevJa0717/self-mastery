# Self-mastery

A daily self-study course: twenty-eight paths, hard problems, a library, a Mirror page and a logbook. Private.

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

## GitHub Pages
This repository is private, because it holds the Mirror notes. The public site has its own repository, `DevJa0717/self-mastery-course`, which holds only the contents of `site/`. To update it, run `node tools/pages.mjs`, copy `site/` over that repository and push. It is served at https://devja0717.github.io/self-mastery-course/.
The site is public, so it leaves out the personal part of the Mirror page. It saves progress on one device only. The private app keeps one record across devices.

**Use it with Claude on any device:** say "Teach me today's session from https://devja0717.github.io/self-mastery-course/llms.txt". That page lists every lesson, problem and text as plain text, with teaching instructions.

`mcp/` holds the same content as a full MCP connector. It is not deployed, because GitHub Pages cannot run a server. If it is ever wanted, import the repository at Vercel with Root Directory `mcp`.

## Credits
Images: The Metropolitan Museum of Art (Open Access, CC0) and the Art Institute of Chicago (CC0). Texts: public domain, mostly Project Gutenberg. Each has its source in the app.

## PDF companions
`PW=/ node tools/pdf.mjs <output folder> [path numbers or "reader"]` makes one printable PDF for each path, and a reader with the longer texts. Each lesson is one sheet: write on the front, read the back.
