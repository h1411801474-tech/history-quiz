(() => {
  "use strict";

  const API_BASE = ((window.QINGJIAN_CONFIG && window.QINGJIAN_CONFIG.apiBase) || "").replace(/\/$/, "");
  const APP_NAME = "不会说话的历史";

  const MODES = [
    {
      id: "campaign",
      name: "时空行者",
      icon: "🗺",
      desc: "10 大时代章节，3 小关 + 1 BOSS；三星评价，解锁下一节点。",
      subtitle: "时代闯关地图",
    },
    {
      id: "detective",
      name: "时空侦探",
      icon: "🕵️",
      desc: "5 桩历史悬案，线索由模糊到清晰，越早猜中得分越高。",
      subtitle: "渐进线索猜谜",
    },
    {
      id: "timeline",
      name: "时间线大挑战",
      icon: "⏳",
      desc: "之前还是之后 / 时代排排看，把历史放回正确的位置。",
      subtitle: "因果与顺序训练",
    },
    {
      id: "arcade",
      name: "街机与小游戏",
      icon: "🕹",
      desc: "60 秒闪电战、史海连线、离线地标点图、三命生存挑战。",
      subtitle: "换一种节奏刷历史",
    },
    {
      id: "review",
      name: "智能复盘",
      icon: "🧠",
      desc: "艾宾浩斯错题本、历史笔记、收藏夹、每日一榜与微题型专练。",
      subtitle: "越复盘越强",
    },
  ];

  const RADAR_DIMENSIONS = [
    { name: "史脉政军", categories: ["王朝与政治史", "军事与战役史", "制度与经济史"] },
    { name: "文学诗词", categories: ["诗词歌赋", "古籍与中外名著", "成语典故与俗语"] },
    { name: "人物地理", categories: ["人物生平与标签", "人物关系网", "历史地理与古今地名"] },
    { name: "文明艺术", categories: ["世界史与中外对照", "器物文物与书画", "社会生活与民俗"] },
    { name: "神话影漫", categories: ["神话与史诗传说", "经典电影与动漫"] },
  ];

  const DIMENSION_META = {
    "王朝与政治史": { badge: "王", subtitle: "帝王兴替 · 权谋年号", color: "#b44536", group: "史脉政军" },
    "军事与战役史": { badge: "军", subtitle: "金戈铁马 · 胜负之间", color: "#9b3f2f", group: "史脉政军" },
    "制度与经济史": { badge: "制", subtitle: "典章制度 · 国计民生", color: "#8a5a35", group: "史脉政军" },
    "世界史与中外对照": { badge: "世", subtitle: "大河文明 · 世界坐标", color: "#356f86", group: "文明艺术" },
    "人物生平与标签": { badge: "人", subtitle: "人物故事 · 命运坐标", color: "#8e5a8c", group: "人物地理" },
    "人物关系网": { badge: "缘", subtitle: "亲缘师友 · 历史网络", color: "#7b4e8f", group: "人物地理" },
    "诗词歌赋": { badge: "诗", subtitle: "唐诗宋词 · 平仄风流", color: "#9a4f37", group: "文学诗词" },
    "古籍与中外名著": { badge: "典", subtitle: "经史子集 · 中外经典", color: "#6f5736", group: "文学诗词" },
    "成语典故与俗语": { badge: "语", subtitle: "典故出处 · 市井智慧", color: "#9a6a2e", group: "文学诗词" },
    "历史地理与古今地名": { badge: "地", subtitle: "山河形胜 · 古今地名", color: "#3f7a5f", group: "人物地理" },
    "器物文物与书画": { badge: "器", subtitle: "青铜丹青 · 国宝密码", color: "#a06a35", group: "文明艺术" },
    "社会生活与民俗": { badge: "俗", subtitle: "衣食住行 · 岁时风物", color: "#7b6b3d", group: "文明艺术" },
    "经典电影与动漫": { badge: "影", subtitle: "光影留声 · 二次元巡礼", color: "#4c6fa8", group: "神话影漫" },
    "神话与史诗传说": { badge: "神", subtitle: "诸神黄昏 · 山海奇谭", color: "#8f5aa0", group: "神话影漫" },
  };

  const CAMPAIGN_CHAPTERS = [
    { id: "先秦", name: "先秦", desc: "华夏初曦，诸子百家", icon: "鼎", era: "先秦", category: "" },
    { id: "秦汉", name: "秦汉", desc: "大一统与丝路凿空", icon: "汉", era: "秦汉", category: "" },
    { id: "魏晋南北朝", name: "魏晋南北朝", desc: "乱世风流，民族交融", icon: "晋", era: "魏晋南北朝", category: "" },
    { id: "隋唐", name: "隋唐", desc: "长安月色，万国来朝", icon: "唐", era: "隋唐", category: "" },
    { id: "宋辽金元", name: "宋辽金元", desc: "市井繁华，铁骑纵横", icon: "宋", era: "宋辽金元", category: "" },
    { id: "明清", name: "明清", desc: "紫禁城与海上风云", icon: "明", era: "明清", category: "" },
    { id: "近现代", name: "近现代", desc: "百年变局，民族复兴", icon: "近", era: "近现代", category: "" },
    { id: "世界文明", name: "世界文明", desc: "两河、尼罗河、地中海", icon: "世", era: "", category: "世界史与中外对照" },
    { id: "神话史诗", name: "神话史诗", desc: "诸神黄昏，山海奇谭", icon: "神", era: "", category: "神话与史诗传说" },
    { id: "光影动漫", name: "光影动漫", desc: "银幕记忆，二次元巡礼", icon: "影", era: "", category: "经典电影与动漫" },
  ];

  const CAMPAIGN_DIFFICULTIES = {
    1: { name: "新手", desc: "热度 1-2，先熟悉节奏", stage: 1 },
    2: { name: "爱好者", desc: "热度 2-3，文史爱好者", stage: 2 },
    3: { name: "硬核", desc: "热度 3-5，冷门高难", stage: 3 },
  };

  const STAGES = [
    { id: 1, name: "童试", label: "童试 · 入门", sub: "热度 1-2", desc: "从耳熟能详的李白、秦始皇开始。", mark: "童" },
    { id: 2, name: "乡试", label: "乡试 · 进阶", sub: "热度 2-3", desc: "课本与文史爱好者都该知道的典故。", mark: "乡" },
    { id: 3, name: "殿试", label: "殿试 · 高难", sub: "热度 3-5", desc: "冷门人物、年号、文物与生僻诗篇。", mark: "殿" },
  ];

  const TYPE_LABELS = {
    single_choice: "四选一",
    timeline_vs: "时间先后",
    fact_check: "正史判断",
    three_clues: "三线索猜人",
    odd_one_out: "同代人辨认",
    image_guess: "文物猜朝代",
  };

  const PRACTICE_TABS = [
    { id: "wrong", label: "错题本" },
    { id: "favorite", label: "收藏夹" },
    { id: "type", label: "微题型专练" },
  ];

  const ACHIEVEMENTS = [
    { id: "first", name: "初试锋芒", desc: "完成第一局", icon: "初" },
    { id: "streak3", name: "连中三元", desc: "单局连对 3 题", icon: "连" },
    { id: "all10", name: "十全十美", desc: "单局 10 题全对", icon: "全" },
    { id: "hundred", name: "百题斩", desc: "累计答对 100 题", icon: "百" },
    { id: "combo10", name: "十连斩", desc: "单局最高连击达到 10", icon: "斩" },
    { id: "daily", name: "每日上榜", desc: "完成一次每日一榜", icon: "榜" },
  ];

  const THEMES = [
    {
      id: "paper",
      name: "宣纸朱砂",
      desc: "典雅国风暖米白 + 沉稳朱砂红",
      preview: { bg: "#efe2cc", surface: "#fffaf0", accent: "#8c2f24", ink: "#2b2118" },
    },
    {
      id: "shanshui",
      name: "青绿山水",
      desc: "千里江山图式石青与铜绿",
      preview: { bg: "#dceee9", surface: "#f7fdfb", accent: "#1e7a77", ink: "#163a36" },
    },
    {
      id: "night",
      name: "暗夜墨金",
      desc: "深曜石黑 + 鎏金 + 柔和灰白字",
      preview: { bg: "#0b1017", surface: "#1a202b", accent: "#d9b36a", ink: "#f3edde" },
    },
    {
      id: "apple",
      name: "极简苹果白",
      desc: "清爽冷白卡片 + 宝蓝主色",
      preview: { bg: "#f2f3f5", surface: "#ffffff", accent: "#007aff", ink: "#1d1d1f" },
    },
    {
      id: "sakura",
      name: "樱花粉黛",
      desc: "柔光樱粉 + 梅子紫强调",
      preview: { bg: "#ffe8f1", surface: "#fffafc", accent: "#c24b7a", ink: "#3b2430" },
    },
    {
      id: "space",
      name: "星际深蓝",
      desc: "午夜蓝 + 电光青 + 科幻沉浸",
      preview: { bg: "#050b18", surface: "#0d1628", accent: "#38e8ff", ink: "#eaf6ff" },
    },
  ];

  const DEFAULT_CUSTOM = {
    accent: "",
    cardOpacity: 0.88,
    questionScale: 1,
    bgBlur: 0,
    bgDarkness: 0,
  };

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

  const state = {
    screen: "home",
    mode: "campaign",
    stage: 1,
    category: "",
    practice: "wrong",
    practiceType: "single_choice",
    total: 0,
    categories: [],
    eras: [],
    qTypes: [],
    popularities: [],
    meta: null,
    loading: false,
    questions: [],
    index: 0,
    current: null,
    runMode: "classic",
    runPractice: "",
    runPracticeType: "",
    runCategory: "",
    runStage: 1,
    batchSize: 0,
    correct: 0,
    wrong: 0,
    score: 0,
    streak: 0,
    maxStreak: 0,
    hearts: 3,
    elapsed: 0,
    timeLeft: 0,
    answered: false,
    answeredCount: 0,
    selected: null,
    pendingFinish: false,
    reportedFor: null,
    timerId: null,
    autoNextTimer: null,
    highCombo: 0,
    totalCorrect: 0,
    achievements: new Set(),
    favoriteIds: new Set(),
    wrongIds: new Set(),
    autoNext: false,
    sound: true,
    manageOpen: false,
    themeOpen: false,
    accountOpen: false,
    manageTab: "import",
    theme: { id: "paper", custom: { ...DEFAULT_CUSTOM } },
    wallpaperBlob: null,
    wallpaperUrl: "",
    installPrompt: null,
    native: window.QINGJIAN_NATIVE || null,
    adminQuestions: [],
    accounts: [],
    account: null,
    overview: null,
    radar: null,
    topics: [],
    campaignDifficulty: Number(localStorage.getItem("buhuihua_campaign_difficulty") || 2) || 2,
    lastRun: null,
    hintsUsed: 0,
    campaign: null,
    dailyDate: "",
    reviewType: "",
    runConfig: null,
    runLabel: "",
    propUsed: { fifty: false, hint: false, skip: false },
    fiftyRemoved: [],
    detective: null,
    timeline: null,
    ordering: null,
    matching: null,
    mapGame: null,
    collectionTab: "gallery",
    notes: [],
    accountCreateAvatar: "🧑‍🎓",
  };

  function readJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      if (raw === null) return fallback;
      return JSON.parse(raw);
    } catch (_) {
      return fallback;
    }
  }

  function readArray(key, fallbackKey = "") {
    const current = readJSON(key, null);
    if (Array.isArray(current)) return current;
    if (fallbackKey) {
      const old = readJSON(fallbackKey, null);
      if (Array.isArray(old)) return old;
    }
    return [];
  }

  function loadPersistentState() {
    state.totalCorrect = Number(localStorage.getItem("buhuihua_total_correct") || localStorage.getItem("qingjian_total_correct") || 0) || 0;
    state.highCombo = Number(localStorage.getItem("buhuihua_high_combo") || 0) || 0;
    state.achievements = new Set(readArray("buhuihua_achievements", "qingjian_achievements"));
    state.favoriteIds = new Set(readArray("buhuihua_favorite_ids"));
    state.wrongIds = new Set(readArray("buhuihua_wrong_ids"));
    state.autoNext = localStorage.getItem("buhuihua_auto_next") === "1";
    state.sound = localStorage.getItem("buhuihua_sound") !== "0";
    const savedTheme = readJSON("buhuihua_theme", null);
    const themeId = savedTheme && THEMES.some((theme) => theme.id === savedTheme.id) ? savedTheme.id : "paper";
    state.theme = {
      id: themeId,
      custom: { ...DEFAULT_CUSTOM, ...((savedTheme && savedTheme.custom) || {}) },
    };
  }

  function saveTheme() {
    localStorage.setItem("buhuihua_theme", JSON.stringify(state.theme));
  }

  function saveAchievements() {
    localStorage.setItem("buhuihua_achievements", JSON.stringify(Array.from(state.achievements)));
  }

  function saveTotalCorrect() {
    localStorage.setItem("buhuihua_total_correct", String(state.totalCorrect));
  }

  function saveHighCombo() {
    localStorage.setItem("buhuihua_high_combo", String(state.highCombo));
  }

  function saveFavorites() {
    localStorage.setItem("buhuihua_favorite_ids", JSON.stringify(Array.from(state.favoriteIds)));
  }

  function saveWrongIds() {
    localStorage.setItem("buhuihua_wrong_ids", JSON.stringify(Array.from(state.wrongIds)));
  }

  function escapeHTML(value) {
    return String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function formatCount(value) {
    return new Intl.NumberFormat("zh-CN").format(Number(value || 0));
  }

  function formatClock(seconds) {
    const safe = Math.max(0, Math.floor(Number(seconds || 0)));
    const minutes = Math.floor(safe / 60);
    const remainder = safe % 60;
    return `${String(minutes).padStart(2, "0")}:${String(remainder).padStart(2, "0")}`;
  }

  function stars(value) {
    const number = Math.min(5, Math.max(1, Number(value || 3)));
    return "★".repeat(number) + "☆".repeat(5 - number);
  }

  function typeLabel(question) {
    if (question.q_type === "single_choice") {
      if (question.category_l1 === "诗词歌赋") return "诗词挖空";
      if (question.category_l1 === "成语典故与俗语") return "成语 / 俗语";
      if (question.category_l1 === "古籍与中外名著") return "古籍常识";
      if (question.category_l1 === "经典电影与动漫") return "电影动漫";
    }
    return TYPE_LABELS[question.q_type] || "文史问答";
  }

  function modeById(id) {
    return MODES.find((mode) => mode.id === id) || MODES[0];
  }

  function stageById(id) {
    return STAGES.find((stage) => stage.id === Number(id)) || STAGES[0];
  }

  function hexToRgb(hex) {
    const value = String(hex || "").replace("#", "");
    if (value.length === 3) {
      return [parseInt(value[0] + value[0], 16), parseInt(value[1] + value[1], 16), parseInt(value[2] + value[2], 16)];
    }
    return [parseInt(value.slice(0, 2), 16), parseInt(value.slice(2, 4), 16), parseInt(value.slice(4, 6), 16)];
  }

  function rgbToHex(rgb) {
    return "#" + rgb.map((value) => Math.max(0, Math.min(255, Math.round(value))).toString(16).padStart(2, "0")).join("");
  }

  function shadeColor(hex, amount) {
    const target = amount < 0 ? 0 : 255;
    const factor = Math.abs(amount);
    return rgbToHex(hexToRgb(hex).map((value) => value + (target - value) * factor));
  }

  function mixColor(hexA, hexB, weight) {
    const a = hexToRgb(hexA);
    const b = hexToRgb(hexB);
    return rgbToHex(a.map((value, index) => value + (b[index] - value) * weight));
  }

  function luminance(hex) {
    const [r, g, b] = hexToRgb(hex).map((value) => value / 255);
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  }

  function clamp(value, min, max) {
    return Math.min(max, Math.max(min, Number(value)));
  }

  function applyTheme() {
    const root = document.documentElement;
    const custom = state.theme.custom || DEFAULT_CUSTOM;
    root.dataset.theme = state.theme.id;
    root.style.setProperty("--card-alpha", String(clamp(custom.cardOpacity, 0.6, 1)));
    root.style.setProperty("--question-scale", String(clamp(custom.questionScale, 0.9, 1.35)));
    root.style.setProperty("--bg-blur", `${clamp(custom.bgBlur, 0, 20)}px`);
    root.style.setProperty("--bg-darkness", String(clamp(custom.bgDarkness, 0, 85) / 100));
    if (custom.accent) {
      root.style.setProperty("--accent", custom.accent);
      root.style.setProperty("--accent-rgb", hexToRgb(custom.accent).join(", "));
      root.style.setProperty("--accent-strong", shadeColor(custom.accent, -0.26));
      root.style.setProperty("--accent-soft", mixColor(custom.accent, "#ffffff", 0.85));
      root.style.setProperty("--accent-contrast", luminance(custom.accent) > 0.58 ? "#18120b" : "#fffaf2");
    } else {
      ["--accent", "--accent-rgb", "--accent-strong", "--accent-soft", "--accent-contrast"].forEach((property) => root.style.removeProperty(property));
    }
    if (state.wallpaperUrl) {
      root.style.setProperty("--custom-wallpaper", `url("${state.wallpaperUrl}")`);
    } else {
      root.style.removeProperty("--custom-wallpaper");
    }
  }

  function saveCustomTheme() {
    saveTheme();
  }

  function renderThemeGrid() {
    const grid = $("#theme-grid");
    if (!grid) return;
    grid.innerHTML = THEMES.map((theme) => `
      <button class="theme-card ${state.theme.id === theme.id ? "active" : ""}" type="button" data-theme-id="${theme.id}"
        style="--preview-bg:${theme.preview.bg};--preview-surface:${theme.preview.surface};--preview-accent:${theme.preview.accent};--preview-ink:${theme.preview.ink};">
        <div class="theme-preview"><i></i><i></i><i></i></div>
        <strong>${escapeHTML(theme.name)}</strong>
        <span>${escapeHTML(theme.desc)}</span>
      </button>
    `).join("");
  }

  function renderThemeControls() {
    const custom = state.theme.custom;
    const blur = $("#theme-blur");
    const darkness = $("#theme-darkness");
    const opacity = $("#theme-opacity");
    const fontSize = $("#theme-font-size");
    const accent = $("#theme-accent");
    if (blur) blur.value = String(custom.bgBlur);
    if (darkness) darkness.value = String(custom.bgDarkness);
    if (opacity) opacity.value = String(Math.round(custom.cardOpacity * 100));
    if (fontSize) fontSize.value = String(custom.questionScale);
    if (accent) {
      const theme = THEMES.find((item) => item.id === state.theme.id) || THEMES[0];
      accent.value = custom.accent || theme.preview.accent;
    }
    if ($("#theme-blur-value")) $("#theme-blur-value").textContent = String(custom.bgBlur);
    if ($("#theme-darkness-value")) $("#theme-darkness-value").textContent = String(custom.bgDarkness);
    if ($("#theme-opacity-value")) $("#theme-opacity-value").textContent = String(Math.round(custom.cardOpacity * 100));
  }

  let themeDBPromise = null;

  function openThemeDB() {
    if (!("indexedDB" in window)) return Promise.reject(new Error("当前浏览器不支持 IndexedDB"));
    if (!themeDBPromise) {
      themeDBPromise = new Promise((resolve, reject) => {
        const request = indexedDB.open("buhuihua_theme_db", 1);
        request.onupgradeneeded = () => {
          if (!request.result.objectStoreNames.contains("assets")) {
            request.result.createObjectStore("assets");
          }
        };
        request.onsuccess = () => resolve(request.result);
        request.onerror = () => reject(request.error || new Error("IndexedDB 打开失败"));
      });
    }
    return themeDBPromise;
  }

  async function idbGetWallpaper() {
    const database = await openThemeDB();
    return new Promise((resolve, reject) => {
      const transaction = database.transaction("assets", "readonly");
      const request = transaction.objectStore("assets").get("current");
      request.onsuccess = () => resolve(request.result || null);
      request.onerror = () => reject(request.error);
    });
  }

  async function idbSetWallpaper(blob) {
    const database = await openThemeDB();
    return new Promise((resolve, reject) => {
      const transaction = database.transaction("assets", "readwrite");
      const request = transaction.objectStore("assets").put(blob, "current");
      request.onsuccess = () => resolve();
      request.onerror = () => reject(request.error);
    });
  }

  async function idbDeleteWallpaper() {
    const database = await openThemeDB();
    return new Promise((resolve, reject) => {
      const transaction = database.transaction("assets", "readwrite");
      const request = transaction.objectStore("assets").delete("current");
      request.onsuccess = () => resolve();
      request.onerror = () => reject(request.error);
    });
  }

  function blobToDataURL(blob) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result || ""));
      reader.onerror = () => reject(reader.error);
      reader.readAsDataURL(blob);
    });
  }

  async function initializeWallpaper() {
    try {
      const blob = await idbGetWallpaper();
      if (blob) {
        state.wallpaperBlob = blob;
        state.wallpaperUrl = URL.createObjectURL(blob);
      }
    } catch (_) {
      // IndexedDB 不可用时仍可使用 6 套内置主题。
    }
    applyTheme();
  }

  function handleThemeFile(file) {
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      showToast("请选择图片文件作为壁纸。");
      return;
    }
    idbSetWallpaper(file).then(() => {
      if (state.wallpaperUrl) URL.revokeObjectURL(state.wallpaperUrl);
      state.wallpaperBlob = file;
      state.wallpaperUrl = URL.createObjectURL(file);
      applyTheme();
      showToast("壁纸已更新，已自动保存到本机。");
    }).catch(() => showToast("壁纸保存失败。"));
  }

  function clearWallpaper() {
    idbDeleteWallpaper().then(() => {
      if (state.wallpaperUrl) URL.revokeObjectURL(state.wallpaperUrl);
      state.wallpaperBlob = null;
      state.wallpaperUrl = "";
      applyTheme();
      showToast("已恢复主题默认背景。");
    }).catch(() => showToast("清除壁纸失败。"));
  }

  async function exportTheme() {
    let wallpaper = null;
    if (state.wallpaperBlob) {
      try {
        wallpaper = await blobToDataURL(state.wallpaperBlob);
      } catch (_) {
        wallpaper = null;
      }
    }
    const payload = {
      app: APP_NAME,
      version: 1,
      base: state.theme.id,
      custom: state.theme.custom,
      wallpaper,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "buhuihua-theme.json";
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast("主题已导出为 JSON。");
  }

  async function importTheme(file) {
    if (!file) return;
    try {
      const payload = JSON.parse(await file.text());
      if (!payload || typeof payload !== "object") throw new Error("主题文件格式不正确");
      if (payload.base && THEMES.some((theme) => theme.id === payload.base)) {
        state.theme.id = payload.base;
      }
      const custom = payload.custom && typeof payload.custom === "object" ? payload.custom : {};
      state.theme.custom = {
        ...DEFAULT_CUSTOM,
        ...state.theme.custom,
        ...custom,
        cardOpacity: clamp(custom.cardOpacity ?? state.theme.custom.cardOpacity, 0.6, 1),
        questionScale: [1, 1.12, 1.25].includes(Number(custom.questionScale)) ? Number(custom.questionScale) : state.theme.custom.questionScale,
        bgBlur: clamp(custom.bgBlur ?? state.theme.custom.bgBlur, 0, 20),
        bgDarkness: clamp(custom.bgDarkness ?? state.theme.custom.bgDarkness, 0, 85),
      };
      if (typeof custom.accent === "string" && /^#[0-9a-f]{6}$/i.test(custom.accent)) {
        state.theme.custom.accent = custom.accent;
      }
      if (typeof payload.wallpaper === "string" && payload.wallpaper.startsWith("data:image/")) {
        const response = await fetch(payload.wallpaper);
        const blob = await response.blob();
        await idbSetWallpaper(blob);
        if (state.wallpaperUrl) URL.revokeObjectURL(state.wallpaperUrl);
        state.wallpaperBlob = blob;
        state.wallpaperUrl = URL.createObjectURL(blob);
      } else if (payload.wallpaper === null) {
        try {
          await idbDeleteWallpaper();
        } catch (_) {
          // ignore
        }
        if (state.wallpaperUrl) URL.revokeObjectURL(state.wallpaperUrl);
        state.wallpaperBlob = null;
        state.wallpaperUrl = "";
      }
      saveTheme();
      applyTheme();
      renderThemeGrid();
      renderThemeControls();
      showToast("主题已导入。");
    } catch (error) {
      showToast(`主题导入失败：${error.message}`);
    }
  }

  function resetTheme() {
    state.theme = { id: "paper", custom: { ...DEFAULT_CUSTOM } };
    saveTheme();
    idbDeleteWallpaper().catch(() => {});
    if (state.wallpaperUrl) URL.revokeObjectURL(state.wallpaperUrl);
    state.wallpaperBlob = null;
    state.wallpaperUrl = "";
    applyTheme();
    renderThemeGrid();
    renderThemeControls();
    showToast("已恢复默认主题。");
  }

  /* 音效 */
  let audioContext = null;

  function ensureAudio() {
    if (!state.sound) return null;
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return null;
    if (!audioContext) audioContext = new Ctx();
    if (audioContext.state === "suspended") audioContext.resume().catch(() => {});
    return audioContext;
  }

  function playTone(frequency, offset, duration, type = "sine", volume = 0.045) {
    const context = ensureAudio();
    if (!context) return;
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    oscillator.type = type;
    oscillator.frequency.value = frequency;
    gain.gain.setValueAtTime(0.0001, context.currentTime + offset);
    gain.gain.exponentialRampToValueAtTime(volume, context.currentTime + offset + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, context.currentTime + offset + duration);
    oscillator.connect(gain);
    gain.connect(context.destination);
    oscillator.start(context.currentTime + offset);
    oscillator.stop(context.currentTime + offset + duration + 0.03);
  }

  function playSound(kind, combo = 1) {
    if (!state.sound) return;
    if (kind === "correct") {
      const lift = Math.min(5, Math.max(0, combo - 1));
      playTone(587 * Math.pow(1.035, lift), 0, 0.13, "sine", 0.04);
      playTone(784 * Math.pow(1.035, lift), 0.1, 0.16, "sine", 0.04);
    } else if (kind === "wrong") {
      playTone(196, 0, 0.18, "sawtooth", 0.035);
      playTone(146, 0.12, 0.22, "triangle", 0.035);
    } else if (kind === "finish") {
      [523, 659, 784, 1046].forEach((frequency, index) => {
        playTone(frequency, index * 0.12, 0.22, "triangle", 0.04);
      });
    }
  }

  async function fetchJson(path, options = {}) {
    const headers = { Accept: "application/json", ...(options.headers || {}) };
    const response = await fetch(API_BASE + path, { ...options, headers });
    if (!response.ok) {
      let detail = `请求失败（${response.status}）`;
      try {
        const payload = await response.json();
        if (payload && payload.detail) detail = String(payload.detail);
      } catch (_) {
        // keep default
      }
      throw new Error(detail);
    }
    return response.json();
  }

  function showToast(message) {
    const toast = $("#toast");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    window.clearTimeout(showToast.timer);
    showToast.timer = window.setTimeout(() => toast.classList.remove("show"), 2600);
  }

  function totalCorrectText() {
    return formatCount(state.totalCorrect);
  }

  /* v2.0 多账号与能力雷达 */
  function activeAccountId() {
    return state.account && state.account.account_id;
  }

  function renderAccountChip() {
    if (!state.account) return;
    if ($("#account-avatar")) $("#account-avatar").textContent = state.account.avatar_emoji || "🧑‍🎓";
    if ($("#account-nickname")) $("#account-nickname").textContent = state.account.nickname || "访客";
    if ($("#account-title")) $("#account-title").textContent = `${state.account.title || "初入史途"} · Lv.${state.account.level || 1}`;
    if ($("#account-coins")) $("#account-coins").textContent = `🪙 ${formatCount(state.account.coins || 0)}`;
    if ($("#quiz-coins")) $("#quiz-coins").textContent = `🪙 ${formatCount(state.account.coins || 0)}`;
    if ($("#collection-coins")) $("#collection-coins").textContent = `🪙 ${formatCount(state.account.coins || 0)}`;
  }

  function radarPolygon(values, centerX, centerY, radius) {
    return values.map((value, index) => {
      const angle = (-90 + index * 72) * Math.PI / 180;
      const scaled = radius * Math.max(0.04, Math.min(1, Number(value || 0) / 100));
      return {
        x: centerX + scaled * Math.cos(angle),
        y: centerY + scaled * Math.sin(angle),
        axisX: centerX + radius * Math.cos(angle),
        axisY: centerY + radius * Math.sin(angle),
        labelX: centerX + (radius + 34) * Math.cos(angle),
        labelY: centerY + (radius + 34) * Math.sin(angle),
      };
    });
  }

  function renderRadar() {
    const container = $("#radar-chart");
    if (!container || !state.overview) return;
    const radar = state.overview.radar;
    const values = radar && radar.radar ? radar.radar : [];
    const centerX = 160;
    const centerY = 148;
    const radius = 104;
    const points = radarPolygon(values.map((item) => item.score || 0), centerX, centerY, radius);
    const grid = [0.2, 0.4, 0.6, 0.8, 1].map((scale) => {
      const ring = values.map((_, index) => {
        const angle = (-90 + index * 72) * Math.PI / 180;
        return `${(centerX + radius * scale * Math.cos(angle)).toFixed(1)},${(centerY + radius * scale * Math.sin(angle)).toFixed(1)}`;
      }).join(" ");
      return `<polygon points="${ring}" fill="none" stroke="var(--line)" stroke-width="1"/>`;
    }).join("");
    const axes = points.map((point) => `<line x1="${centerX}" y1="${centerY}" x2="${point.axisX.toFixed(1)}" y2="${point.axisY.toFixed(1)}" stroke="var(--line)" stroke-width="1"/>`).join("");
    const dataPoints = points.map((point) => `${point.x.toFixed(1)},${point.y.toFixed(1)}`).join(" ");
    const labels = values.map((item, index) => `
      <text x="${points[index].labelX.toFixed(1)}" y="${points[index].labelY.toFixed(1)}" text-anchor="middle" dominant-baseline="middle" class="radar-label">${escapeHTML(item.name)}</text>
      <text x="${points[index].labelX.toFixed(1)}" y="${(points[index].labelY + 15).toFixed(1)}" text-anchor="middle" class="radar-value">${item.score}</text>
    `).join("");
    container.innerHTML = `
      <svg viewBox="0 0 320 300" role="img" aria-label="五维能力雷达图">
        ${grid}${axes}
        <polygon points="${dataPoints}" class="radar-data" />
        ${points.map((point) => `<circle cx="${point.x.toFixed(1)}" cy="${point.y.toFixed(1)}" r="3" class="radar-dot"/>`).join("")}
        ${labels}
      </svg>
    `;
    if ($("#radar-diagnosis")) $("#radar-diagnosis").textContent = radar.diagnosis || "尚未开始答题。";
    const bars = $("#radar-bars");
    if (bars) {
      const dynasties = (radar.dynasties || []).slice(0, 6);
      const types = (radar.q_types || []).slice(0, 5);
      const bar = (item) => `
        <div class="radar-bar-row">
          <span>${escapeHTML(item.name)}</span>
          <i><b style="width:${Math.max(3, item.accuracy || 0)}%"></b></i>
          <em>${item.accuracy || 0}%</em>
        </div>`;
      bars.innerHTML = `
        <div class="radar-bar-group"><h4>朝代强弱</h4>${dynasties.length ? dynasties.map(bar).join("") : `<p class="hint">还没有朝代记录</p>`}</div>
        <div class="radar-bar-group"><h4>题型强弱</h4>${types.length ? types.map(bar).join("") : `<p class="hint">还没有题型记录</p>`}</div>
      `;
    }
  }

  async function refreshAccount() {
    if (!state.account) return;
    try {
      const overview = await fetchJson(`/api/accounts/${state.account.account_id}/overview`);
      state.overview = overview;
      state.account = overview.account;
      state.topics = overview.topics || [];
      state.radar = overview.radar;
      if (overview.achievements) {
        state.achievements = new Set(overview.achievements.map((item) => item.achievement_id));
      }
      try {
        const favorites = await fetchJson(`/api/accounts/${state.account.account_id}/favorites`);
        state.favoriteIds = new Set((favorites.items || []).map((item) => item.favorite.question_id));
      } catch (_) {
        // ignore
      }
      const accountIndex = state.accounts.findIndex((item) => item.account_id === state.account.account_id);
      if (accountIndex >= 0) state.accounts[accountIndex] = state.account;
      renderAccountChip();
      renderModeTabs();
      renderRadar();
      renderTopics();
      renderCategories();
      renderReviewGrid();
      renderCampaign();
      renderCollection();
      renderProfile();
      if (state.accountOpen) renderAccountList();
      if (state.manageOpen) renderManageStats();
    } catch (error) {
      showToast(`账号数据加载失败：${error.message}`);
    }
  }

  async function loadAccounts() {
    try {
      const payload = await fetchJson("/api/accounts");
      state.accounts = payload.accounts || [];
      const saved = localStorage.getItem("buhuihua_active_account");
      state.account = state.accounts.find((item) => item.account_id === saved) || state.accounts[0] || null;
      if (state.account) {
        localStorage.setItem("buhuihua_active_account", state.account.account_id);
        await refreshAccount();
        await migrateLegacyRecords();
      }
    } catch (error) {
      showToast(`账号系统不可用：${error.message}`);
    }
  }

  async function migrateLegacyRecords() {
    if (!state.account || localStorage.getItem("buhuihua_legacy_migrated") === "1") return;
    const totalCorrect = Number(localStorage.getItem("buhuihua_total_correct") || localStorage.getItem("qingjian_total_correct") || 0) || 0;
    const achievements = readArray("buhuihua_achievements", "qingjian_achievements");
    const favorites = readArray("buhuihua_favorite_ids");
    const wrong = readArray("buhuihua_wrong_ids");
    const highCombo = Number(localStorage.getItem("buhuihua_high_combo") || 0) || 0;
    if (!totalCorrect && !achievements.length && !favorites.length && !wrong.length && !highCombo) {
      localStorage.setItem("buhuihua_legacy_migrated", "1");
      return;
    }
    try {
      await fetchJson(`/api/accounts/${state.account.account_id}/legacy`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          total_correct: totalCorrect,
          high_combo: highCombo,
          achievements,
          favorite_ids: favorites,
          wrong_ids: wrong,
        }),
      });
      localStorage.setItem("buhuihua_legacy_migrated", "1");
      await refreshAccount();
    } catch (_) {
      // 迁移失败不阻塞主流程。
    }
  }

  function renderAccountList() {
    const container = $("#account-list");
    if (!container) return;
    container.innerHTML = (state.accounts || []).map((account) => `
      <article class="account-row ${state.account && state.account.account_id === account.account_id ? "active" : ""}" data-account-id="${account.account_id}">
        <span class="account-row-avatar">${escapeHTML(account.avatar_emoji || "🧑‍🎓")}</span>
        <div class="account-row-copy">
          <strong>${escapeHTML(account.nickname)}</strong>
          <span>${escapeHTML(account.title || "初入史途")} · Lv.${account.level || 1} · 🪙 ${formatCount(account.coins || 0)}</span>
          <small>错题 ${account.wrong || 0} · 收藏 ${account.favorites || 0} · 笔记 ${account.notes || 0}${account.has_pin ? " · 已设 PIN" : ""}</small>
        </div>
        <div class="account-row-actions">
          <button class="secondary-btn small" type="button" data-account-action="switch">切换</button>
          <button class="text-btn" type="button" data-account-action="reset">重置</button>
          <button class="text-btn" type="button" data-account-action="delete">删除</button>
        </div>
      </article>
    `).join("");
  }

  function openAccount() {
    if (state.themeOpen) closeTheme();
    if (state.manageOpen) closeManage();
    state.accountOpen = true;
    const modal = $("#account-modal");
    if (modal) modal.hidden = false;
    document.body.classList.add("modal-open");
    renderAccountList();
    if ($("#account-nickname-input")) $("#account-nickname-input").value = "";
    if ($("#account-pin-input")) $("#account-pin-input").value = "";
  }

  function closeAccount() {
    state.accountOpen = false;
    const modal = $("#account-modal");
    if (modal) modal.hidden = true;
    if (!state.themeOpen && !state.manageOpen) document.body.classList.remove("modal-open");
  }

  async function createAccountFromModal() {
    const nickname = ($("#account-nickname-input")?.value || "").trim();
    const pin = ($("#account-pin-input")?.value || "").trim();
    if (!nickname) {
      showToast("请先填写昵称。");
      return;
    }
    try {
      const payload = await fetchJson("/api/accounts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nickname, avatar_emoji: state.accountCreateAvatar, pin: pin || null }),
      });
      const created = payload.account;
      state.accounts.unshift(created);
      state.account = created;
      localStorage.setItem("buhuihua_active_account", created.account_id);
      await refreshAccount();
      renderAccountList();
      showToast(`已切换到 ${created.nickname}。`);
    } catch (error) {
      showToast(`创建失败：${error.message}`);
    }
  }

  async function switchToAccount(accountId) {
    const account = state.accounts.find((item) => item.account_id === accountId);
    if (!account) return;
    let pin = "";
    if (account.has_pin) {
      pin = window.prompt(`请输入「${account.nickname}」的 PIN`, "") || "";
      if (pin === "") return;
    }
    try {
      if (account.has_pin) {
        const checked = await fetchJson(`/api/accounts/${accountId}/verify-pin`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ pin }),
        });
        if (!checked.ok) {
          showToast("PIN 不正确。");
          return;
        }
      }
      state.account = account;
      localStorage.setItem("buhuihua_active_account", accountId);
      await refreshAccount();
      renderAccountList();
      showToast(`已切换到 ${account.nickname}。`);
    } catch (error) {
      showToast(`切换失败：${error.message}`);
    }
  }

  async function exportAccountSave() {
    if (!state.account) return;
    try {
      const payload = await fetchJson(`/api/accounts/${state.account.account_id}/export`);
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const anchor = document.createElement("a");
      anchor.href = url;
      anchor.download = `buhuihua-${state.account.nickname}-save.json`;
      document.body.appendChild(anchor);
      anchor.click();
      anchor.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
      showToast("账号存档已导出。");
    } catch (error) {
      showToast(`导出失败：${error.message}`);
    }
  }

  async function importAccountSave(file) {
    if (!file) return;
    try {
      const payload = JSON.parse(await file.text());
      const result = await fetchJson("/api/accounts/import", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const imported = result.account;
      state.accounts.unshift(imported);
      state.account = imported;
      localStorage.setItem("buhuihua_active_account", imported.account_id);
      await refreshAccount();
      renderAccountList();
      showToast(`已导入并切换到 ${imported.nickname}。`);
    } catch (error) {
      showToast(`导入存档失败：${error.message}`);
    }
  }

  function setupAccount() {
    $("#account-btn")?.addEventListener("click", openAccount);
    $("#account-close")?.addEventListener("click", closeAccount);
    $("#account-done")?.addEventListener("click", closeAccount);
    $$("[data-close-account]").forEach((element) => element.addEventListener("click", closeAccount));
    $("#account-create-btn")?.addEventListener("click", createAccountFromModal);
    $("#account-avatar-picker")?.addEventListener("click", (event) => {
      const button = event.target.closest("[data-avatar]");
      if (!button) return;
      state.accountCreateAvatar = button.dataset.avatar;
      $$("#account-avatar-picker button").forEach((item) => item.classList.toggle("active", item === button));
    });
    $("#account-list")?.addEventListener("click", async (event) => {
      const button = event.target.closest("[data-account-action]");
      const row = event.target.closest("[data-account-id]");
      if (!button || !row) return;
      const accountId = row.dataset.accountId;
      const action = button.dataset.accountAction;
      if (action === "switch") {
        await switchToAccount(accountId);
      } else if (action === "reset") {
        if (!window.confirm("重置当前账号数据？题库、收藏、错题、笔记、闯关进度都会清空。")) return;
        try {
          await fetchJson(`/api/accounts/${accountId}/reset`, { method: "POST" });
          if (state.account && state.account.account_id === accountId) await refreshAccount();
          else await loadAccounts();
          renderAccountList();
          showToast("账号数据已重置。");
        } catch (error) {
          showToast(`重置失败：${error.message}`);
        }
      } else if (action === "delete") {
        if (!window.confirm("删除这个账号？该操作不可撤销。")) return;
        try {
          await fetchJson(`/api/accounts/${accountId}`, { method: "DELETE" });
          if (state.account && state.account.account_id === accountId) {
            localStorage.removeItem("buhuihua_active_account");
          }
          await loadAccounts();
          renderAccountList();
          showToast("账号已删除。");
        } catch (error) {
          showToast(`删除失败：${error.message}`);
        }
      }
    });
    $("#account-export-btn")?.addEventListener("click", exportAccountSave);
    $("#account-import-file")?.addEventListener("change", (event) => {
      importAccountSave(event.target.files && event.target.files[0]);
      event.target.value = "";
    });
    $("#account-legacy-btn")?.addEventListener("click", async () => {
      localStorage.removeItem("buhuihua_legacy_migrated");
      await migrateLegacyRecords();
      showToast("已尝试导入旧版本地战绩。");
    });
    $("#account-profile-btn")?.addEventListener("click", () => {
      closeAccount();
      openProfile();
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && state.accountOpen) closeAccount();
    });
  }

  function renderTopics() {
    const container = $("#topics-grid");
    if (!container) return;
    const topics = state.topics && state.topics.length ? state.topics : [];
    if (!topics.length) {
      container.innerHTML = `<p class="hint">专题准备中，请稍候。</p>`;
      return;
    }
    container.innerHTML = topics.map((topic) => `
      <button class="topic-card ${topic.available ? "" : "disabled"}" type="button" data-topic="${topic.id}" ${topic.available ? "" : "disabled"}>
        <span class="topic-icon">${topic.id === "three_kingdoms" ? "⚔" : topic.id === "tang" ? "🏯" : topic.id === "myth" ? "🌌" : topic.id === "world" ? "🗺" : topic.id === "screen" ? "🎬" : "🔎"}</span>
        <strong>${escapeHTML(topic.name)}</strong>
        <span>${escapeHTML(topic.desc)}</span>
        <em>${topic.available ? `${formatCount(topic.count)} 题` : "待题库导入"}</em>
      </button>
    `).join("");
  }

  function renderReviewGrid() {
    const container = $("#review-grid");
    if (!container || !state.overview) return;
    const overview = state.overview;
    const cards = [
      { id: "due", title: "今日待复习", count: overview.due_wrong || 0, desc: "按艾宾浩斯间隔到期的错题", icon: "⏰" },
      { id: "wrong", title: "错题本", count: overview.wrong_total || 0, desc: "答错自动收录，答对逐步晋级", icon: "📕" },
      { id: "favorite", title: "收藏夹", count: overview.favorites || 0, desc: "手动收藏的高价值题目", icon: "⭐" },
      { id: "notes", title: "我的历史笔记", count: overview.notes_count || 0, desc: "按题目记下的历史随笔", icon: "✍" },
      { id: "daily", title: "每日一榜", count: overview.daily_done ? 1 : 0, desc: "每日 15 题，完成颁发功名与双倍史币", icon: "📅" },
      { id: "type", title: "微题型专练", count: 6, desc: "文物图 / 时间轴 / 正史辟谣 / 三线索", icon: "🎯" },
    ];
    container.innerHTML = cards.map((card) => `
      <button class="review-card" type="button" data-review="${card.id}">
        <span class="review-icon">${card.icon}</span>
        <span class="review-copy"><strong>${escapeHTML(card.title)}</strong><small>${escapeHTML(card.desc)}</small></span>
        <span class="review-count">${card.id === "type" ? "6 类" : formatCount(card.count)}</span>
      </button>
    `).join("");
  }

  function renderCollection() {
    const container = $("#collection-body");
    if (!container || !state.overview) return;
    const overview = state.overview;
    if ($("#collection-coins")) $("#collection-coins").textContent = `🪙 ${formatCount(overview.account.coins || 0)}`;
    $$("[data-collection-tab]").forEach((button) => {
      button.classList.toggle("active", button.dataset.collectionTab === state.collectionTab);
    });
    if (state.collectionTab === "gallery") {
      const cards = overview.collection || [];
      const lockedTypes = ["人物卡", "文物卡", "典故卡", "影漫卡", "事件卡", "时代印章"];
      const unlocked = cards.map((card) => `
        <article class="gallery-card unlocked ${escapeHTML(card.card_type)}">
          <span class="gallery-icon">${card.card_type === "文物卡" ? "🏺" : card.card_type === "影漫卡" ? "🎬" : card.card_type === "人物卡" ? "🧙" : card.card_type === "典故卡" ? "📜" : "🏛"}</span>
          <div class="gallery-meta"><span>${escapeHTML(card.card_type)}</span><span>${escapeHTML(card.category || "")}</span></div>
          <h3>${escapeHTML(card.name)}</h3>
          <p>${escapeHTML(card.description || "")}</p>
          <small>${escapeHTML(card.source_ref || "")}</small>
        </article>
      `).join("");
      const locked = lockedTypes.map((type) => `
        <article class="gallery-card locked"><span class="gallery-icon">?</span><div class="gallery-meta"><span>${type}</span><span>未解锁</span></div><h3>？？？</h3><p>通关 / BOSS / 连击可掉落更多卡牌。</p></article>
      `).join("");
      container.innerHTML = `<div class="gallery-grid">${unlocked || ""}${locked}</div>`;
    } else if (state.collectionTab === "shop") {
      const items = overview.shop || [];
      container.innerHTML = `<div class="shop-grid">${items.map((item) => {
        const owned = (overview.collection || []).some((card) => card.card_id === item.id);
        return `
          <article class="shop-card ${owned ? "owned" : ""}">
            <span class="shop-icon">${item.type === "title" ? "🏷" : item.type === "frame" ? "🖼" : item.type === "badge" ? "🎖" : "🔖"}</span>
            <strong>${escapeHTML(item.name)}</strong>
            <p>${escapeHTML(item.desc)}</p>
            <span class="shop-cost">${owned ? "已拥有" : `🪙 ${item.cost}`}</span>
            <button class="secondary-btn" type="button" data-shop-item="${item.id}" ${owned ? "disabled" : ""}>${owned ? "已收入藏馆" : "兑换"}</button>
          </article>`;
      }).join("")}</div>`;
    } else {
      const unlockedIds = new Set((overview.achievements || []).map((item) => item.achievement_id));
      container.innerHTML = `<div class="achievement-grid">${ACHIEVEMENTS.map((item) => `
        <article class="achievement-card-item ${unlockedIds.has(item.id) ? "unlocked" : ""}">
          <span class="ach-icon">${item.icon}</span>
          <strong>${escapeHTML(item.name)}</strong>
          <p>${escapeHTML(item.desc)}</p>
          <small>${unlockedIds.has(item.id) ? "已解锁" : "未解锁"}</small>
        </article>
      `).join("")}</div>`;
    }
  }

  function renderProfile() {
    const container = $("#profile-body");
    if (!container || !state.overview) return;
    const account = state.overview.account;
    const radar = state.overview.radar;
    container.innerHTML = `
      <section class="profile-hero">
        <span class="profile-avatar">${escapeHTML(account.avatar_emoji || "🧑‍🎓")}</span>
        <div><h3>${escapeHTML(account.nickname)}</h3><p>${escapeHTML(account.title || "初入史途")} · Lv.${account.level || 1} · 🪙 ${formatCount(account.coins || 0)} · 连续登录 ${account.streak_days || 0} 天</p></div>
        <button class="secondary-btn" type="button" id="profile-account-btn">管理账号</button>
      </section>
      <section class="profile-radar">${$("#radar-chart") ? $("#radar-chart").innerHTML : ""}</section>
      <section class="profile-stats">
        <div><strong>${radar.total_attempts || 0}</strong><span>累计答题</span></div>
        <div><strong>${radar.total_correct || 0}</strong><span>累计答对</span></div>
        <div><strong>${state.overview.wrong_total || 0}</strong><span>错题本</span></div>
        <div><strong>${state.overview.favorites || 0}</strong><span>收藏夹</span></div>
        <div><strong>${state.overview.notes_count || 0}</strong><span>历史笔记</span></div>
      </section>
      <section class="profile-diagnosis"><h3>弱项诊断</h3><p>${escapeHTML(radar.diagnosis || "")}</p><div class="radar-bars">${$("#radar-bars") ? $("#radar-bars").innerHTML : ""}</div></section>
    `;
    $("#profile-account-btn")?.addEventListener("click", openAccount);
  }

  /* v2.0 大厅入口与新玩法 */
  function openProfile() {
    showScreen("profile");
    renderProfile();
  }

  function openCollection() {
    state.collectionTab = "gallery";
    showScreen("collection");
    renderCollection();
  }

  function openReview() {
    showScreen("review");
    renderReviewGrid();
    if ($("#review-board")) $("#review-board").innerHTML = "";
  }

  function openNotes() {
    showScreen("notes");
    loadNotes();
  }

  function openCampaign() {
    showScreen("campaign");
    renderCampaign();
  }

  function openDetective() {
    showScreen("detective");
    loadDetective();
  }

  function openTimeline() {
    state.timelineMode = "before-after";
    showScreen("timeline");
    $$("#timeline-tabs button").forEach((button) => button.classList.toggle("active", button.dataset.timelineMode === "before-after"));
    loadTimeline();
  }

  function openArcade() {
    showScreen("arcade");
    renderArcade();
  }

  function openHubMode(mode) {
    state.mode = mode;
    renderModeTabs();
    if (mode === "campaign") openCampaign();
    else if (mode === "detective") openDetective();
    else if (mode === "timeline") openTimeline();
    else if (mode === "arcade") openArcade();
    else if (mode === "review") openReview();
  }

  function campaignStars(chapterId, nodeId) {
    const item = (state.overview?.campaign || []).find((entry) => entry.chapter_id === chapterId && entry.node_id === nodeId);
    return item ? Number(item.stars || 0) : 0;
  }

  function campaignNodes() {
    const nodes = [];
    CAMPAIGN_CHAPTERS.forEach((chapter) => {
      ["s1", "s2", "s3", "boss"].forEach((kind) => nodes.push({ chapter, kind }));
    });
    return nodes;
  }

  function campaignNodeUnlocked(chapterId, nodeId) {
    const nodes = campaignNodes();
    const index = nodes.findIndex((node) => node.chapter.id === chapterId && node.kind === nodeId);
    if (index <= 0) return true;
    const previous = nodes[index - 1];
    return campaignStars(previous.chapter.id, previous.kind) >= 1;
  }

  function renderCampaign() {
    const container = $("#campaign-map");
    if (!container) return;
    if ($("#campaign-difficulty")) $("#campaign-difficulty").value = String(state.campaignDifficulty || 2);
    const unlockedNodes = campaignNodes().filter((node) => campaignNodeUnlocked(node.chapter.id, node.kind));
    const lit = (state.overview?.campaign || []).filter((item) => Number(item.stars || 0) > 0).length;
    if ($("#campaign-summary")) {
      $("#campaign-summary").textContent = `已点亮 ${lit} / 40 个节点 · 当前难度：${CAMPAIGN_DIFFICULTIES[state.campaignDifficulty]?.name || "爱好者"}。每章 3 小关 + 1 BOSS，三星需正确率 ≥90% 且未用提示。`;
    }
    container.innerHTML = CAMPAIGN_CHAPTERS.map((chapter) => {
      const nodes = ["s1", "s2", "s3", "boss"].map((kind) => {
        const unlocked = campaignNodeUnlocked(chapter.id, kind);
        const stars = campaignStars(chapter.id, kind);
        const isBoss = kind === "boss";
        const label = kind === "s1" ? "第一关" : kind === "s2" ? "第二关" : kind === "s3" ? "第三关" : "时代 BOSS";
        return `
          <button class="campaign-node ${isBoss ? "boss" : ""} ${unlocked ? "" : "locked"} ${stars ? "completed" : ""}" type="button"
            data-chapter="${chapter.id}" data-node="${kind}" ${unlocked ? "" : "disabled"}>
            <span class="node-dot">${isBoss ? "👑" : stars ? "★" : "·"}</span>
            <span class="node-copy"><strong>${label}</strong><small>${isBoss ? "10 题 · 综合" : "8 题 · 混合"}</small></span>
            <span class="node-stars">${"★".repeat(stars)}${"☆".repeat(3 - stars)}</span>
          </button>`;
      }).join("");
      return `
        <article class="campaign-chapter ${chapter.id === "神话史诗" ? "awaiting" : ""}">
          <div class="chapter-mark">${chapter.icon}</div>
          <div class="chapter-copy"><h3>${escapeHTML(chapter.name)}</h3><p>${escapeHTML(chapter.desc)}</p></div>
          <div class="chapter-nodes">${nodes}</div>
        </article>`;
    }).join("");
    if (!unlockedNodes.length) {
      container.insertAdjacentHTML("afterbegin", `<p class="hint">暂无可用节点。</p>`);
    }
  }

  async function startCampaignNode(chapterId, kind) {
    const chapter = CAMPAIGN_CHAPTERS.find((item) => item.id === chapterId);
    if (!chapter) return;
    if (!campaignNodeUnlocked(chapterId, kind)) {
      showToast("请先通关上一个节点。");
      return;
    }
    if (chapter.id === "神话史诗" && !(state.categories || []).some((item) => item.name === "神话与史诗传说" && item.count > 0)) {
      showToast("「神话与史诗传说」题库尚未导入，导入 1 万题新包后会自动解锁。");
      return;
    }
    const params = new URLSearchParams();
    params.set("limit", kind === "boss" ? "10" : "8");
    params.set("stage", String(CAMPAIGN_DIFFICULTIES[state.campaignDifficulty]?.stage || 2));
    params.set("q_type", "single_choice,fact_check,timeline_vs");
    if (chapter.era) params.set("era", chapter.era);
    if (chapter.category) params.set("category", chapter.category);
    try {
      const payload = await fetchJson(`/api/quiz/batch?${params.toString()}`);
      if (!payload.questions || !payload.questions.length) {
        showToast("这个节点暂时没有可用题目。");
        return;
      }
      beginQuizV2(payload.questions, {
        runMode: "campaign",
        label: `${chapter.name} · ${kind === "boss" ? "BOSS" : kind.toUpperCase()}`,
        config: { chapterId, kind, difficulty: state.campaignDifficulty },
        repeat: { type: "campaign", chapterId, kind },
      });
    } catch (error) {
      showToast(`闯关抽题失败：${error.message}`);
    }
  }

  async function awardAccount(coins, xp, reason) {
    if (!state.account || (!coins && !xp)) return;
    try {
      const result = await fetchJson(`/api/accounts/${state.account.account_id}/reward`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ coins, xp, reason }),
      });
      if (result.account) {
        state.account = result.account;
        if (state.overview) state.overview.account = result.account;
        renderAccountChip();
      }
    } catch (_) {
      // 奖励失败不打断当前玩法。
    }
  }

  async function loadDetective() {
    const board = $("#detective-board");
    if (board) board.innerHTML = `<p class="hint">正在从 31 万题库中挑选悬案…</p>`;
    try {
      const payload = await fetchJson("/api/modes/detective?count=5");
      state.detective = { cases: payload.cases || [], index: 0, clueIndex: 0, score: 0, answered: false, selected: null, finished: false };
      renderDetective();
    } catch (error) {
      if (board) board.innerHTML = `<p class="hint">侦探模式加载失败：${escapeHTML(error.message)}</p>`;
    }
  }

  function renderDetective() {
    const board = $("#detective-board");
    const detective = state.detective;
    if (!board || !detective) return;
    if ($("#detective-score")) $("#detective-score").textContent = `本局 ${detective.score || 0} 分`;
    if (!detective.cases.length) {
      board.innerHTML = `<p class="hint">暂无可用悬案。</p>`;
      return;
    }
    if (detective.finished) {
      board.innerHTML = `
        <div class="result-card panel compact-result">
          <p class="eyebrow">时空侦探 · 结案</p>
          <div class="result-seal">侦</div>
          <h1>${detective.score >= 1000 ? "神探" : detective.score >= 600 ? "捕快" : "学徒"}</h1>
          <p class="result-summary">本局共 5 桩悬案，得分 ${detective.score} 分。</p>
          <button class="primary-btn" type="button" id="detective-restart">再来五桩</button>
        </div>`;
      $("#detective-restart")?.addEventListener("click", loadDetective);
      return;
    }
    const current = detective.cases[detective.index];
    const clues = (current.clues || []).slice(0, detective.clueIndex + 1);
    const optionIndices = detective.clueIndex >= 3 && current.final_options ? current.final_options : (current.options || []).map((_, index) => index);
    const correctIndex = Number(current.answer);
    const answered = detective.answered;
    const answerText = (current.options || [])[correctIndex] || "";
    board.innerHTML = `
      <div class="detective-progress">悬案 ${detective.index + 1} / ${detective.cases.length} · 当前线索 ${Math.min(detective.clueIndex + 1, 4)} / 4</div>
      <article class="detective-case">
        <div class="detective-case-head"><span class="tag">${escapeHTML(current.era || "")}</span><span class="tag tag-subtle">${escapeHTML(current.category_l1 || "")}</span></div>
        <h3>${escapeHTML(current.question || "")}</h3>
        <div class="detective-clues">${clues.map((clue, index) => `<p class="detective-clue"><span>${index + 1}</span>${escapeHTML(clue)}</p>`).join("")}</div>
        ${detective.lastWrong ? `<p class="detective-wrong">${escapeHTML(detective.lastWrong)}</p>` : ""}
        <div class="detective-options ${optionIndices.length === 2 ? "two" : ""}">
          ${optionIndices.map((index) => `
            <button class="detective-option ${answered && index === correctIndex ? "correct" : ""} ${detective.selected === index && index !== correctIndex ? "wrong" : ""}" type="button" data-detective-option="${index}" ${answered ? "disabled" : ""}>
              <span>${String.fromCharCode(65 + optionIndices.indexOf(index))}</span>${escapeHTML((current.options || [])[index] || "")}
            </button>`).join("")}
        </div>
        ${answered ? `
          <div class="detective-reveal">
            <strong>${detective.correct ? `猜中！+${current.scores[Math.min(detective.clueIndex, 3)]} 分` : `答案：${escapeHTML(answerText)}`}</strong>
            <p>${escapeHTML(current.explanation || "")}</p>
            <button class="primary-btn" type="button" id="detective-next">${detective.index + 1 >= detective.cases.length ? "结案" : "下一桩悬案"}</button>
          </div>` : `
          <div class="detective-actions">
            ${detective.clueIndex < 3 ? `<button class="secondary-btn" type="button" id="detective-clue-next">再看一条线索</button>` : ""}
            <span class="hint">当前猜中可得 ${current.scores[Math.min(detective.clueIndex, 3)]} 分</span>
          </div>`}
      </article>`;
    board.querySelectorAll("[data-detective-option]").forEach((button) => {
      button.addEventListener("click", () => answerDetective(Number(button.dataset.detectiveOption)));
    });
    $("#detective-clue-next")?.addEventListener("click", () => {
      detective.clueIndex = Math.min(3, detective.clueIndex + 1);
      detective.lastWrong = "";
      renderDetective();
    });
    $("#detective-next")?.addEventListener("click", () => {
      if (detective.index + 1 >= detective.cases.length) {
        detective.finished = true;
        renderDetective();
        const reward = Math.max(20, Math.floor(detective.score / 10));
        awardAccount(reward, 30, "时空侦探");
      } else {
        detective.index += 1;
        detective.clueIndex = 0;
        detective.answered = false;
        detective.selected = null;
        detective.lastWrong = "";
        renderDetective();
      }
    });
  }

  function answerDetective(index) {
    const detective = state.detective;
    if (!detective || detective.answered) return;
    const current = detective.cases[detective.index];
    const correct = index === Number(current.answer);
    detective.selected = index;
    if (correct) {
      const score = current.scores[Math.min(detective.clueIndex, 3)] || 0;
      detective.score += score;
      detective.answered = true;
      detective.correct = true;
      detective.lastWrong = "";
    } else if (detective.clueIndex < 3) {
      detective.lastWrong = `猜错了，再给你一条线索（当前 ${detective.clueIndex + 1} / 4）。`;
      detective.clueIndex += 1;
    } else {
      detective.answered = true;
      detective.correct = false;
      detective.lastWrong = "";
    }
    renderDetective();
  }

  async function loadTimeline() {
    const board = $("#timeline-board");
    if (board) board.innerHTML = `<p class="hint">正在铺开时间轴…</p>`;
    try {
      if (state.timelineMode === "ordering") {
        const payload = await fetchJson("/api/modes/timeline/ordering?count=6&size=5");
        state.ordering = { rounds: payload.rounds || [], index: 0, order: [], selected: null, submitted: false, score: 0 };
        if (state.ordering.rounds[0]) state.ordering.order = state.ordering.rounds[0].events.map((event) => event.id);
        renderTimeline();
      } else {
        const payload = await fetchJson("/api/modes/timeline/before-after?count=10");
        state.timeline = { rounds: payload.rounds || [], index: 0, score: 0, answered: false, selected: null };
        renderTimeline();
      }
    } catch (error) {
      if (board) board.innerHTML = `<p class="hint">时间线加载失败：${escapeHTML(error.message)}</p>`;
    }
  }

  function renderTimeline() {
    const board = $("#timeline-board");
    if (!board) return;
    if (state.timelineMode === "ordering") {
      const game = state.ordering;
      if (!game || !game.rounds.length) {
        board.innerHTML = `<p class="hint">暂无排序题。</p>`;
        return;
      }
      const round = game.rounds[game.index];
      const events = round.events || [];
      const byId = Object.fromEntries(events.map((event) => [event.id, event]));
      const isCorrectOrder = game.submitted && game.order.every((id, index) => id === round.correct_order[index]);
      board.innerHTML = `
        <div class="timeline-progress">第 ${game.index + 1} / ${game.rounds.length} 轮 · 当前得分 ${game.score}</div>
        <p class="timeline-tip">点击两张卡交换位置，再提交顺序。</p>
        <div class="ordering-cards">
          ${game.order.map((id, index) => {
            const event = byId[id];
            const correctPosition = round.correct_order[index] === id;
            return `<button class="ordering-card ${game.selected === id ? "selected" : ""} ${game.submitted ? (correctPosition ? "correct" : "wrong") : ""}" type="button" data-order-id="${id}">
              <span class="order-index">${index + 1}</span>
              <strong>${escapeHTML(event.name)}</strong>
              <small>${game.submitted ? `${event.year} · ${escapeHTML(event.note || "")}` : escapeHTML(event.era || "")}</small>
            </button>`;
          }).join("")}
        </div>
        ${game.submitted ? `<p class="timeline-feedback ${isCorrectOrder ? "good" : "bad"}">${isCorrectOrder ? "顺序完全正确！" : `正确顺序：${escapeHTML(round.explanation || "")}`}</p>` : `<button class="primary-btn" type="button" id="ordering-submit">提交顺序</button>`}
        ${game.submitted ? `<button class="primary-btn" type="button" id="ordering-next">${game.index + 1 >= game.rounds.length ? "完成挑战" : "下一轮"}</button>` : ""}
      `;
      board.querySelectorAll("[data-order-id]").forEach((card) => {
        card.addEventListener("click", () => {
          if (game.submitted) return;
          const id = card.dataset.orderId;
          if (!game.selected) {
            game.selected = id;
          } else if (game.selected === id) {
            game.selected = null;
          } else {
            const first = game.order.indexOf(game.selected);
            const second = game.order.indexOf(id);
            [game.order[first], game.order[second]] = [game.order[second], game.order[first]];
            game.selected = null;
          }
          renderTimeline();
        });
      });
      $("#ordering-submit")?.addEventListener("click", () => {
        const ids = game.order;
        const correct = ids.every((id, index) => id === round.correct_order[index]);
        if (correct) game.score += Math.max(60, 140 - game.index * 10);
        game.submitted = true;
        renderTimeline();
      });
      $("#ordering-next")?.addEventListener("click", async () => {
        if (game.index + 1 >= game.rounds.length) {
          await awardAccount(40, 40, "时间线排序");
          board.innerHTML = `<div class="result-card panel compact-result"><p class="eyebrow">时间线 · 时代排排看</p><div class="result-seal">序</div><h1>${game.score >= 500 ? "时间线大师" : "时间旅人"}</h1><p class="result-summary">本轮得分 ${game.score} 分。</p><button class="primary-btn" type="button" id="timeline-restart">再来一次</button></div>`;
          $("#timeline-restart")?.addEventListener("click", loadTimeline);
          return;
        }
        game.index += 1;
        game.order = game.rounds[game.index].events.map((event) => event.id);
        game.selected = null;
        game.submitted = false;
        renderTimeline();
      });
      return;
    }
    const game = state.timeline;
    if (!game || !game.rounds.length) {
      board.innerHTML = `<p class="hint">暂无时间线题。</p>`;
      return;
    }
    const round = game.rounds[game.index];
    const correct = game.answered ? game.selected === round.correct : null;
    board.innerHTML = `
      <div class="timeline-progress">第 ${game.index + 1} / ${game.rounds.length} 轮 · 当前得分 ${game.score}</div>
      <div class="timeline-two-cards">
        <div class="timeline-event base"><span>基准事件</span><strong>${escapeHTML(round.base)}</strong></div>
        <div class="timeline-arrow">VS</div>
        <div class="timeline-event challenge ${game.answered ? (correct ? "correct" : "wrong") : ""}"><span>挑战事件</span><strong>${escapeHTML(round.challenge)}</strong></div>
      </div>
      <p class="timeline-question">挑战事件发生在基准事件的「之前」还是「之后」？</p>
      <div class="timeline-buttons">
        <button class="primary-btn" type="button" data-before-after="before" ${game.answered ? "disabled" : ""}>之前</button>
        <button class="primary-btn" type="button" data-before-after="after" ${game.answered ? "disabled" : ""}>之后</button>
      </div>
      ${game.answered ? `<div class="timeline-reveal"><strong>${correct ? "答对了！" : `正确答案：${round.correct === "before" ? "之前" : "之后"}`}</strong><p>${escapeHTML(round.explanation || "")}</p><button class="primary-btn" type="button" id="timeline-next">${game.index + 1 >= game.rounds.length ? "完成挑战" : "下一题"}</button></div>` : ""}
    `;
    board.querySelectorAll("[data-before-after]").forEach((button) => {
      button.addEventListener("click", () => {
        if (game.answered) return;
        game.selected = button.dataset.beforeAfter;
        game.answered = true;
        if (game.selected === round.correct) game.score += 100;
        renderTimeline();
      });
    });
    $("#timeline-next")?.addEventListener("click", async () => {
      if (game.index + 1 >= game.rounds.length) {
        await awardAccount(Math.max(20, Math.floor(game.score / 20)), 30, "时间线");
        board.innerHTML = `<div class="result-card panel compact-result"><p class="eyebrow">时间线 · 之前之后</p><div class="result-seal">时</div><h1>${game.score >= 800 ? "时间线大师" : "时间旅人"}</h1><p class="result-summary">本轮得分 ${game.score} 分。</p><button class="primary-btn" type="button" id="timeline-restart">再来一次</button></div>`;
        $("#timeline-restart")?.addEventListener("click", loadTimeline);
        return;
      }
      game.index += 1;
      game.answered = false;
      game.selected = null;
      renderTimeline();
    });
  }

  function renderArcade() {
    const grid = $("#arcade-grid");
    const stage = $("#arcade-stage");
    if (stage) stage.innerHTML = "";
    if (!grid) return;
    grid.hidden = false;
    const cards = [
      { id: "sprint", icon: "⚡", name: "60 秒闪电战", desc: "答对 +2 秒，连击倍率递增", tag: "限时" },
      { id: "matching", icon: "🔗", name: "史海连线", desc: "人物 / 作品 / 事件 ↔ 典故 / 作者 / 朝代", tag: "配对" },
      { id: "map", icon: "🗺", name: "历史地标点图", desc: "离线 SVG 世界地图，点击坐标按距离评分", tag: "地理" },
      { id: "survival", icon: "🔥", name: "三命生存挑战", desc: "3 颗红心，答错扣心，冲击最高连斩", tag: "生存" },
    ];
    grid.innerHTML = cards.map((card) => `
      <button class="arcade-card" type="button" data-arcade="${card.id}">
        <span class="arcade-icon">${card.icon}</span>
        <span class="arcade-tag">${card.tag}</span>
        <strong>${card.name}</strong>
        <p>${card.desc}</p>
      </button>`).join("");
  }

  async function openMatching() {
    const grid = $("#arcade-grid");
    const stage = $("#arcade-stage");
    if (grid) grid.hidden = true;
    if (stage) stage.innerHTML = `<p class="hint">正在抽取 4 组人物、作品与事件…</p>`;
    try {
      const payload = await fetchJson("/api/modes/matching");
      const pairs = payload.pairs || [];
      if (pairs.length < 2) {
        if (stage) stage.innerHTML = `<p class="hint">题库暂时没有足够的连线素材。</p>`;
        return;
      }
      const right = [...pairs].sort(() => Math.random() - 0.5);
      state.matching = {
        pairs,
        right,
        selectedLeft: null,
        matched: new Set(),
        wrong: new Set(),
        score: 0,
        completed: false,
        round: 1,
      };
      renderMatching();
    } catch (error) {
      if (stage) stage.innerHTML = `<p class="hint">连线加载失败：${escapeHTML(error.message)}</p>`;
    }
  }

  function renderMatching() {
    const stage = $("#arcade-stage");
    const game = state.matching;
    if (!stage || !game) return;
    const pairs = game.pairs;
    const left = pairs;
    const right = game.right;
    const complete = game.matched.size >= pairs.length;
    stage.innerHTML = `
      <div class="arcade-subhead">
        <button class="secondary-btn" type="button" id="arcade-matching-back">← 街机合集</button>
        <strong>史海连线 · 第 ${game.round} 轮</strong>
        <span class="subpage-score">本局 ${game.score} 分</span>
      </div>
      <p class="hint">先点左侧人物 / 作品 / 事件，再点右侧典故 / 作者 / 朝代完成连线；连错会记入错题。</p>
      <div class="matching-game" id="matching-game">
        <svg id="matching-lines" class="matching-lines" aria-hidden="true"></svg>
        <div class="matching-column left">
          ${left.map((pair) => `
            <button class="match-card left ${game.selectedLeft === pair.id ? "selected" : ""} ${game.matched.has(pair.id) ? "matched" : ""}" type="button" data-match-left="${pair.id}">
              <span class="match-letter">${escapeHTML(dimensionMeta(pair.category_l1 || "").badge)}</span>
              <span>${escapeHTML(pair.left)}</span>
            </button>`).join("")}
        </div>
        <div class="matching-column right">
          ${right.map((pair) => `
            <button class="match-card right ${game.matched.has(pair.id) ? "matched" : ""}" type="button" data-match-right="${pair.id}">
              <span>${escapeHTML(pair.right)}</span>
              <span class="match-letter">${game.matched.has(pair.id) ? "✓" : "?"}</span>
            </button>`).join("")}
        </div>
      </div>
      <div class="arcade-actions">
        <span class="subpage-score">${complete ? "全部配对成功！" : `已配对 ${game.matched.size} / ${pairs.length}`}</span>
        ${complete ? `<button class="primary-btn" type="button" id="matching-next-round">再来一轮</button>` : ""}
      </div>`;
    $("#arcade-matching-back")?.addEventListener("click", () => {
      if (game.matched.size && game.matched.size < pairs.length) {
        // 离开时保留记录但不阻断。
      }
      openArcade();
    });
    stage.querySelectorAll("[data-match-left]").forEach((button) => {
      button.addEventListener("click", () => {
        if (game.matched.has(button.dataset.matchLeft)) return;
        game.selectedLeft = button.dataset.matchLeft;
        renderMatching();
      });
    });
    stage.querySelectorAll("[data-match-right]").forEach((button) => {
      button.addEventListener("click", async () => {
        if (!game.selectedLeft || game.matched.has(button.dataset.matchRight) || game.matched.has(game.selectedLeft)) return;
        const rightId = button.dataset.matchRight;
        const leftId = game.selectedLeft;
        if (rightId === leftId) {
          game.matched.add(rightId);
          game.score += 100;
          game.selectedLeft = null;
          if (game.matched.size >= pairs.length) {
            game.completed = true;
            await awardAccount(30, 30, "史海连线");
          }
        } else {
          game.wrong.add(leftId);
          game.selectedLeft = null;
          const pair = pairs.find((item) => item.id === leftId);
          if (pair) {
            await fetchJson(`/api/accounts/${state.account.account_id}/wrong`, {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ question_id: pair.id, category_l1: pair.category_l1, dynasty: pair.era, q_type: "" }),
            }).catch(() => {});
          }
          showToast("没有配上，已经记入错题。");
        }
        renderMatching();
      });
    });
    $("#matching-next-round")?.addEventListener("click", openMatching);
    window.setTimeout(drawMatchingLines, 30);
  }

  function drawMatchingLines() {
    const container = $("#matching-game");
    const svg = $("#matching-lines");
    const game = state.matching;
    if (!container || !svg || !game) return;
    const rect = container.getBoundingClientRect();
    svg.setAttribute("viewBox", `0 0 ${rect.width} ${rect.height}`);
    svg.innerHTML = "";
    const leftCenters = {};
    const rightCenters = {};
    container.querySelectorAll("[data-match-left]").forEach((button) => {
      const bounds = button.getBoundingClientRect();
      leftCenters[button.dataset.matchLeft] = { x: bounds.right - rect.left, y: bounds.top - rect.top + bounds.height / 2 };
    });
    container.querySelectorAll("[data-match-right]").forEach((button) => {
      const bounds = button.getBoundingClientRect();
      rightCenters[button.dataset.matchRight] = { x: bounds.left - rect.left, y: bounds.top - rect.top + bounds.height / 2 };
    });
    game.matched.forEach((id) => {
      if (!leftCenters[id] || !rightCenters[id]) return;
      const line = document.createElementNS("http://www.w3.org/2000/svg", "line");
      line.setAttribute("x1", leftCenters[id].x);
      line.setAttribute("y1", leftCenters[id].y);
      line.setAttribute("x2", rightCenters[id].x);
      line.setAttribute("y2", rightCenters[id].y);
      line.setAttribute("stroke", "var(--accent)");
      line.setAttribute("stroke-width", "3");
      line.setAttribute("stroke-linecap", "round");
      line.setAttribute("opacity", ".7");
      svg.appendChild(line);
    });
  }

  async function openMapGame() {
    const grid = $("#arcade-grid");
    const stage = $("#arcade-stage");
    if (grid) grid.hidden = true;
    if (stage) stage.innerHTML = `<p class="hint">正在展开离线世界地图…</p>`;
    try {
      const payload = await fetchJson("/api/modes/map");
      const landmarks = payload.landmarks || [];
      if (!landmarks.length) return;
      state.mapGame = { landmarks, round: 0, total: 10, score: 0, target: null, clicked: null, answered: false, distance: 0, lastScore: 0 };
      pickMapTarget();
      renderMapGame();
    } catch (error) {
      if (stage) stage.innerHTML = `<p class="hint">地图加载失败：${escapeHTML(error.message)}</p>`;
    }
  }

  function pickMapTarget() {
    const game = state.mapGame;
    if (!game) return;
    const remaining = game.landmarks.filter((item) => item.id !== game.lastTargetId);
    game.target = remaining[Math.floor(Math.random() * remaining.length)] || game.landmarks[0];
    game.lastTargetId = game.target.id;
    game.answered = false;
    game.clicked = null;
    game.distance = 0;
    game.lastScore = 0;
  }

  function renderMapGame() {
    const stage = $("#arcade-stage");
    const game = state.mapGame;
    if (!stage || !game || !game.target) return;
    stage.innerHTML = `
      <div class="arcade-subhead">
        <button class="secondary-btn" type="button" id="arcade-map-back">← 街机合集</button>
        <strong>历史地标点图 · 第 ${game.round + 1} / ${game.total} 题</strong>
        <span class="subpage-score">本局 ${game.score} 分</span>
      </div>
      <p class="map-prompt">请在地图上点击：<strong>${escapeHTML(game.target.name)}</strong> <span>(${escapeHTML(game.target.era || "")})</span></p>
      <div class="map-board" id="map-board">
        <img src="/world-map.svg" alt="世界文明离线地图" draggable="false">
        <div class="map-marker target" id="map-target-marker" hidden></div>
        <div class="map-marker click" id="map-click-marker" hidden></div>
      </div>
      ${game.answered ? `<div class="map-feedback"><strong>距离偏差 ${Math.round(game.distance)} · 本题 ${game.lastScore} 分</strong><p>${escapeHTML(game.target.fact || "")}</p><p class="hint">${escapeHTML(game.target.note || "")}</p><button class="primary-btn" type="button" id="map-next">${game.round + 1 >= game.total ? "完成地图挑战" : "下一题"}</button></div>` : `<p class="hint">点击地图任意位置作答；圆点越接近真实坐标得分越高。</p>`}
    `;
    const board = $("#map-board");
    const targetMarker = $("#map-target-marker");
    const clickMarker = $("#map-click-marker");
    if (targetMarker && game.answered) {
      targetMarker.hidden = false;
      targetMarker.style.left = `${(game.target.x / 1000) * 100}%`;
      targetMarker.style.top = `${(game.target.y / 600) * 100}%`;
    }
    if (clickMarker && game.clicked) {
      clickMarker.hidden = false;
      clickMarker.style.left = `${(game.clicked.x / 1000) * 100}%`;
      clickMarker.style.top = `${(game.clicked.y / 600) * 100}%`;
    }
    board?.addEventListener("click", (event) => {
      if (game.answered) return;
      const rect = board.getBoundingClientRect();
      const x = Math.max(0, Math.min(1000, ((event.clientX - rect.left) / rect.width) * 1000));
      const y = Math.max(0, Math.min(600, ((event.clientY - rect.top) / rect.height) * 600));
      const distance = Math.hypot(x - game.target.x, y - game.target.y);
      game.distance = distance;
      game.lastScore = Math.max(0, Math.round(100 - distance / 4));
      game.score += game.lastScore;
      game.clicked = { x, y };
      game.answered = true;
      renderMapGame();
    });
    $("#arcade-map-back")?.addEventListener("click", openArcade);
    $("#map-next")?.addEventListener("click", async () => {
      if (game.round + 1 >= game.total) {
        await awardAccount(Math.max(20, Math.floor(game.score / 10)), 40, "历史地标点图");
        stage.innerHTML = `<div class="result-card panel compact-result"><p class="eyebrow">历史地标点图</p><div class="result-seal">图</div><h1>${game.score >= 750 ? "地理大师" : game.score >= 500 ? "行旅者" : "初行者"}</h1><p class="result-summary">本轮得分 ${game.score} 分。</p><button class="primary-btn" type="button" id="map-restart">再来一轮</button></div>`;
        $("#map-restart")?.addEventListener("click", openMapGame);
        return;
      }
      game.round += 1;
      pickMapTarget();
      renderMapGame();
    });
  }

  function openReviewTypeBoard() {
    const board = $("#review-board");
    if (!board) return;
    const types = Object.entries(TYPE_LABELS);
    board.innerHTML = `
      <div class="review-type-panel">
        <h3>选择题型开始专练</h3>
        <div class="review-type-grid">
          ${types.map(([key, label]) => `<button class="review-type-btn" type="button" data-review-type="${key}"><strong>${escapeHTML(label)}</strong><small>${escapeHTML(key)}</small></button>`).join("")}
        </div>
      </div>`;
  }

  async function startReviewWrong(dueOnly) {
    try {
      const payload = await fetchJson(`/api/accounts/${state.account.account_id}/wrong?due_only=${dueOnly ? "true" : "false"}`);
      const questions = (payload.items || []).map((item) => item.question).filter(Boolean);
      if (!questions.length) {
        showToast(dueOnly ? "今日没有到期错题，太棒了！" : "错题本还是空的。");
        return;
      }
      beginQuizV2(questions.slice(0, 20), {
        runMode: "review",
        label: dueOnly ? "今日错题复习" : "错题本重练",
        config: { reviewType: dueOnly ? "due" : "wrong" },
        repeat: { type: "review", reviewType: "wrong", dueOnly },
      });
    } catch (error) {
      showToast(`读取错题失败：${error.message}`);
    }
  }

  async function startReviewFavorites() {
    try {
      const payload = await fetchJson(`/api/accounts/${state.account.account_id}/favorites`);
      const questions = (payload.items || []).map((item) => item.question).filter(Boolean);
      if (!questions.length) {
        showToast("收藏夹还是空的，答题时点 ☆ 收藏。");
        return;
      }
      beginQuizV2(questions.slice(0, 20), {
        runMode: "review",
        label: "收藏夹复习",
        config: { reviewType: "favorite" },
        repeat: { type: "review", reviewType: "favorite" },
      });
    } catch (error) {
      showToast(`读取收藏失败：${error.message}`);
    }
  }

  async function startReviewType(qType) {
    try {
      const params = new URLSearchParams({ limit: "10", q_type: qType });
      const payload = await fetchJson(`/api/quiz/batch?${params.toString()}`);
      if (!payload.questions || !payload.questions.length) {
        showToast("这个题型暂时没有题目。");
        return;
      }
      beginQuizV2(payload.questions, {
        runMode: "review",
        label: `题型专练 · ${TYPE_LABELS[qType] || qType}`,
        config: { reviewType: "type", qType },
        repeat: { type: "review", reviewType: "type", qType },
      });
    } catch (error) {
      showToast(`专练抽题失败：${error.message}`);
    }
  }

  async function loadNotes() {
    const list = $("#notes-list");
    if (list) list.innerHTML = `<p class="hint">正在读取历史笔记…</p>`;
    try {
      const keyword = ($("#notes-search")?.value || "").trim();
      const payload = await fetchJson(`/api/accounts/${state.account.account_id}/notes?q=${encodeURIComponent(keyword)}`);
      state.notes = payload.items || [];
      renderNotes();
    } catch (error) {
      if (list) list.innerHTML = `<p class="hint">笔记加载失败：${escapeHTML(error.message)}</p>`;
    }
  }

  function renderNotes() {
    const list = $("#notes-list");
    if (!list) return;
    if (!state.notes.length) {
      list.innerHTML = `<p class="hint">还没有笔记。答题时在解析区写下第一条历史随笔吧。</p>`;
      return;
    }
    list.innerHTML = state.notes.map((item) => {
      const note = item.note;
      const question = item.question;
      return `
        <article class="note-card" data-note-id="${note.id}">
          <div class="note-head"><span>${escapeHTML(note.updated_at ? note.updated_at.slice(0, 10) : "")}</span><span>${escapeHTML(question?.category_l1 || "历史笔记")}</span></div>
          <p class="note-question">${escapeHTML(question?.question || note.question_id)}</p>
          <p class="note-content">${escapeHTML(note.content)}</p>
          <div class="note-actions">
            <button class="secondary-btn small" type="button" data-note-action="edit" data-note-id="${note.id}">编辑</button>
            <button class="text-btn" type="button" data-note-action="delete" data-note-id="${note.id}">删除</button>
          </div>
        </article>`;
    }).join("");
  }

  function beginQuizV2(questions, options = {}) {
    stopTimer();
    stopAutoNext();
    state.questions = questions;
    state.index = 0;
    state.current = null;
    state.runMode = options.runMode || "quick";
    state.runLabel = options.label || "";
    state.runConfig = options.config || {};
    state.runCategory = state.category;
    state.runStage = state.stage;
    state.runPractice = options.runPractice || "";
    state.runPracticeType = options.runPracticeType || "";
    state.lastRun = options.repeat || null;
    state.batchSize = questions.length;
    state.correct = 0;
    state.wrong = 0;
    state.score = 0;
    state.streak = 0;
    state.maxStreak = 0;
    state.hearts = options.hearts ?? 3;
    state.elapsed = 0;
    state.timeLeft = options.timeLeft ?? 0;
    state.answered = false;
    state.answeredCount = 0;
    state.selected = null;
    state.pendingFinish = false;
    state.reportedFor = null;
    state.hintsUsed = 0;
    state.propUsed = { fifty: false, hint: false, skip: false };
    state.fiftyRemoved = [];
    state.campaign = options.config && options.config.chapterId
      ? { chapterId: options.config.chapterId, kind: options.config.kind, difficulty: options.config.difficulty }
      : null;
    state.dailyDate = options.config && options.config.date ? options.config.date : "";
    state.reviewType = options.config && options.config.reviewType ? options.config.reviewType : "";
    showScreen("quiz");
    renderQuestionV2();
    startTimer();
    updateSideV2();
  }

  async function startQuickQuiz() {
    try {
      const params = new URLSearchParams({ limit: "10", stage: "2" });
      if (state.category) params.set("category", state.category);
      const payload = await fetchJson(`/api/quiz/batch?${params.toString()}`);
      if (!payload.questions || !payload.questions.length) {
        showToast("这个维度暂时没有题目。");
        return;
      }
      beginQuizV2(payload.questions, {
        runMode: "quick",
        label: "维度快练 · " + (state.category || "全部维度"),
        repeat: { type: "quick", category: state.category },
      });
    } catch (error) {
      showToast(`快速练题失败：${error.message}`);
    }
  }

  async function startTopicQuiz(topicId) {
    try {
      const payload = await fetchJson(`/api/quiz/topic?topic=${encodeURIComponent(topicId)}&limit=10`);
      if (!payload.questions || !payload.questions.length) {
        showToast("这个专题暂时没有题目。");
        return;
      }
      beginQuizV2(payload.questions, {
        runMode: "quick",
        label: "专题 · " + (payload.topic?.name || topicId),
        repeat: { type: "topic", topicId },
      });
    } catch (error) {
      showToast(`专题抽题失败：${error.message}`);
    }
  }

  async function startSprintV2() {
    try {
      const params = new URLSearchParams({ limit: "50" });
      if (state.category) params.set("category", state.category);
      const payload = await fetchJson(`/api/quiz/batch?${params.toString()}`);
      if (!payload.questions || !payload.questions.length) return;
      beginQuizV2(payload.questions, {
        runMode: "sprint",
        label: "60 秒闪电战",
        timeLeft: 60,
        repeat: { type: "sprint" },
      });
    } catch (error) {
      showToast(`闪电战抽题失败：${error.message}`);
    }
  }

  async function startSurvivalV2() {
    try {
      const params = new URLSearchParams({ limit: "50" });
      if (state.category) params.set("category", state.category);
      const payload = await fetchJson(`/api/quiz/batch?${params.toString()}`);
      if (!payload.questions || !payload.questions.length) return;
      beginQuizV2(payload.questions, {
        runMode: "survival",
        label: "三命生存挑战",
        hearts: 3,
        repeat: { type: "survival" },
      });
    } catch (error) {
      showToast(`生存挑战抽题失败：${error.message}`);
    }
  }

  async function startDailyV2() {
    try {
      const date = new Date();
      const day = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
      const payload = await fetchJson(`/api/daily?date=${encodeURIComponent(day)}`);
      if (!payload.questions || !payload.questions.length) return;
      beginQuizV2(payload.questions, {
        runMode: "daily",
        label: "每日一榜",
        config: { date: day },
        repeat: { type: "daily" },
      });
    } catch (error) {
      showToast(`每日一榜抽题失败：${error.message}`);
    }
  }

  function currentRunLabel() {
    if (state.runLabel) return state.runLabel;
    if (state.runMode === "campaign") return "时空行者";
    if (state.runMode === "sprint") return "60 秒闪电战";
    if (state.runMode === "survival") return "三命生存挑战";
    if (state.runMode === "daily") return "每日一榜";
    if (state.runMode === "review") return "智能复盘";
    return "维度快练";
  }

  function updateSideV2() {
    const total = state.batchSize || state.questions.length || 0;
    if ($("#quiz-mode-label")) $("#quiz-mode-label").textContent = currentRunLabel();
    if ($("#quiz-progress-text")) {
      if (state.runMode === "sprint" || state.runMode === "survival") {
        $("#quiz-progress-text").textContent = `第 ${Math.min(state.index + 1, state.questions.length || 1)} 题`;
      } else if (total) {
        $("#quiz-progress-text").textContent = `第 ${Math.min(state.index + 1, total)} / ${total} 题`;
      } else {
        $("#quiz-progress-text").textContent = "第 1 题";
      }
    }
    if ($("#quiz-progress-bar")) {
      $("#quiz-progress-bar").style.width = `${total ? Math.min(1, state.answeredCount / total) * 100 : 0}%`;
    }
    if ($("#quiz-score-text")) $("#quiz-score-text").textContent = `${state.score} 分`;
    if ($("#quiz-combo")) $("#quiz-combo").textContent = `🔥 ×${Math.max(1, state.streak || 1)}`;
    if ($("#quiz-coins")) $("#quiz-coins").textContent = `🪙 ${formatCount(state.account?.coins || 0)}`;
    if ($("#side-score")) $("#side-score").textContent = String(state.score);
    if ($("#side-streak")) $("#side-streak").textContent = String(state.streak);
    if ($("#side-answered")) $("#side-answered").textContent = total ? `${state.answeredCount} / ${total}` : String(state.answeredCount);
    if ($("#side-high-combo")) $("#side-high-combo").textContent = String(state.highCombo || 0);
    if ($("#quiz-hearts")) {
      const heartText = state.runMode === "survival"
        ? "❤️".repeat(Math.max(0, state.hearts)) + "🖤".repeat(Math.max(0, 3 - state.hearts))
        : "❤️∞";
      $("#quiz-hearts").textContent = heartText;
    }
    if ($("#combo-badge")) {
      if (state.streak >= 2) {
        $("#combo-badge").hidden = false;
        $("#combo-badge").textContent = `连击 ×${state.streak}`;
      } else {
        $("#combo-badge").hidden = true;
      }
    }
    updateTimerUI();
    if ($("#prop-revive")) {
      $("#prop-revive").hidden = !(state.runMode === "survival" && state.hearts < 3);
    }
  }

  function updateFavoriteButtonV2() {
    const button = $("#favorite-btn");
    if (!button) return;
    const id = state.current && state.current.id;
    const active = Boolean(id && state.favoriteIds && state.favoriteIds.has(id));
    button.textContent = active ? "★" : "☆";
    button.classList.toggle("active", active);
    button.title = active ? "取消收藏" : "收藏此题";
  }

  function renderQuestionV2() {
    const question = state.questions[state.index];
    if (!question) return;
    stopAutoNext();
    state.current = question;
    state.answered = false;
    state.selected = null;
    state.pendingFinish = false;
    state.reportedFor = null;
    state.questionStartedAt = Date.now();
    state.propUsed = { fifty: false, hint: false, skip: false };
    state.fiftyRemoved = [];
    if ($("#quiz-era-badge")) $("#quiz-era-badge").textContent = question.era || "未知时代";
    if ($("#question-type")) $("#question-type").textContent = typeLabel(question);
    if ($("#question-era")) $("#question-era").textContent = question.era || "未知时代";
    if ($("#question-category")) $("#question-category").textContent = question.category_l1 || "文史";
    if ($("#question-pop")) {
      $("#question-pop").textContent = stars(question.popularity);
      $("#question-pop").title = `热度 ${question.popularity} / 5`;
    }
    if ($("#question-text")) $("#question-text").textContent = question.question || "";
    if ($("#combo-badge")) $("#combo-badge").hidden = true;
    const clueList = $("#clue-list");
    if (clueList) {
      clueList.innerHTML = "";
      if (Array.isArray(question.clues) && question.clues.length) {
        clueList.hidden = false;
        question.clues.forEach((clue) => {
          const item = document.createElement("li");
          item.textContent = clue;
          clueList.appendChild(item);
        });
      } else {
        clueList.hidden = true;
      }
    }
    const media = $("#question-media");
    const image = $("#question-image");
    const caption = $("#image-caption");
    if (question.media_url) {
      if (media) media.hidden = false;
      if (image) {
        image.style.display = "";
        image.src = question.media_url;
        image.alt = `${question.category_l1 || "文物"}图片`;
      }
      if (caption) caption.textContent = "图片加载中…";
      if (image) {
        image.onload = () => {
          if (caption) caption.textContent = "图中文物";
        };
        image.onerror = () => {
          image.style.display = "none";
          if (caption) caption.textContent = "图片加载失败，可先根据题目说明作答。";
        };
      }
    } else {
      if (media) media.hidden = true;
      if (image) {
        image.removeAttribute("src");
        image.onload = null;
        image.onerror = null;
      }
    }
    const optionList = $("#option-list");
    if (optionList) {
      optionList.innerHTML = "";
      optionList.classList.toggle("two-options", question.options.length === 2);
      const compact = question.options.length === 4 && question.options.every((option) => String(option).length <= 12);
      optionList.classList.toggle("compact-options", compact);
      optionList.classList.remove("shake");
      question.options.forEach((option, index) => {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "option-btn";
        button.dataset.index = String(index);
        button.innerHTML = `
          <span class="option-letter">${String.fromCharCode(65 + index)}</span>
          <span class="option-text"></span>
          <span class="option-hotkey">${index + 1}</span>`;
        button.querySelector(".option-text").textContent = option;
        button.addEventListener("click", () => answerQuestionV2(index));
        optionList.appendChild(button);
      });
    }
    if ($("#question-card")) $("#question-card").classList.remove("answer-correct", "answer-wrong");
    if ($("#feedback")) $("#feedback").hidden = true;
    if ($("#feedback-title")) {
      $("#feedback-title").textContent = "";
      $("#feedback-title").style.color = "";
    }
    if ($("#feedback-explanation")) $("#feedback-explanation").textContent = "";
    if ($("#feedback-source")) $("#feedback-source").textContent = "";
    if ($("#feedback-streak")) $("#feedback-streak").textContent = "";
    if ($("#feedback-note-input")) $("#feedback-note-input").value = "";
    if ($("#feedback-note-save")) {
      $("#feedback-note-save").disabled = false;
      $("#feedback-note-save").textContent = "保存笔记";
    }
    if ($("#mark-wrong-btn")) {
      $("#mark-wrong-btn").disabled = false;
      $("#mark-wrong-btn").textContent = "标记错题";
    }
    if ($("#report-btn")) {
      $("#report-btn").disabled = false;
      $("#report-btn").textContent = "题目有误";
    }
    if ($("#next-btn")) {
      $("#next-btn").textContent = state.index + 1 >= state.questions.length
        ? (state.runMode === "survival" || state.runMode === "sprint" ? "继续抽题" : "查看结果")
        : "下一题（Enter / 空格）";
    }
    if ($("#hint-box")) $("#hint-box").hidden = true;
    ["prop-fifty", "prop-hint", "prop-skip"].forEach((id) => {
      const button = document.getElementById(id);
      if (button) button.disabled = false;
    });
    updateFavoriteButtonV2();
    updateToolbarToggles();
    updateSideV2();
  }

  async function recordAttempt(question, correct, elapsedMs) {
    if (!state.account) return;
    try {
      const result = await fetchJson(`/api/accounts/${state.account.account_id}/attempts`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          question_id: question.id,
          category_l1: question.category_l1,
          dynasty: question.era,
          q_type: question.q_type,
          is_correct: correct,
          elapsed_ms: elapsedMs,
        }),
      });
      if (result.account) {
        state.account = result.account;
        if (state.overview) state.overview.account = result.account;
        renderAccountChip();
        if ($("#quiz-coins")) $("#quiz-coins").textContent = `🪙 ${formatCount(result.account.coins || 0)}`;
      }
    } catch (_) {
      // 记录失败不影响答题。
    }
  }

  function answerQuestionV2(index) {
    const question = state.current || state.questions[state.index];
    if (!question || state.answered) return;
    if (index < 0 || index >= question.options.length) return;
    stopAutoNext();
    state.answered = true;
    state.selected = index;
    state.answeredCount += 1;
    const correct = index === question.answer;
    $$(".option-btn", $("#option-list")).forEach((button) => {
      const optionIndex = Number(button.dataset.index);
      button.disabled = true;
      if (optionIndex === question.answer) button.classList.add("correct");
      else if (optionIndex === index) button.classList.add("wrong", "shake");
      else button.classList.add("dimmed");
    });
    if ($("#question-card")) {
      $("#question-card").classList.remove("answer-correct", "answer-wrong");
      $("#question-card").classList.add(correct ? "answer-correct" : "answer-wrong");
    }
    let multiplier = 1;
    if (correct) {
      state.correct += 1;
      state.streak += 1;
      state.maxStreak = Math.max(state.maxStreak, state.streak);
      state.totalCorrect += 1;
      state.highCombo = Math.max(state.highCombo, state.streak);
      saveTotalCorrect();
      saveHighCombo();
      multiplier = 1 + Math.min(2, Math.floor(Math.max(0, state.streak - 1) / 3));
      state.score += 10 * multiplier;
      if (state.runMode === "sprint") state.timeLeft = Math.min(999, state.timeLeft + 2);
      if (state.runMode === "review" && state.reviewType === "wrong") state.wrongIds.delete(question.id);
      if (state.runMode === "endless" || state.runMode === "survival") {
        // 生存挑战不额外奖励生命。
      }
      if (state.streak >= 3) unlockAchievement("streak3");
      if (state.totalCorrect >= 100) unlockAchievement("hundred");
      if (state.maxStreak >= 10) unlockAchievement("combo10");
      playSound("correct", state.streak);
    } else {
      state.wrong += 1;
      state.streak = 0;
      addToWrong(question.id);
      if (state.runMode === "survival") state.hearts = Math.max(0, state.hearts - 1);
      playSound("wrong");
    }
    recordAttempt(question, correct, Date.now() - (state.questionStartedAt || Date.now()));
    if ($("#feedback-title")) {
      $("#feedback-title").textContent = correct ? "答对了" : "答错了";
      $("#feedback-title").style.color = correct ? "var(--success)" : "var(--danger)";
    }
    if ($("#feedback-streak")) {
      $("#feedback-streak").textContent = correct ? `连击 ×${state.streak} · 倍率 ×${multiplier}` : "连击中断";
    }
    if ($("#feedback-explanation")) $("#feedback-explanation").textContent = question.explanation || "这道题暂时没有解析。";
    const sourceParts = [];
    if (question.source_ref) sourceParts.push(question.source_ref);
    if (question.license) sourceParts.push(question.license);
    if ($("#feedback-source")) $("#feedback-source").textContent = sourceParts.join(" · ");
    if ($("#feedback")) $("#feedback").hidden = false;
    if ($("#next-btn")) {
      const last = state.index + 1 >= state.questions.length;
      $("#next-btn").textContent = last && state.runMode !== "survival" && state.runMode !== "sprint" ? "查看结果" : "下一题（Enter / 空格）";
    }
    updateFavoriteButtonV2();
    updateSideV2();
    if (state.runMode === "survival" && state.hearts <= 0) {
      state.pendingFinish = true;
      if ($("#next-btn")) $("#next-btn").textContent = "生命耗尽 · 查看结果";
      state.autoNextTimer = window.setTimeout(() => {
        if (state.screen === "quiz") finishQuizV2("生命耗尽");
      }, 1400);
    } else if (correct && state.autoNext) {
      state.autoNextTimer = window.setTimeout(() => {
        if (state.screen === "quiz" && state.answered) nextQuestionV2();
      }, 1000);
    }
    if ($("#next-btn")) window.setTimeout(() => $("#next-btn").focus({ preventScroll: true }), 80);
  }

  async function refillQuestionsV2() {
    if (state.runMode !== "survival" && state.runMode !== "sprint") return false;
    const exclude = state.questions.slice(-100).map((question) => question.id).join(",");
    const params = new URLSearchParams({ limit: "50" });
    if (state.category) params.set("category", state.category);
    if (exclude) params.set("exclude", exclude);
    try {
      const payload = await fetchJson(`/api/quiz/batch?${params.toString()}`);
      const fresh = payload.questions || [];
      if (!fresh.length) return false;
      state.questions.push(...fresh);
      state.batchSize = state.questions.length;
      return true;
    } catch (_) {
      return false;
    }
  }

  async function nextQuestionV2() {
    if (!state.answered) return;
    stopAutoNext();
    if (state.pendingFinish) {
      finishQuizV2(state.runMode === "survival" ? "生命耗尽" : "本局结束");
      return;
    }
    if (state.runMode === "survival" && state.hearts <= 0) {
      finishQuizV2("生命耗尽");
      return;
    }
    if (state.runMode === "sprint" && state.timeLeft <= 0) {
      finishQuizV2("时间到");
      return;
    }
    if (state.index + 1 < state.questions.length) {
      state.index += 1;
      state.questionStartedAt = Date.now();
      renderQuestionV2();
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    if (state.runMode === "survival" || state.runMode === "sprint") {
      const refilled = await refillQuestionsV2();
      if (refilled) {
        state.index += 1;
        state.questionStartedAt = Date.now();
        renderQuestionV2();
        return;
      }
    }
    finishQuizV2(state.runMode === "sprint" ? "时间到" : "本局结束");
  }

  async function finishQuizV2(reason = "") {
    stopTimer();
    stopAutoNext();
    const total = state.answeredCount || state.questions.length || 0;
    const accuracy = total ? Math.round((state.correct / total) * 100) : 0;
    const campaign = state.campaign;
    let stars = 0;
    if (state.runMode === "campaign") {
      stars = accuracy >= 90 && state.hintsUsed === 0 ? 3 : accuracy >= 80 ? 2 : accuracy >= 60 ? 1 : 0;
    }
    let rank = "童生";
    let mark = "童";
    if (state.runMode === "campaign") {
      rank = stars === 3 ? "三星状元" : stars === 2 ? "进士及第" : stars === 1 ? "举人过关" : "童生再战";
      mark = stars === 3 ? "状" : stars === 2 ? "进" : stars === 1 ? "举" : "童";
    } else if (state.runMode === "daily") {
      if (accuracy === 100) [rank, mark] = ["状元", "状"];
      else if (accuracy >= 80) [rank, mark] = ["榜眼", "榜"];
      else if (accuracy >= 60) [rank, mark] = ["探花", "探"];
      else [rank, mark] = ["进士", "进"];
      unlockAchievement("daily");
    } else if (state.runMode === "survival") {
      if (state.maxStreak >= 10) [rank, mark] = ["无双连斩", "斩"];
      else if (state.maxStreak >= 6) [rank, mark] = ["连斩高手", "连"];
      else if (state.maxStreak >= 3) [rank, mark] = ["连斩新秀", "新"];
      else [rank, mark] = ["初入连斩", "初"];
    } else if (state.runMode === "sprint") {
      if (state.score >= 160) [rank, mark] = ["闪电状元", "闪"];
      else if (state.score >= 90) [rank, mark] = ["闪电进士", "电"];
      else [rank, mark] = ["疾风秀才", "风"];
    } else if (state.runMode === "review") {
      if (accuracy === 100) [rank, mark] = ["练家子", "练"];
      else if (accuracy >= 60) [rank, mark] = ["勤学者", "勤"];
      else [rank, mark] = ["初学者", "初"];
    } else if (state.runMode === "quick") {
      if (accuracy === 100) [rank, mark] = ["状元", "状"];
      else if (accuracy >= 80) [rank, mark] = ["进士", "进"];
      else if (accuracy >= 60) [rank, mark] = ["举人", "举"];
      else if (accuracy >= 40) [rank, mark] = ["秀才", "秀"];
    }
    let coinText = "";
    if (state.runMode === "campaign" && campaign) {
      try {
        const result = await fetchJson(`/api/accounts/${state.account.account_id}/campaign`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            chapter_id: campaign.chapterId,
            node_id: campaign.kind,
            stars,
            accuracy,
            difficulty: String(campaign.difficulty),
          }),
        });
        if (result.reward) coinText = `获得 ${result.reward.coins} 史币、${result.reward.xp} 经验。`;
        if (stars >= 1) {
          const chapter = CAMPAIGN_CHAPTERS.find((item) => item.id === campaign.chapterId);
          await fetchJson(`/api/accounts/${state.account.account_id}/collection/drop`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ chapter_id: campaign.chapterId, category: chapter?.category || "", era: chapter?.era || "" }),
          }).catch(() => {});
        }
      } catch (_) {
        // 进度保存失败不阻塞结算。
      }
    } else if (state.runMode === "daily") {
      try {
        const result = await fetchJson(`/api/accounts/${state.account.account_id}/daily`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ date: state.dailyDate, score: state.score, correct: state.correct, total }),
        });
        coinText = "每日一榜奖励已发放（双倍史币）。";
      } catch (_) {
        // ignore
      }
    }
    if ($("#result-eyebrow")) $("#result-eyebrow").textContent = `${currentRunLabel()}${reason ? ` · ${reason}` : ""}`;
    if ($("#result-rank")) $("#result-rank").textContent = rank;
    if ($("#result-seal")) $("#result-seal").textContent = mark;
    if ($("#result-stars")) {
      $("#result-stars").hidden = state.runMode !== "campaign";
      $("#result-stars").textContent = "★".repeat(stars) + "☆".repeat(3 - stars);
    }
    if ($("#result-summary")) {
      $("#result-summary").textContent = `本轮「${currentRunLabel()}」共答 ${total} 题，答对 ${state.correct} 题，正确率 ${accuracy}%。`;
    }
    if ($("#result-coins")) $("#result-coins").textContent = coinText;
    if ($("#result-score")) $("#result-score").textContent = String(state.score);
    if ($("#result-correct")) $("#result-correct").textContent = String(state.correct);
    if ($("#result-streak")) $("#result-streak").textContent = String(state.maxStreak);
    if ($("#result-accuracy")) $("#result-accuracy").textContent = `${accuracy}%`;
    if ($("#again-btn")) {
      $("#again-btn").hidden = !state.lastRun;
      $("#again-btn").textContent = state.runMode === "campaign" ? "再刷此关" : "再来一局";
    }
    unlockAchievement("first");
    if (accuracy === 100 && total >= 10) unlockAchievement("all10");
    if (state.maxStreak >= 10) unlockAchievement("combo10");
    if (state.runMode === "daily") unlockAchievement("daily");
    playSound("finish");
    try {
      await refreshAccount();
    } catch (_) {
      // ignore
    }
    showScreen("result");
  }

  async function repeatLastRun() {
    const last = state.lastRun;
    showHome();
    if (!last) return;
    if (last.type === "campaign") await startCampaignNode(last.chapterId, last.kind);
    else if (last.type === "quick") {
      state.category = last.category || "";
      renderCategories();
      await startQuickQuiz();
    } else if (last.type === "topic") await startTopicQuiz(last.topicId);
    else if (last.type === "sprint") await startSprintV2();
    else if (last.type === "survival") await startSurvivalV2();
    else if (last.type === "daily") await startDailyV2();
    else if (last.type === "review") {
      if (last.reviewType === "favorite") await startReviewFavorites();
      else if (last.reviewType === "type") await startReviewType(last.qType);
      else await startReviewWrong(last.dueOnly);
    }
  }

  async function hideCurrentV2() {
    const question = state.current;
    if (!question || !question.id) return;
    const button = $("#hide-btn");
    if (button) button.disabled = true;
    try {
      await fetchJson(`/api/questions/${encodeURIComponent(question.id)}/hide`, { method: "POST" });
      state.questions.splice(state.index, 1);
      state.current = null;
      state.answered = false;
      state.selected = null;
      state.pendingFinish = false;
      showToast("已屏蔽，这道题以后不会再抽到。");
      if (state.index < state.questions.length) {
        renderQuestionV2();
      } else if (state.runMode === "survival" || state.runMode === "sprint") {
        const refilled = await refillQuestionsV2();
        if (refilled) renderQuestionV2();
        else finishQuizV2("题目已抽完");
      } else {
        finishQuizV2("题目已抽完");
      }
    } catch (error) {
      showToast(`屏蔽失败：${error.message}`);
    } finally {
      if (button) button.disabled = false;
    }
  }

  async function toggleFavoriteV2() {
    const question = state.current;
    if (!question || !state.account) return;
    const has = state.favoriteIds.has(question.id);
    try {
      if (has) {
        await fetchJson(`/api/accounts/${state.account.account_id}/favorites/${encodeURIComponent(question.id)}`, { method: "DELETE" });
        state.favoriteIds.delete(question.id);
        showToast("已取消收藏。");
      } else {
        await fetchJson(`/api/accounts/${state.account.account_id}/favorites/${encodeURIComponent(question.id)}`, { method: "POST" });
        state.favoriteIds.add(question.id);
        showToast("已收藏，可在收藏夹重练。");
      }
      saveFavorites();
      updateFavoriteButtonV2();
    } catch (error) {
      showToast(`收藏失败：${error.message}`);
    }
  }

  async function markWrong() {
    const question = state.current;
    if (!question || !state.account) return;
    const button = $("#mark-wrong-btn");
    if (button) button.disabled = true;
    try {
      await fetchJson(`/api/accounts/${state.account.account_id}/wrong`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question_id: question.id, category_l1: question.category_l1, dynasty: question.era, q_type: question.q_type }),
      });
      if (button) button.textContent = "已标记";
      showToast("已加入错题本。");
    } catch (error) {
      if (button) button.disabled = false;
      showToast(`标记失败：${error.message}`);
    }
  }

  async function saveFeedbackNote() {
    const question = state.current;
    const input = $("#feedback-note-input");
    if (!question || !state.account || !input) return;
    const content = input.value.trim();
    if (!content) {
      showToast("先写点什么再保存。");
      return;
    }
    try {
      await fetchJson(`/api/accounts/${state.account.account_id}/notes`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question_id: question.id, content }),
      });
      input.value = "";
      showToast("历史笔记已保存，可在复盘 → 历史笔记中查看。");
    } catch (error) {
      showToast(`保存笔记失败：${error.message}`);
    }
  }

  async function spendCoins(amount, reason) {
    if (!state.account) return false;
    if ((state.account.coins || 0) < amount) {
      showToast("史币不足。");
      return false;
    }
    try {
      const result = await fetchJson(`/api/accounts/${state.account.account_id}/spend`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amount, reason }),
      });
      if (result.account) {
        state.account = result.account;
        if (state.overview) state.overview.account = result.account;
        renderAccountChip();
      }
      return true;
    } catch (error) {
      showToast(`消耗史币失败：${error.message}`);
      return false;
    }
  }

  async function useFifty() {
    const question = state.current;
    if (!question || state.answered || state.propUsed.fifty) return;
    if (!(await spendCoins(30, "50/50"))) return;
    state.propUsed.fifty = true;
    state.hintsUsed += 1;
    if ($("#prop-fifty")) $("#prop-fifty").disabled = true;
    const wrong = [];
    question.options.forEach((_, index) => {
      if (index !== question.answer) wrong.push(index);
    });
    state.fiftyRemoved = wrong.sort(() => Math.random() - 0.5).slice(0, 2);
    $$(".option-btn", $("#option-list")).forEach((button) => {
      if (state.fiftyRemoved.includes(Number(button.dataset.index))) {
        button.classList.add("eliminated");
        button.disabled = true;
      }
    });
    showToast("已排除两个错误选项。");
  }

  async function useHint() {
    const question = state.current;
    if (!question || state.answered || state.propUsed.hint) return;
    if (!(await spendCoins(20, "锦囊"))) return;
    state.propUsed.hint = true;
    state.hintsUsed += 1;
    if ($("#prop-hint")) $("#prop-hint").disabled = true;
    const hintBox = $("#hint-box");
    if (hintBox) {
      hintBox.hidden = false;
      hintBox.textContent = `锦囊：${question.era || "时代未知"} · ${question.category_l1 || "文史"}｜${(question.explanation || "注意题干中的关键时刻与人物。").slice(0, 60)}`;
    }
    showToast("锦囊已展开。");
  }

  async function useSkip() {
    if (state.propUsed.skip) return;
    if (!(await spendCoins(40, "跳过"))) return;
    state.propUsed.skip = true;
    if ($("#prop-skip")) $("#prop-skip").disabled = true;
    state.answered = true;
    await nextQuestionV2();
  }

  async function useRevive() {
    if (state.runMode !== "survival" || state.hearts >= 3) return;
    if (!(await spendCoins(50, "续命"))) return;
    state.hearts = Math.min(3, state.hearts + 1);
    updateSideV2();
    showToast("续命成功，还剩 " + state.hearts + " 颗心。");
  }

  /* 基础渲染 */
  function hubModeProgress(modeId) {
    const overview = state.overview;
    if (!overview) return "准备中";
    if (modeId === "campaign") {
      const completed = (overview.campaign || []).filter((item) => Number(item.stars || 0) > 0).length;
      return `已点亮 ${completed} / 40 节点`;
    }
    if (modeId === "detective") return "5 桩悬案 · 线索渐进";
    if (modeId === "timeline") return "之前之后 · 时代排序";
    if (modeId === "arcade") return "60 秒 / 连线 / 地标 / 生存";
    if (modeId === "review") return `今日待复习 ${overview.due_wrong || 0} 题 · 笔记 ${overview.notes_count || 0}`;
    return "";
  }

  function renderModeTabs() {
    const container = $("#mode-tabs");
    if (!container) return;
    container.innerHTML = MODES.map((mode) => `
      <button class="mode-tab hub-mode-card ${state.mode === mode.id ? "active" : ""}" type="button" role="tab"
        data-mode="${mode.id}" aria-selected="${state.mode === mode.id}">
        <span class="mode-tab-icon">${mode.icon}</span>
        <span class="mode-tab-copy">
          <span class="mode-tab-name">${escapeHTML(mode.name)}</span>
          <span class="mode-tab-subtitle">${escapeHTML(mode.subtitle || "")}</span>
          <span class="mode-tab-desc">${escapeHTML(mode.desc)}</span>
        </span>
        <span class="mode-tab-progress">${escapeHTML(hubModeProgress(mode.id))}</span>
      </button>
    `).join("");
  }

  function renderStages() {
    const container = $("#stage-list");
    if (!container) return;
    container.innerHTML = STAGES.map((stage) => `
      <button class="stage-card ${Number(state.stage) === stage.id ? "active" : ""}" type="button" data-stage="${stage.id}"
        aria-pressed="${Number(state.stage) === stage.id}">
        <span class="stage-name">${escapeHTML(stage.name)}</span>
        <span class="stage-sub">${escapeHTML(stage.sub)}</span>
        <span class="stage-desc">${escapeHTML(stage.desc)}</span>
      </button>
    `).join("");
  }

  function renderPracticeTabs() {
    const container = $("#practice-tabs");
    if (!container) return;
    container.innerHTML = PRACTICE_TABS.map((tab) => {
      let count = "";
      if (tab.id === "wrong") count = `（${state.wrongIds.size}）`;
      if (tab.id === "favorite") count = `（${state.favoriteIds.size}）`;
      return `
        <button class="practice-tab ${state.practice === tab.id ? "active" : ""}" type="button" role="tab" data-practice="${tab.id}">
          ${escapeHTML(tab.label)}${count}
        </button>`;
    }).join("");
  }

  function renderTypeOptions() {
    const select = $("#practice-type");
    if (!select) return;
    const types = state.qTypes.length
      ? state.qTypes.filter((item) => item.count > 0)
      : Object.entries(TYPE_LABELS).map(([name]) => ({ name, count: 0 }));
    const current = types.some((item) => item.name === state.practiceType) ? state.practiceType : types[0]?.name || "single_choice";
    state.practiceType = current;
    select.innerHTML = types.map((item) => `
      <option value="${item.name}" ${item.name === current ? "selected" : ""}>${escapeHTML(TYPE_LABELS[item.name] || item.name)}${item.count ? ` · ${formatCount(item.count)}` : ""}</option>
    `).join("");
  }

  function dimensionMeta(name) {
    return DIMENSION_META[name] || { badge: "史", subtitle: "新导入维度 · 待探索", color: "#7b6b5b", group: "文明艺术" };
  }

  function categoryMastery(name) {
    if (!state.overview || !state.overview.radar) return 0;
    const group = dimensionMeta(name).group;
    const item = (state.overview.radar.radar || []).find((entry) => entry.name === group);
    return item ? Number(item.score || 0) : 0;
  }

  function badgeSvg(character, color) {
    return `<svg viewBox="0 0 64 64" aria-hidden="true"><defs><linearGradient id="bg-${color.replace("#", "")}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${color}" stop-opacity=".95"/><stop offset="1" stop-color="${color}" stop-opacity=".68"/></linearGradient></defs><rect x="3" y="3" width="58" height="58" rx="18" fill="url(#bg-${color.replace("#", "")})"/><rect x="8" y="8" width="48" height="48" rx="14" fill="none" stroke="rgba(255,255,255,.45)" stroke-width="1.5"/><text x="32" y="41" text-anchor="middle" font-size="30" font-weight="800" fill="#fff" font-family="Microsoft YaHei, PingFang SC, sans-serif">${escapeHTML(character)}</text></svg>`;
  }

  function renderCategories() {
    const grid = $("#category-grid");
    const all = $("#all-category");
    if (!grid || !all) return;
    all.classList.toggle("active", state.category === "");
    all.setAttribute("aria-pressed", String(state.category === ""));
    if ($("#all-category-count")) $("#all-category-count").textContent = `${formatCount(state.total)} 题`;
    grid.innerHTML = state.categories.map((category) => {
      const meta = dimensionMeta(category.name);
      const mastery = categoryMastery(category.name);
      return `
        <button class="category-card dimension-card ${state.category === category.name ? "active" : ""}" type="button"
          data-category="${escapeHTML(category.name)}" aria-pressed="${state.category === category.name}">
          <span class="dim-badge">${badgeSvg(meta.badge, meta.color)}</span>
          <span class="dim-copy">
            <span class="cat-name">${escapeHTML(category.name)}</span>
            <span class="dim-subtitle">${escapeHTML(meta.subtitle)}</span>
          </span>
          <span class="cat-count">${formatCount(category.count)} 题</span>
          <span class="dim-progress" title="当前账号掌握度 ${mastery}%"><i style="width:${Math.max(2, mastery)}%;background:${meta.color}"></i></span>
        </button>
      `;
    }).join("");
    if ($("#quick-challenge-label")) {
      $("#quick-challenge-label").textContent = `当前：${state.category || "全部维度"} · 快速 10 题`;
    }
  }

  function renderEras() {
    const container = $("#side-era-list");
    if (!container) return;
    const maxCount = Math.max(1, ...state.eras.map((era) => Number(era.count || 0)));
    container.innerHTML = state.eras.map((era) => `
      <div class="era-row" title="${escapeHTML(era.name)}：${formatCount(era.count)} 题">
        <span>${escapeHTML(era.name)}</span>
        <span class="bar"><i style="width:${Math.max(2, Math.round((era.count / maxCount) * 100))}%"></i></span>
      </div>
    `).join("");
  }

  function renderAchievements() {
    const container = $("#achievement-list");
    if (!container) return;
    container.innerHTML = ACHIEVEMENTS.map((achievement) => `
      <div class="achievement ${state.achievements.has(achievement.id) ? "unlocked" : ""}">
        <span class="ach-icon">${escapeHTML(achievement.icon)}</span>
        <span>
          <strong>${escapeHTML(achievement.name)}</strong>
          <span>${escapeHTML(achievement.desc)}</span>
        </span>
      </div>
    `).join("");
  }

  function unlockAchievement(id) {
    if (state.achievements.has(id)) return;
    state.achievements.add(id);
    saveAchievements();
    if (state.account) {
      fetchJson(`/api/accounts/${state.account.account_id}/achievements`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ achievement_id: id }),
      }).catch(() => {});
    }
    renderAchievements();
    const achievement = ACHIEVEMENTS.find((item) => item.id === id);
    if (achievement) showToast(`成就解锁：${achievement.name}`);
  }

  function renderManageStats() {
    const totalElement = $("#manage-total");
    if (totalElement) totalElement.textContent = formatCount(state.total);
    const container = $("#manage-categories");
    if (!container) return;
    const maxCount = Math.max(1, ...state.categories.map((category) => Number(category.count || 0)));
    container.innerHTML = state.categories.map((category) => `
      <div class="manage-cat">
        <span>${escapeHTML(category.name)}</span>
        <strong>${formatCount(category.count)}</strong>
        <div class="bar"><i style="width:${Math.max(2, Math.round((category.count / maxCount) * 100))}%"></i></div>
      </div>
    `).join("");
  }

  function renderReviewCategoryOptions() {
    const select = $("#review-category");
    if (!select) return;
    const current = select.value;
    select.innerHTML = `<option value="">全部维度</option>` + state.categories.map((category) => `
      <option value="${escapeHTML(category.name)}">${escapeHTML(category.name)}（${formatCount(category.count)}）</option>
    `).join("");
    if (state.categories.some((category) => category.name === current)) select.value = current;
  }

  function updateSummaryText() {
    const mode = modeById(state.mode);
    let detail = state.category || "全部维度";
    if (state.mode === "daily") detail = "每日跨界精选";
    if (state.mode === "practice") {
      if (state.practice === "wrong") detail = "错题重练";
      else if (state.practice === "favorite") detail = "收藏夹";
      else detail = `题型：${TYPE_LABELS[state.practiceType] || state.practiceType}`;
    }
    if ($("#sticky-mode")) $("#sticky-mode").textContent = mode.name;
    if ($("#sticky-category")) $("#sticky-category").textContent = detail;
    if ($("#side-mode")) $("#side-mode").textContent = mode.name;
    if ($("#side-category")) $("#side-category").textContent = detail;
    if ($("#mode-note")) $("#mode-note").textContent = mode.desc;
    if ($("#start-btn")) $("#start-btn").textContent = mode.start || "开始";
  }

  function updateSelectionUI() {
    $$(".mode-tab").forEach((tab) => {
      const active = tab.dataset.mode === state.mode;
      tab.classList.toggle("active", active);
      tab.setAttribute("aria-selected", String(active));
    });
    $$(".stage-card").forEach((card) => {
      const active = Number(card.dataset.stage) === Number(state.stage);
      card.classList.toggle("active", active);
      card.setAttribute("aria-pressed", String(active));
    });
    $$(".practice-tab").forEach((tab) => {
      const active = tab.dataset.practice === state.practice;
      tab.classList.toggle("active", active);
      tab.setAttribute("aria-selected", String(active));
    });
    $("#all-category")?.classList.toggle("active", state.category === "");
    $("#all-category")?.setAttribute("aria-pressed", String(state.category === ""));
    $$(".category-card").forEach((card) => {
      if (card.classList.contains("category-all")) return;
      const active = card.dataset.category === state.category;
      card.classList.toggle("active", active);
      card.setAttribute("aria-pressed", String(active));
    });
    updateSummaryText();
  }

  function applyModeUI() {
    ["classic-panel", "practice-panel", "daily-panel"].forEach((id) => {
      const panel = document.getElementById(id);
      if (panel) panel.hidden = true;
    });
    const sticky = $("#sticky-bar");
    if (sticky) sticky.hidden = true;
    if ($("#mode-note")) {
      $("#mode-note").textContent = "从「时空行者」开始主线，或选择侦探、时间线、街机与智能复盘；下方维度区可随时开始快速练题。";
    }
    updateSelectionUI();
  }

  function renderHearts() {
    let text = "❤️∞";
    if (state.runMode === "endless" || state.runMode === "survival") {
      const full = Math.max(0, Math.min(3, state.hearts));
      text = "❤️".repeat(full) + "🖤".repeat(3 - full);
    }
    if ($("#quiz-hearts")) $("#quiz-hearts").textContent = text;
    if ($("#side-hearts")) $("#side-hearts").textContent = text;
  }

  function updateTimerUI() {
    const seconds = state.runMode === "sprint" ? state.timeLeft : state.elapsed;
    if ($("#quiz-timer")) {
      $("#quiz-timer").textContent = `${state.runMode === "sprint" ? "⏳" : "⏱"} ${formatClock(seconds)}`;
    }
    renderHearts();
  }

  function updateSide() {
    if ($("#side-score")) $("#side-score").textContent = String(state.score);
    if ($("#side-streak")) $("#side-streak").textContent = String(state.streak);
    if ($("#side-answered")) {
      const total = state.batchSize || state.questions.length || 0;
      $("#side-answered").textContent = total ? `${state.answeredCount} / ${total}` : String(state.answeredCount);
    }
    if ($("#side-high-combo")) $("#side-high-combo").textContent = String(state.highCombo);
    if ($("#quiz-score-text")) $("#quiz-score-text").textContent = `${state.score} 分`;
    const total = state.batchSize || state.questions.length || 0;
    if ($("#quiz-progress-text")) {
      if (state.runMode === "endless" || state.runMode === "sprint") {
        $("#quiz-progress-text").textContent = `第 ${Math.min(state.index + 1, state.questions.length || 1)} 题`;
      } else if (total) {
        $("#quiz-progress-text").textContent = `第 ${Math.min(state.index + 1, total)} / ${total} 题`;
      } else {
        $("#quiz-progress-text").textContent = "第 1 题";
      }
    }
    if ($("#quiz-progress-bar")) {
      const progress = total ? Math.min(1, state.answeredCount / total) : 0;
      $("#quiz-progress-bar").style.width = `${progress * 100}%`;
    }
    if ($("#combo-badge")) {
      if (state.answered && state.streak >= 2) {
        $("#combo-badge").hidden = false;
        $("#combo-badge").textContent = `连击 ×${state.streak}`;
      } else if (!state.answered && state.streak >= 2 && state.screen === "quiz") {
        $("#combo-badge").hidden = false;
        $("#combo-badge").textContent = `连击 ×${state.streak}`;
      } else {
        $("#combo-badge").hidden = true;
      }
    }
    updateTimerUI();
  }

  function updateFavoriteButton() {
    const button = $("#favorite-btn");
    if (!button) return;
    const id = state.current && state.current.id;
    const active = Boolean(id && state.favoriteIds.has(id));
    button.textContent = active ? "★" : "☆";
    button.classList.toggle("active", active);
    button.title = active ? "取消收藏" : "收藏此题";
    button.setAttribute("aria-label", button.title);
  }

  function updateToolbarToggles() {
    const sound = $("#sound-toggle");
    const auto = $("#auto-next-toggle");
    if (sound) {
      sound.textContent = state.sound ? "🔊" : "🔇";
      sound.classList.toggle("active", state.sound);
      sound.title = state.sound ? "音效已开启" : "音效已静音";
    }
    if (auto) {
      auto.textContent = "⚡";
      auto.classList.toggle("active", state.autoNext);
      auto.title = state.autoNext ? "自动切题已开启" : "自动切题已关闭";
      auto.setAttribute("aria-pressed", String(state.autoNext));
    }
  }

  function currentModeLabel() {
    if (state.runMode === "classic") return `${stageById(state.runStage).name} · ${state.runCategory || "全部维度"}`;
    if (state.runMode === "endless") return "无尽连斩";
    if (state.runMode === "sprint") return "60 秒闪电战";
    if (state.runMode === "daily") return "每日一榜";
    if (state.runMode === "practice") {
      if (state.runPractice === "wrong") return "错题重练";
      if (state.runPractice === "favorite") return "收藏夹";
      return `题型专练 · ${TYPE_LABELS[state.runPracticeType] || state.runPracticeType}`;
    }
    return "闯关";
  }

  function stopTimer() {
    if (state.timerId) {
      window.clearInterval(state.timerId);
      state.timerId = null;
    }
  }

  function stopAutoNext() {
    if (state.autoNextTimer) {
      window.clearTimeout(state.autoNextTimer);
      state.autoNextTimer = null;
    }
  }

  function startTimer() {
    stopTimer();
    updateTimerUI();
    state.timerId = window.setInterval(() => {
      if (state.screen !== "quiz") return;
      if (state.runMode === "sprint") {
        state.timeLeft -= 1;
        if (state.timeLeft <= 0) {
          state.timeLeft = 0;
          updateTimerUI();
          finishQuizV2("时间到");
          return;
        }
      } else {
        state.elapsed += 1;
      }
      updateTimerUI();
    }, 1000);
  }

  function showScreen(name) {
    state.screen = name;
    document.body.dataset.screen = name;
    $$(".screen").forEach((screen) => {
      screen.classList.toggle("active", screen.dataset.screen === name);
    });
    const sticky = $("#sticky-bar");
    if (sticky) sticky.hidden = true;
    if (name !== "quiz") {
      stopTimer();
      stopAutoNext();
    }
    if (name === "home") applyModeUI();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  /* 题库加载 */
  async function refreshCategories() {
    const payload = await fetchJson("/api/categories");
    state.total = payload.total || 0;
    state.categories = payload.categories || [];
    state.eras = payload.eras || [];
    state.qTypes = payload.q_types || [];
    state.popularities = payload.popularities || [];
    state.meta = { ...(state.meta || {}), total: state.total };
    if ($("#home-total")) $("#home-total").textContent = formatCount(state.total);
    if ($("#side-total")) $("#side-total").textContent = formatCount(state.total);
    if ($("#home-category-count")) $("#home-category-count").textContent = String(state.categories.length);
    renderCategories();
    renderEras();
    renderManageStats();
    renderReviewCategoryOptions();
    renderTypeOptions();
    renderPracticeTabs();
    updateSelectionUI();
    return payload;
  }

  async function loadLanInfo() {
    const section = $("#lan-section");
    const urlElement = $("#lan-url");
    const qr = $("#lan-qr");
    if (!section || !urlElement || !qr) return;
    let meta = state.meta;
    if (!meta) {
      try {
        meta = await fetchJson("/api/meta");
        state.meta = meta;
      } catch (_) {
        meta = null;
      }
    }
    if (meta && meta.lan_url) {
      urlElement.textContent = `同 Wi-Fi 手机访问：${meta.lan_url}`;
      qr.src = `${API_BASE}/api/lan_qr?ts=${Date.now()}`;
      qr.hidden = false;
      section.hidden = false;
    } else {
      urlElement.textContent = "当前为离线/本机模式，或未检测到局域网 IP。";
      qr.hidden = true;
      section.hidden = false;
    }
  }

  /* 玩法启动 */
  async function startCurrentMode() {
    if (state.loading) return;
    const requestedMode = state.mode;
    const requestedPractice = state.practice;
    const requestedType = state.practiceType;
    state.loading = true;
    const startButton = $("#start-btn");
    if (startButton) startButton.disabled = true;
    try {
      let questions = [];
      if (requestedMode === "daily") {
        const today = new Date();
        const date = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;
        const payload = await fetchJson(`/api/daily?date=${encodeURIComponent(date)}`);
        questions = payload.questions || [];
      } else if (requestedMode === "practice") {
        if (requestedPractice === "wrong" || requestedPractice === "favorite") {
          const source = requestedPractice === "wrong" ? state.wrongIds : state.favoriteIds;
          const ids = Array.from(source).slice(-50);
          if (!ids.length) {
            showToast(requestedPractice === "wrong" ? "错题本还是空的，先去做几题吧。" : "收藏夹还是空的，答题时点 ☆ 收藏。");
            return;
          }
          const payload = await fetchJson(`/api/questions/by_ids?ids=${encodeURIComponent(ids.join(","))}&limit=20`);
          questions = (payload.questions || []).slice(0, 20);
          if (!questions.length) {
            showToast("这个列表里的题目已经不可用了。");
            return;
          }
        } else {
          const params = new URLSearchParams({ limit: "10", q_type: requestedType });
          if (state.category) params.set("category", state.category);
          const payload = await fetchJson(`/api/quiz/batch?${params.toString()}`);
          questions = payload.questions || [];
        }
      } else {
        const params = new URLSearchParams();
        params.set("limit", requestedMode === "classic" ? "10" : "50");
        if (state.category) params.set("category", state.category);
        if (requestedMode === "classic") params.set("stage", String(state.stage));
        const payload = await fetchJson(`/api/quiz/batch?${params.toString()}`);
        questions = payload.questions || [];
      }
      if (!questions.length) {
        showToast("这个条件下暂时没有可用题目，换个维度或模式试试。");
        return;
      }
      stopTimer();
      stopAutoNext();
      state.questions = questions;
      state.index = 0;
      state.current = null;
      state.runMode = requestedMode;
      state.runPractice = requestedMode === "practice" ? requestedPractice : "";
      state.runPracticeType = requestedMode === "practice" ? requestedType : "";
      state.runCategory = state.category;
      state.runStage = Number(state.stage);
      state.batchSize = questions.length;
      state.correct = 0;
      state.wrong = 0;
      state.score = 0;
      state.streak = 0;
      state.maxStreak = 0;
      state.hearts = 3;
      state.elapsed = 0;
      state.timeLeft = requestedMode === "sprint" ? 60 : 0;
      state.answered = false;
      state.answeredCount = 0;
      state.selected = null;
      state.pendingFinish = false;
      state.reportedFor = null;
      if ($("#quiz-mode-label")) $("#quiz-mode-label").textContent = currentModeLabel();
      showScreen("quiz");
      renderQuestion();
      startTimer();
      updateSide();
    } catch (error) {
      showToast(`抽题失败：${error.message}`);
    } finally {
      state.loading = false;
      if (startButton) startButton.disabled = false;
    }
  }

  function renderQuestion() {
    const question = state.questions[state.index];
    if (!question) return;
    stopAutoNext();
    state.current = question;
    state.answered = false;
    state.selected = null;
    state.pendingFinish = false;
    state.reportedFor = null;
    if ($("#quiz-mode-label")) $("#quiz-mode-label").textContent = currentModeLabel();
    if ($("#question-type")) $("#question-type").textContent = typeLabel(question);
    if ($("#question-era")) $("#question-era").textContent = question.era || "未知时代";
    if ($("#question-category")) $("#question-category").textContent = question.category_l1 || "文史";
    if ($("#question-pop")) {
      $("#question-pop").textContent = stars(question.popularity);
      $("#question-pop").title = `热度 ${question.popularity} / 5`;
    }
    if ($("#question-text")) $("#question-text").textContent = question.question || "";
    if ($("#combo-badge")) {
      $("#combo-badge").hidden = state.streak < 2;
      $("#combo-badge").textContent = state.streak >= 2 ? `连击 ×${state.streak}` : "";
    }
    const clueList = $("#clue-list");
    if (clueList) {
      clueList.innerHTML = "";
      if (Array.isArray(question.clues) && question.clues.length) {
        clueList.hidden = false;
        question.clues.forEach((clue) => {
          const item = document.createElement("li");
          item.textContent = clue;
          clueList.appendChild(item);
        });
      } else {
        clueList.hidden = true;
      }
    }
    const media = $("#question-media");
    const image = $("#question-image");
    const caption = $("#image-caption");
    if (question.media_url) {
      if (media) media.hidden = false;
      if (image) {
        image.style.display = "";
        image.src = question.media_url;
        image.alt = `${question.category_l1 || "文物"}图片`;
      }
      if (caption) caption.textContent = "图片加载中…";
      if (image) {
        image.onload = () => {
          if (caption) caption.textContent = "图中文物";
        };
        image.onerror = () => {
          image.style.display = "none";
          if (caption) caption.textContent = "图片加载失败，可先根据题目说明作答。";
        };
      }
    } else {
      if (media) media.hidden = true;
      if (image) {
        image.removeAttribute("src");
        image.onerror = null;
        image.onload = null;
      }
    }
    const optionList = $("#option-list");
    if (optionList) {
      optionList.innerHTML = "";
      optionList.classList.toggle("two-options", question.options.length === 2);
      optionList.classList.remove("shake");
      question.options.forEach((option, index) => {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "option-btn";
        button.dataset.index = String(index);
        button.innerHTML = `<span class="option-key">${index + 1}</span><span class="option-text"></span>`;
        button.querySelector(".option-text").textContent = option;
        button.addEventListener("click", () => answerQuestion(index));
        optionList.appendChild(button);
      });
    }
    if ($("#question-card")) $("#question-card").classList.remove("answer-correct", "answer-wrong");
    if ($("#feedback")) $("#feedback").hidden = true;
    if ($("#feedback-title")) {
      $("#feedback-title").textContent = "";
      $("#feedback-title").style.color = "";
    }
    if ($("#feedback-explanation")) $("#feedback-explanation").textContent = "";
    if ($("#feedback-source")) $("#feedback-source").textContent = "";
    if ($("#feedback-streak")) $("#feedback-streak").textContent = "";
    if ($("#report-btn")) {
      $("#report-btn").disabled = false;
      $("#report-btn").textContent = "题目有误";
    }
    if ($("#next-btn")) {
      $("#next-btn").textContent = state.index + 1 >= state.questions.length
        ? (state.runMode === "endless" || state.runMode === "sprint" ? "继续抽题" : "查看结果")
        : "下一题（Enter / 空格）";
    }
    updateFavoriteButton();
    updateToolbarToggles();
    updateSide();
  }

  function removeFromWrong(questionId) {
    if (!state.wrongIds.has(questionId)) return;
    state.wrongIds.delete(questionId);
    saveWrongIds();
  }

  function addToWrong(questionId) {
    if (!questionId || state.wrongIds.has(questionId)) return;
    state.wrongIds.add(questionId);
    saveWrongIds();
  }

  function answerQuestion(index) {
    const question = state.current || state.questions[state.index];
    if (!question || state.answered) return;
    if (index < 0 || index >= question.options.length) return;
    stopAutoNext();
    state.answered = true;
    state.selected = index;
    state.answeredCount += 1;
    const correct = index === question.answer;
    $$(".option-btn", $("#option-list")).forEach((button) => {
      const optionIndex = Number(button.dataset.index);
      button.disabled = true;
      if (optionIndex === question.answer) {
        button.classList.add("correct");
      } else if (optionIndex === index) {
        button.classList.add("wrong", "shake");
      } else {
        button.classList.add("dimmed");
      }
    });
    if ($("#question-card")) {
      $("#question-card").classList.remove("answer-correct", "answer-wrong");
      $("#question-card").classList.add(correct ? "answer-correct" : "answer-wrong");
    }
    let multiplier = 1;
    if (correct) {
      state.correct += 1;
      state.streak += 1;
      state.maxStreak = Math.max(state.maxStreak, state.streak);
      state.totalCorrect += 1;
      state.highCombo = Math.max(state.highCombo, state.streak);
      saveTotalCorrect();
      saveHighCombo();
      multiplier = 1 + Math.min(2, Math.floor(Math.max(0, state.streak - 1) / 3));
      state.score += 10 * multiplier;
      if (state.runMode === "sprint") {
        state.timeLeft = Math.min(999, state.timeLeft + 2);
      }
      if (state.runMode === "practice" && state.runPractice === "wrong") {
        removeFromWrong(question.id);
      }
      if (state.streak >= 3) unlockAchievement("streak3");
      if (state.totalCorrect >= 100) unlockAchievement("hundred");
      if (state.maxStreak >= 10) unlockAchievement("combo10");
      playSound("correct", state.streak);
    } else {
      state.wrong += 1;
      state.streak = 0;
      addToWrong(question.id);
      if (state.runMode === "endless") state.hearts = Math.max(0, state.hearts - 1);
      playSound("wrong");
    }
    if ($("#feedback-title")) {
      $("#feedback-title").textContent = correct ? "答对了" : "答错了";
      $("#feedback-title").style.color = correct ? "var(--success)" : "var(--danger)";
    }
    if ($("#feedback-streak")) {
      $("#feedback-streak").textContent = correct
        ? `连击 ×${state.streak} · 倍率 ×${multiplier}`
        : "连击中断";
    }
    if ($("#feedback-explanation")) $("#feedback-explanation").textContent = question.explanation || "这道题暂时没有解析。";
    const sourceParts = [];
    if (question.source_ref) sourceParts.push(question.source_ref);
    if (question.license) sourceParts.push(question.license);
    if ($("#feedback-source")) $("#feedback-source").textContent = sourceParts.join(" · ");
    if ($("#feedback")) $("#feedback").hidden = false;
    if ($("#next-btn")) {
      const last = state.index + 1 >= state.questions.length;
      $("#next-btn").textContent = last && state.runMode !== "endless" && state.runMode !== "sprint"
        ? "查看结果"
        : "下一题（Enter / 空格）";
    }
    updateFavoriteButton();
    updateSide();
    if (state.runMode === "endless" && state.hearts <= 0) {
      state.pendingFinish = true;
      if ($("#next-btn")) $("#next-btn").textContent = "生命耗尽 · 查看结果";
      state.autoNextTimer = window.setTimeout(() => {
        if (state.screen === "quiz") finishQuiz("生命耗尽");
      }, 1400);
    } else if (correct && state.autoNext) {
      state.autoNextTimer = window.setTimeout(() => {
        if (state.screen === "quiz" && state.answered) nextQuestion();
      }, 1000);
    }
    if ($("#next-btn")) window.setTimeout(() => $("#next-btn").focus({ preventScroll: true }), 80);
  }

  async function refillQuestions() {
    if (state.runMode !== "endless" && state.runMode !== "sprint") return false;
    const exclude = state.questions.slice(-100).map((question) => question.id).join(",");
    const params = new URLSearchParams({ limit: "50" });
    if (state.category) params.set("category", state.category);
    if (exclude) params.set("exclude", exclude);
    try {
      const payload = await fetchJson(`/api/quiz/batch?${params.toString()}`);
      const fresh = payload.questions || [];
      if (!fresh.length) return false;
      state.questions.push(...fresh);
      state.batchSize = state.questions.length;
      return true;
    } catch (_) {
      return false;
    }
  }

  async function nextQuestion() {
    if (!state.answered) return;
    stopAutoNext();
    if (state.pendingFinish) {
      finishQuiz(state.runMode === "endless" ? "生命耗尽" : "本局结束");
      return;
    }
    if (state.runMode === "endless" && state.hearts <= 0) {
      finishQuiz("生命耗尽");
      return;
    }
    if (state.runMode === "sprint" && state.timeLeft <= 0) {
      finishQuiz("时间到");
      return;
    }
    if (state.index + 1 < state.questions.length) {
      state.index += 1;
      renderQuestion();
      updateSide();
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    if (state.runMode === "endless" || state.runMode === "sprint") {
      const refilled = await refillQuestions();
      if (refilled) {
        state.index += 1;
        renderQuestion();
        updateSide();
        return;
      }
    }
    finishQuiz(state.runMode === "sprint" ? "时间到" : "本局结束");
  }

  function finishQuiz(reason = "") {
    stopTimer();
    stopAutoNext();
    const total = state.answeredCount || state.questions.length || 0;
    const accuracy = total ? Math.round((state.correct / total) * 100) : 0;
    let rank = "童生";
    let mark = "童";
    if (state.runMode === "daily") {
      if (accuracy === 100) {
        rank = "状元";
        mark = "状";
      } else if (accuracy >= 80) {
        rank = "榜眼";
        mark = "榜";
      } else if (accuracy >= 60) {
        rank = "探花";
        mark = "探";
      } else {
        rank = "进士";
        mark = "进";
      }
      unlockAchievement("daily");
    } else if (state.runMode === "endless") {
      if (state.maxStreak >= 10) {
        rank = "无双连斩";
        mark = "斩";
      } else if (state.maxStreak >= 6) {
        rank = "连斩高手";
        mark = "连";
      } else if (state.maxStreak >= 3) {
        rank = "连斩新秀";
        mark = "新";
      } else {
        rank = "初入连斩";
        mark = "初";
      }
    } else if (state.runMode === "sprint") {
      if (state.score >= 160) {
        rank = "闪电状元";
        mark = "闪";
      } else if (state.score >= 90) {
        rank = "闪电进士";
        mark = "电";
      } else {
        rank = "疾风秀才";
        mark = "风";
      }
    } else if (state.runMode === "practice") {
      if (accuracy === 100) {
        rank = "练家子";
        mark = "练";
      } else if (accuracy >= 60) {
        rank = "勤学者";
        mark = "勤";
      } else {
        rank = "初学者";
        mark = "初";
      }
    } else {
      if (accuracy === 100) {
        rank = "状元";
        mark = "状";
      } else if (accuracy >= 80) {
        rank = "进士";
        mark = "进";
      } else if (accuracy >= 60) {
        rank = "举人";
        mark = "举";
      } else if (accuracy >= 40) {
        rank = "秀才";
        mark = "秀";
      }
    }
    if ($("#result-eyebrow")) {
      $("#result-eyebrow").textContent = `${modeById(state.runMode).name}${reason ? ` · ${reason}` : ""}`;
    }
    if ($("#result-rank")) $("#result-rank").textContent = rank;
    if ($("#result-seal")) $("#result-seal").textContent = mark;
    if ($("#result-summary")) {
      const modeName = modeById(state.runMode).name;
      const detailLabel = currentModeLabel();
      const summaryLabel = detailLabel.startsWith(modeName) ? detailLabel : `${modeName} · ${detailLabel}`;
      $("#result-summary").textContent = `你完成了「${summaryLabel}」，共答 ${total} 题，答对 ${state.correct} 题。`;
    }
    if ($("#result-score")) $("#result-score").textContent = String(state.score);
    if ($("#result-correct")) $("#result-correct").textContent = String(state.correct);
    if ($("#result-streak")) $("#result-streak").textContent = String(state.maxStreak);
    if ($("#result-accuracy")) $("#result-accuracy").textContent = `${accuracy}%`;
    if ($("#again-btn")) $("#again-btn").textContent = state.runMode === "daily" ? "再来一次今日题" : "再来一局";
    unlockAchievement("first");
    if (accuracy === 100 && total >= 10) unlockAchievement("all10");
    if (state.maxStreak >= 10) unlockAchievement("combo10");
    playSound("finish");
    showScreen("result");
  }

  function showHome() {
    stopTimer();
    stopAutoNext();
    state.questions = [];
    state.index = 0;
    state.current = null;
    state.answered = false;
    state.answeredCount = 0;
    state.selected = null;
    state.correct = 0;
    state.wrong = 0;
    state.score = 0;
    state.streak = 0;
    state.maxStreak = 0;
    state.hearts = 3;
    state.elapsed = 0;
    state.timeLeft = 0;
    state.batchSize = 0;
    state.pendingFinish = false;
    showScreen("home");
    updateSide();
    applyModeUI();
  }

  function backHome() {
    if (state.screen === "quiz" && state.answeredCount > 0) {
      const confirmed = window.confirm("返回首页？当前这一局的进度不会保存。");
      if (!confirmed) return;
    }
    if (state.screen === "result" || state.screen === "quiz") {
      showHome();
    }
  }

  async function hideCurrent() {
    const question = state.current;
    if (!question || !question.id) return;
    const button = $("#hide-btn");
    if (button) button.disabled = true;
    try {
      await fetchJson(`/api/questions/${encodeURIComponent(question.id)}/hide`, { method: "POST" });
      state.questions.splice(state.index, 1);
      state.current = null;
      state.answered = false;
      state.selected = null;
      state.pendingFinish = false;
      state.reportedFor = null;
      showToast("已屏蔽，这道题以后不会再抽到。");
      if (state.index < state.questions.length) {
        renderQuestion();
        updateSide();
      } else if (state.runMode === "endless" || state.runMode === "sprint") {
        const refilled = await refillQuestions();
        if (refilled) {
          renderQuestion();
          updateSide();
        } else {
          finishQuiz("题目已抽完");
        }
      } else {
        finishQuiz("题目已抽完");
      }
    } catch (error) {
      showToast(`屏蔽失败：${error.message}`);
    } finally {
      if (button) button.disabled = false;
    }
  }

  function toggleFavorite() {
    const question = state.current;
    if (!question || !question.id) return;
    if (state.favoriteIds.has(question.id)) {
      state.favoriteIds.delete(question.id);
      showToast("已取消收藏。");
    } else {
      state.favoriteIds.add(question.id);
      showToast("已收藏，可在收藏夹重练。");
    }
    saveFavorites();
    updateFavoriteButton();
    renderPracticeTabs();
  }

  function toggleSound() {
    state.sound = !state.sound;
    localStorage.setItem("buhuihua_sound", state.sound ? "1" : "0");
    updateToolbarToggles();
    showToast(state.sound ? "音效已开启。" : "音效已静音。");
  }

  function toggleAutoNext() {
    state.autoNext = !state.autoNext;
    localStorage.setItem("buhuihua_auto_next", state.autoNext ? "1" : "0");
    updateToolbarToggles();
    showToast(state.autoNext ? "答对 1 秒后自动进入下一题。" : "自动切题已关闭。");
  }

  async function reportQuestion() {
    const question = state.current;
    if (!question || state.reportedFor === question.id) return;
    const button = $("#report-btn");
    if (button) {
      button.disabled = true;
      button.textContent = "上报中…";
    }
    try {
      await fetchJson("/api/quiz/report", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question_id: question.id, reason: "用户认为题目有误" }),
      });
      state.reportedFor = question.id;
      if (button) button.textContent = "已上报";
      showToast("已记录，感谢纠错。");
    } catch (error) {
      if (button) {
        button.disabled = false;
        button.textContent = "题目有误";
      }
      showToast(`上报失败：${error.message}`);
    }
  }

  /* 主题弹窗 */
  function openTheme() {
    if (state.manageOpen) closeManage();
    if (state.accountOpen) closeAccount();
    state.themeOpen = true;
    const modal = $("#theme-modal");
    if (modal) modal.hidden = false;
    document.body.classList.add("modal-open");
    renderThemeGrid();
    renderThemeControls();
    window.setTimeout(() => $("#theme-close")?.focus({ preventScroll: true }), 60);
  }

  function closeTheme() {
    state.themeOpen = false;
    const modal = $("#theme-modal");
    if (modal) modal.hidden = true;
    if (!state.manageOpen) document.body.classList.remove("modal-open");
  }

  function setupTheme() {
    $("#theme-btn")?.addEventListener("click", openTheme);
    $("#theme-btn-side")?.addEventListener("click", openTheme);
    $("#theme-close")?.addEventListener("click", closeTheme);
    $("#theme-done")?.addEventListener("click", closeTheme);
    $$("[data-close-theme]").forEach((element) => element.addEventListener("click", closeTheme));
    $("#theme-grid")?.addEventListener("click", (event) => {
      const card = event.target.closest("[data-theme-id]");
      if (!card) return;
      state.theme.id = card.dataset.themeId;
      saveTheme();
      applyTheme();
      renderThemeGrid();
      renderThemeControls();
    });
    $("#theme-bg-file")?.addEventListener("change", (event) => {
      const file = event.target.files && event.target.files[0];
      handleThemeFile(file);
      event.target.value = "";
    });
    $("#theme-bg-clear")?.addEventListener("click", clearWallpaper);
    $("#theme-blur")?.addEventListener("input", (event) => {
      state.theme.custom.bgBlur = Number(event.target.value);
      if ($("#theme-blur-value")) $("#theme-blur-value").textContent = String(state.theme.custom.bgBlur);
      saveTheme();
      applyTheme();
    });
    $("#theme-darkness")?.addEventListener("input", (event) => {
      state.theme.custom.bgDarkness = Number(event.target.value);
      if ($("#theme-darkness-value")) $("#theme-darkness-value").textContent = String(state.theme.custom.bgDarkness);
      saveTheme();
      applyTheme();
    });
    $("#theme-opacity")?.addEventListener("input", (event) => {
      state.theme.custom.cardOpacity = Number(event.target.value) / 100;
      if ($("#theme-opacity-value")) $("#theme-opacity-value").textContent = String(event.target.value);
      saveTheme();
      applyTheme();
    });
    $("#theme-font-size")?.addEventListener("change", (event) => {
      state.theme.custom.questionScale = Number(event.target.value);
      saveTheme();
      applyTheme();
    });
    $("#theme-accent")?.addEventListener("input", (event) => {
      state.theme.custom.accent = event.target.value;
      saveTheme();
      applyTheme();
    });
    $("#theme-accent-reset")?.addEventListener("click", () => {
      state.theme.custom.accent = "";
      saveTheme();
      applyTheme();
      renderThemeControls();
      showToast("已恢复主题默认强调色。");
    });
    $("#theme-export")?.addEventListener("click", exportTheme);
    $("#theme-import")?.addEventListener("change", (event) => {
      const file = event.target.files && event.target.files[0];
      importTheme(file);
      event.target.value = "";
    });
    $("#theme-reset")?.addEventListener("click", resetTheme);
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && state.themeOpen) closeTheme();
    });
  }

  /* 题库管理 */
  function openManage() {
    if (state.themeOpen) closeTheme();
    if (state.accountOpen) closeAccount();
    state.manageOpen = true;
    const modal = $("#manage-modal");
    if (modal) modal.hidden = false;
    document.body.classList.add("modal-open");
    renderManageStats();
    renderReviewCategoryOptions();
    setupNativeSource();
    loadLanInfo();
    switchManageTab(state.manageTab || "import");
    window.setTimeout(() => $("#manage-close")?.focus({ preventScroll: true }), 60);
  }

  function closeManage() {
    state.manageOpen = false;
    const modal = $("#manage-modal");
    if (modal) modal.hidden = true;
    if (!state.themeOpen) document.body.classList.remove("modal-open");
  }

  function switchManageTab(tab) {
    state.manageTab = tab;
    $$(".modal-tab").forEach((button) => {
      const active = button.dataset.manageTab === tab;
      button.classList.toggle("active", active);
      button.setAttribute("aria-selected", String(active));
    });
    $$(".manage-tab-panel").forEach((panel) => {
      panel.hidden = panel.dataset.managePanel !== tab;
    });
  }

  function adminCard(question) {
    const status = Number(question.status ?? 1);
    const options = Array.isArray(question.options) ? question.options : [];
    const optionInputs = options.map((option, index) => `
      <label class="admin-option">选项 ${index + 1}
        <input class="admin-input edit-option" value="${escapeHTML(option)}">
      </label>
    `).join("");
    const answerOptions = options.map((_, index) => `
      <option value="${index}" ${index === Number(question.answer) ? "selected" : ""}>${index + 1}</option>
    `).join("");
    return `
      <article class="admin-item ${status ? "" : "is-hidden"}" data-id="${escapeHTML(question.id)}" data-status="${status}">
        <div class="admin-meta">
          <span>${escapeHTML(question.category_l1 || "")}</span>
          <span>${escapeHTML(question.era || "")}</span>
          <span>${escapeHTML(typeLabel(question))}</span>
          <span>${escapeHTML(question.id)}</span>
          <span class="admin-status ${status ? "" : "off"}">${status ? "在架" : "已屏蔽"}</span>
        </div>
        <textarea class="admin-textarea edit-question" aria-label="题干">${escapeHTML(question.question || "")}</textarea>
        <div class="admin-options">${optionInputs}</div>
        <div class="admin-row">
          <label>正确答案 <select class="select-input edit-answer">${answerOptions}</select></label>
          <label>举报次数 <strong>${Number(question.report_count || 0)}</strong></label>
        </div>
        <textarea class="admin-textarea edit-explanation" aria-label="解析" placeholder="解析">${escapeHTML(question.explanation || "")}</textarea>
        <div class="admin-actions">
          <button class="secondary-btn" type="button" data-action="save">保存修改</button>
          <button class="secondary-btn" type="button" data-action="toggle">${status ? "🚩 屏蔽" : "♻ 恢复"}</button>
        </div>
      </article>
    `;
  }

  function renderAdminList(container, questions) {
    if (!container) return;
    container.innerHTML = questions.length
      ? questions.map(adminCard).join("")
      : `<p class="admin-empty">没有找到题目。</p>`;
  }

  async function loadReview() {
    const category = $("#review-category") ? $("#review-category").value : "";
    const params = new URLSearchParams({ limit: "20", include_hidden: "1" });
    if (category) params.set("category", category);
    const button = $("#review-random");
    if (button) button.disabled = true;
    try {
      const payload = await fetchJson(`/api/questions/review?${params.toString()}`);
      state.adminQuestions = payload.questions || [];
      renderAdminList($("#review-list"), state.adminQuestions);
      showToast(`已随机抽检 ${state.adminQuestions.length} 题。`);
    } catch (error) {
      showToast(`抽检失败：${error.message}`);
    } finally {
      if (button) button.disabled = false;
    }
  }

  async function searchQuestions() {
    const input = $("#search-input");
    const keyword = input ? input.value.trim() : "";
    if (!keyword) {
      showToast("请输入关键词。");
      return;
    }
    const button = $("#search-btn");
    if (button) button.disabled = true;
    try {
      const params = new URLSearchParams({ q: keyword, limit: "20", include_hidden: "1" });
      const payload = await fetchJson(`/api/questions/search?${params.toString()}`);
      state.adminQuestions = payload.questions || [];
      renderAdminList($("#search-list"), state.adminQuestions);
      showToast(payload.questions && payload.questions.length ? `找到 ${payload.questions.length} 题。` : "没有找到相关题目。");
    } catch (error) {
      showToast(`搜索失败：${error.message}`);
    } finally {
      if (button) button.disabled = false;
    }
  }

  async function handleAdminClick(event) {
    const button = event.target.closest("[data-action]");
    if (!button) return;
    const item = button.closest(".admin-item");
    if (!item) return;
    const id = item.dataset.id;
    const action = button.dataset.action;
    if (action === "save") {
      const question = item.querySelector(".edit-question")?.value.trim() || "";
      const options = $$(".edit-option", item).map((input) => input.value.trim());
      const answer = Number(item.querySelector(".edit-answer")?.value);
      const explanation = item.querySelector(".edit-explanation")?.value.trim() || "";
      try {
        const updated = await fetchJson(`/api/questions/${encodeURIComponent(id)}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ question, options, answer, explanation }),
        });
        item.outerHTML = adminCard(updated);
        showToast("题目已保存。");
      } catch (error) {
        showToast(`保存失败：${error.message}`);
      }
    } else if (action === "toggle") {
      const status = Number(item.dataset.status);
      const endpoint = status ? "hide" : "restore";
      try {
        const result = await fetchJson(`/api/questions/${encodeURIComponent(id)}/${endpoint}`, { method: "POST" });
        item.dataset.status = String(result.status);
        item.classList.toggle("is-hidden", Number(result.status) === 0);
        const badge = item.querySelector(".admin-status");
        if (badge) {
          badge.textContent = Number(result.status) ? "在架" : "已屏蔽";
          badge.classList.toggle("off", Number(result.status) === 0);
        }
        const toggleButton = item.querySelector('[data-action="toggle"]');
        if (toggleButton) toggleButton.textContent = Number(result.status) ? "🚩 屏蔽" : "♻ 恢复";
        try {
          await refreshCategories();
        } catch (_) {
          // ignore
        }
        showToast(Number(result.status) ? "题目已恢复上架。" : "题目已屏蔽。");
      } catch (error) {
        showToast(`${status ? "屏蔽" : "恢复"}失败：${error.message}`);
      }
    }
  }

  function setImportState(active, text = "") {
    const progress = $("#import-progress");
    const bar = $("#import-progress-bar");
    const status = $("#import-status");
    const pick = $("#import-pick");
    if (progress) progress.hidden = !active;
    if (active && bar) bar.style.width = "0%";
    if (status && text) status.textContent = text;
    if (pick) pick.disabled = active;
  }

  async function nativeImport() {
    if (!state.native || !state.native.isLocal || !state.native.importDb) return;
    setImportState(true, "正在打开文件选择器…");
    try {
      const result = await state.native.importDb();
      if (!result || result.cancelled) {
        setImportState(false, "已取消导入。");
        return;
      }
      setImportState(true, "导入完成，正在刷新统计…");
      await refreshCategories();
      const message = `导入完成：新增 ${formatCount(result.imported || 0)} 题，跳过 ${formatCount(result.skipped || 0)} 题，共检查 ${formatCount(result.total || 0)} 题。`;
      if ($("#import-status")) $("#import-status").textContent = message;
      showToast("资源库已导入，无需重启。");
    } catch (error) {
      if ($("#import-status")) $("#import-status").textContent = `导入失败：${error.message || error}`;
      showToast("导入失败，请检查文件格式。");
    } finally {
      const progress = $("#import-progress");
      if (progress) progress.hidden = true;
      const pick = $("#import-pick");
      if (pick) pick.disabled = false;
    }
  }

  function uploadImportFile(file) {
    if (!file) return;
    const native = state.native;
    if (native && native.isLocal && native.importDb) {
      nativeImport();
      return;
    }
    setImportState(true, "正在上传资源库…");
    const form = new FormData();
    form.append("file", file);
    const xhr = new XMLHttpRequest();
    xhr.open("POST", API_BASE + "/api/import_db");
    xhr.upload.onprogress = (event) => {
      if (!event.lengthComputable) return;
      const percent = Math.round((event.loaded / event.total) * 100);
      if ($("#import-progress-bar")) $("#import-progress-bar").style.width = `${percent}%`;
      if ($("#import-status")) $("#import-status").textContent = `上传中 ${percent}%…`;
    };
    xhr.onload = async () => {
      let payload = null;
      try {
        payload = JSON.parse(xhr.responseText || "{}");
      } catch (_) {
        payload = null;
      }
      if (xhr.status >= 200 && xhr.status < 300 && payload) {
        if ($("#import-progress-bar")) $("#import-progress-bar").style.width = "100%";
        if ($("#import-status")) $("#import-status").textContent = "上传完成，后台合并并刷新内存索引…";
        try {
          await refreshCategories();
        } catch (error) {
          showToast(`统计刷新失败：${error.message}`);
        }
        const message = `导入完成：新增 ${formatCount(payload.imported || 0)} 题，跳过 ${formatCount(payload.skipped || 0)} 题，共检查 ${formatCount(payload.total || 0)} 题。`;
        if ($("#import-status")) $("#import-status").textContent = message;
        showToast("资源库已导入，无需重启。");
      } else {
        const detail = payload && payload.detail ? payload.detail : "导入失败";
        if ($("#import-status")) $("#import-status").textContent = detail;
        showToast(detail);
      }
      finishImport();
    };
    xhr.onerror = () => {
      if ($("#import-status")) $("#import-status").textContent = "网络错误，导入失败。";
      showToast("网络错误，导入失败。");
      finishImport();
    };
    xhr.send(form);
    function finishImport() {
      if ($("#import-progress")) $("#import-progress").hidden = true;
      if ($("#import-pick")) $("#import-pick").disabled = false;
      if ($("#import-file")) $("#import-file").value = "";
    }
  }

  function setupNativeSource() {
    const section = $("#native-source");
    if (!section) return;
    const native = state.native;
    if (!native || !native.available) {
      section.hidden = true;
      return;
    }
    section.hidden = false;
    const config = (native.getSourceConfig && native.getSourceConfig()) || {};
    const mode = config.mode || (native.isLocal ? "local" : "server");
    $$('input[name="native-source-mode"]').forEach((radio) => {
      radio.checked = radio.value === mode;
      radio.onchange = () => {
        const isServer = radio.value === "server";
        const input = $("#native-server-url");
        if (input) input.disabled = !isServer;
      };
    });
    const urlInput = $("#native-server-url");
    if (urlInput) {
      urlInput.value = config.serverUrl || localStorage.getItem("buhuihua_server_url") || localStorage.getItem("qingjian_server_url") || "";
      urlInput.disabled = mode !== "server";
    }
    const pick = $("#import-pick");
    if (pick) pick.textContent = mode === "local" ? "选择 .db 资源库" : "选择 .db / .json 文件";
  }

  function setupManage() {
    const modal = $("#manage-modal");
    if (!modal) return;
    $("#manage-btn")?.addEventListener("click", openManage);
    $("#manage-btn-mobile")?.addEventListener("click", openManage);
    $("#manage-close")?.addEventListener("click", closeManage);
    $("#manage-done")?.addEventListener("click", closeManage);
    $$("[data-close-manage]").forEach((element) => element.addEventListener("click", closeManage));
    $("#manage-refresh")?.addEventListener("click", async () => {
      try {
        await refreshCategories();
        showToast("统计已刷新。");
      } catch (error) {
        showToast(`刷新失败：${error.message}`);
      }
    });
    $$(".modal-tab").forEach((button) => {
      button.addEventListener("click", () => switchManageTab(button.dataset.manageTab));
    });
    $("#review-random")?.addEventListener("click", loadReview);
    $("#search-btn")?.addEventListener("click", searchQuestions);
    $("#search-input")?.addEventListener("keydown", (event) => {
      if (event.key === "Enter") {
        event.preventDefault();
        searchQuestions();
      }
    });
    $("#review-list")?.addEventListener("click", handleAdminClick);
    $("#search-list")?.addEventListener("click", handleAdminClick);
    $("#import-pick")?.addEventListener("click", () => {
      if (state.native && state.native.isLocal && state.native.importDb) nativeImport();
      else $("#import-file")?.click();
    });
    $("#import-file")?.addEventListener("change", (event) => {
      const file = event.target.files && event.target.files[0];
      uploadImportFile(file);
    });
    $("#native-source-save")?.addEventListener("click", () => {
      const native = state.native;
      if (!native || !native.setSource) return;
      const selected = $('input[name="native-source-mode"]:checked');
      const mode = selected ? selected.value : "local";
      const urlInput = $("#native-server-url");
      const url = urlInput ? urlInput.value.trim() : "";
      if (mode === "server" && !/^https?:\/\//i.test(url)) {
        showToast("请填写以 http:// 或 https:// 开头的电脑端地址。");
        return;
      }
      native.setSource(mode, url);
      showToast("数据源已保存，正在重载…");
      window.setTimeout(() => window.location.reload(), 250);
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && state.manageOpen) closeManage();
    });
  }

  function setupPWA() {
    if ("serviceWorker" in navigator) {
      window.addEventListener("load", () => {
        navigator.serviceWorker.register("/service-worker.js").catch(() => {
          // 本地 http 或 file:// 环境下注册失败不影响答题。
        });
      });
    }
    const installButtons = $$(".install-btn");
    const showInstallButtons = (show) => installButtons.forEach((button) => {
      button.hidden = !show;
    });
    window.addEventListener("beforeinstallprompt", (event) => {
      event.preventDefault();
      state.installPrompt = event;
      showInstallButtons(true);
    });
    installButtons.forEach((button) => {
      button.addEventListener("click", async () => {
        if (!state.installPrompt) {
          showToast("在浏览器菜单中选择“安装应用 / 添加到主屏幕”。");
          return;
        }
        state.installPrompt.prompt();
        await state.installPrompt.userChoice;
        state.installPrompt = null;
        showInstallButtons(false);
      });
    });
    window.addEventListener("appinstalled", () => {
      showInstallButtons(false);
      showToast("已安装到桌面。");
    });
    if (window.matchMedia && window.matchMedia("(display-mode: standalone)").matches) {
      showInstallButtons(false);
    }
  }

  function bindEvents() {
    $("#mode-tabs")?.addEventListener("click", (event) => {
      const tab = event.target.closest("[data-mode]");
      if (!tab) return;
      openHubMode(tab.dataset.mode);
    });
    $("#stage-list")?.addEventListener("click", (event) => {
      const card = event.target.closest("[data-stage]");
      if (!card) return;
      state.stage = Number(card.dataset.stage);
      renderStages();
      updateSelectionUI();
    });
    $("#practice-tabs")?.addEventListener("click", (event) => {
      const tab = event.target.closest("[data-practice]");
      if (!tab) return;
      state.practice = tab.dataset.practice;
      applyModeUI();
    });
    $("#practice-type")?.addEventListener("change", (event) => {
      state.practiceType = event.target.value;
      updateSummaryText();
    });
    $("#category-grid")?.addEventListener("click", (event) => {
      const card = event.target.closest("[data-category]");
      if (!card) return;
      state.category = card.dataset.category || "";
      renderCategories();
      updateSelectionUI();
    });
    $("#all-category")?.addEventListener("click", () => {
      state.category = "";
      renderCategories();
      updateSelectionUI();
    });
    $("#start-btn")?.addEventListener("click", startCurrentMode);
    $("#back-btn")?.addEventListener("click", backHome);
    $("#next-btn")?.addEventListener("click", nextQuestionV2);
    $("#report-btn")?.addEventListener("click", reportQuestion);
    $("#favorite-btn")?.addEventListener("click", toggleFavoriteV2);
    $("#hide-btn")?.addEventListener("click", hideCurrentV2);
    $("#sound-toggle")?.addEventListener("click", toggleSound);
    $("#auto-next-toggle")?.addEventListener("click", toggleAutoNext);
    $("#brand-home")?.addEventListener("click", backHome);
    $("#again-btn")?.addEventListener("click", repeatLastRun);
    $("#home-btn")?.addEventListener("click", showHome);
    $$(".install-btn").forEach((button) => {
      button.addEventListener("click", () => {
        if (!state.installPrompt) showToast("在浏览器菜单中选择“安装应用 / 添加到主屏幕”。");
      });
    });
    document.addEventListener("keydown", (event) => {
      if (state.themeOpen || state.manageOpen) return;
      if (state.screen !== "quiz") return;
      if (event.ctrlKey || event.metaKey || event.altKey) return;
      const tag = (event.target && event.target.tagName) || "";
      if (["INPUT", "TEXTAREA", "SELECT"].includes(tag)) return;
      if (event.key === "Escape") {
        backHome();
        return;
      }
      const question = state.current || state.questions[state.index];
      if (!question) return;
      if (/^[1-4]$/.test(event.key) && !state.answered) {
        const index = Number(event.key) - 1;
        if (index < question.options.length) {
          event.preventDefault();
          answerQuestion(index);
        }
        return;
      }
      if ((event.key === "Enter" || event.key === " ") && state.answered) {
        event.preventDefault();
        nextQuestion();
      }
    });
  }

  function bindV2Events() {
    $$(".back-hub-btn").forEach((button) => button.addEventListener("click", () => {
      showHome();
      renderModeTabs();
    }));
    $("#profile-btn")?.addEventListener("click", openProfile);
    $("#collection-btn")?.addEventListener("click", openCollection);
    $("#quick-start-btn")?.addEventListener("click", startQuickQuiz);
    $("#weak-train-btn")?.addEventListener("click", async () => {
      if (!state.overview) return;
      try {
        const weakGroup = (state.overview.radar.weak || [])[0];
        const group = weakGroup ? RADAR_DIMENSIONS.find((item) => item.name === weakGroup.name) : null;
        const categories = group ? group.categories : [];
        const requests = [];
        requests.push(fetchJson(`/api/accounts/${state.account.account_id}/wrong?due_only=true`).catch(() => ({ items: [] })));
        if (categories.length) {
          requests.push(fetchJson(`/api/quiz/batch?limit=10&category=${encodeURIComponent(categories.join(","))}`).catch(() => ({ questions: [] })));
        }
        const [wrongPayload, batchPayload] = await Promise.all(requests);
        const questions = [];
        const ids = new Set();
        (wrongPayload.items || []).forEach((item) => {
          if (item.question && !ids.has(item.question.id)) {
            ids.add(item.question.id);
            questions.push(item.question);
          }
        });
        (batchPayload.questions || []).forEach((question) => {
          if (!ids.has(question.id)) {
            ids.add(question.id);
            questions.push(question);
          }
        });
        if (!questions.length) {
          showToast("弱项维度暂时没有可用题目。");
          return;
        }
        beginQuizV2(questions.slice(0, 10), {
          runMode: "review",
          label: `弱项特训 · ${weakGroup?.name || "综合"}`,
          config: { reviewType: "weak" },
        });
      } catch (error) {
        showToast(`弱项特训启动失败：${error.message}`);
      }
    });
    $("#topics-grid")?.addEventListener("click", (event) => {
      const card = event.target.closest("[data-topic]");
      if (!card || card.disabled) return;
      startTopicQuiz(card.dataset.topic);
    });
    $("#review-grid")?.addEventListener("click", (event) => {
      const card = event.target.closest("[data-review]");
      if (!card) return;
      const type = card.dataset.review;
      if (type === "due") startReviewWrong(true);
      else if (type === "wrong") startReviewWrong(false);
      else if (type === "favorite") startReviewFavorites();
      else if (type === "notes") openNotes();
      else if (type === "daily") startDailyV2();
      else if (type === "type") openReviewTypeBoard();
    });
    $("#review-board")?.addEventListener("click", (event) => {
      const button = event.target.closest("[data-review-type]");
      if (!button) return;
      startReviewType(button.dataset.reviewType);
    });
    $("#notes-search-btn")?.addEventListener("click", loadNotes);
    $("#notes-search")?.addEventListener("keydown", (event) => {
      if (event.key === "Enter") {
        event.preventDefault();
        loadNotes();
      }
    });
    $("#notes-export-btn")?.addEventListener("click", async () => {
      if (!state.account) return;
      try {
        const response = await fetch(`${API_BASE}/api/accounts/${state.account.account_id}/notes/export`);
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        const text = await response.text();
        const blob = new Blob([text], { type: "text/markdown;charset=utf-8" });
        const url = URL.createObjectURL(blob);
        const anchor = document.createElement("a");
        anchor.href = url;
        anchor.download = "history-notes.md";
        document.body.appendChild(anchor);
        anchor.click();
        anchor.remove();
        window.setTimeout(() => URL.revokeObjectURL(url), 1200);
      } catch (error) {
        showToast(`导出笔记失败：${error.message}`);
      }
    });
    $("#notes-list")?.addEventListener("click", async (event) => {
      const button = event.target.closest("[data-note-action]");
      if (!button) return;
      const noteId = Number(button.dataset.noteId);
      const item = state.notes.find((entry) => Number(entry.note.id) === noteId);
      if (!item) return;
      if (button.dataset.noteAction === "delete") {
        if (!window.confirm("删除这条历史笔记？")) return;
        try {
          await fetchJson(`/api/accounts/${state.account.account_id}/notes/${noteId}`, { method: "DELETE" });
          state.notes = state.notes.filter((entry) => Number(entry.note.id) !== noteId);
          renderNotes();
          showToast("笔记已删除。");
        } catch (error) {
          showToast(`删除失败：${error.message}`);
        }
      } else if (button.dataset.noteAction === "edit") {
        const next = window.prompt("编辑历史笔记", item.note.content);
        if (next === null || !next.trim()) return;
        try {
          await fetchJson(`/api/accounts/${state.account.account_id}/notes/${noteId}`, {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ content: next.trim() }),
          });
          item.note.content = next.trim();
          renderNotes();
          showToast("笔记已更新。");
        } catch (error) {
          showToast(`编辑失败：${error.message}`);
        }
      }
    });
    $("#collection-tabs")?.addEventListener("click", (event) => {
      const button = event.target.closest("[data-collection-tab]");
      if (!button) return;
      state.collectionTab = button.dataset.collectionTab;
      renderCollection();
    });
    $("#collection-body")?.addEventListener("click", async (event) => {
      const button = event.target.closest("[data-shop-item]");
      if (!button || !state.account) return;
      try {
        const result = await fetchJson(`/api/accounts/${state.account.account_id}/shop/${button.dataset.shopItem}`, { method: "POST" });
        showToast(result.new ? "兑换成功，已收入藏馆。" : "已经拥有这件藏品。");
        await refreshAccount();
      } catch (error) {
        showToast(`兑换失败：${error.message}`);
      }
    });
    $("#campaign-map")?.addEventListener("click", (event) => {
      const node = event.target.closest("[data-chapter][data-node]");
      if (!node || node.disabled) return;
      startCampaignNode(node.dataset.chapter, node.dataset.node);
    });
    $("#campaign-difficulty")?.addEventListener("change", (event) => {
      state.campaignDifficulty = Number(event.target.value) || 2;
      localStorage.setItem("buhuihua_campaign_difficulty", String(state.campaignDifficulty));
      renderCampaign();
    });
    $$("#timeline-tabs button").forEach((button) => {
      button.addEventListener("click", () => {
        state.timelineMode = button.dataset.timelineMode;
        $$("#timeline-tabs button").forEach((item) => item.classList.toggle("active", item === button));
        loadTimeline();
      });
    });
    $("#arcade-grid")?.addEventListener("click", (event) => {
      const card = event.target.closest("[data-arcade]");
      if (!card) return;
      const kind = card.dataset.arcade;
      if (kind === "sprint") startSprintV2();
      else if (kind === "survival") startSurvivalV2();
      else if (kind === "matching") openMatching();
      else if (kind === "map") openMapGame();
    });
    $("#profile-export-btn")?.addEventListener("click", exportAccountSave);
    $("#prop-fifty")?.addEventListener("click", useFifty);
    $("#prop-hint")?.addEventListener("click", useHint);
    $("#prop-skip")?.addEventListener("click", useSkip);
    $("#prop-revive")?.addEventListener("click", useRevive);
    $("#mark-wrong-btn")?.addEventListener("click", markWrong);
    $("#feedback-note-save")?.addEventListener("click", saveFeedbackNote);
    window.addEventListener("resize", () => {
      if ($("#matching-game")) drawMatchingLines();
    });
  }

  async function init() {
    document.title = `${APP_NAME} · 文学历史双端闯关`;
    loadPersistentState();
    applyTheme();
    renderModeTabs();
    renderStages();
    renderPracticeTabs();
    renderTypeOptions();
    renderEras();
    renderAchievements();
    renderThemeGrid();
    renderThemeControls();
    setupTheme();
    setupManage();
    setupNativeSource();
    setupAccount();
    bindEvents();
    bindV2Events();
    setupPWA();
    applyModeUI();
    updateToolbarToggles();
    updateFavoriteButtonV2();
    applyModeUI();
    initializeWallpaper();
    await loadAccounts();
    try {
      const [categoryPayload, metaPayload] = await Promise.all([
        fetchJson("/api/categories"),
        fetchJson("/api/meta"),
      ]);
      state.meta = metaPayload;
      state.total = categoryPayload.total || 0;
      state.categories = categoryPayload.categories || [];
      state.eras = categoryPayload.eras || [];
      state.qTypes = categoryPayload.q_types || [];
      state.popularities = categoryPayload.popularities || [];
      if ($("#home-total")) $("#home-total").textContent = formatCount(state.total);
      if ($("#side-total")) $("#side-total").textContent = formatCount(state.total);
      if ($("#home-category-count")) $("#home-category-count").textContent = String(state.categories.length);
      renderCategories();
      renderEras();
      renderManageStats();
      renderReviewCategoryOptions();
      renderTypeOptions();
      renderPracticeTabs();
      updateSide();
      updateSelectionUI();
      applyModeUI();
      await refreshAccount();
    } catch (error) {
      if ($("#home-total")) $("#home-total").textContent = "—";
      if ($("#category-grid")) $("#category-grid").innerHTML = `<p class="hint">题库连接失败：${escapeHTML(error.message)}</p>`;
      showToast("无法连接题库服务，请确认后端已启动。");
    }
  }

  init();
})();
