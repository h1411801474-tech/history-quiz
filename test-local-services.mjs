import { createLocalServices } from "./src/local-services.js";

const memory = new Map();
globalThis.localStorage = {
  getItem: (key) => (memory.has(key) ? memory.get(key) : null),
  setItem: (key, value) => memory.set(key, String(value)),
  removeItem: (key) => memory.delete(key),
};

const seen = [];
async function query(sql, values = []) {
  seen.push({ sql, values });
  if (sql.includes("COUNT(*)")) return { values: [{ count: 10 }] };
  if (sql.includes("SELECT * FROM questions")) return { values: [] };
  return { values: [] };
}

const services = createLocalServices({
  query,
  countQuestions: async () => 10,
  normalizeQuestion: (row) => ({ ...row, options: [], clues: [] }),
  getQuestions: async () => [],
});

const call = async (path, method = "GET", body) => {
  const response = await services.handle(new URL(`http://local${path}`), {
    method,
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  if (!response) return { status: 0, json: null };
  const text = await response.text();
  return { status: response.status, json: response.headers.get("content-type")?.includes("json") ? JSON.parse(text) : text };
};

const first = await call("/api/accounts");
console.log("accounts", first.status, first.json.accounts.length, first.json.accounts[0].nickname);

const created = await call("/api/accounts", "POST", { nickname: "本地玩家", avatar_emoji: "🦊", pin: "2468" });
console.log("create", created.status, created.json.account.nickname, created.json.account.has_pin);
const id = created.json.account.account_id;

const overview = await call(`/api/accounts/${id}/overview`);
console.log("overview", overview.status, overview.json.account.coins, overview.json.topics.length, overview.json.shop.length, overview.json.radar.radar.length, overview.json.radar.diagnosis.slice(0, 16));

const attempt = await call(`/api/accounts/${id}/attempts`, "POST", {
  question_id: "q1", category_l1: "诗词歌赋", dynasty: "隋唐", q_type: "single_choice", is_correct: false, elapsed_ms: 2000,
});
console.log("attempt", attempt.status, attempt.json.account.coins, attempt.json.account.xp);
const wrong = await call(`/api/accounts/${id}/wrong?due_only=false`);
console.log("wrong", wrong.status, wrong.json.items.length, wrong.json.items[0].question_id);
const note = await call(`/api/accounts/${id}/notes`, "POST", { question_id: "q1", content: "本地测试笔记" });
console.log("note", note.status, note.json.note.id);
const notes = await call(`/api/accounts/${id}/notes`);
console.log("notes", notes.status, notes.json.items.length, notes.json.items[0].note.content);
const exported = await call(`/api/accounts/${id}/notes/export`);
console.log("notes export", exported.status, String(exported.json).includes("本地测试笔记"));
const save = await call(`/api/accounts/${id}/export`);
const imported = await call("/api/accounts/import", "POST", save.json);
console.log("import", imported.status, imported.json.account.nickname, imported.json.account.notes);
const notesAfterImport = await call(`/api/accounts/${imported.json.account.account_id}/notes`);
console.log("imported notes", notesAfterImport.status, notesAfterImport.json.items.length);

const topics = await call("/api/topics");
console.log("topics", topics.status, topics.json.topics.length, topics.json.topics[0].count);
const map = await call("/api/modes/map");
console.log("map", map.status, map.json.landmarks.length);
const ordering = await call("/api/modes/timeline/ordering?count=2&size=4");
console.log("ordering", ordering.status, ordering.json.rounds.length, ordering.json.rounds[0].events.length);
const radar = await call(`/api/accounts/${id}/radar`);
console.log("radar", radar.status, radar.json.radar.length, radar.json.total_attempts, radar.json.weak.length);
const second = await call("/api/accounts");
console.log("accounts after", second.json.accounts.length);
