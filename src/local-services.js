import timelineAnchors from "../../frontend/data/timeline_anchors.json" with { type: "json" };
import mapLandmarks from "../../frontend/data/map_landmarks.json" with { type: "json" };

/**
 * Capacitor 本机离线服务：账号进度用 localStorage 的独立 profile store，
 * 题库查询与玩法素材继续走 @capacitor-community/sqlite 的本地 questions 库。
 */
export function createLocalServices({ query, countQuestions, normalizeQuestion, getQuestions }) {
  const STORAGE_KEY = "buhuihua_profiles_v2";
  const INTERVALS = [1, 3, 7, 14, 30];
  const RADAR = [
    ["史脉政军", ["王朝与政治史", "军事与战役史", "制度与经济史"]],
    ["文学诗词", ["诗词歌赋", "古籍与中外名著", "成语典故与俗语"]],
    ["人物地理", ["人物生平与标签", "人物关系网", "历史地理与古今地名"]],
    ["文明艺术", ["世界史与中外对照", "器物文物与书画", "社会生活与民俗"]],
    ["神话影漫", ["神话与史诗传说", "经典电影与动漫"]],
  ];
  const TOPICS = [
    { id: "three_kingdoms", name: "三国群雄录", desc: "曹操、刘备、孙权与赤壁烽火", keywords: ["三国", "曹操", "刘备", "孙权", "诸葛亮", "赤壁"] },
    { id: "tang", name: "大唐风华", desc: "长安月色、诗酒与万国来朝", era: ["隋唐"] },
    { id: "myth", name: "诸神与史诗", desc: "山海奇谭与神话传说", category: ["神话与史诗传说"] },
    { id: "world", name: "世界文明巡礼", desc: "两河、地中海、尼罗河与太平洋", category: ["世界史与中外对照"] },
    { id: "screen", name: "银幕与二次元", desc: "光影留声，动漫巡礼", category: ["经典电影与动漫"] },
    { id: "cold", name: "冷知识猎人", desc: "文物图、三线索、时间轴与正史辟谣", q_type: ["image_guess", "three_clues", "fact_check", "odd_one_out"] },
  ];
  const SHOP = [
    { id: "title_three_kingdoms", type: "title", name: "三国通", desc: "谈笑间，樯橹灰飞烟灭。", cost: 120, value: "三国通" },
    { id: "title_tang", type: "title", name: "盛唐雅士", desc: "长安一片月，万户捣衣声。", cost: 180, value: "盛唐雅士" },
    { id: "title_timeline", type: "title", name: "时间线大师", desc: "把历史放回它该在的位置。", cost: 220, value: "时间线大师" },
    { id: "title_myth", type: "title", name: "诸神学者", desc: "山海之间，诸神低语。", cost: 260, value: "诸神学者" },
    { id: "frame_jade", type: "frame", name: "青玉头像框", desc: "温润青玉，书卷气。", cost: 150, value: "jade" },
    { id: "frame_gold", type: "frame", name: "鎏金头像框", desc: "金线绕梁，功名在望。", cost: 200, value: "gold" },
    { id: "frame_starlight", type: "frame", name: "星辉头像框", desc: "来自星际深蓝的微光。", cost: 240, value: "starlight" },
    { id: "badge_bronze", type: "badge", name: "青铜徽章", desc: "青铜铸史，礼器为证。", cost: 80, value: "青铜徽章" },
    { id: "badge_silk", type: "badge", name: "丝路印章", desc: "驼铃向西，文明交汇。", cost: 120, value: "丝路印章" },
    { id: "seal_han", type: "seal", name: "大汉时代印章", desc: "凿空西域，封狼居胥。", cost: 100, value: "大汉时代印章" },
    { id: "seal_tang", type: "seal", name: "大唐时代印章", desc: "万国来朝，诗酒风流。", cost: 100, value: "大唐时代印章" },
    { id: "seal_myth", type: "seal", name: "神话时代印章", desc: "补天射日，逐鹿洪荒。", cost: 160, value: "神话时代印章" },
  ];

  const isoNow = () => new Date().toISOString();
  const plusDays = (days) => new Date(Date.now() + days * 86400000).toISOString();
  const response = (payload, status = 200) => new Response(JSON.stringify(payload), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8" },
  });
  const textResponse = (text) => new Response(text, {
    status: 200,
    headers: { "Content-Type": "text/markdown; charset=utf-8" },
  });
  const hashPin = (pin) => {
    let hash = 2166136261;
    for (const char of String(pin || "")) {
      hash ^= char.charCodeAt(0);
      hash = Math.imul(hash, 16777619);
    }
    return String(hash >>> 0);
  };
  const defaultStore = () => ({
    accounts: [],
    attempts: {},
    wrong: {},
    favorites: {},
    notes: {},
    campaign: {},
    collection: {},
    achievements: {},
    daily: {},
    nextAccount: 1,
    nextNote: 1,
    nextCollection: 1,
  });
  const load = () => {
    try {
      const data = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
      if (data && Array.isArray(data.accounts)) return data;
    } catch (_) {
      // ignore
    }
    return defaultStore();
  };
  let store = load();
  const save = () => localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
  const publicAccount = (account) => {
    const copy = { ...account };
    const hasPin = Boolean(copy.pin_hash);
    delete copy.pin_hash;
    copy.has_pin = hasPin;
    return copy;
  };
  const withCounts = (account) => {
    const id = account.account_id;
    return {
      ...publicAccount(account),
      wrong: Object.keys(store.wrong[id] || {}).length,
      favorites: Object.keys(store.favorites[id] || {}).length,
      notes: (store.notes[id] || []).length,
    };
  };
  const ensureDefault = () => {
    if (!store.accounts.length) {
      store.accounts.push({
        account_id: "default",
        username: "default",
        nickname: "访客",
        avatar_emoji: "🧑‍🎓",
        avatar_style: "default",
        title: "初入史途",
        pin_hash: "",
        coins: 120,
        xp: 0,
        level: 1,
        streak_days: 0,
        created_at: isoNow(),
        last_login_at: isoNow(),
      });
      save();
    }
    return store.accounts[0];
  };
  const findAccount = (id) => store.accounts.find((item) => item.account_id === id);
  const touchLogin = (account) => {
    const today = new Date().toISOString().slice(0, 10);
    const last = (account.last_login_at || "").slice(0, 10);
    if (last !== today) {
      const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
      account.streak_days = last === yesterday ? (account.streak_days || 0) + 1 : 1;
    }
    account.last_login_at = isoNow();
    save();
  };
  const award = (account, coins, xp) => {
    account.coins = (account.coins || 0) + coins;
    account.xp = (account.xp || 0) + xp;
    account.level = 1 + Math.floor((account.xp || 0) / 200);
    save();
  };
  const topicCount = async (topic) => {
    const clauses = [];
    const values = [];
    if (topic.keywords) {
      const parts = [];
      for (const keyword of topic.keywords) {
        parts.push("(question LIKE ? OR options_json LIKE ? OR explanation LIKE ?)");
        const pattern = `%${keyword}%`;
        values.push(pattern, pattern, pattern);
      }
      clauses.push(`(${parts.join(" OR ")})`);
    }
    for (const [key, column] of [["category", "category_l1"], ["era", "era"], ["q_type", "q_type"]]) {
      if (topic[key]) {
        clauses.push(`${column} IN (${topic[key].map(() => "?").join(",")})`);
        values.push(...topic[key]);
      }
    }
    const where = clauses.length ? ` AND ${clauses.join(" AND ")}` : "";
    const result = await query(`SELECT COUNT(*) AS count FROM questions WHERE status=1${where}`, values);
    return Number(result.values?.[0]?.count || 0);
  };
  const topics = async () => {
    const result = [];
    for (const topic of TOPICS) {
      const count = await topicCount(topic);
      result.push({ id: topic.id, name: topic.name, desc: topic.desc, count, available: count > 0 });
    }
    return result;
  };
  const radar = (accountId) => {
    const attempts = store.attempts[accountId] || [];
    const dimensions = RADAR.map(([name, categories]) => {
      const subset = attempts.filter((item) => categories.includes(item.category_l1));
      const correct = subset.filter((item) => item.is_correct).length;
      const distinct = new Set(subset.map((item) => item.question_id)).size;
      const recent = subset.slice(-30);
      const recentAccuracy = recent.length ? recent.filter((item) => item.is_correct).length / recent.length : 0;
      const accuracy = subset.length ? correct / subset.length : 0;
      const score = subset.length ? Math.round(100 * (0.65 * accuracy + 0.2 * Math.min(1, distinct / 50) + 0.15 * recentAccuracy)) : 0;
      return {
        name,
        score,
        attempts: subset.length,
        correct,
        accuracy: Math.round(accuracy * 100),
        recent_accuracy: Math.round(recentAccuracy * 100),
        coverage: Math.round(Math.min(1, distinct / 50) * 100),
        explored: subset.length > 0,
      };
    });
    const dynastyMap = {};
    const typeMap = {};
    for (const item of attempts) {
      for (const [map, key] of [[dynastyMap, item.dynasty || "未知"], [typeMap, item.q_type || "未知"]]) {
        const entry = map[key] || (map[key] = { name: key, attempts: 0, correct: 0 });
        entry.attempts += 1;
        entry.correct += item.is_correct ? 1 : 0;
      }
    }
    const sortItems = (map) => Object.values(map).map((item) => ({
      ...item,
      accuracy: item.attempts ? Math.round((item.correct / item.attempts) * 100) : 0,
    })).sort((a, b) => b.attempts - a.attempts || b.accuracy - a.accuracy);
    const explored = dimensions.filter((item) => item.explored);
    const unexplored = dimensions.filter((item) => !item.explored);
    const weak = (explored.length ? [...explored].sort((a, b) => a.score - b.score) : unexplored).slice(0, 2);
    let diagnosis = "尚未开始答题。先去完成一局时空闯关，五维能力图会自动生长。";
    if (explored.length) {
      diagnosis = "当前最需补强：" + weak.map((item) => `「${item.name}」${item.explored ? `${item.score} 分（正确率 ${item.accuracy}%）` : "尚未探索"}`).join("；") + "。建议从待复习错题和该维度开始。";
    }
    return {
      radar: dimensions,
      dynasties: sortItems(dynastyMap),
      q_types: sortItems(typeMap),
      weak,
      diagnosis,
      total_attempts: attempts.length,
      total_correct: attempts.filter((item) => item.is_correct).length,
    };
  };
  const overview = async (accountId) => {
    const account = findAccount(accountId);
    if (!account) throw new Error("账号不存在");
    const wrong = store.wrong[accountId] || {};
    const favorites = store.favorites[accountId] || {};
    const notes = store.notes[accountId] || [];
    const today = new Date().toISOString().slice(0, 10);
    return {
      account: {
        ...withCounts(account),
        wrong: Object.keys(wrong).length,
        favorites: Object.keys(favorites).length,
        notes: notes.length,
      },
      radar: radar(accountId),
      due_wrong: Object.values(wrong).filter((item) => item.next_review_at <= isoNow()).length,
      wrong_total: Object.keys(wrong).length,
      favorites: Object.keys(favorites).length,
      notes_count: notes.length,
      campaign: store.campaign[accountId] || [],
      collection: store.collection[accountId] || [],
      achievements: store.achievements[accountId] || [],
      shop: SHOP,
      daily_done: store.daily[accountId]?.[today] || null,
      topics: await topics(),
    };
  };
  const attachQuestions = async (rows) => {
    const ids = rows.map((row) => row.question_id).filter(Boolean);
    const questions = ids.length ? await getQuestions(ids) : [];
    const byId = Object.fromEntries(questions.map((question) => [question.id, question]));
    return rows.map((row) => ({ ...row, question: byId[row.question_id] || null }));
  };
  const ensurePin = (account, pin) => !account.pin_hash || account.pin_hash === hashPin(pin);
  const handleAccount = async (url, init, id) => {
    const path = url.pathname;
    const method = (init?.method || "GET").toUpperCase();
    const account = findAccount(id);
    if (!account) return response({ detail: "账号不存在" }, 404);
    const body = init?.body ? JSON.parse(init.body) : {};
    if (path === "/api/accounts" && method === "GET") {
      return response({ accounts: store.accounts.map(withCounts) });
    }
    if (path === "/api/accounts/import" && method === "POST") {
      const created = {
        ...body.account,
        account_id: "u" + Math.random().toString(16).slice(2, 14),
        pin_hash: "",
        created_at: isoNow(),
        last_login_at: isoNow(),
      };
      delete created.has_pin;
      store.accounts.push(created);
      const tableAliases = {
        attempts: "account_attempts",
        wrong: "account_wrong_book",
        favorites: "account_favorites",
        notes: "account_notes",
        campaign: "account_campaign",
        collection: "account_collection",
        achievements: "account_achievements",
        daily: "account_daily",
      };
      for (const [table, alias] of Object.entries(tableAliases)) {
        const rows = body.tables?.[table] || body.tables?.[alias];
        if (!rows) continue;
        if (table === "attempts") store.attempts[created.account_id] = rows.map((item) => ({ ...item, account_id: created.account_id }));
        if (table === "wrong") store.wrong[created.account_id] = Object.fromEntries(rows.map((item) => [item.question_id, { ...item, account_id: created.account_id }]));
        if (table === "favorites") store.favorites[created.account_id] = Object.fromEntries(rows.map((item) => [item.question_id, { ...item, account_id: created.account_id }]));
        if (table === "notes") store.notes[created.account_id] = rows.map((item) => ({ ...item, account_id: created.account_id }));
        if (table === "campaign") store.campaign[created.account_id] = rows.map((item) => ({ ...item, account_id: created.account_id }));
        if (table === "collection") store.collection[created.account_id] = rows.map((item) => ({ ...item, account_id: created.account_id }));
        if (table === "achievements") store.achievements[created.account_id] = rows.map((item) => ({ ...item, account_id: created.account_id }));
        if (table === "daily") store.daily[created.account_id] = Object.fromEntries(rows.map((item) => [item.date, { ...item, account_id: created.account_id }]));
      }
      save();
      return response({ account: withCounts(created) });
    }
    if (path === "/api/accounts" && method === "POST") {
      const created = {
        account_id: "u" + Math.random().toString(16).slice(2, 14),
        username: body.username || "u" + Date.now(),
        nickname: String(body.nickname || "").trim(),
        avatar_emoji: body.avatar_emoji || "🧑‍🎓",
        avatar_style: "default",
        title: "初入史途",
        pin_hash: body.pin ? hashPin(body.pin) : "",
        coins: 120,
        xp: 0,
        level: 1,
        streak_days: 0,
        created_at: isoNow(),
        last_login_at: isoNow(),
      };
      if (!created.nickname) return response({ detail: "昵称不能为空" }, 400);
      store.accounts.push(created);
      save();
      return response({ account: withCounts(created) });
    }
    if (path === `/api/accounts/${id}` && method === "GET") {
      touchLogin(account);
      return response({ account: withCounts(account) });
    }
    if (path === `/api/accounts/${id}` && method === "PATCH") {
      for (const key of ["nickname", "avatar_emoji", "avatar_style", "title"]) {
        if (body[key] !== undefined) account[key] = body[key];
      }
      if (body.pin !== undefined) account.pin_hash = body.pin ? hashPin(body.pin) : "";
      save();
      return response({ account: withCounts(account) });
    }
    if (path === `/api/accounts/${id}` && method === "DELETE") {
      if (store.accounts.length <= 1) return response({ detail: "至少保留一个账号" }, 400);
      store.accounts = store.accounts.filter((item) => item.account_id !== id);
      for (const table of ["attempts", "wrong", "favorites", "notes", "campaign", "collection", "achievements", "daily"]) {
        delete store[table][id];
      }
      save();
      return response({ ok: true });
    }
    if (path === `/api/accounts/${id}/reset` && method === "POST") {
      for (const table of ["attempts", "wrong", "favorites", "notes", "campaign", "collection", "achievements", "daily"]) {
        store[table][id] = table === "attempts" || table === "notes" || table === "campaign" || table === "collection" || table === "achievements" ? [] : {};
      }
      account.coins = 120;
      account.xp = 0;
      account.level = 1;
      account.streak_days = 0;
      account.title = "初入史途";
      account.avatar_style = "default";
      save();
      return response({ account: withCounts(account) });
    }
    if (path === `/api/accounts/${id}/verify-pin` && method === "POST") {
      return response({ ok: ensurePin(account, body.pin) });
    }
    if (path === `/api/accounts/${id}/overview` && method === "GET") {
      return response(await overview(id));
    }
    if (path === `/api/accounts/${id}/radar` && method === "GET") {
      return response(radar(id));
    }
    if (path === `/api/accounts/${id}/attempts` && method === "POST") {
      const item = {
        question_id: body.question_id,
        category_l1: body.category_l1 || "",
        dynasty: body.dynasty || "",
        q_type: body.q_type || "",
        is_correct: Boolean(body.is_correct),
        elapsed_ms: Number(body.elapsed_ms || 0),
        created_at: isoNow(),
      };
      (store.attempts[id] || (store.attempts[id] = [])).push(item);
      const wrong = store.wrong[id] || (store.wrong[id] = {});
      if (item.is_correct) {
        const existing = wrong[item.question_id];
        if (existing) {
          const nextStage = Number(existing.stage || 0) + 1;
          if (nextStage >= INTERVALS.length) delete wrong[item.question_id];
          else {
            existing.stage = nextStage;
            existing.next_review_at = plusDays(INTERVALS[nextStage]);
          }
        }
        award(account, 2, 12);
      } else {
        const existing = wrong[item.question_id];
        if (existing) {
          existing.wrong_count = (existing.wrong_count || 1) + 1;
          existing.stage = 0;
          existing.next_review_at = plusDays(1);
          existing.last_wrong_at = isoNow();
        } else {
          wrong[item.question_id] = {
            question_id: item.question_id,
            category_l1: item.category_l1,
            dynasty: item.dynasty,
            q_type: item.q_type,
            wrong_count: 1,
            stage: 0,
            next_review_at: plusDays(1),
            last_wrong_at: isoNow(),
          };
        }
        award(account, 0, 2);
      }
      save();
      return response({ account: { ...withCounts(account), reward: { xp: item.is_correct ? 12 : 2, coins: item.is_correct ? 2 : 0 } } });
    }
    if (path === `/api/accounts/${id}/wrong` && method === "GET") {
      const dueOnly = url.searchParams.get("due_only") === "true";
      const rows = Object.values(store.wrong[id] || {}).filter((item) => !dueOnly || item.next_review_at <= isoNow());
      return response({ items: await attachQuestions(rows) });
    }
    if (path === `/api/accounts/${id}/wrong` && method === "POST") {
      const wrong = store.wrong[id] || (store.wrong[id] = {});
      const existing = wrong[body.question_id];
      if (existing) {
        existing.wrong_count = (existing.wrong_count || 1) + 1;
        existing.stage = 0;
        existing.next_review_at = plusDays(1);
      } else {
        wrong[body.question_id] = {
          question_id: body.question_id,
          category_l1: body.category_l1 || "",
          dynasty: body.dynasty || body.era || "",
          q_type: body.q_type || "",
          wrong_count: 1,
          stage: 0,
          next_review_at: plusDays(1),
          last_wrong_at: isoNow(),
        };
      }
      save();
      return response({ ok: true, question_id: body.question_id });
    }
    if (path === `/api/accounts/${id}/favorites` && method === "GET") {
      return response({ items: await attachQuestions(Object.values(store.favorites[id] || {})) });
    }
    const favoriteMatch = path.match(/^\/api\/accounts\/([^/]+)\/favorites\/([^/]+)$/);
    if (favoriteMatch) {
      const favoriteId = decodeURIComponent(favoriteMatch[2]);
      const favorites = store.favorites[id] || (store.favorites[id] = {});
      if (method === "POST") {
        favorites[favoriteId] = { question_id: favoriteId, created_at: isoNow() };
        save();
        return response({ ok: true, question_id: favoriteId, favorited: true });
      }
      if (method === "DELETE") {
        delete favorites[favoriteId];
        save();
        return response({ ok: true, question_id: favoriteId, favorited: false });
      }
    }
    if (path === `/api/accounts/${id}/notes` && method === "GET") {
      const keyword = url.searchParams.get("q") || "";
      const rows = (store.notes[id] || []).filter((note) => !keyword || note.content.includes(keyword));
      const withQuestions = await attachQuestions(rows);
      return response({ items: rows.map((row, index) => ({ note: row, question: withQuestions[index]?.question || null })) });
    }
    if (path === `/api/accounts/${id}/notes` && method === "POST") {
      const note = {
        id: store.nextNote++,
        account_id: id,
        question_id: body.question_id || "",
        content: String(body.content || "").trim(),
        created_at: isoNow(),
        updated_at: isoNow(),
      };
      (store.notes[id] || (store.notes[id] = [])).push(note);
      save();
      return response({ note });
    }
    const noteMatch = path.match(/^\/api\/accounts\/([^/]+)\/notes\/(\d+)$/);
    if (noteMatch) {
      const noteId = Number(noteMatch[2]);
      const notes = store.notes[id] || [];
      const note = notes.find((item) => Number(item.id) === noteId);
      if (!note) return response({ detail: "笔记不存在" }, 404);
      if (method === "PATCH") {
        note.content = String(body.content || "").trim();
        note.updated_at = isoNow();
        save();
        return response({ note });
      }
      if (method === "DELETE") {
        store.notes[id] = notes.filter((item) => Number(item.id) !== noteId);
        save();
        return response({ ok: true });
      }
    }
    if (path === `/api/accounts/${id}/notes/export` && method === "GET") {
      const notes = store.notes[id] || [];
      const lines = [`# ${account.nickname} · 历史笔记本`, ""];
      for (const note of notes) {
        lines.push(`## ${note.updated_at.slice(0, 10)}`, "", note.content, "");
      }
      return textResponse(lines.join("\n"));
    }
    if (path === `/api/accounts/${id}/campaign` && method === "GET") {
      return response({ items: store.campaign[id] || [] });
    }
    if (path === `/api/accounts/${id}/campaign` && method === "POST") {
      const list = store.campaign[id] || (store.campaign[id] = []);
      const existing = list.find((item) => item.chapter_id === body.chapter_id && item.node_id === body.node_id);
      const oldStars = existing ? Number(existing.stars || 0) : 0;
      if (existing) {
        existing.stars = Math.max(existing.stars || 0, body.stars || 0);
        existing.accuracy = Math.max(existing.accuracy || 0, body.accuracy || 0);
      } else {
        list.push({
          account_id: id,
          chapter_id: body.chapter_id,
          node_id: body.node_id,
          stars: body.stars || 0,
          accuracy: body.accuracy || 0,
          difficulty: body.difficulty || "normal",
          completed: 1,
          updated_at: isoNow(),
        });
      }
      const rewardCoins = Math.max(0, (Number(body.stars || 0) - oldStars) * 30);
      const rewardXp = Math.max(0, (Number(body.stars || 0) - oldStars) * 20);
      award(account, rewardCoins, rewardXp);
      save();
      return response({ ok: true, chapter_id: body.chapter_id, node_id: body.node_id, stars: body.stars || 0, reward: { coins: rewardCoins, xp: rewardXp }, account: withCounts(account) });
    }
    if (path === `/api/accounts/${id}/collection` && method === "GET") {
      return response({ items: store.collection[id] || [] });
    }
    if (path === `/api/accounts/${id}/collection` && method === "POST") {
      const list = store.collection[id] || (store.collection[id] = []);
      const card = {
        id: store.nextCollection++,
        account_id: id,
        card_id: body.card_id || `c${Date.now()}`,
        card_type: body.card_type || "card",
        category: body.category || "",
        name: body.name || "未命名收藏",
        description: body.description || "",
        source_ref: body.source_ref || "",
        unlocked_at: isoNow(),
      };
      if (!list.some((item) => item.card_id === card.card_id)) list.push(card);
      save();
      return response({ ok: true, new: true, card });
    }
    if (path === `/api/accounts/${id}/collection/drop` && method === "POST") {
      const clauses = ["status=1"];
      const values = [];
      if (body.category) {
        clauses.push("category_l1=?");
        values.push(body.category);
      }
      if (body.era) {
        clauses.push("era=?");
        values.push(body.era);
      }
      const result = await query(`SELECT * FROM questions WHERE ${clauses.join(" AND ")} ORDER BY RANDOM() LIMIT 1`, values);
      const row = result.values?.[0];
      if (!row) return response({ detail: "暂无可掉落卡牌" }, 404);
      const question = normalizeQuestion(row);
      const type = ["器物文物与书画", "社会生活与民俗"].includes(question.category_l1) ? "文物卡" : question.category_l1 === "经典电影与动漫" ? "影漫卡" : ["诗词歌赋", "成语典故与俗语", "古籍与中外名著"].includes(question.category_l1) ? "典故卡" : "事件卡";
      const card = {
        card_id: `q_${question.id}`,
        card_type: type,
        category: question.category_l1,
        name: String(question.options[question.answer] || question.question).slice(0, 40),
        description: String(question.explanation || question.question).slice(0, 160),
        source_ref: question.source_ref || "",
      };
      const list = store.collection[id] || (store.collection[id] = []);
      const existing = list.find((item) => item.card_id === card.card_id);
      if (existing) return response({ ok: true, new: false, card: existing });
      const added = { id: store.nextCollection++, account_id: id, ...card, unlocked_at: isoNow() };
      list.push(added);
      save();
      return response({ ok: true, new: true, card: added });
    }
    if (path === `/api/accounts/${id}/achievements` && method === "GET") {
      return response({ items: store.achievements[id] || [] });
    }
    if (path === `/api/accounts/${id}/achievements` && method === "POST") {
      const list = store.achievements[id] || (store.achievements[id] = []);
      if (!list.some((item) => item.achievement_id === body.achievement_id)) {
        list.push({ account_id: id, achievement_id: body.achievement_id, unlocked_at: isoNow() });
        save();
      }
      return response({ ok: true });
    }
    if (path === `/api/accounts/${id}/spend` && method === "POST") {
      const amount = Number(body.amount || 0);
      if ((account.coins || 0) < amount) return response({ detail: "史币不足" }, 400);
      account.coins -= amount;
      save();
      return response({ account: { ...withCounts(account), spent: amount } });
    }
    if (path === `/api/accounts/${id}/reward` && method === "POST") {
      award(account, Number(body.coins || 0), Number(body.xp || 0));
      return response({ account: withCounts(account) });
    }
    if (path === `/api/accounts/${id}/daily` && method === "POST") {
      const day = body.date || new Date().toISOString().slice(0, 10);
      const daily = store.daily[id] || (store.daily[id] = {});
      if (!daily[day]) award(account, 40, 50);
      daily[day] = { date: day, score: body.score || 0, correct: body.correct || 0, total: body.total || 0, created_at: isoNow() };
      save();
      return response({ ok: true, date: day, account: withCounts(account) });
    }
    if (path === `/api/accounts/${id}/export` && method === "GET") {
      const tables = {};
      for (const table of ["attempts", "wrong", "favorites", "notes", "campaign", "collection", "achievements", "daily"]) {
        const value = store[table][id];
        if (table === "attempts") tables.account_attempts = value || [];
        if (table === "wrong") tables.account_wrong_book = Object.values(value || {});
        if (table === "favorites") tables.account_favorites = Object.values(value || {});
        if (table === "notes") tables.account_notes = value || [];
        if (table === "campaign") tables.account_campaign = value || [];
        if (table === "collection") tables.account_collection = value || [];
        if (table === "achievements") tables.account_achievements = value || [];
        if (table === "daily") tables.account_daily = Object.values(value || {});
      }
      return response({ app: "不会说话的历史", version: 2, account: withCounts(account), tables });
    }
    if (path === `/api/accounts/${id}/legacy` && method === "POST") {
      if (body.total_correct) award(account, Math.min(2000, Number(body.total_correct) * 2), Number(body.total_correct) * 10);
      for (const favorite of body.favorite_ids || []) {
        (store.favorites[id] || (store.favorites[id] = {}))[favorite] = { question_id: favorite, created_at: isoNow() };
      }
      for (const wrongId of body.wrong_ids || []) {
        const wrong = store.wrong[id] || (store.wrong[id] = {});
        if (!wrong[wrongId]) wrong[wrongId] = { question_id: wrongId, wrong_count: 1, stage: 0, next_review_at: plusDays(1), last_wrong_at: isoNow() };
      }
      for (const achievement of body.achievements || []) {
        const list = store.achievements[id] || (store.achievements[id] = []);
        if (!list.some((item) => item.achievement_id === achievement)) list.push({ account_id: id, achievement_id: achievement, unlocked_at: isoNow() });
      }
      save();
      return response({ ok: true, account: withCounts(account) });
    }
    const shopMatch = path.match(/^\/api\/accounts\/([^/]+)\/shop\/([^/]+)$/);
    if (shopMatch && method === "POST") {
      const item = SHOP.find((shop) => shop.id === shopMatch[2]);
      if (!item) return response({ detail: "商品不存在" }, 404);
      if ((account.coins || 0) < item.cost) return response({ detail: "史币不足" }, 400);
      account.coins -= item.cost;
      if (item.type === "title") account.title = item.value;
      if (item.type === "frame") account.avatar_style = item.value;
      const list = store.collection[id] || (store.collection[id] = []);
      if (!list.some((card) => card.card_id === item.id)) {
        list.push({ id: store.nextCollection++, account_id: id, card_id: item.id, card_type: item.type, category: "藏馆", name: item.name, description: item.desc, source_ref: "史币兑换", unlocked_at: isoNow() });
      }
      save();
      return response({ ok: true, new: true, item, account: withCounts(account) });
    }
    return null;
  };

  const buildDetective = (questions) => {
    const cases = [];
    for (const question of questions) {
      const options = question.options || [];
      const answer = Number(question.answer || 0);
      if (!options[answer]) continue;
      const answerText = String(options[answer]);
      let redacted = String(question.explanation || "").replace(answerText, "____");
      if (!redacted) redacted = `与「${question.category_l2 || question.category_l1 || "历史" }」有关。`;
      const wrong = options.map((_, index) => index).filter((index) => index !== answer);
      cases.push({
        id: question.id,
        question: question.question,
        options,
        answer,
        q_type: question.q_type,
        category_l1: question.category_l1,
        category_l2: question.category_l2,
        era: question.era,
        explanation: question.explanation,
        source_ref: question.source_ref,
        clues: [
          [question.era, question.category_l1, question.category_l2].filter(Boolean).join(" · "),
          redacted,
          question.question,
          "只剩两个选项，二选一：",
        ],
        final_options: [answer, wrong[Math.floor(Math.random() * wrong.length)]],
        scores: [300, 200, 120, 80],
      });
      if (cases.length >= 5) break;
    }
    return cases;
  };
  const buildBeforeAfter = (questions) => questions.map((question) => {
    const options = question.options || [];
    return {
      id: question.id,
      base: String(options[0] || ""),
      challenge: String(options[1] || ""),
      correct: Number(question.answer) === 0 ? "after" : "before",
      explanation: question.explanation,
      source_ref: question.source_ref,
      era: question.era,
      category_l1: question.category_l1,
    };
  });
  const buildMatching = (questions) => {
    const pairs = [];
    const usedLeft = new Set();
    const usedRight = new Set();
    for (const question of questions) {
      const right = String(question.options?.[question.answer] || "").trim();
      let left = String(question.question || "").trim();
      const titleMatch = left.match(/补全\s*([^《：:]{1,20})《([^》]+)》/);
      if (titleMatch) left = `${titleMatch[1].trim()}《${titleMatch[2].trim()}》`;
      else {
        const quoteMatch = left.match(/[「“"'](.+?)[」”"']/);
        if (quoteMatch) left = quoteMatch[1].trim();
      }
      if (left.length > 38) left = left.slice(0, 38) + "…";
      if (!left || !right || usedLeft.has(left) || usedRight.has(right)) continue;
      usedLeft.add(left);
      usedRight.add(right);
      pairs.push({ id: question.id, left, right, category_l1: question.category_l1, era: question.era, explanation: question.explanation, source_ref: question.source_ref });
      if (pairs.length >= 4) break;
    }
    return pairs;
  };

  const handleModes = async (url) => {
    const path = url.pathname;
    if (path === "/api/topics") {
      return response({ topics: await topics() });
    }
    if (path === "/api/quiz/topic") {
      const topic = TOPICS.find((item) => item.id === url.searchParams.get("topic"));
      if (!topic) return response({ detail: "主题不存在" }, 404);
      const clauses = [];
      const values = [];
      if (topic.keywords) {
        const parts = [];
        for (const keyword of topic.keywords) {
          parts.push("(question LIKE ? OR options_json LIKE ? OR explanation LIKE ?)");
          const pattern = `%${keyword}%`;
          values.push(pattern, pattern, pattern);
        }
        clauses.push(`(${parts.join(" OR ")})`);
      }
      for (const [key, column] of [["category", "category_l1"], ["era", "era"], ["q_type", "q_type"]]) {
        if (topic[key]) {
          clauses.push(`${column} IN (${topic[key].map(() => "?").join(",")})`);
          values.push(...topic[key]);
        }
      }
      const limit = Math.min(Math.max(Number(url.searchParams.get("limit") || 10), 1), 50);
      const result = await query(`SELECT * FROM questions WHERE status=1 AND ${clauses.join(" AND ")} ORDER BY RANDOM() LIMIT ?`, [...values, limit]);
      return response({ topic, returned: result.values?.length || 0, questions: (result.values || []).map(normalizeQuestion) });
    }
    if (path === "/api/modes/map") return response({ landmarks: mapLandmarks });
    if (path === "/api/modes/detective" || path === "/api/modes/timeline/before-after" || path === "/api/modes/matching") {
      const type = path.endsWith("detective") ? ["single_choice", "fact_check", "three_clues"] : path.endsWith("before-after") ? ["timeline_vs"] : ["single_choice"];
      const limit = path.endsWith("matching") ? 260 : 100;
      const result = await query(`SELECT * FROM questions WHERE status=1 AND q_type IN (${type.map(() => "?").join(",")}) ORDER BY RANDOM() LIMIT ?`, [...type, limit]);
      const questions = (result.values || []).map(normalizeQuestion);
      if (path.endsWith("detective")) return response({ mode: "detective", cases: buildDetective(questions) });
      if (path.endsWith("before-after")) return response({ mode: "before_after", rounds: buildBeforeAfter(questions) });
      return response({ mode: "matching", pairs: buildMatching(questions) });
    }
    if (path === "/api/modes/timeline/ordering") {
      const count = Math.min(Math.max(Number(url.searchParams.get("count") || 8), 1), 20);
      const size = Math.min(Math.max(Number(url.searchParams.get("size") || 5), 4), 6);
      const rounds = [];
      for (let index = 0; index < count; index += 1) {
        const picked = [...timelineAnchors].sort(() => Math.random() - 0.5).slice(0, size);
        const ordered = [...picked].sort((a, b) => a.year - b.year);
        rounds.push({
          round: index + 1,
          events: picked,
          correct_order: ordered.map((item) => item.id),
          explanation: ordered.map((item) => `${item.name}（${item.year}）`).join(" → "),
        });
      }
      return response({ mode: "ordering", rounds });
    }
    return null;
  };

  return {
    async handle(url, init) {
      const path = url.pathname;
      const method = (init?.method || "GET").toUpperCase();
      if (path === "/api/accounts" && method === "GET") {
        ensureDefault();
        return response({ accounts: store.accounts.map(withCounts) });
      }
      if (path === "/api/accounts" && method === "POST") {
        ensureDefault();
        return handleAccount(url, init, "default");
      }
      if (path === "/api/accounts/import" && method === "POST") {
        ensureDefault();
        return handleAccount(url, init, "default");
      }
      if (path === "/api/shop" && method === "GET") return response({ items: SHOP });
      if (path === "/api/quiz/topic" || path === "/api/topics" || path.startsWith("/api/modes/")) {
        return handleModes(url);
      }
      const accountMatch = path.match(/^\/api\/accounts\/([^/]+)(?:\/.*)?$/);
      if (accountMatch) {
        ensureDefault();
        return handleAccount(url, init, decodeURIComponent(accountMatch[1]));
      }
      return null;
    },
  };
}
