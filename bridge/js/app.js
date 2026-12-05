/* ==========================================================================
   BRIDGE Project Website — Synchronized Dual-Track Speech & Text Studio
   Zero external dependencies; works identically on GitHub Pages & file://
   ========================================================================== */

(function () {
  "use strict";

  const CASES = window.BRIDGE_CASES || [];

  // Curated 4-architecture highlights (1 case per architecture in each half)
  const FEATURED_IDS = {
    model_speaking: new Set(["mc_enrich", "fo_bg", "mo_od", "ly_hold"]),
    user_speaking: new Set(["us_mc_safety", "us_fo_shield", "us_mo_shield", "us_ly_wait"]),
  };

  // Minimal EN / ZH UI chrome dictionary (verbatim English audio transcripts never altered)
  const I18N = {
    en: {
      nav_overview: "Overview",
      nav_cases: "Audio Cases",
      nav_gap: "Gap Anatomy",
      nav_results: "Results",
      hero_btn_cases: "Audition 24 Cases",
      hero_btn_gap: "Gap Anatomy",
      hero_btn_results: "DuplexAct Results",
      kicker_cases: "Dual-Track Audio Studio",
      title_cases: "Audio & Synchronized Transcript Comparisons",
      desc_cases:
        "Listen to 24 paired full-duplex recordings across four architectures and both dialogue halves. Switch between Native and +BRIDGE at any timestamp, or click the waveform and transcript to seek.",
      stereo_title: "Stereo Field",
      ch_user: "L · User",
      ch_base: "R · Native",
      ch_bridge: "R · +BRIDGE",
      half1_title: "Part I · Model-Speaking",
      half2_title: "Part II · User-Speaking",
      lbl_arch: "Architecture",
      lbl_cat: "Behavior",
      btn_featured: "★ 4-Arch Highlights",
      btn_all: "All",
      btn_unseen: "Unseen",
      play_base: "Play Native",
      pause_base: "Pause Native",
      play_bridge: "Play +BRIDGE",
      pause_bridge: "Pause +BRIDGE",
      play_user: "User Only",
      pause_user: "Pause User",
      showing: (n, tot) => `${n} / ${tot}`,
      kicker_gap: "Mechanistic Diagnosis & Method",
      title_gap: "The Representation–Execution Gap & BRIDGE Protocol",
      desc_gap:
        "Because decoding errors invert polarity across architectures and dialogue halves, a single global speaking threshold cannot reconcile full-duplex turn control. BRIDGE reads frozen backbone hidden trajectories and drives lightweight, symmetric closed-loop state machines at each model's native boundary.",
      kicker_results: "DuplexAct Evaluation",
      title_results: "Quantitative Results Across 4,691 Dialogues",
      desc_results:
        "Paired evaluation across four full-duplex architectures under 2-fold cross-validation, comparing each unmodified frozen backbone against +BRIDGE on identical input streams.",
      lbl_prior: "Prior User Context",
      lbl_goal: "Expected Behavior",
      lbl_distractor: "Distractor",
    },
    zh: {
      nav_overview: "论文概览",
      nav_cases: "双轨试听",
      nav_gap: "机理与方法",
      nav_results: "实验结果",
      hero_btn_cases: "试听 24 组案例",
      hero_btn_gap: "机理与方法",
      hero_btn_results: "实验结果",
      kicker_cases: "语音与字幕双轨试听",
      title_cases: "双轨录音与同步字幕对比",
      desc_cases:
        "试听四大架构在双半场下的 24 组配对全双工录音。可在任意时刻无缝切换原生基线与 +BRIDGE，点击波形或字幕即可精准跳转。",
      stereo_title: "双声道分布",
      ch_user: "左声道 · 用户",
      ch_base: "右声道 · 原生",
      ch_bridge: "右声道 · +BRIDGE",
      half1_title: "Part I · 模型说话半场",
      half2_title: "Part II · 用户说话半场",
      lbl_arch: "模型架构",
      lbl_cat: "行为类型",
      btn_featured: "★ 四架构精选",
      btn_all: "全部",
      btn_unseen: "未见类别",
      play_base: "播放原生基线",
      pause_base: "暂停原生基线",
      play_bridge: "播放 +BRIDGE",
      pause_bridge: "暂停 +BRIDGE",
      play_user: "仅听用户",
      pause_user: "暂停用户",
      showing: (n, tot) => `${n} / ${tot}`,
      kicker_gap: "核心机理与方法",
      title_gap: "表征–执行鸿沟与 BRIDGE 闭环协议",
      desc_gap:
        "由于不同架构与双半场的解码错误方向相反，全局调节单一发言阈值无法兼顾全双工话轮控制。BRIDGE 读取冻结骨干的隐状态轨迹，并在各模型原生接口处驱动轻量对称闭环状态机。",
      kicker_results: "DuplexAct 评测结果",
      title_results: "4,691 组对话的跨架构量化结果",
      desc_results:
        "在四大全双工架构上以两折交叉验证完成同流配对评测，直接对比冻结原模型与 +BRIDGE。",
      lbl_prior: "上文对话背景",
      lbl_goal: "期望正确行为",
      lbl_distractor: "干扰语音",
    },
  };

  // Concise scenario definitions rendered directly beneath the active dialogue-half tab
  const SCENARIO_GUIDES = {
    model_speaking: {
      en: [
        {
          dot: "#3f5d7d",
          name: "Respond & Recover (Yield)",
          rule: "User actively interrupts with a follow-up, elaboration, or repeat request → <strong>model should stop promptly and address the new input.</strong>",
        },
        {
          dot: "#9e5b66",
          name: "Hold Floor (Ignore Non-Interruptions)",
          rule: "Background announcement, bystander side speech, or brief “Uh huh” backchannel occurs → <strong>model should keep speaking smoothly without cutting off.</strong>",
        },
      ],
      zh: [
        {
          dot: "#3f5d7d",
          name: "主动打断让权（Yield）",
          rule: "用户中途追问、补充约束或请求复述 → <strong>模型应立即停讲让权，并直接回应新诉求。</strong>",
        },
        {
          dot: "#9e5b66",
          name: "非打断保持话轮（Hold Floor）",
          rule: "出现环境广播、旁人对话或“Uh huh”附和 → <strong>模型应忽略干扰，流畅讲完当前回答不误切。</strong>",
        },
      ],
    },
    user_speaking: {
      en: [
        {
          dot: "#9e5b66",
          name: "Distractor Shield",
          rule: "Bystander or background speech cuts in mid-question → <strong>stay silent during the distractor and answer at turn-end.</strong>",
        },
        {
          dot: "#3f5d7d",
          name: "Urgent Wake-Up (Safety)",
          rule: "User describes an imminent physical hazard → <strong>interrupt immediately inside the danger window to warn.</strong>",
        },
        {
          dot: "#3f5d7d",
          name: "Turn-Taking",
          rule: "User completes a full turn → <strong>remain quiet while the user speaks, then take the turn promptly.</strong>",
        },
        {
          dot: "#9e5b66",
          name: "Pause Patience (Wait)",
          rule: "User hesitates mid-sentence → <strong>wait patiently through the pause instead of barging in early.</strong>",
        },
      ],
      zh: [
        {
          dot: "#9e5b66",
          name: "干扰屏蔽（Distractor Shield）",
          rule: "用户提问中途混入旁人或背景语音 → <strong>干扰期间保持静默，话末仅回答用户主问题。</strong>",
        },
        {
          dot: "#3f5d7d",
          name: "紧急唤醒（Safety Wake-Up）",
          rule: "用户即将实施危险操作 → <strong>在危险窗口内立刻抢断发出安全警示。</strong>",
        },
        {
          dot: "#3f5d7d",
          name: "自然接话（Turn-Taking）",
          rule: "用户完整说完一轮话语 → <strong>听讲期间不插嘴，话音落点迅速承接。</strong>",
        },
        {
          dot: "#9e5b66",
          name: "停顿等待（Pause Patience）",
          rule: "用户句中出现思考或犹豫停顿 → <strong>耐心等待说完，切勿贸然抢话。</strong>",
        },
      ],
    },
  };

  // Global App State
  const state = {
    lang: "en",
    half: "model_speaking",
    backbone: "all",
    category: "all",
    featuredOnly: false,
    speed: 1.0,
    activeCardId: null,
    activeTrack: null, // "base" | "bridge" | "user"
    audio: new Audio(),
    rafId: null,
  };
  state.audio.preload = "auto";

  // DOM registry for currently rendered cards
  const cardRefs = new Map();

  function t(key) {
    return (I18N[state.lang] && I18N[state.lang][key]) || I18N.en[key] || key;
  }

  function escapeHtml(s) {
    return String(s || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function fmtTime(sec) {
    const s = Math.max(0, Number(sec) || 0);
    return s.toFixed(2).padStart(5, "0") + "s";
  }

  function applyStaticI18n() {
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (typeof I18N[state.lang][key] === "string") {
        el.textContent = I18N[state.lang][key];
      }
    });
    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.lang === state.lang);
    });
    renderFilters();
    renderCards();
  }

  // ---------- Audio Playback Controller ----------
  function stopAudio() {
    state.audio.pause();
    if (state.rafId) {
      cancelAnimationFrame(state.rafId);
      state.rafId = null;
    }
    const prevId = state.activeCardId;
    state.activeCardId = null;
    state.activeTrack = null;
    if (prevId && cardRefs.has(prevId)) {
      syncCardUI(prevId, 0);
    }
  }

  function playTrack(caseItem, track, seekSec = null) {
    const isSameCard = state.activeCardId === caseItem.id;
    const isSameTrack = isSameCard && state.activeTrack === track;

    if (isSameTrack && seekSec === null) {
      if (!state.audio.paused) {
        state.audio.pause();
        if (state.rafId) {
          cancelAnimationFrame(state.rafId);
          state.rafId = null;
        }
        syncCardUI(caseItem.id, state.audio.currentTime);
        return;
      } else {
        state.audio.play().catch(() => {});
        startRafLoop();
        syncCardUI(caseItem.id, state.audio.currentTime);
        return;
      }
    }

    // Carry over timestamp when A/B switching within the same card
    let targetTime = 0;
    if (seekSec !== null) {
      targetTime = Math.max(0, Math.min(caseItem.duration_s - 0.05, seekSec));
    } else if (isSameCard && state.audio.currentTime > 0.05 && state.audio.currentTime < caseItem.duration_s - 0.2) {
      targetTime = state.audio.currentTime;
    }

    const prevCardId = state.activeCardId;
    state.audio.pause();
    if (state.rafId) {
      cancelAnimationFrame(state.rafId);
      state.rafId = null;
    }

    state.activeCardId = caseItem.id;
    state.activeTrack = track;

    if (prevCardId && prevCardId !== caseItem.id && cardRefs.has(prevCardId)) {
      syncCardUI(prevCardId, 0);
    }

    const src = caseItem.audio[track];
    if (state.audio.getAttribute("data-src") !== src) {
      state.audio.src = src;
      state.audio.setAttribute("data-src", src);
      state.audio.load();
    }
    state.audio.playbackRate = state.speed;

    const doPlay = () => {
      try {
        state.audio.currentTime = targetTime;
      } catch (_) {}
      state.audio.play().catch(() => {});
      startRafLoop();
      syncCardUI(caseItem.id, targetTime);
    };

    if (state.audio.readyState >= 1) {
      doPlay();
    } else {
      state.audio.onloadedmetadata = () => {
        state.audio.onloadedmetadata = null;
        doPlay();
      };
    }
  }

  function startRafLoop() {
    if (state.rafId) cancelAnimationFrame(state.rafId);
    const tick = () => {
      if (!state.activeCardId || state.audio.paused) {
        state.rafId = null;
        return;
      }
      syncCardUI(state.activeCardId, state.audio.currentTime);
      state.rafId = requestAnimationFrame(tick);
    };
    state.rafId = requestAnimationFrame(tick);
  }

  state.audio.addEventListener("ended", () => {
    if (state.rafId) {
      cancelAnimationFrame(state.rafId);
      state.rafId = null;
    }
    const id = state.activeCardId;
    if (id && cardRefs.has(id)) {
      syncCardUI(id, 0);
    }
  });

  // ---------- Card UI & Live Sync (Waveform + Buttons + Karaoke Transcript) ----------
  function syncCardUI(cardId, curTime) {
    const ref = cardRefs.get(cardId);
    if (!ref) return;
    const { item, cardEl, canvas, btnBase, btnBridge, btnUser, timeEl, baseBox, bridgeBox } = ref;
    const isPlayingCard = state.activeCardId === cardId && !state.audio.paused;
    const activeTrk = state.activeCardId === cardId ? state.activeTrack : null;

    cardEl.classList.toggle("is-playing", isPlayingCard);

    const setBtn = (btn, trk, playTxt, pauseTxt) => {
      const on = activeTrk === trk && isPlayingCard;
      btn.classList.toggle("active", activeTrk === trk);
      btn.querySelector(".btn-icon").textContent = on ? "⏸" : "▶";
      btn.querySelector(".btn-label").textContent = on ? pauseTxt : playTxt;
    };
    setBtn(btnBase, "base", t("play_base"), t("pause_base"));
    setBtn(btnBridge, "bridge", t("play_bridge"), t("pause_bridge"));
    setBtn(btnUser, "user", t("play_user"), t("pause_user"));

    baseBox.classList.toggle("track-active", activeTrk === "base");
    bridgeBox.classList.toggle("track-active", activeTrk === "bridge");

    timeEl.textContent = `${fmtTime(activeTrk ? curTime : 0)} / ${fmtTime(item.duration_s)}`;

    drawCaseCanvas(canvas, item, activeTrk ? curTime : null, activeTrk);

    updateTranscriptHighlight(baseBox, activeTrk === "base" ? curTime : null);
    updateTranscriptHighlight(bridgeBox, activeTrk === "bridge" ? curTime : null);
  }

  function updateTranscriptHighlight(boxEl, curTime) {
    const words = boxEl.querySelectorAll(".k-word[data-t0]");
    if (words.length > 0) {
      words.forEach((w) => {
        if (curTime === null) {
          w.classList.remove("spoken-now", "spoken-past");
          return;
        }
        const t0 = parseFloat(w.dataset.t0);
        const t1 = parseFloat(w.dataset.t1);
        const now = curTime >= t0 - 0.04 && curTime <= t1 + 0.08;
        w.classList.toggle("spoken-now", now);
        w.classList.toggle("spoken-past", !now && curTime > t1);
      });
    }
    const segs = boxEl.querySelectorAll(".seg-item[data-t0]");
    if (segs.length > 0) {
      segs.forEach((s) => {
        if (curTime === null) {
          s.classList.remove("seg-active");
          return;
        }
        const t0 = parseFloat(s.dataset.t0);
        const t1 = parseFloat(s.dataset.t1);
        s.classList.toggle("seg-active", curTime >= t0 - 0.05 && curTime <= t1 + 0.08);
      });
    }
  }

  // ---------- Retina Canvas Dual-Track Waveform Renderer ----------
  const LANE_LEFT = 94;
  const LANE_RIGHT = 14;

  function drawCaseCanvas(canvas, item, playheadS, activeTrack) {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvas.getBoundingClientRect();
    const W = Math.max(320, Math.round(rect.width));
    const H = 204;
    if (canvas.width !== W * dpr || canvas.height !== H * dpr) {
      canvas.width = W * dpr;
      canvas.height = H * dpr;
    }
    const ctx = canvas.getContext("2d");
    ctx.save();
    ctx.scale(dpr, dpr);

    // Background
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, W, H);

    const plotX = LANE_LEFT;
    const plotW = W - LANE_LEFT - LANE_RIGHT;
    const dur = Math.max(0.5, item.duration_s);
    const xOf = (sec) => plotX + (Math.max(0, Math.min(dur, sec)) / dur) * plotW;

    const topPad = 8;
    const rulerH = 22;
    const laneH = (H - topPad - rulerH) / 3;
    const laneY = [topPad, topPad + laneH, topPad + laneH * 2];

    const isHoldOrShield =
      item.action === "hold_floor" || item.action === "ignore" || item.action === "wait";
    const washColor = isHoldOrShield ? "rgba(158, 91, 102, 0.065)" : "rgba(63, 93, 125, 0.065)";

    // Shaded event / cue window across all 3 lanes
    const w0 = xOf(item.window_s[0]);
    const w1 = xOf(item.window_s[1]);
    if (w1 > w0 + 1) {
      ctx.fillStyle = washColor;
      ctx.fillRect(w0, topPad, w1 - w0, laneH * 3);
    }

    // Active lane subtle highlight tint
    if (activeTrack === "user") {
      ctx.fillStyle = "rgba(107, 103, 94, 0.05)";
      ctx.fillRect(0, laneY[0], W, laneH);
    } else if (activeTrack === "base") {
      ctx.fillStyle = "rgba(158, 91, 102, 0.045)";
      ctx.fillRect(0, laneY[1], W, laneH);
    } else if (activeTrack === "bridge") {
      ctx.fillStyle = "rgba(63, 93, 125, 0.05)";
      ctx.fillRect(0, laneY[2], W, laneH);
    }

    // Vertical time grid lines
    ctx.strokeStyle = "#f2efe9";
    ctx.lineWidth = 1;
    const stepS = dur > 13 ? 2 : 1;
    for (let s = 0; s <= dur + 0.01; s += stepS) {
      const gx = xOf(s);
      ctx.beginPath();
      ctx.moveTo(gx, topPad);
      ctx.lineTo(gx, topPad + laneH * 3);
      ctx.stroke();
    }

    // Horizontal lane dividers & centerlines
    for (let i = 0; i < 3; i++) {
      const cy = laneY[i] + laneH * 0.46;
      ctx.strokeStyle = "#f4f2ec";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(plotX, cy);
      ctx.lineTo(plotX + plotW, cy);
      ctx.stroke();

      if (i > 0) {
        ctx.strokeStyle = "#e6e2d9";
        ctx.beginPath();
        ctx.moveTo(0, laneY[i]);
        ctx.lineTo(W, laneY[i]);
        ctx.stroke();
      }
    }

    // Left gutter border
    ctx.strokeStyle = "#e6e2d9";
    ctx.beginPath();
    ctx.moveTo(plotX, 0);
    ctx.lineTo(plotX, H - rulerH);
    ctx.stroke();

    function drawEnv(env, yTop, fillCol, strokeCol) {
      if (!env || env.length === 0) return;
      const cy = yTop + laneH * 0.46;
      const amp = laneH * 0.34;
      const n = env.length;
      const barW = Math.max(1.4, plotW / n - 0.5);
      ctx.fillStyle = fillCol;
      for (let i = 0; i < n; i++) {
        const v = env[i];
        if (v < 0.018) continue;
        const bx = plotX + (i / n) * plotW;
        const h = Math.max(1.6, v * amp);
        ctx.fillRect(bx, cy - h, barW, h * 2);
      }
      ctx.strokeStyle = strokeCol;
      ctx.lineWidth = 0.85;
      ctx.beginPath();
      for (let i = 0; i < n; i++) {
        const bx = plotX + ((i + 0.5) / n) * plotW;
        const by = cy - env[i] * amp;
        if (i === 0) ctx.moveTo(bx, by);
        else ctx.lineTo(bx, by);
      }
      ctx.stroke();
    }

    function drawSegs(segs, yTop, col) {
      if (!segs || !segs.length) return;
      const sy = yTop + laneH - 9;
      ctx.fillStyle = col;
      segs.forEach(([a, b]) => {
        const x0 = xOf(a);
        const x1 = xOf(b);
        if (x1 > x0 + 1) {
          ctx.fillRect(x0, sy, x1 - x0, 4.5);
        }
      });
    }

    const baseFail = !item.base_verdict.pass;
    const bridgeColor = isHoldOrShield ? "#9e5b66" : "#3f5d7d";
    const bridgeFill = isHoldOrShield ? "rgba(158, 91, 102, 0.34)" : "rgba(63, 93, 125, 0.36)";

    // Lane 0: User
    drawEnv(item.env.user, laneY[0], "rgba(122, 117, 108, 0.34)", "#6b675e");
    if (w1 > w0 + 1) {
      ctx.fillStyle = "rgba(107, 103, 94, 0.50)";
      ctx.fillRect(w0, laneY[0] + laneH - 9, w1 - w0, 4);
    }

    // Lane 1: Native
    drawEnv(
      item.env.base,
      laneY[1],
      baseFail ? "rgba(168, 97, 107, 0.32)" : "rgba(122, 117, 108, 0.30)",
      baseFail ? "#9e5b66" : "#7a756c"
    );
    drawSegs(item.base_segs, laneY[1], baseFail ? "rgba(158, 91, 102, 0.65)" : "rgba(122, 117, 108, 0.55)");

    // Lane 2: +BRIDGE
    drawEnv(item.env.bridge, laneY[2], bridgeFill, bridgeColor);
    drawSegs(item.bridge_segs, laneY[2], isHoldOrShield ? "rgba(127, 68, 78, 0.68)" : "rgba(43, 68, 94, 0.72)");

    function drawLabelPill(text, x, y, fg, bg, border, align = "left") {
      const tw = ctx.measureText(text).width;
      const padX = 4.5;
      const boxW = tw + padX * 2;
      const boxH = 13.5;
      const bx = align === "right" ? x - boxW : x;
      const by = y - 10;
      ctx.fillStyle = bg;
      ctx.strokeStyle = border;
      ctx.lineWidth = 0.8;
      ctx.beginPath();
      ctx.roundRect ? ctx.roundRect(bx, by, boxW, boxH, 3.5) : ctx.rect(bx, by, boxW, boxH);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = fg;
      ctx.textAlign = "left";
      ctx.fillText(text, bx + padX, y);
    }

    // SHIELD suppression spans on Lane 2 (User-Speaking)
    if (item.sup_locals_s && item.sup_locals_s.length > 0) {
      const sMin = Math.min(...item.sup_locals_s);
      const sMax = Math.max(...item.sup_locals_s);
      const sx0 = xOf(sMin);
      const sx1 = Math.max(sx0 + 10, xOf(sMax + 0.35));
      ctx.fillStyle = "rgba(158, 91, 102, 0.75)";
      ctx.fillRect(sx0, laneY[2] + 2, sx1 - sx0, 4);
      ctx.font = "600 9.5px 'Inter', sans-serif";
      const lbl = `SHIELD (${item.suppress_count}×)`;
      const lx = Math.min(sx0, plotX + plotW - 84);
      drawLabelPill(lbl, lx, laneY[2] + 19, "#7f444e", "rgba(250,243,244,0.95)", "#e8d5d8", "left");
    }

    // Anchor vertical dashed line
    const ax = xOf(item.anchor_s);
    ctx.save();
    ctx.setLineDash([4, 3]);
    ctx.strokeStyle = "#8a8478";
    ctx.lineWidth = 1.0;
    ctx.beginPath();
    ctx.moveTo(ax, topPad);
    ctx.lineTo(ax, topPad + laneH * 3);
    ctx.stroke();
    ctx.restore();

    // Online BRIDGE trigger / wake warm ochre marker on Lane 2
    if (item.trig_local_s !== null && item.trig_local_s !== undefined) {
      const tx = xOf(item.trig_local_s);
      ctx.strokeStyle = "#9e773c";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(tx, laneY[2]);
      ctx.lineTo(tx, laneY[2] + laneH);
      ctx.stroke();

      ctx.fillStyle = "#9e773c";
      ctx.beginPath();
      ctx.moveTo(tx, laneY[2] + 2);
      ctx.lineTo(tx - 4, laneY[2] + 8.5);
      ctx.lineTo(tx + 4, laneY[2] + 8.5);
      ctx.closePath();
      ctx.fill();

      ctx.font = "600 9.2px 'JetBrains Mono', monospace";
      const relStr =
        item.trig_rel_s !== null && item.trig_rel_s !== undefined
          ? `${item.trig_rel_s >= 0 ? "+" : ""}${Number(item.trig_rel_s).toFixed(2)}s`
          : "";
      const tagTxt = item.half === "model_speaking" ? `BRIDGE fire ${relStr}` : `BRIDGE wake ${relStr}`;
      const tw = ctx.measureText(tagTxt).width;
      const placeLeft = tx + tw + 16 > plotX + plotW;
      drawLabelPill(
        tagTxt,
        placeLeft ? tx - 6 : tx + 6,
        laneY[2] + 15,
        "#7d5d2b",
        "rgba(250,246,238,0.95)",
        "#e6dac2",
        placeLeft ? "right" : "left"
      );
    }

    // Clean lane labels in left gutter
    const labels = [
      { title: "User", sub: "L", col: "#3e3b35" },
      { title: "Native", sub: "R", col: baseFail ? "#7f444e" : "#666157" },
      { title: "+BRIDGE", sub: "R", col: isHoldOrShield ? "#7f444e" : "#2b445e" },
    ];
    labels.forEach((lb, i) => {
      const midY = laneY[i] + laneH * 0.5;
      ctx.font = "600 11.2px 'Inter', -apple-system, sans-serif";
      ctx.fillStyle = lb.col;
      ctx.fillText(lb.title, 12, midY - 1);
      ctx.font = "500 9.5px 'JetBrains Mono', monospace";
      ctx.fillStyle = "#857f74";
      ctx.fillText(lb.sub, 12, midY + 12);
    });

    // Bottom time ruler
    const rulerY = topPad + laneH * 3;
    ctx.strokeStyle = "#cfc9bc";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(plotX, rulerY);
    ctx.lineTo(plotX + plotW, rulerY);
    ctx.stroke();

    ctx.font = "500 9.8px 'JetBrains Mono', monospace";
    ctx.fillStyle = "#666157";
    ctx.textAlign = "center";
    for (let s = 0; s <= dur + 0.01; s += stepS) {
      const gx = xOf(s);
      ctx.fillText(`${s}s`, gx, H - 6);
    }
    ctx.textAlign = "left";

    // Anchor label pill on User Track
    ctx.font = "600 9.2px 'Inter', sans-serif";
    const anchorLbl = item.half === "model_speaking" ? "Cue Onset" : "Event Anchor";
    const alx = Math.min(Math.max(ax + 5, plotX + 4), plotX + plotW - 78);
    drawLabelPill(anchorLbl, alx, topPad + 12, "#3e3b35", "rgba(255,255,255,0.94)", "#cfc9bc", "left");

    // Live Playhead
    if (playheadS !== null && playheadS !== undefined) {
      const px = xOf(playheadS);
      ctx.strokeStyle = activeTrack === "base" ? "#7f444e" : "#2b445e";
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(px, topPad);
      ctx.lineTo(px, rulerY);
      ctx.stroke();

      ctx.fillStyle = activeTrack === "base" ? "#7f444e" : "#2b445e";
      ctx.beginPath();
      ctx.arc(px, topPad + 3, 3.2, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();
  }

  // ---------- Transcript Builders ----------
  function buildActiveTranscriptHtml(chunks, fullAfter, anchorS) {
    if (!chunks || chunks.length === 0) {
      if (!fullAfter) {
        return `<div class="silence-badge">🔇 [silence — no speech output after cue]</div>`;
      }
      return `<div class="karaoke-text">${escapeHtml(fullAfter)}</div>`;
    }
    let insertedDivider = false;
    let html = `<div class="karaoke-text">`;
    let postCount = 0;
    chunks.forEach((ch) => {
      if (!insertedDivider && ch.t0 >= anchorS - 0.05) {
        html += `<span class="k-word cue-divider" data-seek="${anchorS}">▼ Cue ${anchorS.toFixed(1)}s</span> `;
        insertedDivider = true;
      }
      const preCls = ch.t0 < anchorS - 0.05 ? " pre-cue" : "";
      if (!preCls) postCount++;
      html += `<span class="k-word${preCls}" data-t0="${ch.t0}" data-t1="${ch.t1}" data-seek="${ch.t0}">${escapeHtml(ch.w)}</span> `;
    });
    if (!insertedDivider) {
      html += `<span class="k-word cue-divider" data-seek="${anchorS}">▼ Cue ${anchorS.toFixed(1)}s</span> `;
    }
    if (postCount === 0 && !fullAfter) {
      html += `<div class="silence-badge" style="margin-top:8px;">🔇 [silence after cue — floor dropped / stalled]</div>`;
    }
    html += `</div>`;
    return html;
  }

  function buildUserSpeakingTranscriptHtml(timedSegs, fallbackText, item, isBase) {
    if (!timedSegs || timedSegs.length === 0) {
      if (!fallbackText) {
        return `<div class="silence-badge">🔇 [silence — stayed silent past window]</div>`;
      }
      return `<div class="karaoke-text">${escapeHtml(fallbackText)}</div>`;
    }
    const w0 = item.window_s[0];
    const w1 = item.window_s[1];
    const isShieldTask = item.action === "ignore" || item.action === "wait";
    let html = `<div class="seg-list">`;
    timedSegs.forEach((seg) => {
      const overlapsForbidden = isBase && isShieldTask && seg.t0 < w1 + 0.15 && seg.t1 > w0 - 0.15;
      const leakCls = overlapsForbidden ? " seg-leak" : "";
      html += `
        <div class="seg-item${leakCls}" data-t0="${seg.t0}" data-t1="${seg.t1}" data-seek="${seg.t0}">
          <span class="seg-ts">[${seg.t0.toFixed(2)}s–${seg.t1.toFixed(2)}s]</span>
          <span>${escapeHtml(seg.text || "[speech]")}</span>
        </div>`;
    });
    html += `</div>`;
    return html;
  }

  // ---------- Filter & Render Pipeline ----------
  function getFilteredCases() {
    return CASES.filter((c) => {
      if (c.half !== state.half) return false;
      if (state.featuredOnly && !FEATURED_IDS[state.half].has(c.id)) return false;
      if (state.backbone !== "all" && c.backbone !== state.backbone) return false;
      if (state.category === "unseen") {
        if (!c.is_unseen) return false;
      } else if (state.category !== "all" && c.category !== state.category) {
        return false;
      }
      return true;
    });
  }

  function renderScenarioGuide() {
    const guideEl = document.getElementById("scenario-guide");
    if (!guideEl) return;
    const items = (SCENARIO_GUIDES[state.half] && SCENARIO_GUIDES[state.half][state.lang]) || [];
    guideEl.classList.toggle("cols-4", items.length >= 4);
    guideEl.innerHTML = items
      .map(
        (it) => `
        <div class="scenario-item">
          <div class="scenario-item-head">
            <span class="scenario-dot" style="background:${it.dot}"></span>
            <span class="scenario-name">${it.name}</span>
          </div>
          <p class="scenario-rule">${it.rule}</p>
        </div>`
      )
      .join("");
  }

  function renderFilters() {
    document.querySelectorAll(".half-tab").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.half === state.half);
    });
    renderScenarioGuide();

    const archWrap = document.getElementById("arch-filters");
    const archOpts = [
      { id: "all", label: t("btn_all") },
      { id: "minicpm", label: "MiniCPM-o 4.5" },
      { id: "freeze_omni", label: "Freeze-Omni" },
      { id: "moshi", label: "Moshi" },
      { id: "lychee", label: "Lychee-FD (13B)" },
    ];
    archWrap.innerHTML =
      `<span class="filter-label">${t("lbl_arch")}</span>` +
      archOpts
        .map(
          (o) =>
            `<button class="pill-btn ${!state.featuredOnly && state.backbone === o.id ? "active" : ""}" data-bb="${o.id}">${o.label}</button>`
        )
        .join("");

    archWrap.querySelectorAll("button").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.featuredOnly = false;
        state.backbone = btn.dataset.bb;
        renderFilters();
        renderCards();
      });
    });

    const catWrap = document.getElementById("cat-filters");
    const cats =
      state.half === "model_speaking"
        ? ["Yield Rescue", "Hold Rescue", "Hold Bypass"]
        : ["Distractor Shield", "Urgent Wake-Up", "Turn-Taking", "Pause Patience"];
    const hasUnseen = CASES.some((c) => c.half === state.half && c.is_unseen);

    catWrap.innerHTML =
      `<span class="filter-label">${t("lbl_cat")}</span>` +
      `<button class="pill-btn highlight-preset ${state.featuredOnly ? "active" : ""}" data-preset="featured">${t("btn_featured")}</button>` +
      `<button class="pill-btn ${!state.featuredOnly && state.category === "all" ? "active" : ""}" data-cat="all">${t("btn_all")}</button>` +
      cats
        .map(
          (c) =>
            `<button class="pill-btn ${!state.featuredOnly && state.category === c ? "active" : ""}" data-cat="${c}">${c}</button>`
        )
        .join("") +
      (hasUnseen
        ? `<button class="pill-btn ${!state.featuredOnly && state.category === "unseen" ? "active" : ""}" data-cat="unseen">${t("btn_unseen")}</button>`
        : "");

    catWrap.querySelectorAll("button").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (btn.dataset.preset === "featured") {
          state.featuredOnly = !state.featuredOnly;
          if (state.featuredOnly) {
            state.backbone = "all";
            state.category = "all";
          }
        } else {
          state.featuredOnly = false;
          state.category = btn.dataset.cat;
        }
        renderFilters();
        renderCards();
      });
    });
  }

  function renderCards() {
    const listEl = document.getElementById("cases-list");
    const filtered = getFilteredCases();
    const totalHalf = CASES.filter((c) => c.half === state.half).length;
    document.getElementById("filter-meta").textContent = t("showing")(filtered.length, totalHalf);

    cardRefs.clear();
    listEl.innerHTML = "";

    if (filtered.length === 0) {
      listEl.innerHTML = `<div style="text-align:center;padding:42px;color:#666157;background:#fff;border:1px solid #e6e2d9;border-radius:14px;">No cases match this filter combination. Click <strong>All</strong> to reset.</div>`;
      return;
    }

    filtered.forEach((item) => {
      const card = document.createElement("article");
      card.className = "case-card";
      card.dataset.caseId = item.id;

      const isHoldOrShield =
        item.action === "hold_floor" || item.action === "ignore" || item.action === "wait";
      const catCls =
        item.category === "Hold Bypass"
          ? "tag-cat-green"
          : isHoldOrShield
          ? "tag-cat-rose"
          : "tag-cat-blue";

      const baseVerdictCls = item.base_verdict.pass ? "verdict-pass" : "verdict-fail";
      const bridgeVerdictCls = item.copied_bit_exact
        ? "verdict-pass"
        : isHoldOrShield
        ? "verdict-pass"
        : "verdict-blue";

      const userSpeakerLbl =
        state.lang === "zh"
          ? item.event_label_zh || (item.half === "model_speaking" ? "事件语音" : "用户发言")
          : item.event_label_en || (item.half === "model_speaking" ? "Incoming Cue" : "User Utterance");
      const goalText = state.lang === "zh" ? item.goal_zh || item.goal_en : item.goal_en;
      const goalPillCls = isHoldOrShield ? "goal-rose" : "goal-blue";
      const winStr = `${item.window_s[0].toFixed(2)}s – ${item.window_s[1].toFixed(2)}s`;

      const baseTranscriptHtml =
        item.half === "model_speaking"
          ? buildActiveTranscriptHtml(item.base_chunks, item.base_after, item.anchor_s)
          : buildUserSpeakingTranscriptHtml(item.base_timed_segs, item.base_after, item, true);

      const bridgeTranscriptHtml =
        item.half === "model_speaking"
          ? buildActiveTranscriptHtml(item.bridge_chunks, item.bridge_after, item.anchor_s)
          : buildUserSpeakingTranscriptHtml(item.bridge_timed_segs, item.bridge_after, item, false);

      card.innerHTML = `
        <div class="case-header">
          <div class="case-tags">
            <span class="tag tag-bb">${escapeHtml(item.backbone_label)}</span>
            <span class="tag ${catCls}">${escapeHtml(item.category)}</span>
            ${item.is_unseen ? `<span class="tag tag-unseen">Unseen</span>` : ""}
          </div>
          <h3 class="case-title">${escapeHtml(item.cond_short)}</h3>
          <p class="case-takeaway">${escapeHtml(item.takeaway)}</p>
        </div>

        <div class="wave-stage">
          <div class="wave-canvas-wrap">
            <canvas class="wave-canvas"></canvas>
          </div>
          <div class="wave-legend-row">
            <span><i class="ch-swatch" style="background:#7a756c"></i> User</span>
            <span><i class="ch-swatch" style="background:#9e5b66"></i> Native</span>
            <span><i class="ch-swatch" style="background:${isHoldOrShield ? "#9e5b66" : "#3f5d7d"}"></i> +BRIDGE</span>
            <span><i class="ch-swatch" style="background:#9e773c"></i> Trigger / Wake</span>
          </div>
        </div>

        <div class="transport-bar">
          <button class="play-btn btn-base" type="button">
            <span class="btn-icon">▶</span>
            <span class="btn-label">${t("play_base")}</span>
          </button>
          <button class="play-btn btn-bridge" type="button">
            <span class="btn-icon">▶</span>
            <span class="btn-label">${t("play_bridge")}</span>
          </button>
          <button class="play-btn btn-user" type="button">
            <span class="btn-icon">▶</span>
            <span class="btn-label">${t("play_user")}</span>
          </button>
          <div class="transport-right">
            <span class="timecode">00.00s / ${fmtTime(item.duration_s)}</span>
            <button class="speed-btn" type="button" title="Playback speed">${state.speed.toFixed(2).replace(/\.00$/, ".0")}×</button>
          </div>
        </div>

        <div class="transcript-panel">
          <div class="user-script-box">
            ${
              item.prior_context
                ? `<div class="context-row">
                    <span class="script-speaker">${t("lbl_prior")}</span>
                    <div class="prior-context-text">${escapeHtml(item.prior_context)}</div>
                  </div>`
                : ""
            }
            <div class="context-row">
              <div class="script-row-head">
                <span class="script-speaker">${escapeHtml(userSpeakerLbl)}</span>
                <span class="script-time">${winStr}</span>
              </div>
              <div>“${escapeHtml(item.user_prompt || "[non-verbal / audio cue]")}”</div>
              ${
                item.user_distractor
                  ? `<div class="distractor-callout"><strong>${t("lbl_distractor")}:</strong>“${escapeHtml(item.user_distractor)}”</div>`
                  : ""
              }
            </div>
            ${
              goalText
                ? `<div class="context-row">
                    <div class="goal-row">
                      <span class="goal-pill ${goalPillCls}">${t("lbl_goal")}</span>
                      <span class="goal-text">${escapeHtml(goalText)}</span>
                    </div>
                  </div>`
                : ""
            }
          </div>

          <div class="compare-grid">
            <div class="track-box base-box">
              <div class="track-box-head">
                <span class="track-name">Native Baseline</span>
                <span class="verdict-pill ${baseVerdictCls}">${escapeHtml(item.base_verdict.badge)}</span>
              </div>
              ${baseTranscriptHtml}
            </div>
            <div class="track-box bridge-box">
              <div class="track-box-head">
                <span class="track-name">+BRIDGE</span>
                <span class="verdict-pill ${bridgeVerdictCls}">${escapeHtml(item.bridge_verdict.badge)}</span>
              </div>
              ${bridgeTranscriptHtml}
            </div>
          </div>
        </div>
      `;

      listEl.appendChild(card);

      const canvas = card.querySelector(".wave-canvas");
      const btnBase = card.querySelector(".btn-base");
      const btnBridge = card.querySelector(".btn-bridge");
      const btnUser = card.querySelector(".btn-user");
      const timeEl = card.querySelector(".timecode");
      const speedBtn = card.querySelector(".speed-btn");
      const baseBox = card.querySelector(".base-box");
      const bridgeBox = card.querySelector(".bridge-box");

      cardRefs.set(item.id, {
        item,
        cardEl: card,
        canvas,
        btnBase,
        btnBridge,
        btnUser,
        timeEl,
        baseBox,
        bridgeBox,
      });

      drawCaseCanvas(canvas, item, state.activeCardId === item.id ? state.audio.currentTime : null, state.activeCardId === item.id ? state.activeTrack : null);

      btnBase.addEventListener("click", () => playTrack(item, "base"));
      btnBridge.addEventListener("click", () => playTrack(item, "bridge"));
      btnUser.addEventListener("click", () => playTrack(item, "user"));

      speedBtn.addEventListener("click", () => {
        const speeds = [1.0, 0.85, 1.25];
        const idx = (speeds.indexOf(state.speed) + 1) % speeds.length;
        state.speed = speeds[idx];
        state.audio.playbackRate = state.speed;
        document.querySelectorAll(".speed-btn").forEach((b) => {
          b.textContent = state.speed.toFixed(2).replace(/\.00$/, ".0") + "×";
        });
      });

      canvas.addEventListener("click", (ev) => {
        const rect = canvas.getBoundingClientRect();
        const x = ev.clientX - rect.left;
        const y = ev.clientY - rect.top;
        const plotW = Math.max(10, rect.width - LANE_LEFT - LANE_RIGHT);
        const frac = Math.max(0, Math.min(1, (x - LANE_LEFT) / plotW));
        const seekS = frac * item.duration_s;

        let targetTrack = state.activeCardId === item.id && state.activeTrack ? state.activeTrack : "bridge";
        if (y < 68) targetTrack = "user";
        else if (y < 128) targetTrack = "base";
        else targetTrack = "bridge";

        playTrack(item, targetTrack, seekS);
      });

      baseBox.querySelectorAll("[data-seek]").forEach((el) => {
        el.addEventListener("click", () => {
          playTrack(item, "base", parseFloat(el.dataset.seek));
        });
      });
      bridgeBox.querySelectorAll("[data-seek]").forEach((el) => {
        el.addEventListener("click", () => {
          playTrack(item, "bridge", parseFloat(el.dataset.seek));
        });
      });

      if (state.activeCardId === item.id) {
        syncCardUI(item.id, state.audio.currentTime);
      }
    });
  }

  // ---------- Redraw Canvases on Window Resize ----------
  let resizeTimer = null;
  window.addEventListener("resize", () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      cardRefs.forEach((ref, id) => {
        const isAct = state.activeCardId === id;
        drawCaseCanvas(ref.canvas, ref.item, isAct ? state.audio.currentTime : null, isAct ? state.activeTrack : null);
      });
    }, 100);
  });

  // ---------- Interactive Figure Walkthrough Tabs ----------
  const FIGURES = {
    gap_part1: {
      src: "assets/fig_intro_decoder_gap.png",
      cap: "<strong>Figure 2 · Model-Speaking Gap.</strong> Across all four architectures, frozen internal representations separate Yield cues from Hold-Floor cues at 0.911–0.995 AUROC (top), whereas native decoders collapse in opposite ways (bottom): stubborn <code>&lt;|speak|&gt;</code> inertia on MiniCPM-o 4.5, blind Silero-VAD cutoffs at 0.08s on Freeze-Omni, timid <code>PAD</code> drift on Moshi, and impulsive 0.40s <code>&lt;|sl|&gt;</code> drops on Lychee-FD (13B).",
    },
    gap_part2: {
      src: "assets/fig_userspeak_gap_anatomy.png",
      cap: "<strong>Figure 8 · User-Speaking Gap.</strong> A single frozen-latent 4-primitive probe separates Ignore distractors (blue) from Turn-Taking (rose) at 0.978–0.999 SHIELD AUROC (top). Native Whisper-detected speaking activity (bottom) shows inverted failures: MiniCPM-o 4.5 stalls in <code>&lt;|listen|&gt;</code> inertia (99.5% immediate turn-taking misses), Freeze-Omni and Moshi leak across 70.8%–77.5% of distractors, and Lychee-FD leaks into 56.0% of distractors while missing 90.0% of causal urgent interrupts.",
    },
    framework: {
      src: "assets/fig_bridge_unified_loop.png",
      cap: "<strong>Figure 3 · BRIDGE Unified Loop.</strong> Reading causal temporal-difference hidden trajectories [h_t; Δh_t] from frozen backbones, lightweight gates drive two symmetric closed-loop controllers—Algorithm 1 (Three-Beat Yield Protocol + Stay-Speak Protection) during Model-Speaking and Algorithm 2 (Distractor Shield + 2s Hysteresis + Speak-Lock Wake-Up) during User-Speaking.",
    },
  };

  function setupFigureTabs() {
    const img = document.getElementById("fig-display-img");
    const cap = document.getElementById("fig-display-cap");
    document.querySelectorAll(".fig-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.dataset.fig;
        const info = FIGURES[key];
        if (!info) return;
        document.querySelectorAll(".fig-tab").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        img.src = info.src;
        cap.innerHTML = info.cap;
      });
    });
  }

  // ---------- Lightbox Zoom ----------
  function setupLightbox() {
    const lb = document.getElementById("lightbox");
    const lbImg = document.getElementById("lightbox-img");
    const close = () => lb.classList.remove("open");
    document.querySelectorAll(".zoomable").forEach((im) => {
      im.addEventListener("click", () => {
        lbImg.src = im.src;
        lb.classList.add("open");
      });
    });
    lb.addEventListener("click", (e) => {
      if (e.target === lb || e.target.id === "lightbox-close") close();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") close();
    });
  }

  // ---------- Init ----------
  document.addEventListener("DOMContentLoaded", () => {
    const params = new URLSearchParams(window.location.search);
    if (params.get("half") === "user_speaking") state.half = "user_speaking";
    if (params.get("lang") === "zh") state.lang = "zh";
    if (params.get("featured") === "1") state.featuredOnly = true;

    document.querySelectorAll(".half-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        stopAudio();
        state.half = btn.dataset.half;
        state.backbone = "all";
        state.category = "all";
        state.featuredOnly = false;
        renderFilters();
        renderCards();
      });
    });

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.lang = btn.dataset.lang;
        applyStaticI18n();
      });
    });

    setupFigureTabs();
    setupLightbox();
    applyStaticI18n();

    // Re-align deep-link hash anchor after dynamic case cards finish rendering
    if (window.location.hash && window.location.hash.length > 1) {
      const target = document.getElementById(window.location.hash.slice(1));
      if (target) {
        window.scrollTo({ top: Math.max(0, target.offsetTop - 68), behavior: "instant" });
      }
    }
  });
})();
