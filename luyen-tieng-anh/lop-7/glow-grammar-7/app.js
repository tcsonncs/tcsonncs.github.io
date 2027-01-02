/* GlowGrammar 7 — App luyện ngữ pháp tiếng Anh hằng ngày cho nữ sinh lớp 7
 * Kế thừa cơ chế giữ thói quen từ Room 207 (chuỗi ngày, đường tuần + rương quà,
 * mốc 3–7–15–30, khiên nghỉ 1 ngày/tuần, mục tiêu 5/10/15 phút, sáng/tối dịu mắt)
 * + 6 bước học hằng ngày (60% Ngữ pháp · 40% Nghe–Nói–Đọc–Viết) + Sổ lỗi Leitner 5 hộp.
 */
(function () {
  "use strict";

  const STORAGE_KEY = "glowgrammar7_state_v1";
  const MILESTONES = [3, 7, 15, 30];
  const LEITNER_DAYS = [0, 1, 3, 7, 14, 30];

  const MIRA_IMG = {
    chao: "assets/mira_chao.jpg",
    covu: "assets/mira_co_vu.jpg",
    votay: "assets/mira_vo_tay.jpg",
    anmung: "assets/mira_an_mung.jpg"
  };

  function todayStr(offsetDays = 0) {
    const d = new Date();
    d.setHours(0, 0, 0, 0);
    d.setDate(d.getDate() + offsetDays);
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
  }

  function defaultState() {
    return {
      theme: "light",
      sound: true,
      showVi: true,
      goalMin: 10,
      xp: 0,
      streak: 0,
      lastActiveDate: null,
      history: {},        // { "2027-01-02": "done" | "rest" }
      completedLessons: [],
      chestClaimedWeeks: [],
      mistakes: {},       // { qId: { box, nextDue, wrongCount, lessonId, q } }
      restWeekUsed: null, // ISO week key
      earnedMilestones: []
    };
  }

  function getWeekKey(date = new Date()) {
    const d = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));
    const dayNum = d.getUTCDay() || 7;
    d.setUTCDate(d.getUTCDate() + 4 - dayNum);
    const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
    const weekNo = Math.ceil((((d - yearStart) / 86400000) + 1) / 7);
    return `${d.getUTCFullYear()}-W${String(weekNo).padStart(2, "0")}`;
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      return Object.assign(defaultState(), JSON.parse(raw));
    } catch {
      return defaultState();
    }
  }

  let state = loadState();
  let activeTab = "home";
  let session = null; // đang học 1 buổi
  let toastTimer = null;
  let audioCtx = null;

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {}
    updateMistakeBadge();
  }

  function showToast(msg) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.remove("hidden");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.add("hidden"), 2400);
  }

  /* ---- Web Audio API: âm thanh dịu nhẹ không cần file MP3 ---- */
  function playTone(type) {
    if (!state.sound) return;
    try {
      if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      const now = audioCtx.currentTime;
      const playNote = (freq, start, dur, vol = 0.08) => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(freq, start);
        gain.gain.setValueAtTime(vol, start);
        gain.gain.exponentialRampToValueAtTime(0.001, start + dur);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(start);
        osc.stop(start + dur);
      };
      if (type === "ok") {
        playNote(523.25, now, 0.12);
        playNote(659.25, now + 0.09, 0.18);
      } else if (type === "bad") {
        playNote(310, now, 0.16, 0.06);
        playNote(270, now + 0.1, 0.18, 0.05);
      } else if (type === "win") {
        playNote(523.25, now, 0.15, 0.09);
        playNote(659.25, now + 0.12, 0.15, 0.09);
        playNote(783.99, now + 0.24, 0.2, 0.09);
        playNote(1046.5, now + 0.36, 0.36, 0.1);
      }
    } catch {}
  }

  /* ---- Confetti nhẹ dịu mắt ---- */
  function launchConfetti() {
    const canvas = document.getElementById("confetti-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const colors = ["#D96B8A", "#7B61B8", "#C9972C", "#F6B8C8", "#B7A6E8", "#5CC4A0"];
    const pieces = Array.from({ length: 58 }, () => ({
      x: Math.random() * canvas.width,
      y: -15 - Math.random() * 140,
      r: 4 + Math.random() * 5,
      c: colors[Math.floor(Math.random() * colors.length)],
      vx: (Math.random() - 0.5) * 3.2,
      vy: 2.2 + Math.random() * 3.2,
      rot: Math.random() * Math.PI * 2,
      vr: (Math.random() - 0.5) * 0.15
    }));
    let frames = 0;
    function tick() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      pieces.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.rot += p.vr;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.c;
        ctx.fillRect(-p.r / 2, -p.r / 2, p.r, p.r * 1.4);
        ctx.restore();
      });
      frames++;
      if (frames < 130) requestAnimationFrame(tick);
      else ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
    requestAnimationFrame(tick);
  }

  /* ---- Speech Synthesis ---- */
  function speak(text, rate = 0.95) {
    if (!("speechSynthesis" in window)) {
      showToast("Trình duyệt chưa hỗ trợ đọc tiếng Anh.");
      return;
    }
    try {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = "en-US";
      u.rate = rate;
      window.speechSynthesis.speak(u);
    } catch {
      showToast("Không phát được giọng đọc lúc này.");
    }
  }

  /* ---- Streak & Leitner helpers ---- */
  function computeStreak() {
    let s = 0;
    const t = todayStr(0);
    const hasToday = Boolean(state.history[t]);
    let offset = hasToday ? 0 : -1;
    while (true) {
      const ds = todayStr(offset);
      if (state.history[ds] === "done" || state.history[ds] === "rest") {
        s++;
        offset--;
      } else {
        break;
      }
    }
    state.streak = s;
    return s;
  }

  function recordDay(status) {
    const t = todayStr(0);
    state.history[t] = status;
    state.lastActiveDate = t;
    computeStreak();
    MILESTONES.forEach((m) => {
      if (state.streak >= m && !state.earnedMilestones.includes(m)) {
        state.earnedMilestones.push(m);
      }
    });
    saveState();
  }

  function allUnits() {
    return [].concat(
      window.GG_UNITS || [],
      window.GG_UNITS_4_6 || [],
      window.GG_UNITS_7_9 || [],
      window.GG_UNITS_10_12_ADV || []
    );
  }

  function allLessonsFlat() {
    const list = [];
    allUnits().forEach((u) => {
      u.lessons.forEach((l) => list.push({ unit: u, lesson: l }));
    });
    return list;
  }

  function nextLessonEntry() {
    const flat = allLessonsFlat();
    const unDone = flat.find((item) => !state.completedLessons.includes(item.lesson.id));
    return unDone || flat[0];
  }

  function dueMistakes() {
    const t = todayStr(0);
    return Object.values(state.mistakes).filter((m) => m.nextDue <= t);
  }

  function recordMistake(q, lessonId) {
    const existing = state.mistakes[q.id];
    const wrongCount = (existing ? existing.wrongCount : 0) + 1;
    state.mistakes[q.id] = {
      id: q.id,
      box: 1,
      nextDue: todayStr(1),
      wrongCount,
      lessonId,
      q
    };
    saveState();
  }

  function promoteMistake(qId) {
    const m = state.mistakes[qId];
    if (!m) return;
    if (m.box >= 3) {
      delete state.mistakes[qId];
      showToast("Tuyệt quá! Em đã nhớ chắc câu này rồi ✨");
    } else {
      m.box += 1;
      m.nextDue = todayStr(LEITNER_DAYS[m.box] || 3);
    }
    saveState();
  }

  function updateMistakeBadge() {
    const b = document.getElementById("mistake-badge");
    if (!b) return;
    const count = dueMistakes().length;
    if (count > 0) {
      b.textContent = String(count);
      b.classList.remove("hidden");
    } else {
      b.classList.add("hidden");
    }
  }

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, (c) => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;"
    }[c]));
  }

  /* ---- Theme & Top buttons ---- */
  function applyTheme() {
    document.documentElement.setAttribute("data-theme", state.theme);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", state.theme === "dark" ? "#1B1926" : "#FCF8F7");
    const tBtn = document.getElementById("btn-theme");
    if (tBtn) tBtn.textContent = state.theme === "dark" ? "☀️" : "🌙";
    const sBtn = document.getElementById("btn-sound");
    if (sBtn) sBtn.textContent = state.sound ? "🔊" : "🔇";
  }

  /* ---- Render Home ---- */
  function renderHome(root) {
    computeStreak();
    const entry = nextLessonEntry();
    const dueCount = dueMistakes().length;
    const todayDone = state.history[todayStr(0)] === "done";
    const todayRest = state.history[todayStr(0)] === "rest";
    const weekKey = getWeekKey();
    const restUsed = state.restWeekUsed === weekKey;

    // Weekly strip: Mon -> Sun
    const now = new Date();
    const dow = now.getDay() === 0 ? 7 : now.getDay(); // 1=Mon..7=Sun
    const dayLabels = ["T2", "T3", "T4", "T5", "T6", "T7", "CN"];
    let weekDoneCount = 0;
    const weekHtml = dayLabels.map((lbl, idx) => {
      const offset = (idx + 1) - dow;
      const ds = todayStr(offset);
      const st = state.history[ds];
      if (st === "done" || st === "rest") weekDoneCount++;
      const isToday = offset === 0;
      const isChest = idx === 6;
      const cls = ["day-node"];
      if (st === "done") cls.push("done");
      else if (st === "rest") cls.push("rest");
      if (isToday) cls.push("today");
      if (isChest && st !== "done") cls.push("chest");
      const icon = st === "done" ? "🔥" : st === "rest" ? "🛡️" : isChest ? "🎁" : (idx + 1);
      return `<div class="${cls.join(" ")}"><div class="day-circle">${icon}</div><span>${lbl}</span></div>`;
    }).join("");

    const nextMs = MILESTONES.find((m) => state.streak < m) || 30;
    const pct = Math.min(100, Math.round((state.streak / nextMs) * 100));
    const canOpenChest = weekDoneCount >= 7 && !state.chestClaimedWeeks.includes(weekKey);

    root.innerHTML = `
      <section class="hero-card">
        <div class="mira-wrap">
          <img src="${todayDone ? MIRA_IMG.anmung : MIRA_IMG.chao}" alt="Gia sư 3D Mira">
        </div>
        <div>
          <div class="hero-greet">${todayDone ? "Hôm nay em giỏi quá! ✨" : todayRest ? "Nghỉ ngơi thật thoải mái nhé!" : "Chào em, Mira sẵn sàng rồi!"}</div>
          <h1 class="hero-title">${todayDone ? "Giữ lửa chuỗi thành công!" : escapeHtml(entry.lesson.title)}</h1>
          <div class="hero-meta">
            <span class="pill fire">🔥 ${state.streak} ngày</span>
            <span class="pill star">⭐ ${state.xp} XP</span>
            <span class="pill">${escapeHtml(entry.lesson.tag)}</span>
          </div>
        </div>
      </section>

      <section class="card">
        <div class="week-header">
          <h2 class="section-title">Buổi học hôm nay · ${state.goalMin} phút</h2>
          <span class="muted">${dueCount > 0 ? `${dueCount} lỗi cần ôn` : "Không có lỗi tồn"}</span>
        </div>
        <div class="goal-row" role="group" aria-label="Chọn mục tiêu phút mỗi ngày">
          ${[5, 10, 15].map((m) => `
            <button class="goal-chip ${state.goalMin === m ? "active" : ""}" data-goal="${m}">
              ${m} phút${m === 5 ? " · Nhanh" : m === 10 ? " · Vừa" : " · Sâu"}
            </button>
          `).join("")}
        </div>
        <p class="muted" style="margin:8px 0 12px;">
          60% Ngữ pháp (${entry.unit.code}: ${entry.unit.viTitle}) · 40% Nghe – Nói – Đọc – Viết
        </p>
        <button class="btn btn-primary" id="btn-start-today">
          ${todayDone ? "Luyện thêm buổi mới ✨" : "Bắt đầu học cùng Mira →"}
        </button>
        <div class="btn-row">
          <button class="btn btn-soft btn-sm" style="flex:1" id="btn-rest-day" ${restUsed || todayDone || todayRest ? "disabled" : ""}>
            ${restUsed ? "🛡️ Đã dùng khiên tuần này" : "🛡️ Nghỉ phép giữ chuỗi (1 lần/tuần)"}
          </button>
        </div>
      </section>

      <section class="card">
        <div class="week-header">
          <h2 class="section-title">Đường học tuần này</h2>
          <span class="muted">${weekDoneCount}/7 ngày</span>
        </div>
        <div class="week-track">${weekHtml}</div>
        ${canOpenChest ? `
          <button class="btn btn-primary" style="margin-top:12px" id="btn-open-chest">
            🎁 Mở rương quà tuần này (+50 XP)
          </button>
        ` : `
          <p class="muted" style="margin:10px 0 0;text-align:center;">
            Đủ 7 ngày trong tuần sẽ mở được rương quà cuối tuần cùng Mira 🎁
          </p>
        `}
      </section>

      <section class="card">
        <div class="week-header">
          <h2 class="section-title">Mốc chuỗi giữ thói quen</h2>
          <span class="muted">${state.streak}/${nextMs} ngày</span>
        </div>
        <div class="progress-bar"><div class="progress-fill" style="width:${pct}%"></div></div>
        <div class="milestone-row">
          ${MILESTONES.map((m) => `
            <div class="ms-badge ${state.streak >= m ? "earned" : ""}">
              ${state.streak >= m ? "🏅" : "🔒"} ${m} ngày
            </div>
          `).join("")}
        </div>
      </section>
    `;

    root.querySelectorAll("[data-goal]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.goalMin = Number(btn.dataset.goal);
        saveState();
        renderHome(root);
      });
    });

    document.getElementById("btn-start-today")?.addEventListener("click", () => {
      startLesson(entry.unit, entry.lesson, false);
    });

    document.getElementById("btn-rest-day")?.addEventListener("click", () => {
      if (state.restWeekUsed === weekKey) return;
      state.restWeekUsed = weekKey;
      recordDay("rest");
      playTone("ok");
      showToast("Đã bật khiên nghỉ phép! Chuỗi ngày vẫn an toàn 🛡️");
      renderHome(root);
    });

    document.getElementById("btn-open-chest")?.addEventListener("click", () => {
      state.chestClaimedWeeks.push(weekKey);
      state.xp += 50;
      saveState();
      playTone("win");
      launchConfetti();
      showToast("Chúc mừng! Em mở rương nhận +50 XP ✨");
      renderHome(root);
    });
  }

  /* ---- Render Learning Path ---- */
  function renderPath(root) {
    const unitsHtml = allUnits().map((u) => {
      const doneInUnit = u.lessons.filter((l) => state.completedLessons.includes(l.id)).length;
      return `
        <section class="card">
          <div class="unit-card-head">
            <div>
              <div style="font-size:12.5px;font-weight:800;color:${u.accent};">${escapeHtml(u.code)}</div>
              <h2 class="section-title">${escapeHtml(u.title)} · ${escapeHtml(u.viTitle)}</h2>
            </div>
            <span class="pill">${doneInUnit}/${u.lessons.length}</span>
          </div>
          ${u.lessons.map((l) => {
            const done = state.completedLessons.includes(l.id);
            return `
              <button class="lesson-item ${done ? "done" : ""}" data-lesson="${l.id}">
                <div>
                  <div style="font-weight:800;font-size:15px;">${done ? "✅ " : "✦ "}${escapeHtml(l.title)}</div>
                  <div class="muted">${escapeHtml(l.tag)} · ${l.grammar.length} câu ngữ pháp + 4 kỹ năng</div>
                </div>
                <span style="font-size:18px;">${done ? "🔁" : "→"}</span>
              </button>
            `;
          }).join("")}
        </section>
      `;
    }).join("");

    root.innerHTML = `
      <h2 class="section-title" style="margin:2px 0 12px;">Lộ trình trọn bộ Lớp 7 & A2–B1</h2>
      ${unitsHtml}
      <section class="card" style="text-align:center;">
        <h2 class="section-title">🎉 Đủ 12 Unit SGK Global Success 7 + A2–B1</h2>
        <p class="muted" style="margin:6px 0 0;">Chúc em giữ chuỗi mỗi ngày thật vui cùng Mira!</p>
      </section>
    `;

    root.querySelectorAll("[data-lesson]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const lid = btn.dataset.lesson;
        const found = allLessonsFlat().find((x) => x.lesson.id === lid);
        if (found) startLesson(found.unit, found.lesson, false);
      });
    });
  }

  /* ---- Render Mistake Bank (Leitner) ---- */
  function renderMistakes(root) {
    const items = Object.values(state.mistakes);
    const due = dueMistakes();
    root.innerHTML = `
      <section class="card">
        <div class="mira-stage">
          <div class="mira-mini"><img src="${MIRA_IMG.covu}" alt="Mira cổ vũ"></div>
          <div class="mira-bubble">
            <strong>Sổ lỗi hay nhầm (Leitner 5 hộp)</strong><br>
            Làm sai không sao cả! Mira sẽ nhắc nhẹ để em nhớ thật lâu.
          </div>
        </div>
        <div class="hero-meta" style="margin-bottom:12px;">
          <span class="pill star">📌 ${items.length} câu đang lưu</span>
          <span class="pill fire">⏰ ${due.length} câu cần ôn hôm nay</span>
        </div>
        <button class="btn btn-primary" id="btn-review-due" ${due.length === 0 ? "disabled" : ""}>
          ${due.length > 0 ? `Ôn ngay ${due.length} câu đến hạn →` : "Hôm nay không có lỗi cần ôn ✨"}
        </button>
      </section>
      <section class="card">
        <h2 class="section-title" style="margin-bottom:8px;">Danh sách đang theo dõi</h2>
        ${items.length === 0 ? `<p class="muted" style="margin:0;">Chưa có câu nào trong sổ lỗi. Khi làm sai ở bài học, câu đó sẽ tự động hiện ở đây!</p>` :
          items.map((m) => `
            <div class="ex-item" style="flex-direction:column;align-items:flex-start;">
              <div style="font-weight:700;font-size:15px;">${escapeHtml(m.q.prompt)}</div>
              <div class="muted">Hộp ${m.box}/3 · Sai ${m.wrongCount} lần · Hẹn ôn: ${m.nextDue}</div>
            </div>
          `).join("")
        }
      </section>
    `;

    document.getElementById("btn-review-due")?.addEventListener("click", () => {
      if (due.length === 0) return;
      session = {
        mode: "mistake",
        unit: { code: "Sổ lỗi", viTitle: "Ôn nhanh" },
        lesson: { id: "mistake_review", title: "Ôn lại lỗi hay nhầm" },
        steps: due.map((m) => ({ kind: "grammar", q: m.q, fromMistake: true })),
        index: 0,
        correct: 0,
        totalGraded: 0,
        answered: false,
        pickedOrder: []
      };
      renderSession(root);
    });
  }

  /* ---- Render Settings & Parent Corner ---- */
  function renderSettings(root) {
    const completedCount = state.completedLessons.length;
    const totalLessons = allLessonsFlat().length;
    const mistakeCount = Object.keys(state.mistakes).length;
    root.innerHTML = `
      <section class="card">
        <h2 class="section-title" style="margin-bottom:4px;">Góc phụ huynh (tóm tắt nhẹ nhàng)</h2>
        <p class="muted" style="margin:0 0 10px;">Giúp bố/mẹ động viên con đúng chỗ, không tạo áp lực điểm số.</p>
        <div class="hero-meta">
          <span class="pill fire">🔥 Chuỗi: ${state.streak} ngày</span>
          <span class="pill">📚 Đã học: ${completedCount}/${totalLessons} bài</span>
          <span class="pill star">📒 Đang ôn: ${mistakeCount} lỗi</span>
        </div>
      </section>

      <section class="card">
        <h2 class="section-title">Tuỳ chỉnh học tập</h2>
        <div class="setting-row">
          <div>
            <div style="font-weight:700;">Giao diện tối dịu mắt</div>
            <div class="muted">Nền tím than bảo vệ mắt buổi tối</div>
          </div>
          <button class="btn btn-soft btn-sm" id="set-theme">${state.theme === "dark" ? "Đang bật" : "Đang tắt"}</button>
        </div>
        <div class="setting-row">
          <div>
            <div style="font-weight:700;">Âm thanh hiệu ứng</div>
            <div class="muted">Chuông nhẹ khi trả lời đúng/xong bài</div>
          </div>
          <button class="btn btn-soft btn-sm" id="set-sound">${state.sound ? "Đang bật" : "Đang tắt"}</button>
        </div>
        <div class="setting-row">
          <div>
            <div style="font-weight:700;">Hiện nghĩa tiếng Việt</div>
            <div class="muted">Tắt khi muốn tự đoán nghĩa hoàn toàn</div>
          </div>
          <button class="btn btn-soft btn-sm" id="set-vi">${state.showVi ? "Đang bật" : "Đang tắt"}</button>
        </div>
      </section>

      <section class="card">
        <h2 class="section-title" style="margin-bottom:8px;">Sao lưu tiến độ (chỉ lưu trên máy)</h2>
        <p class="muted" style="margin:0 0 10px;">App không thu thập hay gửi dữ liệu học sinh ra mạng. Bố/mẹ có thể xuất tệp sao lưu khi đổi máy.</p>
        <div class="btn-row">
          <button class="btn btn-soft btn-sm" style="flex:1" id="btn-export">Xuất JSON</button>
          <button class="btn btn-secondary btn-sm" style="flex:1" id="btn-import">Nhập JSON</button>
        </div>
        <input type="file" id="file-import" accept="application/json" class="hidden">
        <div style="margin-top:12px;">
          <button class="btn btn-secondary btn-sm" id="btn-reset">Xoá tiến độ học thử</button>
        </div>
      </section>
    `;

    document.getElementById("set-theme")?.addEventListener("click", () => {
      state.theme = state.theme === "dark" ? "light" : "dark";
      applyTheme();
      saveState();
      renderSettings(root);
    });
    document.getElementById("set-sound")?.addEventListener("click", () => {
      state.sound = !state.sound;
      applyTheme();
      saveState();
      renderSettings(root);
    });
    document.getElementById("set-vi")?.addEventListener("click", () => {
      state.showVi = !state.showVi;
      saveState();
      renderSettings(root);
    });
    document.getElementById("btn-export")?.addEventListener("click", () => {
      const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = `glowgrammar7_backup_${todayStr(0)}.json`;
      a.click();
      showToast("Đã xuất tệp sao lưu tiến độ!");
    });
    document.getElementById("btn-import")?.addEventListener("click", () => {
      document.getElementById("file-import")?.click();
    });
    document.getElementById("file-import")?.addEventListener("change", (e) => {
      const f = e.target.files?.[0];
      if (!f) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(String(reader.result));
          state = Object.assign(defaultState(), parsed);
          applyTheme();
          saveState();
          showToast("Đã khôi phục tiến độ thành công!");
          renderSettings(root);
        } catch {
          showToast("Tệp sao lưu chưa đúng định dạng.");
        }
      };
      reader.readAsText(f);
    });
    document.getElementById("btn-reset")?.addEventListener("click", () => {
      if (!confirm("Em/Thầy chắc chắn muốn xoá toàn bộ tiến độ đang lưu trên máy này?")) return;
      state = defaultState();
      applyTheme();
      saveState();
      showToast("Đã đặt lại tiến độ.");
      renderSettings(root);
    });
  }

  /* ---- 6-Step Daily Session ---- */
  function startLesson(unit, lesson, fromMistake) {
    const steps = [];
    // 1. Khởi động (tối đa 2 câu lỗi đến hạn nếu có)
    const due = dueMistakes().slice(0, state.goalMin === 5 ? 1 : 2);
    due.forEach((m) => steps.push({ kind: "grammar", q: m.q, fromMistake: true, label: "1. Khởi động (Sổ lỗi)" }));

    // 2. Thẻ quy tắc 30 giây
    steps.push({ kind: "rule", label: "2. Thẻ quy tắc 30 giây" });

    // 3. Luyện ngữ pháp (điều chỉnh số câu theo mục tiêu 5/10/15 phút)
    const gLimit = state.goalMin === 5 ? 3 : state.goalMin === 10 ? lesson.grammar.length : lesson.grammar.length;
    lesson.grammar.slice(0, gLimit).forEach((q, i) => {
      steps.push({ kind: "grammar", q, label: `3. Ngữ pháp ${i + 1}/${gLimit}` });
    });

    // 4. Nghe & bắt cấu trúc
    const liLimit = state.goalMin === 5 ? 1 : lesson.listening.length;
    lesson.listening.slice(0, liLimit).forEach((li, i) => {
      steps.push({ kind: "listening", li, label: `4. Nghe ${i + 1}/${liLimit}` });
    });

    // 5. Nói nhại Shadowing
    const spLimit = state.goalMin === 5 ? 1 : lesson.speaking.length;
    lesson.speaking.slice(0, spLimit).forEach((sp, i) => {
      steps.push({ kind: "speaking", sp, label: `5. Nói nhại ${i + 1}/${spLimit}` });
    });

    // 6. Đọc ngắn & Viết 1–2 câu
    steps.push({ kind: "reading", label: "6. Đọc ngắn" });
    if (state.goalMin >= 10) {
      steps.push({ kind: "writing", label: "6. Viết 1–2 câu" });
    }

    session = {
      mode: fromMistake ? "mistake" : "lesson",
      unit,
      lesson,
      steps,
      index: 0,
      correct: 0,
      totalGraded: 0,
      answered: false,
      pickedOrder: [],
      miraMood: "chao",
      miraText: "Mình học từng bước nhỏ thôi, thoải mái lắm!"
    };
    renderSession(document.getElementById("app"));
  }

  function finishSession(root) {
    recordDay("done");
    if (session.mode === "lesson" && !state.completedLessons.includes(session.lesson.id)) {
      state.completedLessons.push(session.lesson.id);
    }
    const gained = 20 + session.correct * 5;
    state.xp += gained;
    saveState();
    playTone("win");
    launchConfetti();

    root.innerHTML = `
      <section class="card celebrate-box">
        <img class="celebrate-img" src="${MIRA_IMG.anmung}" alt="Mira chúc mừng">
        <div class="big-fire">🔥 ${state.streak} ngày</div>
        <h2 style="margin:6px 0;">Hoàn thành buổi học!</h2>
        <p class="muted" style="margin:0 0 12px;">
          Em trả lời đúng <strong>${session.correct}/${Math.max(1, session.totalGraded)}</strong> câu chấm tự động · Nhận <strong>+${gained} XP</strong>
        </p>
        <div class="formula-box" style="text-align:center;border-left:none;">
          🎁 Mira tặng em một ngôi sao lấp lánh vì đã giữ thói quen hôm nay!
        </div>
        <div class="btn-row">
          <button class="btn btn-primary" id="btn-done-home">Về màn Hôm nay</button>
        </div>
        <div class="btn-row">
          <button class="btn btn-secondary" id="btn-done-next">Xem lộ trình tiếp theo</button>
        </div>
      </section>
    `;
    document.getElementById("btn-done-home")?.addEventListener("click", () => {
      session = null;
      switchTab("home");
    });
    document.getElementById("btn-done-next")?.addEventListener("click", () => {
      session = null;
      switchTab("path");
    });
  }

  function renderErrorSentence(q) {
    return q.sentence.replace(/\{(e\d+):([^}]+)\}/g, (_, key, word) =>
      `<button type="button" class="err-word" data-errkey="${key}">${escapeHtml(word)}</button>`
    );
  }

  function renderSession(root) {
    if (!session) return renderCurrentTab();
    if (session.index >= session.steps.length) {
      return finishSession(root);
    }

    const step = session.steps[session.index];
    const pct = Math.round((session.index / session.steps.length) * 100);
    const miraSrc = MIRA_IMG[session.miraMood || "chao"];

    let bodyHtml = "";
    if (step.kind === "rule") {
      const r = session.lesson.rule;
      bodyHtml = `
        <h2 style="margin:6px 0 8px;">${escapeHtml(r.title)}</h2>
        <div class="formula-box">
          ${r.formula.map((f) => `<div>${escapeHtml(f)}</div>`).join("")}
        </div>
        <p style="margin:8px 0;">${escapeHtml(r.note)}</p>
        <div class="trap-box"><strong>⚠️ Mẹo tránh lỗi:</strong> ${escapeHtml(r.vnTrap)}</div>
        <div>
          ${r.examples.map((ex, i) => `
            <div class="ex-item">
              <div>
                <div style="font-weight:700;">${escapeHtml(ex.en)}</div>
                ${state.showVi ? `<div class="muted">${escapeHtml(ex.vi)}</div>` : ""}
              </div>
              <button class="btn btn-soft btn-sm" data-say="${i}">🔊</button>
            </div>
          `).join("")}
        </div>
        <div class="btn-row">
          <button class="btn btn-primary" id="btn-next-step">Đã hiểu! Bắt đầu luyện →</button>
        </div>
      `;
    } else if (step.kind === "grammar") {
      const q = step.q;
      if (q.type === "mcq") {
        bodyHtml = `
          <div class="q-prompt">${escapeHtml(q.prompt)}</div>
          ${q.options.map((opt, idx) => `<button class="opt-btn" data-opt="${idx}">${escapeHtml(opt)}</button>`).join("")}
          <div id="step-fb"></div>
        `;
      } else if (q.type === "fill") {
        bodyHtml = `
          <div class="q-prompt">${escapeHtml(q.prompt)}</div>
          <div class="formula-box" style="text-align:center;">${escapeHtml(q.sentence)}</div>
          <div class="word-bank">
            ${q.bank.map((w) => `<button class="word-chip" data-fill="${escapeHtml(w)}">${escapeHtml(w)}</button>`).join("")}
          </div>
          <div id="step-fb"></div>
        `;
      } else if (q.type === "error") {
        bodyHtml = `
          <div class="q-prompt">${escapeHtml(q.prompt)}</div>
          <div class="card" style="box-shadow:none;background:var(--surface-soft);font-size:17px;line-height:1.9;">
            ${renderErrorSentence(q)}
          </div>
          <div id="step-fb"></div>
        `;
      } else if (q.type === "order") {
        const picked = session.pickedOrder || [];
        bodyHtml = `
          <div class="q-prompt">${escapeHtml(q.prompt)}</div>
          ${state.showVi && q.vi ? `<p class="muted" style="margin:0 0 8px;">Gợi ý nghĩa: ${escapeHtml(q.vi)}</p>` : ""}
          <div class="word-zone" id="order-zone">
            ${picked.length === 0 ? `<span class="muted">Chạm các từ bên dưới theo đúng thứ tự...</span>` :
              picked.map((wIdx, pos) => `<button class="word-chip picked" data-unpick="${pos}">${escapeHtml(q.words[wIdx])}</button>`).join("")
            }
          </div>
          <div class="word-bank">
            ${q.words.map((w, idx) => `<button class="word-chip ${picked.includes(idx) ? "used" : ""}" data-pick="${idx}">${escapeHtml(w)}</button>`).join("")}
          </div>
          <div class="btn-row">
            <button class="btn btn-primary" id="btn-check-order" ${picked.length !== q.words.length ? "disabled" : ""}>Kiểm tra câu</button>
          </div>
          <div id="step-fb"></div>
        `;
      }
    } else if (step.kind === "listening") {
      const li = step.li;
      bodyHtml = `
        <div class="q-prompt">Nghe câu sau và chọn đáp án đúng:</div>
        <div class="speed-row">
          <button class="btn btn-soft btn-sm" data-rate="0.75">🐢 Chậm 0.75×</button>
          <button class="btn btn-primary btn-sm" data-rate="0.95">▶ Nghe vừa</button>
          <button class="btn btn-soft btn-sm" data-rate="1.15">🐇 Nhanh 1.15×</button>
          <button class="btn btn-secondary btn-sm" id="btn-toggle-transcript">👀 Xem chữ</button>
        </div>
        <div id="listen-transcript" class="formula-box hidden" style="font-weight:600;margin-top:8px;">
          ${escapeHtml(li.audio)}
        </div>
        <p style="font-weight:700;margin:10px 0 8px;">${escapeHtml(li.question)}</p>
        ${li.options.map((opt, idx) => `<button class="opt-btn" data-lopt="${idx}">${escapeHtml(opt)}</button>`).join("")}
        <div id="step-fb"></div>
      `;
    } else if (step.kind === "speaking") {
      const sp = step.sp;
      bodyHtml = `
        <div class="q-prompt">Đọc to theo Mira (Shadowing):</div>
        <div class="formula-box" style="font-size:17px;">${escapeHtml(sp.en)}</div>
        ${state.showVi ? `<p class="muted" style="margin:0 0 10px;">${escapeHtml(sp.vi)}</p>` : ""}
        <div class="speed-row">
          <button class="btn btn-soft btn-sm" data-sprate="0.75">🐢 Nghe chậm</button>
          <button class="btn btn-soft btn-sm" data-sprate="0.95">🔊 Nghe chuẩn</button>
          <button class="btn btn-secondary btn-sm" id="btn-rec-toggle">🎙️ Tự ghi âm nghe lại</button>
        </div>
        <div id="rec-area" class="hidden" style="margin-top:8px;">
          <audio id="rec-audio" controls style="width:100%;height:40px;"></audio>
          <div class="muted" style="font-size:12px;margin-top:4px;">Bản ghi chỉ lưu tạm trên máy để em tự nghe lại, không gửi lên mạng.</div>
        </div>
        <div class="btn-row">
          <button class="btn btn-primary" id="btn-spoke-done">Mình đã đọc to theo rồi ✨</button>
        </div>
      `;
    } else if (step.kind === "reading") {
      const rd = session.lesson.reading;
      bodyHtml = `
        <div class="step-tag" style="display:inline-block;margin-bottom:8px;">📖 ${escapeHtml(rd.title)}</div>
        <div class="card" style="box-shadow:none;background:var(--surface-soft);margin-bottom:10px;">
          <p style="margin:0;">${rd.html}</p>
          ${state.showVi ? `<p class="muted" style="margin:8px 0 0;font-size:13.5px;">${escapeHtml(rd.vi)}</p>` : ""}
        </div>
        <div class="q-prompt" style="font-size:16px;">${escapeHtml(rd.question)}</div>
        ${rd.options.map((opt, idx) => `<button class="opt-btn" data-ropt="${idx}">${escapeHtml(opt)}</button>`).join("")}
        <div id="step-fb"></div>
      `;
    } else if (step.kind === "writing") {
      const wr = session.lesson.writing;
      bodyHtml = `
        <div class="q-prompt">${escapeHtml(wr.prompt)}</div>
        <textarea id="write-input" class="write-box" placeholder="Gõ câu tiếng Anh của em ở đây..."></textarea>
        <div style="display:flex;justify-content:space-between;align-items:center;margin:8px 0;">
          <span class="muted" id="word-count">0 từ (gợi ý tối thiểu ${wr.minWords} từ)</span>
          <button class="btn btn-soft btn-sm" id="btn-show-sample">Xem câu mẫu</button>
        </div>
        <div id="sample-box" class="formula-box hidden" style="font-weight:600;">
          ${escapeHtml(wr.sample)}
        </div>
        <div class="btn-row">
          <button class="btn btn-primary" id="btn-finish-write">Hoàn tất buổi học ✨</button>
        </div>
      `;
    }

    root.innerHTML = `
      <div class="step-head">
        <span class="step-tag">${escapeHtml(step.label || "Luyện tập")}</span>
        <button class="btn btn-secondary btn-sm" id="btn-exit-lesson">Thoát</button>
      </div>
      <div class="progress-bar" style="margin-bottom:12px;"><div class="progress-fill" style="width:${pct}%"></div></div>
      <section class="card">
        <div class="mira-stage">
          <div class="mira-mini"><img src="${miraSrc}" alt="Mira"></div>
          <div class="mira-bubble">${escapeHtml(session.miraText)}</div>
        </div>
        ${bodyHtml}
      </section>
    `;

    document.getElementById("btn-exit-lesson")?.addEventListener("click", () => {
      session = null;
      renderCurrentTab();
    });

    const showFeedback = (ok, text, onNext) => {
      session.totalGraded++;
      if (ok) {
        session.correct++;
        session.miraMood = "votay";
        session.miraText = "Tuyệt vời! Em làm đúng rồi đó!";
        playTone("ok");
        if (step.fromMistake && step.q) promoteMistake(step.q.id);
      } else {
        session.miraMood = "covu";
        session.miraText = "Không sao đâu! Xem mẹo này rồi nhớ luôn nhé:";
        playTone("bad");
        if (step.kind === "grammar" && step.q) recordMistake(step.q, session.lesson.id);
      }
      const fb = document.getElementById("step-fb");
      if (fb) {
        fb.innerHTML = `
          <div class="feedback ${ok ? "ok" : "bad"}">
            <strong>${ok ? "✅ Chính xác!" : "💡 Chưa đúng lắm:"}</strong> ${escapeHtml(text)}
          </div>
          <div class="btn-row">
            <button class="btn btn-primary" id="btn-fb-next">Tiếp tục →</button>
          </div>
        `;
        document.getElementById("btn-fb-next")?.addEventListener("click", () => {
          session.index++;
          session.answered = false;
          session.pickedOrder = [];
          onNext();
        });
      }
      const miniImg = root.querySelector(".mira-mini img");
      if (miniImg) miniImg.src = MIRA_IMG[session.miraMood];
      const bubble = root.querySelector(".mira-bubble");
      if (bubble) bubble.textContent = session.miraText;
    };

    // Bind step events
    if (step.kind === "rule") {
      root.querySelectorAll("[data-say]").forEach((btn) => {
        btn.addEventListener("click", () => speak(session.lesson.rule.examples[Number(btn.dataset.say)].en, 0.92));
      });
      document.getElementById("btn-next-step")?.addEventListener("click", () => {
        session.index++;
        renderSession(root);
      });
    } else if (step.kind === "grammar") {
      const q = step.q;
      if (q.type === "mcq") {
        root.querySelectorAll("[data-opt]").forEach((btn) => {
          btn.addEventListener("click", () => {
            if (session.answered) return;
            session.answered = true;
            const idx = Number(btn.dataset.opt);
            const ok = idx === q.answer;
            btn.classList.add(ok ? "correct" : "wrong");
            if (!ok) root.querySelector(`[data-opt="${q.answer}"]`)?.classList.add("correct");
            showFeedback(ok, q.explain, () => renderSession(root));
          });
        });
      } else if (q.type === "fill") {
        root.querySelectorAll("[data-fill]").forEach((btn) => {
          btn.addEventListener("click", () => {
            if (session.answered) return;
            session.answered = true;
            const val = btn.dataset.fill;
            const ok = val === q.answer;
            btn.style.borderColor = ok ? "var(--ok)" : "var(--bad)";
            btn.style.background = ok ? "var(--ok-soft)" : "var(--bad-soft)";
            showFeedback(ok, `${q.explain} (Đáp án: ${q.answer})`, () => renderSession(root));
          });
        });
      } else if (q.type === "error") {
        root.querySelectorAll("[data-errkey]").forEach((btn) => {
          btn.addEventListener("click", () => {
            if (session.answered) return;
            session.answered = true;
            const key = btn.dataset.errkey;
            const ok = key === q.wrongKey;
            btn.classList.add(ok ? "correct" : "wrong");
            if (!ok) root.querySelector(`[data-errkey="${q.wrongKey}"]`)?.classList.add("correct");
            showFeedback(ok, `Sửa thành: "${q.fix}". ${q.explain}`, () => renderSession(root));
          });
        });
      } else if (q.type === "order") {
        root.querySelectorAll("[data-pick]").forEach((btn) => {
          btn.addEventListener("click", () => {
            if (session.answered) return;
            session.pickedOrder.push(Number(btn.dataset.pick));
            renderSession(root);
          });
        });
        root.querySelectorAll("[data-unpick]").forEach((btn) => {
          btn.addEventListener("click", () => {
            if (session.answered) return;
            session.pickedOrder.splice(Number(btn.dataset.unpick), 1);
            renderSession(root);
          });
        });
        document.getElementById("btn-check-order")?.addEventListener("click", () => {
          if (session.answered) return;
          session.answered = true;
          const userWords = session.pickedOrder.map((i) => q.words[i]).join(" ");
          const solWords = q.solution.join(" ");
          const ok = userWords === solWords;
          showFeedback(ok, ok ? solWords : `Câu đúng: ${solWords}`, () => renderSession(root));
        });
      }
    } else if (step.kind === "listening") {
      root.querySelectorAll("[data-rate]").forEach((btn) => {
        btn.addEventListener("click", () => speak(step.li.audio, Number(btn.dataset.rate)));
      });
      document.getElementById("btn-toggle-transcript")?.addEventListener("click", (e) => {
        const box = document.getElementById("listen-transcript");
        if (!box) return;
        const hidden = box.classList.toggle("hidden");
        e.currentTarget.textContent = hidden ? "👀 Xem chữ" : "🙈 Ẩn chữ";
      });
      root.querySelectorAll("[data-lopt]").forEach((btn) => {
        btn.addEventListener("click", () => {
          if (session.answered) return;
          session.answered = true;
          const idx = Number(btn.dataset.lopt);
          const ok = idx === step.li.answer;
          btn.classList.add(ok ? "correct" : "wrong");
          if (!ok) root.querySelector(`[data-lopt="${step.li.answer}"]`)?.classList.add("correct");
          showFeedback(ok, `${step.li.explain} — Câu gốc: "${step.li.audio}"`, () => renderSession(root));
        });
      });
    } else if (step.kind === "speaking") {
      root.querySelectorAll("[data-sprate]").forEach((btn) => {
        btn.addEventListener("click", () => speak(step.sp.en, Number(btn.dataset.sprate)));
      });
      const recBtn = document.getElementById("btn-rec-toggle");
      let mediaRec = null;
      let chunks = [];
      recBtn?.addEventListener("click", async () => {
        if (mediaRec && mediaRec.state === "recording") {
          mediaRec.stop();
          return;
        }
        if (!navigator.mediaDevices || !window.MediaRecorder) {
          showToast("Trình duyệt chưa hỗ trợ ghi âm. Em cứ đọc to theo nhé!");
          return;
        }
        try {
          const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
          chunks = [];
          mediaRec = new MediaRecorder(stream);
          mediaRec.ondataavailable = (ev) => { if (ev.data.size > 0) chunks.push(ev.data); };
          mediaRec.onstop = () => {
            stream.getTracks().forEach((t) => t.stop());
            const url = URL.createObjectURL(new Blob(chunks, { type: "audio/webm" }));
            const audioEl = document.getElementById("rec-audio");
            const area = document.getElementById("rec-area");
            if (audioEl && area) {
              audioEl.src = url;
              area.classList.remove("hidden");
            }
            recBtn.textContent = "🎙️ Ghi âm lại";
          };
          mediaRec.start();
          recBtn.textContent = "⏹ Dừng ghi âm";
        } catch {
          showToast("Chưa cấp quyền micro. Em cứ đọc to theo Mira nhé!");
        }
      });
      document.getElementById("btn-spoke-done")?.addEventListener("click", () => {
        if (mediaRec && mediaRec.state === "recording") mediaRec.stop();
        playTone("ok");
        session.miraMood = "votay";
        session.miraText = "Giọng đọc tự tin lắm! Tiếp tục nhé!";
        session.index++;
        renderSession(root);
      });
    } else if (step.kind === "reading") {
      root.querySelectorAll("[data-ropt]").forEach((btn) => {
        btn.addEventListener("click", () => {
          if (session.answered) return;
          session.answered = true;
          const idx = Number(btn.dataset.ropt);
          const ok = idx === session.lesson.reading.answer;
          btn.classList.add(ok ? "correct" : "wrong");
          if (!ok) root.querySelector(`[data-ropt="${session.lesson.reading.answer}"]`)?.classList.add("correct");
          showFeedback(ok, session.lesson.reading.explain, () => renderSession(root));
        });
      });
    } else if (step.kind === "writing") {
      const inp = document.getElementById("write-input");
      const wc = document.getElementById("word-count");
      inp?.addEventListener("input", () => {
        const words = inp.value.trim() ? inp.value.trim().split(/\s+/).length : 0;
        wc.textContent = `${words} từ (gợi ý tối thiểu ${session.lesson.writing.minWords} từ)`;
      });
      document.getElementById("btn-show-sample")?.addEventListener("click", () => {
        document.getElementById("sample-box")?.classList.toggle("hidden");
      });
      document.getElementById("btn-finish-write")?.addEventListener("click", () => {
        session.index++;
        renderSession(root);
      });
    }
  }

  /* ---- Navigation ---- */
  function renderCurrentTab() {
    const root = document.getElementById("app");
    if (!root) return;
    if (activeTab === "home") renderHome(root);
    else if (activeTab === "path") renderPath(root);
    else if (activeTab === "mistakes") renderMistakes(root);
    else if (activeTab === "settings") renderSettings(root);
  }

  function switchTab(tab) {
    activeTab = tab;
    session = null;
    document.querySelectorAll(".tab-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.tab === tab);
    });
    renderCurrentTab();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function init() {
    applyTheme();
    updateMistakeBadge();
    document.querySelectorAll(".tab-btn").forEach((b) => {
      b.addEventListener("click", () => switchTab(b.dataset.tab));
    });
    document.getElementById("btn-theme")?.addEventListener("click", () => {
      state.theme = state.theme === "dark" ? "light" : "dark";
      applyTheme();
      saveState();
      if (!session) renderCurrentTab();
    });
    document.getElementById("btn-sound")?.addEventListener("click", () => {
      state.sound = !state.sound;
      applyTheme();
      saveState();
      showToast(state.sound ? "Đã bật âm thanh" : "Đã tắt âm thanh");
    });
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("./sw.js").catch(() => {});
    }
    renderCurrentTab();
  }

  document.addEventListener("DOMContentLoaded", init);
})();
