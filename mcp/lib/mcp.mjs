// Minimal stateless MCP server over Streamable HTTP (JSON responses, no sessions).
import { TOOLS, callTool } from "./tools.mjs";

export const VERSION = "1.0.0";
const PROTOCOLS = ["2025-11-25", "2025-06-18", "2025-03-26", "2024-11-05"];
export const INSTRUCTIONS = `Self-mastery is a self-study course for one adult learner: twenty-eight paths of lessons, hard problems, and a library of short texts, art and music. It covers decisions and enough, time, evidence, other minds, feeling, mathematics and ethics, Jewish and Islamic thought, South and East Asian thought, discipline, how to live (Cynics, Stoics, existentialists, Krishnamurti, Watts, Chomsky), parables and koans, poetry, how literature changed thinking, art history, the Middle Discourses of the Buddha, religion in law and politics, class and socialism, a century of conflict, manipulation and counterintelligence, fear and resilience, Camus, the search for meaning, revolt and obedience, the limits of reason, thinkers the canon left out, the brain, consciousness and the society of mind, and the history of mathematics from Sumer onward.
How to teach with it:
- Ask before you tell. Give the lesson's opening question, wait for a real attempt, and only then teach. Tools mark answers as "for the tutor": do not show them before an attempt.
- Be exacting and kind. Name the weakest step in the reasoning. No flattery and no insults.
- Say how strong the evidence is. Every lesson carries a label and its strongest objection.
- Religious texts are read here as philosophy, literature and ethics.
Tools: daily_session (a 15-minute session), search and fetch, list_course, practice_items, hard_problem. The connector is read-only and cannot see the learner's progress.`;

const ok = (id, result) => ({ jsonrpc: "2.0", id, result });
const err = (id, code, message) => ({ jsonrpc: "2.0", id: id ?? null, error: { code, message } });

async function one(msg) {
  if (!msg || msg.jsonrpc !== "2.0" || typeof msg.method !== "string") {
    if (msg && ("result" in msg || "error" in msg)) return null; // a client response: nothing to do
    return err(msg?.id, -32600, "Invalid request");
  }
  const { id, method, params } = msg;
  const isNote = id === undefined || id === null;
  if (isNote) return null; // notifications/initialized, cancelled, …
  switch (method) {
    case "initialize": {
      const v = PROTOCOLS.includes(params?.protocolVersion) ? params.protocolVersion : PROTOCOLS[0];
      return ok(id, { protocolVersion: v, capabilities: { tools: { listChanged: false } },
        serverInfo: { name: "self-mastery", title: "Self-mastery course", version: VERSION }, instructions: INSTRUCTIONS });
    }
    case "ping": return ok(id, {});
    case "tools/list":
      return ok(id, { tools: TOOLS.map(({ run, ...t }) => ({ ...t, annotations: { readOnlyHint: true, openWorldHint: false, title: t.title } })) });
    case "tools/call": {
      try {
        const text = await callTool(params?.name, params?.arguments);
        return ok(id, { content: [{ type: "text", text }] });
      } catch (e) {
        if (e.code === -32602) return err(id, -32602, e.message);
        return ok(id, { content: [{ type: "text", text: `Error: ${e.message}` }], isError: true });
      }
    }
    case "resources/list": return ok(id, { resources: [] });
    case "resources/templates/list": return ok(id, { resourceTemplates: [] });
    case "prompts/list": return ok(id, { prompts: [] });
    default: return err(id, -32601, `Method not found: ${method}`);
  }
}

const CORS = {
  "access-control-allow-origin": "*",
  "access-control-allow-methods": "GET, POST, DELETE, OPTIONS",
  "access-control-allow-headers": "content-type, accept, authorization, mcp-session-id, mcp-protocol-version, last-event-id",
  "access-control-expose-headers": "mcp-session-id, mcp-protocol-version",
};
const json = (body, status = 200) => new Response(body === null ? null : JSON.stringify(body), {
  status, headers: { ...CORS, ...(body === null ? {} : { "content-type": "application/json; charset=utf-8" }) } });

// Web-standard handler: Request -> Response.
export async function handle(request) {
  if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: CORS });
  if (request.method === "GET") {
    const accept = request.headers.get("accept") || "";
    if (accept.includes("text/event-stream")) return new Response("This server does not open SSE streams.", { status: 405, headers: { ...CORS, allow: "POST" } });
    return json({ name: "self-mastery", version: VERSION, mcp_endpoint: "POST /mcp", tools: TOOLS.map((t) => t.name) });
  }
  if (request.method === "DELETE") return new Response(null, { status: 405, headers: { ...CORS, allow: "POST" } });
  if (request.method !== "POST") return new Response(null, { status: 405, headers: CORS });
  let body;
  try { body = await request.json(); } catch { return json(err(null, -32700, "Parse error"), 400); }
  if (Array.isArray(body)) {
    const out = (await Promise.all(body.map(one))).filter(Boolean);
    return out.length ? json(out) : json(null, 202);
  }
  const r = await one(body);
  return r ? json(r) : json(null, 202);
}
