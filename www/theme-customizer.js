(function () {
  const KEY = "qh_custom_theme_v1";
  const PRESETS = [
    { id: "default", name: "朱砂故宫", accent: "#7C2621", bg: "#FAF6F0", card: "#FFFFFF", text: "#26201C", dark: false },
    { id: "celadon", name: "宋代青绿", accent: "#2D6A60", bg: "#EFF6F3", card: "#FFFFFF", text: "#1E2D2A", dark: false },
    { id: "ink",     name: "墨韵徽派", accent: "#2E3A46", bg: "#F4F5F7", card: "#FFFFFF", text: "#1F2429", dark: false },
    { id: "amber",   name: "敦煌琥珀", accent: "#9C5B24", bg: "#FBF5EB", card: "#FFFFFF", text: "#2D2218", dark: false },
    { id: "indigo",  name: "靛蓝青花", accent: "#244C7E", bg: "#F1F5FA", card: "#FFFFFF", text: "#1B2636", dark: false },
    { id: "night",   name: "暗夜护眼", accent: "#D4A359", bg: "#171A21", card: "#222630", text: "#E8E4DC", dark: true }
  ];

  function loadTheme() {
    try { return JSON.parse(localStorage.getItem(KEY) || "null"); } catch { return null; }
  }

  function applyTheme(t) {
    let style = document.getElementById("qh-theme-override");
    if (!t || t.id === "default") {
      if (style) style.remove();
      localStorage.removeItem(KEY);
      return;
    }
    localStorage.setItem(KEY, JSON.stringify(t));
    if (!style) {
      style = document.createElement("style");
      style.id = "qh-theme-override";
      document.head.appendChild(style);
    }
    const accent = t.accent || "#2D6A60";
    const bg = t.bg || "#EFF6F3";
    const dark = Boolean(t.dark);
    const card = t.card || (dark ? "#222630" : "#FFFFFF");
    const text = t.text || (dark ? "#E8E4DC" : "#1F2429");
    const border = dark ? "rgba(255,255,255,0.12)" : "rgba(0,0,0,0.08)";
    style.textContent = `
      :root {
        --accent: ${accent} !important;
        --primary: ${accent} !important;
        --brand: ${accent} !important;
        --cinnabar: ${accent} !important;
        --bg: ${bg} !important;
        --paper: ${bg} !important;
        --surface: ${card} !important;
        --card-bg: ${card} !important;
        --ink: ${text} !important;
        --text: ${text} !important;
      }
      html, body { background: ${bg} !important; color: ${text} !important; }
      button.primary, .btn-primary, .primary-btn, .cta-btn, .btn-accent,
      button[class*="primary"], a[class*="primary"] {
        background: ${accent} !important; border-color: ${accent} !important; color: #FFFFFF !important;
      }
      ${dark ? `
        .card, .panel, .sheet, .modal, section, header, nav, input, select, textarea {
          background-color: ${card} !important; color: ${text} !important; border-color: ${border} !important;
        }
      ` : ""}
    `;
  }

  function mountUI() {
    if (document.getElementById("qh-theme-fab")) return;
    const fab = document.createElement("button");
    fab.id = "qh-theme-fab";
    fab.type = "button";
    fab.title = "自定义主题颜色";
    fab.textContent = "🎨";
    fab.style.cssText = "position:fixed;right:14px;bottom:86px;z-index:99998;width:44px;height:44px;border-radius:50%;border:1px solid rgba(0,0,0,0.12);background:rgba(255,255,255,0.92);box-shadow:0 4px 14px rgba(0,0,0,0.18);font-size:20px;display:flex;align-items:center;justify-content:center;cursor:pointer;";

    const mask = document.createElement("div");
    mask.id = "qh-theme-mask";
    mask.style.cssText = "position:fixed;inset:0;z-index:99999;background:rgba(0,0,0,0.42);display:none;align-items:flex-end;justify-content:center;padding:12px;";
    mask.innerHTML = `
      <div id="qh-theme-box" style="width:100%;max-width:420px;background:#fff;color:#222;border-radius:18px;padding:18px 16px 20px;box-shadow:0 12px 32px rgba(0,0,0,0.25);font-family:sans-serif;">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
          <strong style="font-size:16px;">主题颜色自定义</strong>
          <button id="qh-theme-close" type="button" style="border:none;background:#f2f2f2;border-radius:8px;padding:4px 10px;font-size:13px;cursor:pointer;">关闭</button>
        </div>
        <div id="qh-preset-grid" style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-bottom:14px;"></div>
        <div style="display:flex;gap:12px;align-items:center;justify-content:space-between;background:#f7f7f7;padding:10px 12px;border-radius:12px;margin-bottom:12px;">
          <label style="font-size:13px;display:flex;align-items:center;gap:6px;">主色调 <input id="qh-pick-accent" type="color" value="#2D6A60" style="width:32px;height:28px;border:none;background:none;cursor:pointer;"></label>
          <label style="font-size:13px;display:flex;align-items:center;gap:6px;">背景色 <input id="qh-pick-bg" type="color" value="#EFF6F3" style="width:32px;height:28px;border:none;background:none;cursor:pointer;"></label>
          <button id="qh-apply-custom" type="button" style="border:none;background:#2D6A60;color:#fff;border-radius:8px;padding:6px 12px;font-size:13px;cursor:pointer;">应用</button>
        </div>
        <div style="background:#f7f7f7;padding:10px 12px;border-radius:12px;margin-bottom:10px;">
          <div style="font-size:12px;color:#555;margin-bottom:6px;font-weight:600;">🎯 全玩法限定维度（闪电战/生存/侦探/配对等通用，不影响时代闯关和地标图）</div>
          <select id="qh-global-dim" style="width:100%;padding:7px 10px;border-radius:8px;border:1px solid #ddd;background:#fff;color:#222;font-size:13px;">
            <option value="">全部维度（默认混抽）</option>
            <option value="王朝与政治史">王朝与政治史</option>
            <option value="制度与经济史">制度与经济史</option>
            <option value="军事与战役史">军事与战役史</option>
            <option value="人物生平与标签">人物生平与标签</option>
            <option value="人物关系网">人物关系网</option>
            <option value="历史地理与古今地名">历史地理与古今地名</option>
            <option value="社会生活与民俗">社会生活与民俗</option>
            <option value="器物文物与书画">器物文物与书画</option>
            <option value="古籍与中外名著">古籍与中外名著</option>
            <option value="诗词歌赋">诗词歌赋</option>
            <option value="成语典故与俗语">成语典故与俗语</option>
            <option value="神话与史诗传说">神话与史诗传说</option>
            <option value="世界史与中外对照">世界史与中外对照</option>
            <option value="经典电影与动漫">经典电影与动漫</option>
          </select>
        </div>
        <button id="qh-reset-theme" type="button" style="width:100%;border:1px solid #ddd;background:#fff;color:#444;border-radius:10px;padding:8px;font-size:13px;cursor:pointer;margin-bottom:8px;">恢复默认主题</button>
        <button id="qh-import-json-btn" type="button" style="width:100%;border:none;background:#2D6A60;color:#fff;border-radius:10px;padding:9px;font-size:13px;font-weight:600;cursor:pointer;">📥 导入 .json 题库（小米备用）</button>
        <input id="qh-import-json-input" type="file" accept=".json,application/json,text/plain,*/*" style="display:none;" />
      </div>
    `;

    document.body.appendChild(fab);
    document.body.appendChild(mask);

    const grid = mask.querySelector("#qh-preset-grid");
    PRESETS.forEach((p) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.style.cssText = `border:1px solid rgba(0,0,0,0.1);border-radius:10px;padding:8px 6px;background:${p.bg};color:${p.text};font-size:12px;font-weight:600;display:flex;align-items:center;justify-content:center;gap:6px;cursor:pointer;`;
      btn.innerHTML = `<span style="width:12px;height:12px;border-radius:50%;background:${p.accent};display:inline-block;"></span>${p.name}`;
      btn.onclick = () => { applyTheme(p); mask.style.display = "none"; };
      grid.appendChild(btn);
    });

    fab.onclick = () => {
      const cur = loadTheme();
      if (cur) {
        mask.querySelector("#qh-pick-accent").value = cur.accent || "#2D6A60";
        mask.querySelector("#qh-pick-bg").value = cur.bg || "#EFF6F3";
      }
      const dSel = mask.querySelector("#qh-global-dim");
      if (dSel) dSel.value = selectedDim || "";
      mask.style.display = "flex";
    };
    const dimSel = mask.querySelector("#qh-global-dim");
    if (dimSel) {
      dimSel.value = selectedDim || "";
      dimSel.onchange = () => {
        selectedDim = dimSel.value || "";
        if (selectedDim) localStorage.setItem(DIM_KEY, selectedDim);
        else localStorage.removeItem(DIM_KEY);
        renderDimBadge();
      };
    }
    renderDimBadge();
    mountBottomNav();
    injectMobileLayoutCSS();
    mask.onclick = (e) => { if (e.target === mask) mask.style.display = "none"; };
    mask.querySelector("#qh-theme-close").onclick = () => { mask.style.display = "none"; };
    mask.querySelector("#qh-apply-custom").onclick = () => {
      const accent = mask.querySelector("#qh-pick-accent").value;
      const bg = mask.querySelector("#qh-pick-bg").value;
      const r = parseInt(bg.slice(1,3),16), g = parseInt(bg.slice(3,5),16), b = parseInt(bg.slice(5,7),16);
      const dark = (0.299*r + 0.587*g + 0.114*b) < 120;
      applyTheme({ id: "custom", name: "自定义", accent, bg, dark });
      mask.style.display = "none";
    };
    mask.querySelector("#qh-reset-theme").onclick = () => { applyTheme(null); mask.style.display = "none"; };
    const jBtn = mask.querySelector("#qh-import-json-btn");
    const jInp = mask.querySelector("#qh-import-json-input");
    if (jBtn && jInp) {
      jBtn.onclick = () => jInp.click();
      jInp.onchange = async (ev) => {
        const f = ev.target.files && ev.target.files[0];
        if (!f) return;
        jBtn.textContent = "正在导入，请稍候...";
        jBtn.disabled = true;
        try {
          const raw = await f.text();
          const data = JSON.parse(raw);
          const list = Array.isArray(data) ? data : (data.questions || []);
          if (typeof window.QINGJIAN_IMPORT_JSON !== "function") throw new Error("当前非手机离线环境");
          const cnt = await window.QINGJIAN_IMPORT_JSON(list);
          alert("导入完成，已写入 " + cnt + " 道题！即将刷新页面。");
          location.reload();
        } catch (err) {
          alert("JSON导入失败: " + (err && err.message ? err.message : err));
        } finally {
          jBtn.textContent = "📥 导入 .json 题库（小米备用）";
          jBtn.disabled = false;
          jInp.value = "";
        }
      };
    }
  }


  // ====== 增强 1：维度刷题自定义题量（10 / 30 / 50 / 100 / 200 题）======
  const CNT_KEY = "qh_custom_quiz_count_v1";
  const DIM_KEY = "qh_global_dim_v1";
  let selectedCount = Number(localStorage.getItem(CNT_KEY) || "10") || 10;
  let selectedDim = localStorage.getItem(DIM_KEY) || "";

  function renderDimBadge() {
    let badge = document.getElementById("qh-dim-badge");
    if (!selectedDim) {
      if (badge) badge.remove();
      return;
    }
    if (!badge) {
      badge = document.createElement("button");
      badge.id = "qh-dim-badge";
      badge.type = "button";
      badge.style.cssText = "position:fixed;left:12px;bottom:88px;z-index:99997;border:none;border-radius:999px;padding:6px 12px;background:rgba(45,106,96,0.92);color:#fff;font-size:12px;font-weight:600;box-shadow:0 3px 10px rgba(0,0,0,0.18);cursor:pointer;";
      badge.onclick = () => {
        selectedDim = "";
        localStorage.removeItem(DIM_KEY);
        const sel = document.getElementById("qh-global-dim");
        if (sel) sel.value = "";
        renderDimBadge();
      };
      document.body.appendChild(badge);
    }
    badge.textContent = "🎯 " + selectedDim + " ×";
  }

  // 包装 fetch：当用户选择了 30/50/100/200 题时，自动替换维度快练请求中的 count/limit=10
  const _origFetch = window.fetch.bind(window);
  window.fetch = function(input, init) {
    try {
      let _u = typeof input === "string" ? input : (input && input.url ? input.url : "");
      const _isFixedMode = /campaign|chapter|era_map|landmark|geo_map|import|account|profile|stats|radar|wrong|note|card|daily|achievement/i.test(_u);
      const _isDrawApi = /\/api\/(quiz|questions|practice|session|start|draw|arcade|blitz|survival|detective|timeline|match)/i.test(_u);
      if (selectedDim && _isDrawApi && !_isFixedMode) {
        if (typeof input === "string" && !/[?&](category_l1|category)=/i.test(input)) {
          input = input + (input.includes("?") ? "&" : "?") + "category_l1=" + encodeURIComponent(selectedDim);
          _u = input;
        }
        if (init && typeof init.body === "string" && init.body.trim().startsWith("{")) {
          try {
            const bObj = JSON.parse(init.body);
            if (!bObj.category_l1 && !bObj.category) {
              bObj.category_l1 = selectedDim;
              init = Object.assign({}, init, { body: JSON.stringify(bObj) });
            }
          } catch (_de) {}
        }
      }
      if (selectedCount > 10) {
        let url = typeof input === "string" ? input : (input && input.url ? input.url : "");
        const isQuizApi = /\/api\/(quiz|questions|practice|session|start|draw)/i.test(url);
        if (isQuizApi) {
          if (typeof input === "string" && /([?&](count|limit|size|num)=)\d+/i.test(url)) {
            input = url.replace(/([?&](count|limit|size|num)=)\d+/gi, "$1" + selectedCount);
          }
          if (init && typeof init.body === "string" && init.body.trim().startsWith("{")) {
            try {
              const bodyObj = JSON.parse(init.body);
              let changed = false;
              for (const k of ["count", "limit", "size", "num", "question_count"]) {
                if (typeof bodyObj[k] === "number" && bodyObj[k] >= 8 && bodyObj[k] <= 20) {
                  bodyObj[k] = selectedCount;
                  changed = true;
                }
              }
              if (changed) {
                init = Object.assign({}, init, { body: JSON.stringify(bodyObj) });
              }
            } catch (_e) {}
          }
        }
      }
    } catch (_fe) {}
    return _origFetch(input, init);
  };

  function mountCountBar() {
    if (document.getElementById("qh-count-bar")) return;
    const btns = Array.from(document.querySelectorAll("button"));
    const startBtn = btns.find((b) => (b.textContent || "").includes("开始维度快练"));
    if (!startBtn || !startBtn.parentElement) return;
    const bar = document.createElement("div");
    bar.id = "qh-count-bar";
    bar.style.cssText = "display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin:10px 0 8px;width:100%;";
    const lbl = document.createElement("span");
    lbl.textContent = "刷题题量：";
    lbl.style.cssText = "font-size:13px;opacity:0.8;font-weight:600;";
    bar.appendChild(lbl);
    [10, 30, 50, 100, 200].forEach((n) => {
      const chip = document.createElement("button");
      chip.type = "button";
      chip.dataset.cnt = String(n);
      chip.textContent = n + "题";
      const active = n === selectedCount;
      chip.style.cssText = `border:1px solid rgba(0,0,0,0.15);border-radius:999px;padding:4px 11px;font-size:12px;font-weight:600;cursor:pointer;background:${active ? "#7C2621" : "#fff"};color:${active ? "#fff" : "#333"};`;
      chip.onclick = () => {
        selectedCount = n;
        localStorage.setItem(CNT_KEY, String(n));
        bar.querySelectorAll("button[data-cnt]").forEach((el) => {
          const isAct = Number(el.dataset.cnt) === n;
          el.style.background = isAct ? "var(--accent, #7C2621)" : "#fff";
          el.style.color = isAct ? "#fff" : "#333";
        });
      };
      bar.appendChild(chip);
    });
    startBtn.parentElement.insertBefore(bar, startBtn);
  }

  // ====== 增强 2：小米14全面屏左滑/系统返回手势支持 ======
  function findVisibleBackButton() {
    const mask = document.getElementById("qh-theme-mask");
    if (mask && mask.style.display !== "none") return mask.querySelector("#qh-theme-close");
    const cands = Array.from(document.querySelectorAll("button, a, [role='button']"));
    const visible = cands.filter((el) => el.offsetParent !== null && el.getBoundingClientRect().width > 0);
    const kwOrder = ["返回大厅", "返回地图", "返回上一页", "返回", "关闭", "退出"];
    for (const kw of kwOrder) {
      const hit = visible.find((el) => (el.textContent || "").trim().includes(kw));
      if (hit) return hit;
    }
    return null;
  }

  let lastBackToast = 0;
  function handleSmartBack() {
    const modeDrawer = document.getElementById("qh-modes-mask");
    if (modeDrawer && modeDrawer.style.display !== "none") {
      modeDrawer.style.display = "none";
      return "handled";
    }
    const btn = findVisibleBackButton();
    if (btn) {
      btn.click();
      setTimeout(() => { try { history.pushState({ qh: 1 }, ""); } catch (_e) {} }, 60);
      return "handled";
    }
    const now = Date.now();
    if (now - lastBackToast < 2000) {
      return "exit";
    }
    lastBackToast = now;
    try { history.pushState({ qh: 1 }, ""); } catch (_e) {}
    let tip = document.getElementById("qh-back-tip");
    if (!tip) {
      tip = document.createElement("div");
      tip.id = "qh-back-tip";
      tip.style.cssText = "position:fixed;left:50%;bottom:84px;transform:translateX(-50%);z-index:99999;background:rgba(0,0,0,0.82);color:#fff;padding:8px 16px;border-radius:999px;font-size:13px;pointer-events:none;transition:opacity 0.25s;";
      document.body.appendChild(tip);
    }
    tip.textContent = "再滑一次退出应用";
    tip.style.opacity = "1";
    setTimeout(() => { tip.style.opacity = "0"; }, 1600);
    return "toast";
  }
  window.__qhNativeBack = handleSmartBack;

  // ====== 增强 3：原生风格 5 格底部导航栏（免长距离下滑，一屏直达全部玩法）======
  function clickByKeywords(keywords) {
    const els = Array.from(document.querySelectorAll("button, a, [role='button'], .card, .mode-card, [onclick]"));
    for (const kw of keywords) {
      const hit = els.find((el) => {
        if (el.closest("#qh-bottom-nav") || el.closest("#qh-modes-mask") || el.closest("#qh-theme-mask")) return false;
        const t = (el.textContent || "").trim();
        return t.includes(kw) && el.getBoundingClientRect().width > 0;
      });
      if (hit) { hit.click(); return true; }
    }
    return false;
  }

  function injectMobileLayoutCSS() {
    if (document.getElementById("qh-mobile-layout-css")) return;
    const st = document.createElement("style");
    st.id = "qh-mobile-layout-css";
    st.textContent = `
      @media (max-width: 820px) {
        html, body { overflow-x: hidden !important; -webkit-tap-highlight-color: transparent; }
        body { padding-bottom: calc(80px + env(safe-area-inset-bottom, 0px)) !important; }
        header, .topbar, .app-header, .nav-header {
          padding: 8px 12px !important;
          gap: 6px !important;
          flex-wrap: wrap !important;
        }
        main, .container, .app-shell, .view-shell, .lobby-shell, section {
          padding-left: 10px !important;
          padding-right: 10px !important;
          max-width: 100vw !important;
          box-sizing: border-box !important;
        }
        .card, .panel, .mode-card, .section-card, .hero-card {
          padding: 12px 14px !important;
          margin-bottom: 10px !important;
          border-radius: 14px !important;
        }
        .mode-grid, .modes-grid, .cards-grid, .feature-grid {
          display: grid !important;
          grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
          gap: 10px !important;
        }
        h1 { font-size: 20px !important; line-height: 1.3 !important; }
        h2 { font-size: 17px !important; line-height: 1.3 !important; }
        button { touch-action: manipulation; }
      }
      #qh-theme-fab {
        bottom: calc(74px + env(safe-area-inset-bottom, 0px)) !important;
        right: 12px !important;
        width: 40px !important;
        height: 40px !important;
        font-size: 18px !important;
      }
    `;
    document.head.appendChild(st);
  }

  function mountBottomNav() {
    if (document.getElementById("qh-bottom-nav")) return;
    document.body.style.paddingBottom = "calc(76px + env(safe-area-inset-bottom, 0px))";

    const nav = document.createElement("nav");
    nav.id = "qh-bottom-nav";
    nav.style.cssText = "position:fixed;left:0;right:0;bottom:0;z-index:99990;height:calc(60px + env(safe-area-inset-bottom, 0px));box-sizing:border-box;padding-bottom:env(safe-area-inset-bottom, 0px);background:rgba(255,255,255,0.96);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);border-top:1px solid rgba(0,0,0,0.08);display:grid;grid-template-columns:repeat(5,1fr);align-items:center;box-shadow:0 -2px 12px rgba(0,0,0,0.06);font-family:sans-serif;";

    const tabs = [
      { id: "home",    icon: "🏠", label: "大厅" },
      { id: "map",     icon: "🗺️", label: "闯关" },
      { id: "modes",   icon: "🎮", label: "玩法" },
      { id: "gallery", icon: "🏛️", label: "藏馆" },
      { id: "mine",    icon: "👤", label: "我的" }
    ];

    const modeMask = document.createElement("div");
    modeMask.id = "qh-modes-mask";
    modeMask.style.cssText = "position:fixed;inset:0;z-index:99995;background:rgba(0,0,0,0.42);display:none;align-items:flex-end;justify-content:center;padding:12px 12px 72px;";
    modeMask.innerHTML = `
      <div style="width:100%;max-width:440px;background:#fff;color:#222;border-radius:18px;padding:16px;box-shadow:0 12px 32px rgba(0,0,0,0.25);font-family:sans-serif;">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
          <strong style="font-size:16px;">🎮 全部玩法直达</strong>
          <button id="qh-modes-close" type="button" style="border:none;background:#f2f2f2;border-radius:8px;padding:4px 10px;font-size:13px;cursor:pointer;">关闭</button>
        </div>
        <div id="qh-modes-grid" style="display:grid;grid-template-columns:repeat(2,1fr);gap:10px;"></div>
      </div>
    `;
    document.body.appendChild(modeMask);
    modeMask.onclick = (e) => { if (e.target === modeMask) modeMask.style.display = "none"; };
    modeMask.querySelector("#qh-modes-close").onclick = () => { modeMask.style.display = "none"; };

    const modeList = [
      { icon: "⚡", name: "60秒闪电战", kws: ["60秒", "闪电战", "极速"] },
      { icon: "🕵️", name: "时空侦探",   kws: ["时空侦探", "侦探"] },
      { icon: "⏳", name: "时间轴挑战", kws: ["时间轴", "年代排序"] },
      { icon: "📍", name: "历史地标图", kws: ["历史地标", "地标", "地图寻踪"] },
      { icon: "🧩", name: "配对连连看", kws: ["配对", "连连看"] },
      { icon: "❤️", name: "三命生存",   kws: ["三命", "生存"] },
      { icon: "🎯", name: "维度快练",   kws: ["开始维度快练", "维度快练"] },
      { icon: "📖", name: "错题本/笔记", kws: ["错题", "笔记", "复习"] }
    ];
    const mGrid = modeMask.querySelector("#qh-modes-grid");
    modeList.forEach((m) => {
      const b = document.createElement("button");
      b.type = "button";
      b.style.cssText = "border:1px solid rgba(0,0,0,0.08);border-radius:12px;padding:12px 10px;background:#faf8f5;color:#222;font-size:14px;font-weight:600;display:flex;align-items:center;gap:8px;cursor:pointer;text-align:left;";
      b.innerHTML = `<span style="font-size:18px;">${m.icon}</span><span>${m.name}</span>`;
      b.onclick = () => {
        modeMask.style.display = "none";
        if (!clickByKeywords(m.kws)) {
          clickByKeywords(["返回大厅"]);
          setTimeout(() => clickByKeywords(m.kws), 180);
        }
      };
      mGrid.appendChild(b);
    });

    function setActive(tabId) {
      nav.querySelectorAll("button[data-tab]").forEach((b) => {
        const act = b.dataset.tab === tabId;
        b.style.color = act ? "var(--accent, #2D6A60)" : "#777";
        b.style.fontWeight = act ? "700" : "500";
      });
    }

    tabs.forEach((t) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.dataset.tab = t.id;
      btn.style.cssText = "border:none;background:none;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;font-size:11px;color:#777;cursor:pointer;padding:4px 0;";
      btn.innerHTML = `<span style="font-size:19px;line-height:1;">${t.icon}</span><span>${t.label}</span>`;
      btn.onclick = () => {
        setActive(t.id);
        modeMask.style.display = "none";
        if (t.id === "home") {
          clickByKeywords(["返回大厅"]);
          window.scrollTo({ top: 0, behavior: "smooth" });
        } else if (t.id === "map") {
          if (!clickByKeywords(["时代闯关", "闯关地图", "时代冒险"])) {
            clickByKeywords(["返回大厅"]);
            setTimeout(() => clickByKeywords(["时代闯关", "闯关地图", "时代冒险"]), 180);
          }
        } else if (t.id === "modes") {
          modeMask.style.display = "flex";
        } else if (t.id === "gallery") {
          if (!clickByKeywords(["藏馆", "图鉴", "错题"])) {
            clickByKeywords(["返回大厅"]);
            setTimeout(() => clickByKeywords(["藏馆", "图鉴"]), 180);
          }
        } else if (t.id === "mine") {
          if (!clickByKeywords(["访客", "账号", "题库"])) {
            const fab = document.getElementById("qh-theme-fab");
            if (fab) fab.click();
          }
        }
      };
      nav.appendChild(btn);
    });
    document.body.appendChild(nav);
    setActive("home");
  }

  // 1) 劫持 Android 系统返回手势（popstate + Capacitor App backButton）
  try { history.pushState({ qh: 1 }, ""); } catch (_e) {}
  window.addEventListener("popstate", () => { handleSmartBack(); });
  if (window.Capacitor?.Plugins?.App?.addListener) {
    window.Capacitor.Plugins.App.addListener("backButton", () => { handleSmartBack(); });
  }
  // 2) 全机型（全部安卓 + 苹果 iPhone Safari/WebView）左右边缘滑动返回
  let sx = 0, sy = 0, st = 0, edgeActive = false;
  window.addEventListener("touchstart", (e) => {
    const t = e.touches && e.touches[0];
    if (!t) return;
    sx = t.clientX; sy = t.clientY; st = Date.now();
    const nearLeft = sx < 44;
    const nearRight = sx > (window.innerWidth - 44);
    edgeActive = (nearLeft || nearRight) && !!findVisibleBackButton();
  }, { passive: true });
  window.addEventListener("touchmove", (e) => {
    if (!edgeActive) return;
    const t = e.touches && e.touches[0];
    if (!t) return;
    const dx = t.clientX - sx, dy = Math.abs(t.clientY - sy);
    if (Math.abs(dx) > 16 && Math.abs(dx) > dy * 1.4) {
      try { e.preventDefault(); } catch (_pe) {}
    }
  }, { passive: false });
  window.addEventListener("touchend", (e) => {
    const t = e.changedTouches && e.changedTouches[0];
    if (!t) return;
    const dx = t.clientX - sx, dy = Math.abs(t.clientY - sy), dt = Date.now() - st;
    const leftSwipeBack = sx < 48 && dx > 65 && dy < 65 && dt < 550;
    const rightSwipeBack = sx > (window.innerWidth - 48) && dx < -65 && dy < 65 && dt < 550;
    edgeActive = false;
    if (leftSwipeBack || rightSwipeBack) {
      handleSmartBack();
    }
  }, { passive: true });

  setInterval(mountCountBar, 800);

  applyTheme(loadTheme());
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mountUI);
  else mountUI();
})();
