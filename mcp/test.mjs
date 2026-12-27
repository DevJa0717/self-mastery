// Calls every tool through the real handler: node test.mjs
import assert from "node:assert/strict"; import fs from "node:fs"; import { handle } from "./lib/mcp.mjs";
const raw = (body, method = "POST") => handle(new Request("http://x/mcp", { method, headers: { "content-type": "application/json" }, body: method === "POST" ? JSON.stringify(body) : undefined }));
const rpc = async (method, params) => (await raw({ jsonrpc: "2.0", id: 1, method, params })).json();
const tool = async (name, args) => (await rpc("tools/call", { name, arguments: args })).result;
assert.equal((await rpc("initialize", { protocolVersion: "2025-06-18" })).result.protocolVersion, "2025-06-18");
assert.equal((await raw({ jsonrpc: "2.0", method: "notifications/initialized" })).status, 202);
assert.equal((await raw(null, "DELETE")).status, 405);
const { tools } = (await rpc("tools/list")).result; assert.equal(tools.length, 6);
for (const [n, a, has] of [["daily_session", {}, "Minutes 3 to 10"], ["daily_session", { lesson: "wason" }, "four-card"], ["search", { query: "Maimonides giving" }, "lesson/ladder-of-giving"], ["search", { query: "Cordoba", kind: "lesson" }, "lesson/"], ["fetch", { id: "library/avot" }, "Moses received"], ["fetch", { id: "library/melville-bartleby", max_chars: 1000 }, "offset 1000"], ["list_course", {}, "problem/root2"], ["list_course", { path: 8 }, "Jewish and Islamic"], ["practice_items", { path: 9, count: 3 }, "For the tutor"], ["hard_problem", { id: "root2" }, "Wait for a written attempt"], ["hard_problem", { id: "root2", with_answer: true }, "lowest terms"]]) {
  const r = await tool(n, a); assert.ok(!r.isError && r.content[0].text.includes(has), n + " " + JSON.stringify(a) + "\n" + r.content[0].text.slice(0, 300));
}
assert.ok(!(await tool("hard_problem", { id: "hats" })).content[0].text.includes("parity"), "no solution before an attempt");
assert.ok((await tool("fetch", { id: "nope" })).isError);
const all = fs.readFileSync(new URL("./generated/content.json", import.meta.url), "utf8"), mirror = JSON.parse(fs.readFileSync(new URL("../content/mirror.json", import.meta.url)));
for (const h of mirror.habits) assert.ok(!all.includes(h.seen) && !all.includes(h.title), "the Mirror page must not reach the public connector");
console.log("All connector checks passed");
