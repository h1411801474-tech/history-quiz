import { Capacitor, registerPlugin } from "@capacitor/core";
import { CapacitorSQLite, SQLiteConnection } from "@capacitor-community/sqlite";
import { FilePicker } from "@capawesome/capacitor-file-picker";
import { createLocalServices } from "./local-services";

/**
 * Android 原生桥：
 * - 本机离线模式：@capacitor-community/sqlite 直接查询本地 questions 库
 * - 连接电脑模式：恢复 HTTP API，使用电脑端地址
 * - 外部 .db 导入：FilePicker 选文件 + ExternalDbImporter 原生插件复制到应用数据库目录
 */

const DB_NAME = "history_lit_quiz.db";
const STORAGE_MODE = "buhuihua_source_mode";
const STORAGE_SERVER = "buhuihua_server_url";
const LEGACY_STORAGE_MODE = "qingjian_source_mode";
const LEGACY_STORAGE_SERVER = "qingjian_server_url";

const CATEGORY_ORDER = [
  "王朝与政治史", "军事与战役史", "制度与经济史", "世界史与中外对照",
  "人物生平与标签", "人物关系网", "诗词歌赋", "古籍与中外名著",
  "成语典故与俗语", "历史地理与古今地名", "器物文物与书画", "社会生活与民俗",
];
const ERA_ORDER = ["先秦", "秦汉", "魏晋南北朝", "隋唐", "宋辽金元", "明清", "近现代", "世界古代", "世界近代", "世界现代"];
const Q_TYPE_ORDER = ["single_choice", "timeline_vs", "fact_check", "three_clues", "odd_one_out", "image_guess"];
const POPULARITY_ORDER = [1, 2, 3, 4, 5];
const STAGE_POPULARITY = { 1: [1, 2], 2: [2, 3], 3: [3, 4, 5] };
const SCHEMA_STATEMENTS = [
  `CREATE TABLE IF NOT EXISTS questions (
    id TEXT PRIMARY KEY,
    category_l1 TEXT NOT NULL,
    category_l2 TEXT DEFAULT '',
    era TEXT NOT NULL,
    popularity INTEGER NOT NULL DEFAULT 3,
    source_type TEXT DEFAULT '正史记载',
    q_type TEXT NOT NULL DEFAULT 'single_choice',
    tone TEXT DEFAULT '正统科普',
    question TEXT NOT NULL,
    options_json TEXT NOT NULL,
    answer INTEGER NOT NULL,
    clues_json TEXT DEFAULT '[]',
    media_url TEXT DEFAULT '',
    explanation TEXT DEFAULT '',
    source_ref TEXT DEFAULT '',
    license TEXT DEFAULT '',
    origin TEXT NOT NULL,
    question_hash TEXT UNIQUE,
    report_count INTEGER DEFAULT 0,
    status INTEGER DEFAULT 1,
    created_at TEXT DEFAULT CURRENT_TIMESTAMP
  )`,
  `CREATE INDEX IF NOT EXISTS idx_filter_main ON questions (category_l1, era, popularity, q_type, status)`,
  `CREATE TABLE IF NOT EXISTS question_reports (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    question_id TEXT NOT NULL,
    reason TEXT NOT NULL,
    created_at TEXT DEFAULT CURRENT_TIMESTAMP
  )`,
];

const ExternalDbImporter = registerPlugin("ExternalDbImporter");

if (Capacitor.isNativePlatform()) {
  const sqlite = new SQLiteConnection(CapacitorSQLite);
  let db = null;
  let initPromise = null;
  let configuredMode = localStorage.getItem(STORAGE_MODE) || localStorage.getItem(LEGACY_STORAGE_MODE) || "local";
  let serverUrl = localStorage.getItem(STORAGE_SERVER) || localStorage.getItem(LEGACY_STORAGE_SERVER) || "";
  if (configuredMode === "server" && !serverUrl) configuredMode = "local";
  const localMode = configuredMode !== "server";
  const realFetch = window.fetch.bind(window);

  if (!localMode) {
    window.QINGJIAN_CONFIG = window.QINGJIAN_CONFIG || {};
    window.QINGJIAN_CONFIG.apiBase = serverUrl.replace(/\/$/, "");
  }

  function jsonResponse(payload, status = 200) {
    return new Response(JSON.stringify(payload), {
      status,
      headers: { "Content-Type": "application/json; charset=utf-8" },
    });
  }

  async function ensureDb() {
    if (db) return db;
    if (!initPromise) {
      initPromise = (async () => {
        db = await sqlite.createConnection(DB_NAME, false, "no-encryption", 1, false);
        await db.open();
        await db.execute(SCHEMA_STATEMENTS);
        return db;
      })();
    }
    return initPromise;
  }

  async function closeDb() {
    if (db) {
      try {
        await db.close();
      } catch (_) {
        // ignore
      }
    }
    try {
      await sqlite.closeConnection(DB_NAME, false);
    } catch (_) {
      // ignore
    }
    db = null;
    initPromise = null;
  }

  async function countQuestions() {
    await ensureDb();
    const result = await db.query("SELECT COUNT(*) AS count FROM questions WHERE status=1");
    return Number(result.values?.[0]?.count || 0);
  }

  function safeJsonArray(value) {
    try {
      const parsed = JSON.parse(value || "[]");
      return Array.isArray(parsed) ? parsed : [];
    } catch (_) {
      return [];
    }
  }

  function normalizeQuestion(row, includeStatus = true) {
    const question = {
      ...row,
      options: safeJsonArray(row.options_json),
      clues: safeJsonArray(row.clues_json),
    };
    if (!includeStatus) {
      delete question.status;
      delete question.report_count;
    }
    return question;
  }

  async function questionById(questionId, includeHidden = false) {
    await ensureDb();
    const statusSql = includeHidden ? "" : " AND status=1";
    const result = await db.query(`SELECT * FROM questions WHERE id=?${statusSql}`, [questionId]);
    if (!result.values?.length) return null;
    return normalizeQuestion(result.values[0]);
  }

  function hashString(value) {
    let hash = 2166136261;
    for (let index = 0; index < value.length; index += 1) {
      hash ^= value.charCodeAt(index);
      hash = Math.imul(hash, 16777619);
    }
    return hash >>> 0;
  }

  function mulberry32(seed) {
    let value = seed >>> 0;
    return () => {
      value += 0x6d2b79f5;
      let t = value;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  async function getCategories() {
    await ensureDb();
    const categoryResult = await db.query(
      "SELECT category_l1, COUNT(*) AS count FROM questions WHERE status=1 GROUP BY category_l1"
    );
    const eraResult = await db.query(
      "SELECT era, COUNT(*) AS count FROM questions WHERE status=1 GROUP BY era"
    );
    const qTypeResult = await db.query(
      "SELECT q_type, COUNT(*) AS count FROM questions WHERE status=1 GROUP BY q_type"
    );
    const popularityResult = await db.query(
      "SELECT popularity, COUNT(*) AS count FROM questions WHERE status=1 GROUP BY popularity"
    );
    const categoryCounts = Object.fromEntries((categoryResult.values || []).map((row) => [row.category_l1, Number(row.count)]));
    const eraCounts = Object.fromEntries((eraResult.values || []).map((row) => [row.era, Number(row.count)]));
    const qTypeCounts = Object.fromEntries((qTypeResult.values || []).map((row) => [row.q_type, Number(row.count)]));
    const popCounts = Object.fromEntries((popularityResult.values || []).map((row) => [String(row.popularity), Number(row.count)]));
    const total = await countQuestions();
    const categoryNames = [...CATEGORY_ORDER];
    for (const [name] of Object.entries(categoryCounts).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], "zh-CN"))) {
      if (name && !categoryNames.includes(name)) categoryNames.push(name);
    }
    const eraNames = [...ERA_ORDER];
    for (const [name] of Object.entries(eraCounts).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], "zh-CN"))) {
      if (name && !eraNames.includes(name)) eraNames.push(name);
    }
    return {
      total,
      categories: categoryNames.map((name) => ({ name, subcategories: [], count: categoryCounts[name] || 0 })),
      eras: eraNames.map((name) => ({ name, count: eraCounts[name] || 0 })),
      q_types: Q_TYPE_ORDER.map((name) => ({ name, count: qTypeCounts[name] || 0 })),
      popularities: POPULARITY_ORDER.map((value) => ({ value, count: popCounts[String(value)] || 0 })),
    };
  }

  function splitCsv(value) {
    return (value || "").split(",").map((part) => part.trim()).filter(Boolean);
  }

  async function getBatch(url) {
    await ensureDb();
    const params = url.searchParams;
    const categories = splitCsv(params.get("category"));
    const eras = splitCsv(params.get("era"));
    const qTypes = splitCsv(params.get("q_type"));
    let popularities = splitCsv(params.get("popularity")).map(Number).filter(Number.isFinite);
    const stage = Number(params.get("stage") || 0);
    if (stage && !popularities.length) popularities = STAGE_POPULARITY[stage] || [];
    const exclude = splitCsv(params.get("exclude"));
    const limit = Math.min(Math.max(Number(params.get("limit") || 10) || 10, 1), 50);
    const clauses = ["status=1"];
    const values = [];

    function addIn(column, items) {
      if (!items.length) return;
      clauses.push(`${column} IN (${items.map(() => "?").join(",")})`);
      values.push(...items);
    }

    addIn("category_l1", categories);
    addIn("era", eras);
    addIn("q_type", qTypes);
    addIn("popularity", popularities);
    if (exclude.length) {
      clauses.push(`id NOT IN (${exclude.map(() => "?").join(",")})`);
      values.push(...exclude);
    }
    const result = await db.query(
      `SELECT id, category_l1, category_l2, era, popularity, source_type, q_type, tone,
              question, options_json, answer, clues_json, media_url, explanation,
              source_ref, license, origin
       FROM questions WHERE ${clauses.join(" AND ")} ORDER BY RANDOM() LIMIT ?`,
      [...values, limit]
    );
    const total = await countQuestions();
    const questions = (result.values || []).map((row) => normalizeQuestion(row));
    return {
      total_pool: total,
      returned: questions.length,
      filters: {
        category: categories,
        era: eras,
        q_type: qTypes,
        popularity: popularities,
        stage: stage || null,
      },
      questions,
    };
  }

  async function getQuestion(questionId) {
    return questionById(questionId, false);
  }

  async function dailyQuestions(date) {
    await ensureDb();
    const rng = mulberry32(hashString(`daily-${date}`));
    const categoryResult = await db.query(
      "SELECT category_l1, COUNT(*) AS count FROM questions WHERE status=1 GROUP BY category_l1"
    );
    const categories = (categoryResult.values || [])
      .filter((row) => row.category_l1)
      .map((row) => ({ name: row.category_l1, count: Number(row.count || 0) }))
      .sort((a, b) => b.count - a.count || String(a.name).localeCompare(String(b.name), "zh-CN"));
    const rows = [];
    const chosen = new Set();
    for (const category of categories) {
      if (rows.length >= 15 || category.count <= 0) break;
      const offset = Math.floor(rng() * category.count);
      const result = await db.query(
        "SELECT * FROM questions WHERE status=1 AND category_l1=? ORDER BY id LIMIT 1 OFFSET ?",
        [category.name, offset]
      );
      const row = result.values?.[0];
      if (row) {
        chosen.add(row.id);
        rows.push(normalizeQuestion(row));
      }
    }
    const total = await countQuestions();
    while (rows.length < 15) {
      const remaining = total - chosen.size;
      if (remaining <= 0) break;
      const offset = Math.floor(rng() * remaining);
      const ids = Array.from(chosen);
      const placeholders = ids.map(() => "?").join(",");
      const sql = `SELECT * FROM questions WHERE status=1${ids.length ? ` AND id NOT IN (${placeholders})` : ""} ORDER BY id LIMIT 1 OFFSET ?`;
      const result = await db.query(sql, [...ids, offset]);
      const row = result.values?.[0];
      if (!row) break;
      chosen.add(row.id);
      rows.push(normalizeQuestion(row));
    }
    return { date, total: rows.length, questions: rows };
  }

  async function questionsByIds(ids, includeHidden = false) {
    await ensureDb();
    const cleaned = ids.map((id) => String(id || "").trim()).filter(Boolean).slice(0, 100);
    if (!cleaned.length) return [];
    const placeholders = cleaned.map(() => "?").join(",");
    const statusSql = includeHidden ? "" : " AND status=1";
    const result = await db.query(
      `SELECT * FROM questions WHERE id IN (${placeholders})${statusSql}`,
      cleaned
    );
    const byId = new Map((result.values || []).map((row) => [row.id, normalizeQuestion(row)]));
    return cleaned.map((id) => byId.get(id)).filter(Boolean);
  }

  async function reviewQuestions(url) {
    await ensureDb();
    const params = url.searchParams;
    const limit = Math.min(Math.max(Number(params.get("limit") || 20) || 20, 1), 50);
    const category = params.get("category");
    const includeHidden = params.get("include_hidden") !== "0";
    const clauses = [];
    const values = [];
    if (category) {
      clauses.push("category_l1 = ?");
      values.push(category);
    }
    if (!includeHidden) clauses.push("status = 1");
    const where = clauses.length ? ` WHERE ${clauses.join(" AND ")}` : "";
    const result = await db.query(`SELECT * FROM questions${where} ORDER BY RANDOM() LIMIT ?`, [...values, limit]);
    return (result.values || []).map((row) => normalizeQuestion(row));
  }

  async function searchQuestions(url) {
    await ensureDb();
    const params = url.searchParams;
    const keyword = String(params.get("q") || "").trim();
    if (!keyword) return [];
    const limit = Math.min(Math.max(Number(params.get("limit") || 20) || 20, 1), 50);
    const includeHidden = params.get("include_hidden") !== "0";
    const pattern = `%${keyword}%`;
    const clauses = ["(question LIKE ? OR options_json LIKE ? OR explanation LIKE ? OR category_l1 LIKE ?)"];
    const values = [pattern, pattern, pattern, pattern];
    if (!includeHidden) clauses.push("status = 1");
    const result = await db.query(
      `SELECT * FROM questions WHERE ${clauses.join(" AND ")} LIMIT ?`,
      [...values, limit]
    );
    return (result.values || []).map((row) => normalizeQuestion(row));
  }

  async function hideQuestion(questionId) {
    await ensureDb();
    const existing = await db.query("SELECT id FROM questions WHERE id=?", [questionId]);
    if (!existing.values?.length) return { status: 404, payload: { detail: "题目不存在" } };
    await db.execute("UPDATE questions SET status = 0 WHERE id = ?", [questionId]);
    return { status: 200, payload: { ok: true, question_id: questionId, status: 0 } };
  }

  async function restoreQuestion(questionId) {
    await ensureDb();
    const existing = await db.query("SELECT id FROM questions WHERE id=?", [questionId]);
    if (!existing.values?.length) return { status: 404, payload: { detail: "题目不存在" } };
    await db.execute("UPDATE questions SET status = 1 WHERE id = ?", [questionId]);
    return { status: 200, payload: { ok: true, question_id: questionId, status: 1 } };
  }

  async function editQuestion(questionId, body) {
    await ensureDb();
    const payload = JSON.parse(body || "{}");
    const question = String(payload.question || "").trim();
    const options = Array.isArray(payload.options) ? payload.options.map((option) => String(option || "").trim()) : [];
    const answer = Number(payload.answer);
    const explanation = String(payload.explanation || "").trim();
    if (question.length < 4) return { status: 400, payload: { detail: "题干至少需要 4 个字" } };
    if (!options.length || options.some((option) => !option) || new Set(options).size !== options.length) {
      return { status: 400, payload: { detail: "选项不能为空或重复" } };
    }
    const existing = await db.query("SELECT * FROM questions WHERE id=?", [questionId]);
    if (!existing.values?.length) return { status: 404, payload: { detail: "题目不存在" } };
    const row = existing.values[0];
    const expected = row.q_type === "fact_check" || row.q_type === "timeline_vs" ? 2 : 4;
    if (options.length !== expected) return { status: 400, payload: { detail: `该题型需要 ${expected} 个选项` } };
    if (!Number.isInteger(answer) || answer < 0 || answer >= options.length) {
      return { status: 400, payload: { detail: "正确答案下标越界" } };
    }
    await db.execute(
      "UPDATE questions SET question=?, options_json=?, answer=?, explanation=? WHERE id=?",
      [question, JSON.stringify(options), answer, explanation, questionId]
    );
    return { status: 200, payload: await questionById(questionId, true) };
  }

  async function reportQuestion(body) {
    await ensureDb();
    const { question_id: questionId, reason = "用户反馈题目有误" } = JSON.parse(body || "{}");
    if (!questionId) return { status: 400, payload: { detail: "缺少 question_id" } };
    const exists = await db.query("SELECT report_count FROM questions WHERE id=?", [questionId]);
    if (!exists.values?.length) return { status: 404, payload: { detail: "题目不存在" } };
    await db.execute("INSERT INTO question_reports (question_id, reason) VALUES (?, ?)", [questionId, reason]);
    await db.execute(
      "UPDATE questions SET report_count = COALESCE(report_count, 0) + 1 WHERE id = ?",
      [questionId]
    );
    const countResult = await db.query("SELECT report_count FROM questions WHERE id=?", [questionId]);
    const count = Number(countResult.values?.[0]?.report_count || 0);
    let disabled = false;
    if (count >= 3) {
      await db.execute("UPDATE questions SET status = 0 WHERE id = ?", [questionId]);
      disabled = true;
    }
    return { status: 200, payload: { ok: true, question_id: questionId, report_count: count, disabled } };
  }

  const localServices = createLocalServices({
    query: async (sql, values = []) => {
      await ensureDb();
      return db.query(sql, values);
    },
    countQuestions,
    normalizeQuestion,
    getQuestions: (ids) => questionsByIds(ids, true),
  });

  async function handleLocalApi(url, init) {
    const method = (init?.method || "GET").toUpperCase();
    const path = url.pathname;
    const serviceResponse = await localServices.handle(url, init);
    if (serviceResponse) return serviceResponse;
    if (path === "/api/health" && method === "GET") {
      return jsonResponse({ ok: true, total: await countQuestions(), loaded_at: new Date().toISOString(), db: DB_NAME, journal_mode: "wal" });
    }
    if (path === "/api/meta" && method === "GET") {
      return jsonResponse({
        name: "不会说话的历史", version: "2.0.0", api_version: 2, total: await countQuestions(),
        capabilities: ["batch", "report", "pwa", "game_event", "import_db", "offline_sqlite", "daily", "review", "search", "edit", "hide", "accounts", "radar", "modes", "shop", "notes", "campaign"],
        desktop: false, tauri_ready: true, game_ready: true,
        local_url: "", lan_url: "", lan_share: false, db_path: DB_NAME, db_external: true,
        game_api: { event: "POST /api/game/event", config: "GET /api/meta" },
      });
    }
    if (path === "/api/categories" && method === "GET") return jsonResponse(await getCategories());
    if (path === "/api/quiz/batch" && method === "GET") return jsonResponse(await getBatch(url));
    if (path === "/api/daily" && method === "GET") {
      const date = url.searchParams.get("date") || new Date().toISOString().slice(0, 10);
      return jsonResponse(await dailyQuestions(date));
    }
    if (path === "/api/questions/by_ids" && method === "GET") {
      const ids = splitCsv(url.searchParams.get("ids"));
      const includeHidden = url.searchParams.get("include_hidden") === "1";
      const limit = Math.min(Math.max(Number(url.searchParams.get("limit") || 50) || 50, 1), 100);
      const list = (await questionsByIds(ids, includeHidden)).slice(0, limit);
      return jsonResponse({ returned: list.length, questions: list });
    }
    if (path === "/api/questions/review" && method === "GET") {
      const list = await reviewQuestions(url);
      return jsonResponse({ returned: list.length, questions: list });
    }
    if (path === "/api/questions/search" && method === "GET") {
      const list = await searchQuestions(url);
      return jsonResponse({ returned: list.length, questions: list });
    }
    const questionParts = path.split("/").filter(Boolean);
    if (questionParts[0] === "api" && questionParts[1] === "questions" && questionParts.length === 4 && method === "POST") {
      const questionId = decodeURIComponent(questionParts[2]);
      if (questionParts[3] === "hide") {
        const result = await hideQuestion(questionId);
        return jsonResponse(result.payload, result.status);
      }
      if (questionParts[3] === "restore") {
        const result = await restoreQuestion(questionId);
        return jsonResponse(result.payload, result.status);
      }
    }
    if (questionParts[0] === "api" && questionParts[1] === "questions" && questionParts.length === 3 && method === "PATCH") {
      const result = await editQuestion(decodeURIComponent(questionParts[2]), init?.body || "{}");
      return jsonResponse(result.payload, result.status);
    }
    if (path.startsWith("/api/quiz/question/") && method === "GET") {
      const question = await getQuestion(decodeURIComponent(path.split("/").pop() || ""));
      return question ? jsonResponse(question) : jsonResponse({ detail: "题目不存在或已下架" }, 404);
    }
    if (path === "/api/quiz/report" && method === "POST") {
      const result = await reportQuestion(init?.body || "{}");
      return jsonResponse(result.payload, result.status);
    }
    if (path === "/api/game/event" && method === "POST") {
      const body = JSON.parse(init?.body || "{}");
      return jsonResponse({ ok: true, type: body.type || "unknown", received: body.payload || {} });
    }
    if (path === "/api/lan_qr") return jsonResponse({ detail: "离线模式没有局域网二维码" }, 404);
    return jsonResponse({ detail: "未知接口" }, 404);
  }

  if (localMode) {
    window.fetch = async (input, init) => {
      const requestUrl = new URL(typeof input === "string" ? input : input.url, window.location.href);
      if (requestUrl.pathname.startsWith("/api/")) {
        try {
          return await handleLocalApi(requestUrl, init);
        } catch (error) {
          return jsonResponse({ detail: String(error?.message || error) }, 500);
        }
      }
      return realFetch(input, init);
    };
  }

  async function importDb() {
    const picked = await FilePicker.pickFiles({ types: ["*/*"], limit: 1, readData: false });
    const file = picked.files?.[0];
    if (!file) return { cancelled: true };
    if (!/\.(db|sqlite|sqlite3)$/i.test(file.name || "")) {
      throw new Error("手机离线导入请选择 .db 资源库；.json 请连接电脑端后导入");
    }
    const path = file.path || file.uri;
    if (!path) throw new Error("未获取到文件路径");
    await closeDb();
    await ExternalDbImporter.importDatabase({ path, databaseName: DB_NAME });
    await ensureDb();
    const total = await countQuestions();
    if (!total) throw new Error("导入的数据库中没有 questions 表或没有有效题目");
    return { imported: total, skipped: 0, total };
  }

  window.QINGJIAN_NATIVE = {
    available: true,
    platform: Capacitor.getPlatform(),
    isLocal: localMode,
    importDb,
    getSourceConfig: () => ({ mode: localMode ? "local" : "server", serverUrl }),
    setSource: (mode, url) => {
      if (mode === "server" && !url) throw new Error("电脑端地址不能为空");
      localStorage.setItem(STORAGE_MODE, mode === "server" ? "server" : "local");
      if (mode === "server") localStorage.setItem(STORAGE_SERVER, url.replace(/\/$/, ""));
      else localStorage.removeItem(STORAGE_SERVER);
      localStorage.removeItem(LEGACY_STORAGE_MODE);
      localStorage.removeItem(LEGACY_STORAGE_SERVER);
    },
  };
}
