// ==========================================================================
// BioLab 10 · Core Application Engine
// ==========================================================================

const ALL_QUESTIONS_MAP = {};
[...PRACTICE_BANK, ...REVIEW_60].forEach(q => { ALL_QUESTIONS_MAP[q.id] = q; });
MOCK_EXAMS.forEach(ex => ex.questions.forEach(q => { ALL_QUESTIONS_MAP[q.id] = q; }));

const TF_SCORE_TABLE = [0, 0.25, 0.50, 0.75, 1];
let STORAGE_KEY = "biolab10.guest.v1";

function defaultState() {
  return {
    theme: "light",
    fontScale: "md",
    checklist: {},
    practiceAnswers: {},
    essayMastered: {},
    essayDrafts: {},
    essayChecks: {},
    flashcardsMastered: {},
    wrongIds: [],
    examHistory: {}
  };
}

let state = loadState();

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultState();
    const parsed = JSON.parse(raw);
    return { ...defaultState(), ...parsed };
  } catch {
    return defaultState();
  }
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {}
  updateHeaderStats();
}

function escapeHtml(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function showToast(msg) {
  const el = document.getElementById("app-toast");
  if (!el) return;
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(el._timer);
  el._timer = setTimeout(() => el.classList.remove("show"), 2600);
}

// ==========================================================================
// APPEARANCE & PROFILE
// ==========================================================================
function applyAppearance() {
  document.documentElement.setAttribute("data-theme", state.theme === "dark" ? "dark" : "light");
  document.documentElement.setAttribute("data-font", state.fontScale || "md");
  const tBtn = document.getElementById("btn-theme-toggle");
  if (tBtn) tBtn.textContent = state.theme === "dark" ? "☀️" : "🌙";
  const fBtn = document.getElementById("btn-font-scale");
  if (fBtn) fBtn.textContent = state.fontScale === "lg" ? "A+" : state.fontScale === "sm" ? "A-" : "Aa";
}

document.getElementById("btn-theme-toggle").addEventListener("click", () => {
  state.theme = state.theme === "dark" ? "light" : "dark";
  saveState();
  applyAppearance();
});

document.getElementById("btn-font-scale").addEventListener("click", () => {
  const order = ["md", "lg", "sm"];
  const idx = order.indexOf(state.fontScale || "md");
  state.fontScale = order[(idx + 1) % order.length];
  saveState();
  applyAppearance();
  showToast(state.fontScale === "lg" ? "Đã tăng cỡ chữ lớn hơn." : state.fontScale === "sm" ? "Đã thu gọn cỡ chữ." : "Đã về cỡ chữ tiêu chuẩn.");
});

const profileModal = document.getElementById("profile-modal");
document.getElementById("btn-profile").addEventListener("click", () => {
  document.getElementById("prof-error").textContent = "";
  profileModal.showModal();
});
function closeProfileModal() { profileModal.close(); }
function useGuestProfile() {
  STORAGE_KEY = "biolab10.guest.v1";
  state = loadState();
  document.getElementById("btn-profile").textContent = "👤 Khách · Đổi hồ sơ";
  profileModal.close();
  refreshAllViews();
  showToast("Đang dùng hồ sơ Khách.");
}
document.getElementById("profile-form").addEventListener("submit", e => {
  e.preventDefault();
  const cohort = document.getElementById("prof-cohort").value;
  const num = Number(document.getElementById("prof-num").value.trim());
  if (!Number.isInteger(num) || num < 1 || num > 60) {
    document.getElementById("prof-error").textContent = "Em hãy nhập STT hợp lệ (1–60).";
    return;
  }
  STORAGE_KEY = `biolab10.${cohort}.${num}`;
  state = loadState();
  document.getElementById("btn-profile").textContent = `👤 ${cohort} · STT ${num}`;
  profileModal.close();
  refreshAllViews();
  showToast(`Đã chuyển sang hồ sơ ${cohort} · STT ${num}.`);
});

// ==========================================================================
// NAVIGATION & TELEMETRY
// ==========================================================================
function switchTab(tabId) {
  document.querySelectorAll(".nav-item").forEach(b => b.classList.toggle("active", b.dataset.tab === tabId));
  document.querySelectorAll(".tab-panel").forEach(p => p.classList.toggle("active", p.id === tabId));
  document.getElementById("sidebar")?.classList.remove("open");
  if (tabId === "tab-review") renderReviewTab();
  if (tabId === "tab-biolab") {
    updateOsmosisLab();
    updateEnzymeLab();
    updateMicroscopeLab();
    renderDnaLab();
    renderNutritionLab();
    renderFlashcards();
  }
  window.scrollTo({ top: 0, behavior: "smooth" });
}

document.querySelectorAll(".nav-item").forEach(btn => {
  btn.addEventListener("click", () => switchTab(btn.dataset.tab));
});
document.getElementById("btn-sidebar-toggle").addEventListener("click", () => {
  document.getElementById("sidebar").classList.toggle("open");
});

function updateHeaderStats() {
  const autoPractice = [...PRACTICE_BANK, ...REVIEW_60].filter(q => q.type !== "es");
  const correct = autoPractice.filter(q => state.practiceAnswers[q.id]?.isCorrect).length;
  const chkDone = MATRIX_CHECKLIST.filter(c => state.checklist[c.id]).length;
  const essayDone = ESSAY_10.filter(e => state.essayMastered?.[e.id]).length;
  const fcDone = FLASHCARDS.filter(f => state.flashcardsMastered?.[f.id]).length;

  const totalItems = autoPractice.length + MATRIX_CHECKLIST.length + ESSAY_10.length + FLASHCARDS.length;
  const pct = Math.min(100, Math.round(((correct + chkDone + essayDone + fcDone) / Math.max(1, totalItems)) * 100));

  const ring = document.getElementById("hdr-ring-fg");
  if (ring) {
    const circ = 87.96;
    ring.style.strokeDashoffset = (circ - (circ * pct) / 100).toFixed(2);
  }

  let examXP = 0;
  Object.values(state.examHistory || {}).forEach(h => { examXP += Math.round((h.bestScore || 0) * 15); });
  const xp = correct * 10 + chkDone * 10 + essayDone * 20 + fcDone * 5 + examXP;

  const mEl = document.getElementById("hdr-mastery");
  const sEl = document.getElementById("hdr-score");
  if (mEl) mEl.textContent = `Tiến độ: ${pct}%`;
  if (sEl) sEl.textContent = `${correct} đúng · ${xp} XP`;

  let rank = "🧪 Tập sự Lab";
  if (xp >= 900) rank = "🏆 Giáo sư Sinh học 10";
  else if (xp >= 450) rank = "🧬 Chuyên gia Tế bào";
  else if (xp >= 150) rank = "🔬 Nghiên cứu viên";
  document.getElementById("sidebar-rank").textContent = rank;
  document.getElementById("sidebar-xp").textContent = `${xp} XP tích lũy`;

  const wBadge = document.getElementById("wrong-badge");
  const wCount = (state.wrongIds || []).length;
  if (wBadge) {
    wBadge.textContent = String(wCount);
    wBadge.classList.toggle("zero", wCount === 0);
  }

  const eBadge = document.getElementById("essay-badge");
  if (eBadge) eBadge.textContent = `${essayDone}/10`;

  const chkPill = document.getElementById("chk-progress-pill");
  if (chkPill) chkPill.textContent = `${chkDone}/${MATRIX_CHECKLIST.length} mục`;
}

// ==========================================================================
// TAB 1: MATRIX CHECKLIST
// ==========================================================================
function renderChecklist() {
  const el = document.getElementById("matrix-checklist");
  if (!el) return;
  el.innerHTML = MATRIX_CHECKLIST.map(item => {
    const done = !!state.checklist[item.id];
    return `
      <label class="chk-item ${done ? "done" : ""}">
        <input type="checkbox" ${done ? "checked" : ""} onchange="toggleChecklist('${item.id}', this.checked)" />
        <span>${item.label}</span>
      </label>`;
  }).join("");
}

function toggleChecklist(id, val) {
  state.checklist[id] = val;
  saveState();
  renderChecklist();
  if (MATRIX_CHECKLIST.every(c => state.checklist[c.id])) {
    showToast("Hoàn thành 100% Checklist Ma trận!");
    launchConfetti();
  }
}

function openMatrixPractice() {
  setPracticeMode("matrix25");
  switchTab("tab-practice");
}

// ==========================================================================
// TAB 2: THEORY & INTERACTIVE EXPLORER
// ==========================================================================
let activeTheoryId = TOPICS[0].id;

function renderTheory() {
  const nav = document.getElementById("theory-nav");
  if (!nav) return;
  nav.innerHTML = TOPICS.map(t => `
    <button class="theory-nav-btn ${t.id === activeTheoryId ? "active" : ""}" onclick="selectTheory('${t.id}')">
      ${t.short}<span>Trọng số: ${t.weight}</span>
    </button>`).join("");

  const cur = TOPICS.find(t => t.id === activeTheoryId) || TOPICS[0];
  document.getElementById("theory-content").innerHTML = `
    ${cur.html}
    <div style="display:flex;gap:8px;flex-wrap:wrap;">
      <button class="btn btn-primary" onclick="practiceByTopic('${cur.id}')">🎯 Luyện câu hỏi ${cur.short}</button>
      <button class="btn" onclick="switchTab('tab-essays')">✍️ Xem câu Tự luận liên quan</button>
    </div>`;
}

function selectTheory(id) {
  activeTheoryId = id;
  renderTheory();
}

function practiceByTopic(topicId) {
  practiceMode = "bank65";
  practiceFilter = { topic: topicId, type: "ALL", level: "ALL" };
  document.querySelectorAll("#practice-mode-switch .seg-btn").forEach(b => {
    b.classList.toggle("active", b.dataset.pmode === "bank65");
  });
  renderPracticeFilters();
  renderPracticeList();
  switchTab("tab-practice");
}

// ==========================================================================
// TAB 4: 10 ESSAY QUESTIONS TRAINER (12/12/2026)
// ==========================================================================
let activeEssayIdx = 0;
let essayRecallHidden = false;

function toggleEssayRecallMode() {
  essayRecallHidden = !essayRecallHidden;
  const btn = document.getElementById("btn-toggle-all-essays");
  if (btn) btn.textContent = essayRecallHidden ? "👁️ Hiện lại đáp án" : "👁️ Chế độ Ẩn đáp án (Tự nhẩm)";
  renderEssays();
}

function selectEssay(idx) {
  activeEssayIdx = idx;
  renderEssays();
}

function toggleEssayMastered(id) {
  if (!state.essayMastered) state.essayMastered = {};
  state.essayMastered[id] = !state.essayMastered[id];
  saveState();
  renderEssays();
  if (ESSAY_10.every(e => state.essayMastered[e.id])) {
    showToast("🎉 Xuất sắc! Em đã thuộc cả 10 câu Tự luận trọng tâm!");
    launchConfetti();
  }
}

function saveEssayTrainerDraft(id, val) {
  if (!state.essayDrafts) state.essayDrafts = {};
  state.essayDrafts[id] = val;
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch {}
}

function normalizeViText(str) {
  return String(str || "").toLowerCase().replace(/\s+/g, " ").trim();
}

function checkEssayKeywords(id) {
  const item = ESSAY_10.find(e => e.id === id);
  if (!item) return;
  const text = normalizeViText(document.getElementById("essay-trainer-input")?.value || "");
  if (!text) {
    showToast("Em hãy viết nháp câu trả lời trước khi kiểm tra từ khóa!");
    return;
  }
  const resBox = document.getElementById("essay-rubric-feedback");
  let hits = 0;
  const rows = item.rubricChecks.map(chk => {
    const matched = chk.terms.some(t => text.includes(t.toLowerCase()));
    if (matched) hits++;
    return `
      <div class="rubric-row ${matched ? "hit" : "miss"}">
        <span>${matched ? "✅" : "⚠️"}</span>
        <div>
          <strong>${chk.label}</strong>
          ${matched ? "" : `<div class="muted-sm">Gợi ý từ khóa cần có: <em>${chk.terms.join(", ")}</em></div>`}
        </div>
      </div>`;
  }).join("");

  const allHit = hits === item.rubricChecks.length;
  resBox.innerHTML = `
    <div class="callout ${allHit ? "ok" : "warn"}">
      <strong>Kết quả đối chiếu ý: ${hits}/${item.rubricChecks.length} ý trọng tâm</strong>
      ${allHit ? " — Rất tốt! Em đã bao quát đủ các từ khóa chính." : " — Hãy bổ sung thêm các ý còn thiếu bên dưới."}
    </div>
    <div class="rubric-result">${rows}</div>`;

  if (allHit && !state.essayMastered[id]) {
    state.essayMastered[id] = true;
    saveState();
    renderEssayNavPills();
    showToast(`Hoàn thành đủ ý Câu ${item.num} (+20 XP)!`);
  }
}

function renderEssayNavPills() {
  const pillsEl = document.getElementById("essay-nav-pills");
  if (!pillsEl) return;
  const doneCount = ESSAY_10.filter(e => state.essayMastered?.[e.id]).length;
  document.getElementById("essay-progress-pill").textContent = `Đã thuộc: ${doneCount}/10 câu`;

  pillsEl.innerHTML = ESSAY_10.map((e, i) => {
    const m = !!state.essayMastered?.[e.id];
    return `
      <button class="essay-pill ${i === activeEssayIdx ? "active" : ""} ${m ? "mastered" : ""}" onclick="selectEssay(${i})">
        Câu ${e.num} · ${e.level}
        <small>${e.title}</small>
      </button>`;
  }).join("");
}

function renderEssays() {
  renderEssayNavPills();
  const stage = document.getElementById("essay-active-stage");
  if (!stage) return;
  const q = ESSAY_10[activeEssayIdx] || ESSAY_10[0];
  const isMastered = !!state.essayMastered?.[q.id];
  const draft = state.essayDrafts?.[q.id] || "";

  stage.innerHTML = `
    <div class="card">
      <div class="card-head">
        <div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:6px;">
            <span class="tag tag-topic">${q.topicLabel}</span>
            ${levelBadge(q.level)}
          </div>
          <h2 style="margin:0;font-size:1.15rem;">Câu ${q.num}. ${q.title}</h2>
          <p class="muted-sm" style="margin:4px 0 0;">${q.prompt}</p>
        </div>
        <div style="display:flex;gap:6px;flex-wrap:wrap;">
          <button class="btn btn-sm ${isMastered ? "btn-primary" : ""}" onclick="toggleEssayMastered('${q.id}')">
            ${isMastered ? "✅ Đã thuộc câu này" : "☐ Đánh dấu đã thuộc (+20 XP)"}
          </button>
          <button class="btn btn-sm" onclick="selectEssay(${(activeEssayIdx + 1) % ESSAY_10.length})">Câu tiếp theo ➡️</button>
        </div>
      </div>

      <div class="essay-split">
        <div>
          <div class="card essay-answer-box ${essayRecallHidden ? "recall-hidden" : ""}" style="margin:0 0 12px;background:var(--surface-2);">
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <strong style="color:var(--primary);">1. Đáp án ngắn gọn, đủ ý</strong>
              ${essayRecallHidden ? `<span class="muted-sm">Di chuột vào khung để xem</span>` : ""}
            </div>
            <ul class="essay-bullet-list">
              ${q.answerBullets.map(b => `<li class="essay-bullet-text">${b}</li>`).join("")}
            </ul>
          </div>

          <div class="card" style="margin:0 0 12px;background:var(--surface-2);">
            <strong style="color:var(--amber);">2. Từ khóa ghi nhớ (nhớ theo trình tự)</strong>
            <div style="margin-top:8px;">
              ${q.keywords.map(k => `<span class="kw-chip">${k}</span>`).join("")}
            </div>
          </div>

          <div class="callout info">
            <strong>3. Khi làm bài:</strong> ${q.examTip}
            ${q.terminologyNote ? `<br><strong>Lưu ý thuật ngữ chuẩn:</strong> ${q.terminologyNote}` : ""}
          </div>
        </div>

        <div>
          <div class="card" style="margin:0;background:var(--surface-2);">
            <strong style="color:var(--primary);">✍️ Tự viết lại &amp; Kiểm tra từ khóa tự động</strong>
            <p class="muted-sm" style="margin:4px 0 10px;">Nhìn từ khóa hoặc bật chế độ Ẩn đáp án, sau đó viết câu trả lời hoàn chỉnh vào khung dưới đây.</p>
            <textarea id="essay-trainer-input" class="essay-textarea" placeholder="Nhập bài tự luận của em cho Câu ${q.num}..." oninput="saveEssayTrainerDraft('${q.id}', this.value)">${escapeHtml(draft)}</textarea>
            <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px;">
              <button class="btn btn-primary btn-sm" onclick="checkEssayKeywords('${q.id}')">🔍 Kiểm tra ý &amp; Từ khóa</button>
              <button class="btn btn-sm" onclick="document.getElementById('essay-trainer-input').value='';saveEssayTrainerDraft('${q.id}','');document.getElementById('essay-rubric-feedback').innerHTML='';">Xóa nháp</button>
            </div>
            <div id="essay-rubric-feedback" style="margin-top:10px;"></div>
          </div>
        </div>
      </div>
    </div>`;
}

// ==========================================================================
// TAB 5: PRACTICE ARENA (60 MCQs + 25 MATRIX + 65 TOPIC BANK)
// ==========================================================================
let practiceMode = "review60";
let practiceFilter = { topic: "ALL", type: "ALL", level: "ALL" };
let tempPracticeTF = {};

const TOPIC_FILTERS = [
  { id: "ALL", label: "Tất cả" },
  { id: "B5-6", label: "Bài 5–6" },
  { id: "B7", label: "Bài 7" },
  { id: "B8-9", label: "Bài 8–9" },
  { id: "B10-11", label: "Bài 10–11" },
  { id: "B12", label: "Bài 12" },
  { id: "B13", label: "Bài 13" }
];
const TYPE_FILTERS = [
  { id: "ALL", label: "Tất cả dạng" },
  { id: "mc", label: "Nhiều lựa chọn" },
  { id: "tf", label: "Đúng / Sai" },
  { id: "sa", label: "Trả lời ngắn" },
  { id: "es", label: "Tự luận" }
];
const LEVEL_FILTERS = [
  { id: "ALL", label: "Mọi mức" },
  { id: "NB", label: "Nhận biết" },
  { id: "TH", label: "Thông hiểu" },
  { id: "VD", label: "Vận dụng" }
];

function setPracticeMode(mode) {
  practiceMode = mode;
  practiceFilter = { topic: "ALL", type: "ALL", level: "ALL" };
  document.querySelectorAll("#practice-mode-switch .seg-btn").forEach(b => {
    b.classList.toggle("active", b.dataset.pmode === mode);
  });
  renderPracticeFilters();
  renderPracticeList();
}

function setFilter(key, val) {
  practiceFilter[key] = val;
  renderPracticeFilters();
  renderPracticeList();
}

function getFilteredPractice() {
  const source = practiceMode === "review60"
    ? REVIEW_60
    : practiceMode === "matrix25"
    ? MATRIX_PRACTICE
    : PRACTICE_BANK;

  return source.filter(q => {
    if (practiceFilter.topic !== "ALL" && q.topic !== practiceFilter.topic) return false;
    if (practiceMode === "bank65" && practiceFilter.type !== "ALL" && q.type !== practiceFilter.type) return false;
    if (practiceFilter.level !== "ALL" && q.level !== practiceFilter.level) return false;
    return true;
  });
}

function renderPracticeFilters() {
  const box = document.getElementById("practice-filters");
  if (!box) return;
  const topics = practiceMode === "review60"
    ? TOPIC_FILTERS.filter(t => t.id !== "B10-11")
    : TOPIC_FILTERS;

  let html = `
    <div class="filter-row">
      <span class="filter-label">Bài học:</span>
      ${topics.map(f => `<button class="filter-chip ${practiceFilter.topic === f.id ? "active" : ""}" onclick="setFilter('topic','${f.id}')">${f.label}</button>`).join("")}
    </div>`;
  if (practiceMode === "bank65") {
    html += `
      <div class="filter-row">
        <span class="filter-label">Dạng câu:</span>
        ${TYPE_FILTERS.map(f => `<button class="filter-chip ${practiceFilter.type === f.id ? "active" : ""}" onclick="setFilter('type','${f.id}')">${f.label}</button>`).join("")}
      </div>`;
  }
  html += `
    <div class="filter-row">
      <span class="filter-label">Mức độ:</span>
      ${LEVEL_FILTERS.map(f => `<button class="filter-chip ${practiceFilter.level === f.id ? "active" : ""}" onclick="setFilter('level','${f.id}')">${f.label}</button>`).join("")}
    </div>`;
  box.innerHTML = html;
}

function levelBadge(lv) {
  if (lv === "NB") return `<span class="tag tag-nb">Nhận biết</span>`;
  if (lv === "TH") return `<span class="tag tag-th">Thông hiểu</span>`;
  return `<span class="tag tag-vd">Vận dụng</span>`;
}
function typeLabel(tp) {
  if (tp === "mc") return "Nhiều lựa chọn";
  if (tp === "tf") return "Đúng / Sai";
  if (tp === "sa") return "Trả lời ngắn";
  return "Tự luận";
}

function normalizeShort(s) {
  const value = String(s ?? "").trim().replace(/\s+/g, "").replace(/,/g, ".");
  return /^\d+\.\d+$/.test(value) ? String(Number(value)) : value;
}

function renderQuestionHTML(q, mode, idxDisplay, storedAns) {
  const letters = ["A", "B", "C", "D"];
  const isRP = mode === "practice" || mode === "review";
  let mediaHtml = "";
  if (q.svg) mediaHtml += `<div class="q-media">${q.svg}</div>`;
  if (q.media) mediaHtml += `<div class="q-media">${q.media}</div>`;

  let body = "";
  if (q.type === "mc") {
    body = `<div class="opt-list">` + q.options.map((opt, oi) => {
      let cls = "";
      if (isRP && storedAns) {
        if (oi === q.answer) cls = "correct";
        else if (oi === storedAns.userVal && !storedAns.isCorrect) cls = "wrong";
      } else if (mode === "exam") {
        if (!examSubmitted && storedAns && storedAns.userVal === oi) cls = "selected";
        if (examSubmitted) {
          if (oi === q.answer) cls = "correct";
          else if (storedAns && storedAns.userVal === oi && oi !== q.answer) cls = "wrong";
        }
      }
      const clickFn = isRP ? `answerPracticeMC('${q.id}',${oi},'${mode}')` : `answerExamMC('${q.id}',${oi})`;
      return `<button class="opt-btn ${cls}" onclick="${clickFn}" ${mode === "exam" && examSubmitted ? "disabled" : ""}>
        <span class="opt-key">${letters[oi]}</span><span>${opt}</span></button>`;
    }).join("") + `</div>`;
  } else if (q.type === "tf") {
    body = q.statements.map(st => {
      const uMap = storedAns?.userVal || {};
      const uv = uMap[st.id];
      const showRes = (isRP && storedAns?.checked) || (mode === "exam" && examSubmitted);
      const rowCls = showRes && uv !== undefined ? (uv === st.ans ? "ok" : "bad") : "";
      const fnT = isRP ? `setPracticeTF('${q.id}','${st.id}',true,'${mode}')` : `setExamTF('${q.id}','${st.id}',true)`;
      const fnF = isRP ? `setPracticeTF('${q.id}','${st.id}',false,'${mode}')` : `setExamTF('${q.id}','${st.id}',false)`;
      return `
        <div class="tf-row ${rowCls}">
          <div class="tf-stmt"><strong>${st.id})</strong> ${st.text}</div>
          <div class="tf-actions">
            <button class="tf-btn ${uv === true ? "active-t" : ""}" onclick="${fnT}" ${mode === "exam" && examSubmitted ? "disabled" : ""}>Đúng</button>
            <button class="tf-btn ${uv === false ? "active-f" : ""}" onclick="${fnF}" ${mode === "exam" && examSubmitted ? "disabled" : ""}>Sai</button>
          </div>
        </div>
        ${showRes ? `<div class="muted-sm" style="margin:-4px 0 8px 10px;color:${uv === st.ans ? "var(--emerald)" : "var(--danger)"}">↳ Đáp án: <strong>${st.ans ? "Đúng" : "Sai"}</strong>. ${st.exp}</div>` : ""}`;
    }).join("");
    if (isRP) {
      body += `<button class="btn btn-sm btn-primary" onclick="checkPracticeTF('${q.id}','${mode}')">✔️ Kiểm tra 4 ý</button>`;
    }
  } else if (q.type === "sa") {
    const val = storedAns?.userVal || "";
    const ev = isRP
      ? `onkeydown="if(event.key==='Enter'){event.preventDefault();checkPracticeSA('${q.id}','${mode}');}"`
      : `oninput="setExamSA('${q.id}', this.value)"`;
    body = `
      <div class="short-row">
        <input type="text" class="short-input" id="sa_${mode}_${q.id}" value="${escapeHtml(val)}" placeholder="Nhập đáp án ngắn..." ${ev} ${mode === "exam" && examSubmitted ? "disabled" : ""} />
        ${isRP ? `<button class="btn btn-sm btn-primary" onclick="checkPracticeSA('${q.id}','${mode}')">✔️ Kiểm tra</button>` : ""}
      </div>`;
  } else if (q.type === "es") {
    const val = mode === "exam" ? (storedAns?.userVal || "") : (state.essayDrafts?.[q.id] || "");
    const ev = mode === "exam" ? `oninput="setExamES('${q.id}', this.value)"` : `oninput="saveEssayTrainerDraft('${q.id}', this.value)"`;
    body = `<textarea class="essay-textarea" id="es_${mode}_${q.id}" placeholder="Viết nhanh các ý chính..." ${ev} ${mode === "exam" && examSubmitted ? "readonly" : ""}>${escapeHtml(val)}</textarea>`;
  }

  let hintsHtml = "";
  if (q.hints && q.hints.length && (mode !== "exam" || examSubmitted)) {
    hintsHtml += `<details style="margin-top:8px;"><summary class="muted-sm" style="cursor:pointer;font-weight:700;">💡 Xem gợi ý từng bước</summary><div class="hint-box"><strong>Gợi ý 1:</strong> ${q.hints[0]}${q.hints[1] ? `<br><strong>Gợi ý 2:</strong> ${q.hints[1]}` : ""}</div></details>`;
  } else if (q.hint && (mode !== "exam" || examSubmitted)) {
    hintsHtml += `<details style="margin-top:8px;"><summary class="muted-sm" style="cursor:pointer;font-weight:700;">💡 Xem gợi ý</summary><div class="hint-box">${q.hint}</div></details>`;
  }

  let expHtml = "";
  const showExp = (isRP && storedAns && (q.type === "mc" || q.type === "sa" || (q.type === "tf" && storedAns.checked))) || (mode === "exam" && examSubmitted);
  if (q.type === "es" && q.rubric && (isRP || (mode === "exam" && examSubmitted))) {
    const rubItems = q.rubric.map((rb, ri) => {
      const checked = mode === "exam" ? !!examEssayRubric[q.id]?.[ri] : !!state.essayChecks?.[q.id]?.[ri];
      const fn = mode === "exam" ? `toggleExamRubric('${q.id}',${ri},this.checked)` : `togglePracticeEssayCheck('${q.id}',${ri},this.checked)`;
      return `<label style="display:flex;gap:8px;align-items:flex-start;margin-top:6px;cursor:pointer;">
        <input type="checkbox" ${checked ? "checked" : ""} onchange="${fn}" />
        <span><strong>(+${rb.pts}đ)</strong> ${rb.text}</span>
      </label>`;
    }).join("");
    expHtml = `<details style="margin-top:10px;" ${mode === "exam" ? "open" : ""}><summary class="btn btn-sm">👁️ Thang điểm tự chấm (1,0đ)</summary><div class="explain-box ok">${rubItems}${q.explain ? `<div style="margin-top:8px;"><em>${q.explain}</em></div>` : ""}</div></details>`;
  } else if (showExp) {
    const ok = !!storedAns?.isCorrect;
    if (q.type === "tf") {
      const u = storedAns?.userVal || {};
      const okCount = q.statements.filter(st => u[st.id] === st.ans).length;
      expHtml = `<div class="explain-box ${ok ? "ok" : "bad"}"><strong>Kết quả Đúng/Sai:</strong> Đúng <strong>${okCount}/4 ý</strong> → <strong>${TF_SCORE_TABLE[okCount].toFixed(2)} / 1,00đ</strong>.</div>`;
    } else if (q.explain) {
      expHtml = `<div class="explain-box ${ok ? "ok" : "bad"}"><strong>${ok ? "✅ Chính xác! " : "❌ Chưa đúng. "}</strong>${q.explain}</div>`;
    }
  }

  const flagBtn = mode === "exam" && !examSubmitted
    ? `<button class="btn btn-sm" onclick="toggleFlag('${q.id}')">${examFlagged[q.id] ? "🚩 Đã đánh dấu" : "🏳️ Đánh dấu"}</button>`
    : "";

  return `
    <div class="q-card" id="card_${mode}_${q.id}">
      <div class="q-header">
        <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;">
          <span class="q-num">Câu ${q.reviewNumber || idxDisplay}</span>
          <span class="tag tag-topic">${q.topic}</span>
          ${levelBadge(q.level)}
          <span class="tag tag-type">${typeLabel(q.type)}</span>
          ${q.tag ? `<span class="muted-sm">${q.tag}</span>` : ""}
        </div>
        ${flagBtn}
      </div>
      <div class="q-stem">${q.stem.replace(/\n/g, "<br>")}</div>
      ${mediaHtml}
      ${body}
      ${hintsHtml}
      ${expHtml}
    </div>`;
}

function renderPracticeList(changedId) {
  const list = getFilteredPractice();
  const autoList = list.filter(q => q.type !== "es");
  const done = autoList.filter(q => state.practiceAnswers[q.id] && (q.type !== "tf" || state.practiceAnswers[q.id].checked)).length;
  const correct = autoList.filter(q => state.practiceAnswers[q.id]?.isCorrect).length;

  const summary = document.getElementById("practice-summary");
  if (summary) {
    summary.innerHTML = `
      <div>Đang hiển thị <strong>${list.length}</strong> câu · Đã làm: <strong>${done}/${autoList.length}</strong> · Đúng: <strong style="color:var(--emerald)">${correct}</strong></div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;">
        <button class="btn btn-sm" onclick="resetFilteredPractice()">🔄 Làm lại bộ đang lọc</button>
      </div>`;
  }

  if (changedId) {
    const pos = list.findIndex(q => q.id === changedId);
    const oldEl = document.getElementById("card_practice_" + changedId);
    if (oldEl && pos >= 0) {
      const wrap = document.createElement("div");
      wrap.innerHTML = renderQuestionHTML(list[pos], "practice", pos + 1, state.practiceAnswers[changedId]);
      oldEl.replaceWith(wrap.firstElementChild);
      return;
    }
  }

  const box = document.getElementById("practice-list");
  if (!box) return;
  if (!list.length) {
    box.innerHTML = `<div class="card">Không có câu hỏi khớp bộ lọc hiện tại.</div>`;
    return;
  }
  box.innerHTML = list.map((q, i) => renderQuestionHTML(q, "practice", i + 1, state.practiceAnswers[q.id])).join("");
}

function recordWrong(qid, isCorrect) {
  if (!state.wrongIds) state.wrongIds = [];
  if (isCorrect) state.wrongIds = state.wrongIds.filter(x => x !== qid);
  else if (!state.wrongIds.includes(qid)) state.wrongIds.push(qid);
}

function answerPracticeMC(qid, oi, mode) {
  const q = ALL_QUESTIONS_MAP[qid];
  if (!q) return;
  const ok = oi === q.answer;
  state.practiceAnswers[qid] = { userVal: oi, isCorrect: ok };
  recordWrong(qid, ok);
  saveState();
  if (mode === "review") renderReviewTab();
  else renderPracticeList(qid);
}

function setPracticeTF(qid, stId, val, mode) {
  if (!tempPracticeTF[qid]) tempPracticeTF[qid] = { ...(state.practiceAnswers[qid]?.userVal || {}) };
  tempPracticeTF[qid][stId] = val;
  state.practiceAnswers[qid] = { userVal: tempPracticeTF[qid], checked: false, isCorrect: false };
  if (mode === "review") renderReviewTab();
  else renderPracticeList(qid);
}

function checkPracticeTF(qid, mode) {
  const q = ALL_QUESTIONS_MAP[qid];
  if (!q) return;
  const cur = state.practiceAnswers[qid]?.userVal || {};
  if (q.statements.some(st => typeof cur[st.id] !== "boolean")) {
    showToast("Em hãy chọn Đúng hoặc Sai cho đủ 4 ý trước khi kiểm tra.");
    return;
  }
  const allOk = q.statements.every(st => cur[st.id] === st.ans);
  state.practiceAnswers[qid] = { userVal: cur, checked: true, isCorrect: allOk };
  recordWrong(qid, allOk);
  saveState();
  if (mode === "review") renderReviewTab();
  else renderPracticeList(qid);
}

function checkPracticeSA(qid, mode) {
  const q = ALL_QUESTIONS_MAP[qid];
  if (!q) return;
  const inp = document.getElementById(`sa_${mode}_${qid}`);
  const val = inp ? inp.value : "";
  if (!val.trim()) { showToast("Em hãy nhập đáp án trước khi kiểm tra."); return; }
  const ok = normalizeShort(val) === normalizeShort(q.answer);
  state.practiceAnswers[qid] = { userVal: val, isCorrect: ok };
  recordWrong(qid, ok);
  saveState();
  if (mode === "review") renderReviewTab();
  else renderPracticeList(qid);
}

function togglePracticeEssayCheck(qid, ri, checked) {
  if (!state.essayChecks) state.essayChecks = {};
  if (!state.essayChecks[qid]) state.essayChecks[qid] = {};
  state.essayChecks[qid][ri] = checked;
  saveState();
}

function resetFilteredPractice() {
  const list = getFilteredPractice();
  list.forEach(q => {
    delete state.practiceAnswers[q.id];
    delete tempPracticeTF[q.id];
  });
  saveState();
  renderPracticeList();
  showToast("Đã đặt lại bộ câu hỏi đang lọc.");
}

// ==========================================================================
// TAB 6: 45-MINUTE MOCK EXAM ENGINE
// ==========================================================================
let currentExamIdx = null;
let examAnswers = {};
let examFlagged = {};
let examEssayRubric = {};
let examSubmitted = false;
let examDeadline = null;
let examTimerHandle = null;

function renderExamLobby() {
  const box = document.getElementById("exam-lobby");
  if (!box) return;
  const cards = MOCK_EXAMS.map((ex, idx) => {
    const h = state.examHistory?.[ex.id];
    const histLine = h
      ? `<div style="margin-bottom:10px;font-size:0.84rem;color:var(--primary);font-weight:700;">🏆 Cao nhất: ${h.bestScore.toFixed(2)}/10đ · Gần nhất: ${h.lastScore.toFixed(2)}/10đ (${h.attempts} lần)</div>`
      : `<div class="muted-sm" style="margin-bottom:10px;">Chưa làm đề này lần nào.</div>`;
    return `
      <div class="card" style="margin:0;">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
          <span class="tag tag-topic">${ex.badge}</span>
          <span class="tag tag-nb">45 phút · 10,0 điểm</span>
        </div>
        <h3 style="margin:4px 0 8px;">${ex.name}</h3>
        <p class="muted-sm" style="margin:0 0 12px;">${ex.desc}</p>
        ${histLine}
        <button class="btn btn-primary" onclick="startExam(${idx})">🚀 Bắt đầu thi thử Đề ${idx + 1}</button>
      </div>`;
  }).join("");

  box.innerHTML = `
    <div class="card">
      <h2>⏱️ Phòng Thi thử 45 phút (Chuẩn cấu trúc 2026–2027)</h2>
      <p class="muted-sm" style="margin-top:4px;">Đầy đủ 4 phần: I. Nhiều lựa chọn (3đ), II. Đúng/Sai (2đ), III. Trả lời ngắn (2đ), IV. Tự luận tự chấm thang điểm (3đ).</p>
    </div>
    <div class="grid-2">${cards}</div>`;
}

function startExam(idx) {
  currentExamIdx = idx;
  examAnswers = {};
  examFlagged = {};
  examEssayRubric = {};
  examSubmitted = false;
  examDeadline = Date.now() + 45 * 60 * 1000;

  document.getElementById("exam-lobby").style.display = "none";
  document.getElementById("exam-active").style.display = "block";
  renderActiveExam();
  clearInterval(examTimerHandle);
  examTimerHandle = setInterval(() => {
    const left = Math.max(0, Math.ceil((examDeadline - Date.now()) / 1000));
    const m = String(Math.floor(left / 60)).padStart(2, "0");
    const s = String(left % 60).padStart(2, "0");
    const tEl = document.getElementById("exam-timer-val");
    if (tEl) {
      tEl.textContent = `${m}:${s}`;
      tEl.classList.toggle("warn", left <= 300);
    }
    if (left === 0 && !examSubmitted) finalizeExam();
  }, 1000);
}

function exitExam() {
  clearInterval(examTimerHandle);
  currentExamIdx = null;
  document.getElementById("exam-lobby").style.display = "block";
  document.getElementById("exam-active").style.display = "none";
  renderExamLobby();
}

function renderActiveExam() {
  const exam = MOCK_EXAMS[currentExamIdx];
  const parts = [
    { key: "I", title: "PHẦN I. NHIỀU LỰA CHỌN (12 câu = 3,0 điểm)" },
    { key: "II", title: "PHẦN II. ĐÚNG / SAI (2 câu = 2,0 điểm · 0,25đ/ý)" },
    { key: "III", title: "PHẦN III. TRẢ LỜI NGẮN (8 câu = 2,0 điểm)" },
    { key: "IV", title: "PHẦN IV. TỰ LUẬN (3 câu = 3,0 điểm)" }
  ];

  let qHtml = "";
  parts.forEach(p => {
    qHtml += `<div class="card" style="background:var(--primary-soft);border-color:var(--primary);padding:12px 16px;"><strong>${p.title}</strong></div>`;
    exam.questions.filter(q => q.part === p.key).forEach((q, i) => {
      qHtml += renderQuestionHTML(q, "exam", `${p.key}.${i + 1}`, examAnswers[q.id]);
    });
  });

  document.getElementById("exam-active").innerHTML = `
    <div class="exam-sticky">
      <div>
        <strong>${exam.name}</strong>
        <div class="muted-sm" id="exam-progress-txt">Đã làm 0/${exam.questions.length} câu</div>
      </div>
      <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
        <div class="exam-timer" id="exam-timer-val">45:00</div>
        ${examSubmitted ? "" : `<button class="btn btn-primary" onclick="finalizeExam()">📩 Nộp bài</button>`}
        <button class="btn btn-ghost" onclick="exitExam()">← Thoát đề</button>
      </div>
      <div class="palette-grid" id="exam-palette" style="width:100%;"></div>
    </div>
    <div id="exam-score-panel"></div>
    <div id="exam-questions-list">${qHtml}</div>`;
  renderExamPalette();
}

function renderExamPalette() {
  const exam = MOCK_EXAMS[currentExamIdx];
  if (!exam) return;
  const pal = document.getElementById("exam-palette");
  let done = 0;
  pal.innerHTML = exam.questions.map((q, i) => {
    const v = examAnswers[q.id]?.userVal;
    const isAns = q.type === "tf"
      ? q.statements.every(s => typeof v?.[s.id] === "boolean")
      : q.type === "mc"
      ? Number.isInteger(v)
      : typeof v === "string" && v.trim().length > 0;
    if (isAns) done++;
    const partial = q.type === "tf" && !isAns && Object.keys(v || {}).length > 0;
    const cls = `pal-btn ${isAns ? "done" : partial ? "partial" : ""} ${examFlagged[q.id] ? "flagged" : ""}`;
    return `<button class="${cls}" onclick="document.getElementById('card_exam_${q.id}').scrollIntoView({behavior:'smooth',block:'center'})">${i + 1}</button>`;
  }).join("");
  const pTxt = document.getElementById("exam-progress-txt");
  if (pTxt) pTxt.textContent = `Đã làm ${done}/${exam.questions.length} câu`;
}

function rerenderExamCard(qid) {
  const exam = MOCK_EXAMS[currentExamIdx];
  const q = exam.questions.find(x => x.id === qid);
  const partQs = exam.questions.filter(x => x.part === q.part);
  const idxInPart = partQs.findIndex(x => x.id === qid) + 1;
  const el = document.getElementById("card_exam_" + qid);
  if (el) {
    const tmp = document.createElement("div");
    tmp.innerHTML = renderQuestionHTML(q, "exam", `${q.part}.${idxInPart}`, examAnswers[qid]);
    el.replaceWith(tmp.firstElementChild);
  }
  renderExamPalette();
}

function answerExamMC(qid, oi) { if (!examSubmitted) { examAnswers[qid] = { userVal: oi }; rerenderExamCard(qid); } }
function setExamTF(qid, stId, val) {
  if (examSubmitted) return;
  if (!examAnswers[qid]) examAnswers[qid] = { userVal: {} };
  examAnswers[qid].userVal[stId] = val;
  rerenderExamCard(qid);
}
function setExamSA(qid, val) { if (!examSubmitted) { examAnswers[qid] = { userVal: val }; renderExamPalette(); } }
function setExamES(qid, val) { if (!examSubmitted) { examAnswers[qid] = { userVal: val }; renderExamPalette(); } }
function toggleFlag(qid) { examFlagged[qid] = !examFlagged[qid]; rerenderExamCard(qid); }
function toggleExamRubric(qid, ri, checked) {
  if (!examEssayRubric[qid]) examEssayRubric[qid] = {};
  examEssayRubric[qid][ri] = checked;
  renderExamScorePanel(false);
}

function finalizeExam() {
  if (examSubmitted || currentExamIdx === null) return;
  clearInterval(examTimerHandle);
  examSubmitted = true;
  const exam = MOCK_EXAMS[currentExamIdx];
  exam.questions.forEach(q => {
    const a = examAnswers[q.id] || {};
    if (q.type === "mc") {
      a.isCorrect = a.userVal === q.answer;
      a.score = a.isCorrect ? 0.25 : 0;
      recordWrong(q.id, a.isCorrect);
    } else if (q.type === "tf") {
      const u = a.userVal || {};
      const okCount = q.statements.filter(s => u[s.id] === s.ans).length;
      a.isCorrect = okCount === 4;
      a.score = TF_SCORE_TABLE[okCount];
      recordWrong(q.id, a.isCorrect);
    } else if (q.type === "sa") {
      a.isCorrect = normalizeShort(a.userVal) === normalizeShort(q.answer);
      a.score = a.isCorrect ? 0.25 : 0;
      recordWrong(q.id, a.isCorrect);
    }
    examAnswers[q.id] = a;
  });
  saveState();
  renderActiveExam();
  renderExamScorePanel(true);
  window.scrollTo({ top: 0, behavior: "smooth" });
  launchConfetti();
}

function renderExamScorePanel(isFirst) {
  const exam = MOCK_EXAMS[currentExamIdx];
  let p1 = 0, p2 = 0, p3 = 0, p4 = 0;
  exam.questions.forEach(q => {
    const sc = examAnswers[q.id]?.score || 0;
    if (q.part === "I") p1 += sc;
    if (q.part === "II") p2 += sc;
    if (q.part === "III") p3 += sc;
    if (q.part === "IV" && q.rubric) {
      q.rubric.forEach((rb, ri) => { if (examEssayRubric[q.id]?.[ri]) p4 += rb.pts; });
    }
  });
  const total = +(p1 + p2 + p3 + p4).toFixed(2);
  const prev = state.examHistory[exam.id] || { bestScore: 0, attempts: 0 };
  state.examHistory[exam.id] = {
    bestScore: Math.max(prev.bestScore, total),
    lastScore: total,
    attempts: isFirst ? prev.attempts + 1 : Math.max(1, prev.attempts),
    updatedAt: new Date().toLocaleDateString("vi-VN")
  };
  saveState();

  const panel = document.getElementById("exam-score-panel");
  if (panel) {
    panel.innerHTML = `
      <div class="card" style="border:2px solid var(--primary);background:var(--primary-soft);">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;">
          <div>
            <div class="muted-sm" style="font-weight:700;">KẾT QUẢ BÀI THI THỬ</div>
            <div class="mono" style="font-size:2rem;font-weight:800;color:var(--primary);">${total.toFixed(2)} / 10,00 điểm</div>
          </div>
          <div style="display:flex;gap:14px;flex-wrap:wrap;">
            <div>Phần I (TN): <strong class="mono">${p1.toFixed(2)}/3,00</strong></div>
            <div>Phần II (Đ/S): <strong class="mono">${p2.toFixed(2)}/2,00</strong></div>
            <div>Phần III (Ngắn): <strong class="mono">${p3.toFixed(2)}/2,00</strong></div>
            <div>Phần IV (Tự chấm): <strong class="mono">${p4.toFixed(2)}/3,00</strong></div>
          </div>
        </div>
        <p class="muted-sm" style="margin:8px 0 0;">Tích vào các ý đúng ở thang điểm Phần IV bên dưới để cộng điểm Tự luận vào tổng điểm.</p>
      </div>`;
  }
}

// ==========================================================================
// TAB 7: ANALYTICS & ERROR NOTEBOOK
// ==========================================================================
function renderReviewTab() {
  const allAuto = [...PRACTICE_BANK, ...REVIEW_60].filter(q => q.type !== "es");

  document.getElementById("analytics-topics").innerHTML = TOPICS.map(t => {
    const qs = allAuto.filter(q => q.topic === t.id);
    const ok = qs.filter(q => state.practiceAnswers[q.id]?.isCorrect).length;
    const pct = Math.round((ok / Math.max(1, qs.length)) * 100);
    return `
      <div class="bar-row">
        <div class="bar-head"><span>${t.short}</span><span class="mono">${ok}/${qs.length} (${pct}%)</span></div>
        <div class="bar-track"><div class="bar-fill" style="width:${pct}%"></div></div>
      </div>`;
  }).join("");

  document.getElementById("analytics-levels").innerHTML = ["NB", "TH", "VD"].map(lv => {
    const label = lv === "NB" ? "Nhận biết" : lv === "TH" ? "Thông hiểu" : "Vận dụng";
    const qs = allAuto.filter(q => q.level === lv);
    const ok = qs.filter(q => state.practiceAnswers[q.id]?.isCorrect).length;
    const pct = Math.round((ok / Math.max(1, qs.length)) * 100);
    return `
      <div class="bar-row">
        <div class="bar-head"><span>${label}</span><span class="mono">${ok}/${qs.length} (${pct}%)</span></div>
        <div class="bar-track"><div class="bar-fill" style="width:${pct}%;background:${lv==="NB"?"var(--emerald)":lv==="TH"?"var(--cobalt)":"var(--amber)"}"></div></div>
      </div>`;
  }).join("");

  document.getElementById("analytics-exams").innerHTML = `
    <div class="table-wrap">
      <table>
        <thead><tr><th>Đề thi</th><th>Số lần</th><th>Cao nhất</th><th>Gần nhất</th></tr></thead>
        <tbody>
          ${MOCK_EXAMS.map(ex => {
            const h = state.examHistory?.[ex.id];
            return h
              ? `<tr><td>${ex.name}</td><td class="mono">${h.attempts}</td><td class="mono">${h.bestScore.toFixed(2)}</td><td class="mono">${h.lastScore.toFixed(2)} (${h.updatedAt})</td></tr>`
              : `<tr><td>${ex.name}</td><td>0</td><td>—</td><td>—</td></tr>`;
          }).join("")}
        </tbody>
      </table>
    </div>`;

  const wBox = document.getElementById("wrong-list");
  const wrongQs = (state.wrongIds || []).map(id => ALL_QUESTIONS_MAP[id]).filter(Boolean);
  if (!wrongQs.length) {
    wBox.innerHTML = `<div class="callout ok">Tuyệt vời! Chưa có câu nào trong Sổ tay Câu sai.</div>`;
  } else {
    wBox.innerHTML = wrongQs.map((q, i) => renderQuestionHTML(q, "review", i + 1, state.practiceAnswers[q.id])).join("");
  }
}

function clearFixedWrong() {
  state.wrongIds = (state.wrongIds || []).filter(id => !state.practiceAnswers[id]?.isCorrect);
  saveState();
  renderReviewTab();
  showToast("Đã làm gọn Sổ tay Câu sai.");
}

function exportProgressJSON() {
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = `biolab10_progress_${new Date().toISOString().slice(0, 10)}.json`;
  a.click();
  showToast("Đã tải xuống tệp sao lưu tiến độ!");
}

function confirmResetProgress() {
  if (!confirm("Đặt lại toàn bộ tiến độ ôn tập của hồ sơ hiện tại?")) return;
  state = defaultState();
  tempPracticeTF = {};
  saveState();
  refreshAllViews();
  showToast("Đã đặt lại toàn bộ tiến độ.");
}

// ==========================================================================
// FLASHCARDS 3D
// ==========================================================================
let fcFilter = "ALL";
let fcIndex = 0;

function setFCFilter(tid) { fcFilter = tid; fcIndex = 0; renderFlashcards(); }
function renderFlashcards() {
  const filterRow = document.getElementById("fc-topic-filter");
  if (!filterRow) return;
  filterRow.innerHTML = TOPIC_FILTERS.map(f =>
    `<button class="filter-chip ${fcFilter === f.id ? "active" : ""}" onclick="setFCFilter('${f.id}')">${f.label}</button>`
  ).join("");

  const list = fcFilter === "ALL" ? FLASHCARDS : FLASHCARDS.filter(c => c.topic === fcFilter);
  if (fcIndex >= list.length) fcIndex = 0;
  if (fcIndex < 0) fcIndex = list.length - 1;
  const cur = list[fcIndex];
  const masteredCount = FLASHCARDS.filter(c => state.flashcardsMastered?.[c.id]).length;

  document.getElementById("fc-progress-pill").textContent = `Đã thuộc: ${masteredCount}/${FLASHCARDS.length}`;
  document.getElementById("fc-front-topic").textContent = cur.topic;
  document.getElementById("fc-counter").textContent = `${fcIndex + 1} / ${list.length}`;
  document.getElementById("fc-front-text").textContent = cur.q;
  document.getElementById("fc-back-text").textContent = cur.a;
  document.getElementById("fc-status-text").textContent = state.flashcardsMastered?.[cur.id] ? "✅ Đã thuộc" : "🔁 Chưa thuộc";
  document.getElementById("fc-card").classList.remove("flipped");
}

document.getElementById("fc-card").addEventListener("click", () => {
  document.getElementById("fc-card").classList.toggle("flipped");
});
document.getElementById("fc-prev").addEventListener("click", () => { fcIndex--; renderFlashcards(); });
document.getElementById("fc-next").addEventListener("click", () => { fcIndex++; renderFlashcards(); });
document.getElementById("fc-mastered").addEventListener("click", () => {
  const list = fcFilter === "ALL" ? FLASHCARDS : FLASHCARDS.filter(c => c.topic === fcFilter);
  const cur = list[fcIndex];
  if (!state.flashcardsMastered) state.flashcardsMastered = {};
  state.flashcardsMastered[cur.id] = true;
  saveState();
  fcIndex = (fcIndex + 1) % list.length;
  renderFlashcards();
  showToast("Đã thuộc thẻ (+5 XP)!");
});
document.getElementById("fc-need-review").addEventListener("click", () => {
  const list = fcFilter === "ALL" ? FLASHCARDS : FLASHCARDS.filter(c => c.topic === fcFilter);
  const cur = list[fcIndex];
  if (state.flashcardsMastered) state.flashcardsMastered[cur.id] = false;
  saveState();
  fcIndex = (fcIndex + 1) % list.length;
  renderFlashcards();
});

// ==========================================================================
// CONFETTI & LAB EVENT BINDINGS
// ==========================================================================
function launchConfetti() {
  const canvas = document.getElementById("confetti-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  const colors = ["#0b6e72", "#059669", "#f59e0b", "#2563eb", "#ec4899"];
  const pieces = Array.from({ length: 65 }, () => ({
    x: Math.random() * canvas.width,
    y: -20 - Math.random() * 120,
    w: 7 + Math.random() * 6,
    h: 5 + Math.random() * 5,
    vy: 3 + Math.random() * 4,
    vx: (Math.random() - 0.5) * 3,
    rot: Math.random() * 360,
    vrot: (Math.random() - 0.5) * 10,
    color: colors[Math.floor(Math.random() * colors.length)]
  }));
  let frames = 0;
  function tick() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    pieces.forEach(p => {
      p.x += p.vx; p.y += p.vy; p.rot += p.vrot;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate((p.rot * Math.PI) / 180);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      ctx.restore();
    });
    if (++frames < 85) requestAnimationFrame(tick);
    else ctx.clearRect(0, 0, canvas.width, canvas.height);
  }
  requestAnimationFrame(tick);
}

document.getElementById("osm-slider")?.addEventListener("input", () => { osmScenario = "normal"; updateOsmosisLab(); });
document.getElementById("scope-pan-x")?.addEventListener("input", updateMicroscopeLab);
document.getElementById("enz-temp")?.addEventListener("input", updateEnzymeLab);
document.getElementById("enz-ph")?.addEventListener("input", updateEnzymeLab);
document.getElementById("enz-sub")?.addEventListener("input", updateEnzymeLab);

function refreshAllViews() {
  applyAppearance();
  renderChecklist();
  renderCellExplorer();
  renderTheory();
  renderEssays();
  renderPracticeFilters();
  renderPracticeList();
  renderExamLobby();
  renderReviewTab();
  updateOsmosisLab();
  updateMicroscopeLab();
  updateEnzymeLab();
  renderDnaLab();
  renderNutritionLab();
  renderFlashcards();
  updateHeaderStats();
}

refreshAllViews();
