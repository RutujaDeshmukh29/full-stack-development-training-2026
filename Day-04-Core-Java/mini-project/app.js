// ============================================================================
// PREPTRACK PRO — DEVELOPER STUDY & GOAL TRACKER (VANILLA JS + LOCALSTORAGE)
// Features: Full CRUD + Inline Edit Modal, Category Hours Chart, Live Focus
// Stopwatch, Multi-Filter + Sort, Table/Card Dual Views, Dark/Light Theme,
// Weekly Goal Tracking, JSON Export/Import & Clipboard Summary
// ============================================================================

const STORAGE_KEY = "preptrack_study_records_v1";
const THEME_KEY = "preptrack_theme_v3";
const GOAL_KEY = "preptrack_weekly_goal_v1";

const CATEGORIES = ["DSA", "Java & Backend", "Frontend", "SQL & DB", "AI & ML"];
const DIFFICULTY_RANK = { Hard: 3, Medium: 2, Easy: 1 };

const SAMPLE_RECORDS = [
  {
    id: 1001,
    topic: "Semantic HTML5 Forms & Accessibility",
    category: "Frontend",
    hours: 2.5,
    difficulty: "Easy",
    status: "Completed",
    notes: "Built native validation form with fieldset, datalist, and ARIA labels."
  },
  {
    id: 1002,
    topic: "CSS3 Bento Grid & Pure-CSS State",
    category: "Frontend",
    hours: 3,
    difficulty: "Medium",
    status: "Completed",
    notes: "Implemented 3-col to 1-col responsive grid and theme switching."
  },
  {
    id: 1003,
    topic: "SQLite Foreign Keys & JOIN Queries",
    category: "SQL & DB",
    hours: 2,
    difficulty: "Medium",
    status: "Completed",
    notes: "Practiced INNER, LEFT, and RIGHT JOIN across Learners & Courses."
  },
  {
    id: 1004,
    topic: "Binary Search & Sliding Window",
    category: "DSA",
    hours: 3.5,
    difficulty: "Hard",
    status: "In Progress",
    notes: "Solving 6 medium/hard array & binary search interview problems."
  },
  {
    id: 1005,
    topic: "LangGraph State & RAG Guardrails",
    category: "AI & ML",
    hours: 2,
    difficulty: "Hard",
    status: "Planned",
    notes: "Design multi-step retrieval grading & citation verification."
  }
];

// DOM References
const prepForm = document.getElementById("prepForm");
const topicInput = document.getElementById("topicInput");
const categoryInput = document.getElementById("categoryInput");
const hoursInput = document.getElementById("hoursInput");
const difficultyInput = document.getElementById("difficultyInput");
const statusInput = document.getElementById("statusInput");
const notesInput = document.getElementById("notesInput");
const formError = document.getElementById("formError");

const searchInput = document.getElementById("searchInput");
const filterCategory = document.getElementById("filterCategory");
const filterStatus = document.getElementById("filterStatus");
const sortSelect = document.getElementById("sortSelect");

const viewTableBtn = document.getElementById("viewTableBtn");
const viewCardsBtn = document.getElementById("viewCardsBtn");
const tableViewWrap = document.getElementById("tableViewWrap");
const cardsViewWrap = document.getElementById("cardsViewWrap");
const recordsBody = document.getElementById("recordsBody");

const statTotalTopics = document.getElementById("statTotalTopics");
const statActiveCount = document.getElementById("statActiveCount");
const statCompleted = document.getElementById("statCompleted");
const statHardCount = document.getElementById("statHardCount");
const statTotalHours = document.getElementById("statTotalHours");
const weeklyGoalInput = document.getElementById("weeklyGoalInput");
const goalBarFill = document.getElementById("goalBarFill");
const statRate = document.getElementById("statRate");
const progressBarFill = document.getElementById("progressBarFill");

const categoryChart = document.getElementById("categoryChart");
const visibleCountEl = document.getElementById("visibleCount");
const totalCountEl = document.getElementById("totalCount");
const statusToast = document.getElementById("statusToast");

const themeToggleBtn = document.getElementById("themeToggleBtn");
const themeIcon = document.getElementById("themeIcon");
const themeLabel = document.getElementById("themeLabel");

const loadSamplesBtn = document.getElementById("loadSamplesBtn");
const exportJsonBtn = document.getElementById("exportJsonBtn");
const importJsonInput = document.getElementById("importJsonInput");
const copySummaryBtn = document.getElementById("copySummaryBtn");
const clearAllBtn = document.getElementById("clearAllBtn");

// Focus Timer DOM
const timerDisplay = document.getElementById("timerDisplay");
const timerStateBadge = document.getElementById("timerStateBadge");
const timerStartPauseBtn = document.getElementById("timerStartPauseBtn");
const timerResetBtn = document.getElementById("timerResetBtn");
const timerApplyBtn = document.getElementById("timerApplyBtn");

// Edit Modal DOM
const editModalBackdrop = document.getElementById("editModalBackdrop");
const editModalCloseBtn = document.getElementById("editModalCloseBtn");
const editCancelBtn = document.getElementById("editCancelBtn");
const editForm = document.getElementById("editForm");
const editRecordId = document.getElementById("editRecordId");
const editTopicInput = document.getElementById("editTopicInput");
const editCategoryInput = document.getElementById("editCategoryInput");
const editHoursInput = document.getElementById("editHoursInput");
const editDifficultyInput = document.getElementById("editDifficultyInput");
const editStatusInput = document.getElementById("editStatusInput");
const editNotesInput = document.getElementById("editNotesInput");
const editFormError = document.getElementById("editFormError");

// State
let records = loadRecords();
let currentView = "table";
let toastTimer = null;
let timerSeconds = 0;
let timerInterval = null;

// ----------------------------------------------------------------------------
// STORAGE, THEME & GOAL INITIALIZATION
// ----------------------------------------------------------------------------
function loadRecords() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (!saved) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(SAMPLE_RECORDS));
    return [...SAMPLE_RECORDS];
  }
  try {
    const parsed = JSON.parse(saved);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveRecords() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
}

function initTheme() {
  const savedTheme = localStorage.getItem(THEME_KEY) || "light";
  applyTheme(savedTheme);
}

function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  localStorage.setItem(THEME_KEY, theme);
  if (theme === "light") {
    themeIcon.textContent = "🌙";
    themeLabel.textContent = "Dark";
  } else {
    themeIcon.textContent = "☀️";
    themeLabel.textContent = "Light";
  }
}

function initWeeklyGoal() {
  const savedGoal = Number(localStorage.getItem(GOAL_KEY));
  if (savedGoal >= 1 && savedGoal <= 100) {
    weeklyGoalInput.value = String(savedGoal);
  }
}

// ----------------------------------------------------------------------------
// FEEDBACK HELPERS
// ----------------------------------------------------------------------------
function showToast(message) {
  statusToast.textContent = message;
  statusToast.classList.remove("hidden");
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    statusToast.classList.add("hidden");
  }, 2800);
}

function showError(targetEl, message) {
  targetEl.textContent = message;
  targetEl.classList.remove("hidden");
}

function clearError(targetEl) {
  targetEl.textContent = "";
  targetEl.classList.add("hidden");
}

// ----------------------------------------------------------------------------
// ANALYTICS & CATEGORY CHART
// ----------------------------------------------------------------------------
function calculateStats(allRecords) {
  const total = allRecords.length;
  const completed = allRecords.filter((item) => item.status === "Completed").length;
  const active = allRecords.filter((item) => item.status !== "Completed").length;
  const hardCompleted = allRecords.filter(
    (item) => item.status === "Completed" && item.difficulty === "Hard"
  ).length;
  const totalHours = allRecords.reduce((sum, item) => sum + Number(item.hours || 0), 0);
  const rate = total === 0 ? 0 : Math.round((completed / total) * 100);

  return { total, completed, active, hardCompleted, totalHours, rate };
}

function renderStats() {
  const stats = calculateStats(records);
  const goal = Math.max(1, Number(weeklyGoalInput.value) || 15);
  const goalPct = Math.min(100, Math.round((stats.totalHours / goal) * 100));

  statTotalTopics.textContent = String(stats.total);
  statActiveCount.textContent = `${stats.active} remaining in queue`;
  statCompleted.textContent = String(stats.completed);
  statHardCount.textContent = `${stats.hardCompleted} hard topics mastered`;
  statTotalHours.textContent = `${stats.totalHours % 1 === 0 ? stats.totalHours : stats.totalHours.toFixed(1)} hrs`;
  goalBarFill.style.width = `${goalPct}%`;
  statRate.textContent = `${stats.rate}%`;
  progressBarFill.style.width = `${stats.rate}%`;
}

function renderCategoryChart() {
  categoryChart.innerHTML = "";
  const totalsByCategory = {};
  CATEGORIES.forEach((cat) => {
    totalsByCategory[cat] = 0;
  });

  records.forEach((item) => {
    totalsByCategory[item.category] = (totalsByCategory[item.category] || 0) + Number(item.hours || 0);
  });

  const maxHours = Math.max(...Object.values(totalsByCategory), 1);

  Object.entries(totalsByCategory).forEach(([category, hrs]) => {
    const row = document.createElement("div");
    row.className = "chart-row";

    const labelRow = document.createElement("div");
    labelRow.className = "chart-label-row";

    const nameSpan = document.createElement("span");
    nameSpan.textContent = category;

    const valStrong = document.createElement("strong");
    valStrong.textContent = `${hrs % 1 === 0 ? hrs : hrs.toFixed(1)} hrs`;

    labelRow.appendChild(nameSpan);
    labelRow.appendChild(valStrong);

    const track = document.createElement("div");
    track.className = "chart-bar-track";

    const fill = document.createElement("div");
    fill.className = "chart-bar-fill";
    fill.style.width = `${Math.round((hrs / maxHours) * 100)}%`;

    track.appendChild(fill);
    row.appendChild(labelRow);
    row.appendChild(track);
    categoryChart.appendChild(row);
  });
}

// ----------------------------------------------------------------------------
// FILTERING, SORTING & DUAL-VIEW RENDERING
// ----------------------------------------------------------------------------
function getFilteredAndSortedRecords() {
  const query = searchInput.value.trim().toLowerCase();
  const cat = filterCategory.value;
  const status = filterStatus.value;
  const sortBy = sortSelect.value;

  const filtered = records.filter((item) => {
    const matchesSearch =
      item.topic.toLowerCase().includes(query) ||
      (item.notes || "").toLowerCase().includes(query);
    const matchesCat = cat === "ALL" || item.category === cat;
    const matchesStatus = status === "ALL" || item.status === status;
    return matchesSearch && matchesCat && matchesStatus;
  });

  const sorted = [...filtered];
  if (sortBy === "hours-desc") {
    sorted.sort((a, b) => Number(b.hours) - Number(a.hours));
  } else if (sortBy === "hours-asc") {
    sorted.sort((a, b) => Number(a.hours) - Number(b.hours));
  } else if (sortBy === "difficulty") {
    sorted.sort((a, b) => (DIFFICULTY_RANK[b.difficulty] || 0) - (DIFFICULTY_RANK[a.difficulty] || 0));
  } else {
    sorted.sort((a, b) => Number(b.id) - Number(a.id));
  }

  return sorted;
}

function getDifficultyBadgeClass(difficulty) {
  if (difficulty === "Easy") return "badge badge-easy";
  if (difficulty === "Hard") return "badge badge-hard";
  return "badge badge-medium";
}

function getStatusBadgeClass(status) {
  if (status === "Completed") return "badge badge-completed";
  if (status === "In Progress") return "badge badge-progress";
  return "badge badge-planned";
}

function createActionButtons(record) {
  const wrap = document.createElement("div");
  wrap.className = "row-actions";

  const toggleBtn = document.createElement("button");
  toggleBtn.type = "button";
  toggleBtn.className = "btn btn-ghost btn-sm";
  toggleBtn.textContent = record.status === "Completed" ? "Reopen" : "Complete";
  toggleBtn.addEventListener("click", () => toggleRecordStatus(record.id));

  const editBtn = document.createElement("button");
  editBtn.type = "button";
  editBtn.className = "btn btn-secondary btn-sm";
  editBtn.textContent = "Edit";
  editBtn.addEventListener("click", () => openEditModal(record.id));

  const deleteBtn = document.createElement("button");
  deleteBtn.type = "button";
  deleteBtn.className = "btn btn-danger-outline btn-sm";
  deleteBtn.textContent = "Delete";
  deleteBtn.addEventListener("click", () => deleteRecord(record.id));

  wrap.appendChild(toggleBtn);
  wrap.appendChild(editBtn);
  wrap.appendChild(deleteBtn);
  return wrap;
}

function createRecordRow(record) {
  const tr = document.createElement("tr");

  const topicTd = document.createElement("td");
  const titleSpan = document.createElement("span");
  titleSpan.className = "topic-title";
  titleSpan.textContent = record.topic;
  topicTd.appendChild(titleSpan);

  if (record.notes) {
    const noteSpan = document.createElement("span");
    noteSpan.className = "topic-note";
    noteSpan.textContent = record.notes;
    topicTd.appendChild(noteSpan);
  }

  const catTd = document.createElement("td");
  const catBadge = document.createElement("span");
  catBadge.className = "badge badge-cat";
  catBadge.textContent = record.category;
  catTd.appendChild(catBadge);

  const diffTd = document.createElement("td");
  const diffBadge = document.createElement("span");
  diffBadge.className = getDifficultyBadgeClass(record.difficulty);
  diffBadge.textContent = record.difficulty;
  diffTd.appendChild(diffBadge);

  const hoursTd = document.createElement("td");
  hoursTd.textContent = `${record.hours} hrs`;

  const statusTd = document.createElement("td");
  const statusBadge = document.createElement("span");
  statusBadge.className = getStatusBadgeClass(record.status);
  statusBadge.textContent = record.status;
  statusTd.appendChild(statusBadge);

  const actionsTd = document.createElement("td");
  actionsTd.appendChild(createActionButtons(record));

  tr.appendChild(topicTd);
  tr.appendChild(catTd);
  tr.appendChild(diffTd);
  tr.appendChild(hoursTd);
  tr.appendChild(statusTd);
  tr.appendChild(actionsTd);

  return tr;
}

function createRecordTile(record) {
  const tile = document.createElement("article");
  tile.className = "record-tile";

  const top = document.createElement("div");
  top.className = "record-tile-top";

  const catBadge = document.createElement("span");
  catBadge.className = "badge badge-cat";
  catBadge.textContent = record.category;

  const statusBadge = document.createElement("span");
  statusBadge.className = getStatusBadgeClass(record.status);
  statusBadge.textContent = record.status;

  top.appendChild(catBadge);
  top.appendChild(statusBadge);

  const title = document.createElement("span");
  title.className = "topic-title";
  title.textContent = record.topic;

  const meta = document.createElement("div");
  meta.className = "record-tile-meta";

  const diffBadge = document.createElement("span");
  diffBadge.className = getDifficultyBadgeClass(record.difficulty);
  diffBadge.textContent = record.difficulty;

  const hoursSpan = document.createElement("span");
  hoursSpan.className = "hours-pill";
  hoursSpan.textContent = `${record.hours} hrs`;

  meta.appendChild(diffBadge);
  meta.appendChild(hoursSpan);

  tile.appendChild(top);
  tile.appendChild(title);

  if (record.notes) {
    const note = document.createElement("span");
    note.className = "topic-note";
    note.textContent = record.notes;
    tile.appendChild(note);
  }

  tile.appendChild(meta);

  const foot = document.createElement("div");
  foot.className = "record-tile-foot";
  foot.appendChild(createActionButtons(record));
  tile.appendChild(foot);

  return tile;
}

function renderRecords() {
  const list = getFilteredAndSortedRecords();
  recordsBody.innerHTML = "";
  cardsViewWrap.innerHTML = "";

  const emptyMessage =
    records.length === 0
      ? "No study records yet. Add your first topic above or click Load Samples."
      : "No records match the current search or filter.";

  if (list.length === 0) {
    const emptyRow = document.createElement("tr");
    const cell = document.createElement("td");
    cell.colSpan = 6;
    cell.className = "empty-cell";
    cell.textContent = emptyMessage;
    emptyRow.appendChild(cell);
    recordsBody.appendChild(emptyRow);

    const emptyCard = document.createElement("div");
    emptyCard.className = "empty-cell";
    emptyCard.textContent = emptyMessage;
    cardsViewWrap.appendChild(emptyCard);
  } else {
    list.forEach((record) => {
      recordsBody.appendChild(createRecordRow(record));
      cardsViewWrap.appendChild(createRecordTile(record));
    });
  }

  visibleCountEl.textContent = String(list.length);
  totalCountEl.textContent = String(records.length);
  renderStats();
  renderCategoryChart();
}

// ----------------------------------------------------------------------------
// CRUD OPERATIONS (ADD, TOGGLE, EDIT MODAL, DELETE)
// ----------------------------------------------------------------------------
function validateRecordInput(topic, hours, excludeId = null) {
  if (!topic) return "Please enter a topic or problem title.";
  if (Number.isNaN(hours) || hours < 0.5 || hours > 24) {
    return "Please enter hours studied between 0.5 and 24.";
  }
  const duplicate = records.some(
    (item) => item.id !== excludeId && item.topic.toLowerCase() === topic.toLowerCase()
  );
  if (duplicate) return "This topic already exists in your study records.";
  return "";
}

function addRecord(event) {
  event.preventDefault();
  clearError(formError);

  const topic = topicInput.value.trim();
  const category = categoryInput.value;
  const hours = Number(hoursInput.value);
  const difficulty = difficultyInput.value;
  const status = statusInput.value;
  const notes = notesInput.value.trim();

  const errMsg = validateRecordInput(topic, hours);
  if (errMsg) {
    showError(formError, errMsg);
    return;
  }

  records.unshift({
    id: Date.now(),
    topic,
    category,
    hours,
    difficulty,
    status,
    notes
  });

  saveRecords();
  renderRecords();
  prepForm.reset();
  showToast(`Added "${topic}" to your study log.`);
}

function toggleRecordStatus(recordId) {
  records = records.map((item) => {
    if (item.id !== recordId) return item;
    return {
      ...item,
      status: item.status === "Completed" ? "In Progress" : "Completed"
    };
  });

  saveRecords();
  renderRecords();
  showToast("Updated record status.");
}

function openEditModal(recordId) {
  const target = records.find((item) => item.id === recordId);
  if (!target) return;

  clearError(editFormError);
  editRecordId.value = String(target.id);
  editTopicInput.value = target.topic;
  editCategoryInput.value = target.category;
  editHoursInput.value = String(target.hours);
  editDifficultyInput.value = target.difficulty;
  editStatusInput.value = target.status;
  editNotesInput.value = target.notes || "";

  editModalBackdrop.classList.remove("hidden");
  editTopicInput.focus();
}

function closeEditModal() {
  editModalBackdrop.classList.add("hidden");
}

function saveEditedRecord(event) {
  event.preventDefault();
  clearError(editFormError);

  const id = Number(editRecordId.value);
  const topic = editTopicInput.value.trim();
  const hours = Number(editHoursInput.value);

  const errMsg = validateRecordInput(topic, hours, id);
  if (errMsg) {
    showError(editFormError, errMsg);
    return;
  }

  records = records.map((item) => {
    if (item.id !== id) return item;
    return {
      ...item,
      topic,
      category: editCategoryInput.value,
      hours,
      difficulty: editDifficultyInput.value,
      status: editStatusInput.value,
      notes: editNotesInput.value.trim()
    };
  });

  saveRecords();
  renderRecords();
  closeEditModal();
  showToast(`Updated "${topic}".`);
}

function deleteRecord(recordId) {
  const target = records.find((item) => item.id === recordId);
  if (!target) return;

  if (!confirm(`Delete "${target.topic}" from your study records?`)) return;

  records = records.filter((item) => item.id !== recordId);
  saveRecords();
  renderRecords();
  showToast(`Deleted "${target.topic}".`);
}

// ----------------------------------------------------------------------------
// FOCUS TIMER FUNCTIONS
// ----------------------------------------------------------------------------
function formatTime(totalSeconds) {
  const hrs = String(Math.floor(totalSeconds / 3600)).padStart(2, "0");
  const mins = String(Math.floor((totalSeconds % 3600) / 60)).padStart(2, "0");
  const secs = String(totalSeconds % 60).padStart(2, "0");
  return `${hrs}:${mins}:${secs}`;
}

function toggleTimer() {
  if (timerInterval) {
    clearInterval(timerInterval);
    timerInterval = null;
    timerStartPauseBtn.textContent = "Resume";
    timerStateBadge.textContent = "PAUSED";
    timerStateBadge.classList.remove("is-running");
    return;
  }

  timerStateBadge.textContent = "RUNNING";
  timerStateBadge.classList.add("is-running");
  timerStartPauseBtn.textContent = "Pause";
  timerInterval = setInterval(() => {
    timerSeconds += 1;
    timerDisplay.textContent = formatTime(timerSeconds);
  }, 1000);
}

function resetTimer() {
  if (timerInterval) {
    clearInterval(timerInterval);
    timerInterval = null;
  }
  timerSeconds = 0;
  timerDisplay.textContent = "00:00:00";
  timerStartPauseBtn.textContent = "Start";
  timerStateBadge.textContent = "IDLE";
  timerStateBadge.classList.remove("is-running");
}

function applyTimerToForm() {
  const rawHours = timerSeconds / 3600;
  const rounded = Math.max(0.5, Math.round(rawHours * 2) / 2);
  hoursInput.value = String(rounded);
  topicInput.focus();
  showToast(`Applied ${rounded} hrs to Hours Studied.`);
}

// ----------------------------------------------------------------------------
// EXPORT JSON, IMPORT JSON & COPY SUMMARY
// ----------------------------------------------------------------------------
function handleExportJson() {
  const blob = new Blob([JSON.stringify(records, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "preptrack-backup.json";
  a.click();
  URL.revokeObjectURL(url);
  showToast("Exported study records as JSON.");
}

function handleImportJson(event) {
  const file = event.target.files && event.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = (loadEvent) => {
    try {
      const imported = JSON.parse(loadEvent.target.result);
      if (!Array.isArray(imported)) throw new Error("Invalid format");
      records = imported.filter((item) => item && typeof item.topic === "string");
      saveRecords();
      renderRecords();
      showToast(`Imported ${records.length} study records.`);
    } catch {
      showToast("Invalid JSON backup file.");
    }
    importJsonInput.value = "";
  };
  reader.readAsText(file);
}

async function handleCopySummary() {
  const stats = calculateStats(records);
  const completedTopics = records
    .filter((item) => item.status === "Completed")
    .map((item) => `- ${item.topic} (${item.category}, ${item.hours}h)`)
    .join("\n");

  const summary = [
    "PrepTrack Study Progress Summary",
    `Total Topics: ${stats.total} | Completed: ${stats.completed} (${stats.rate}%) | Total Hours: ${stats.totalHours}`,
    completedTopics ? `\nCompleted Topics:\n${completedTopics}` : ""
  ].join("\n");

  try {
    await navigator.clipboard.writeText(summary);
    showToast("Progress summary copied to clipboard!");
  } catch {
    showToast("Clipboard unavailable — printed summary to console.");
    console.log(summary);
  }
}

function switchView(view) {
  currentView = view;
  const isTable = currentView === "table";
  tableViewWrap.classList.toggle("hidden", !isTable);
  cardsViewWrap.classList.toggle("hidden", isTable);
  viewTableBtn.classList.toggle("is-active", isTable);
  viewCardsBtn.classList.toggle("is-active", !isTable);
  viewTableBtn.setAttribute("aria-pressed", String(isTable));
  viewCardsBtn.setAttribute("aria-pressed", String(!isTable));
}

// ----------------------------------------------------------------------------
// EVENT LISTENERS
// ----------------------------------------------------------------------------
prepForm.addEventListener("submit", addRecord);
prepForm.addEventListener("reset", () => clearError(formError));

editForm.addEventListener("submit", saveEditedRecord);
editModalCloseBtn.addEventListener("click", closeEditModal);
editCancelBtn.addEventListener("click", closeEditModal);
editModalBackdrop.addEventListener("click", (e) => {
  if (e.target === editModalBackdrop) closeEditModal();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !editModalBackdrop.classList.contains("hidden")) {
    closeEditModal();
  }
});

searchInput.addEventListener("input", renderRecords);
filterCategory.addEventListener("change", renderRecords);
filterStatus.addEventListener("change", renderRecords);
sortSelect.addEventListener("change", renderRecords);

viewTableBtn.addEventListener("click", () => switchView("table"));
viewCardsBtn.addEventListener("click", () => switchView("cards"));

weeklyGoalInput.addEventListener("input", () => {
  const val = Number(weeklyGoalInput.value);
  if (val >= 1 && val <= 100) {
    localStorage.setItem(GOAL_KEY, String(val));
    renderStats();
  }
});

themeToggleBtn.addEventListener("click", () => {
  const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
  applyTheme(next);
});

loadSamplesBtn.addEventListener("click", () => {
  records = [...SAMPLE_RECORDS];
  saveRecords();
  renderRecords();
  clearError(formError);
  showToast("Sample study records loaded.");
});

clearAllBtn.addEventListener("click", () => {
  if (records.length === 0) return;
  if (!confirm("Clear all study records from browser storage?")) return;
  records = [];
  saveRecords();
  renderRecords();
  showToast("All records cleared.");
});

exportJsonBtn.addEventListener("click", handleExportJson);
importJsonInput.addEventListener("change", handleImportJson);
copySummaryBtn.addEventListener("click", handleCopySummary);

timerStartPauseBtn.addEventListener("click", toggleTimer);
timerResetBtn.addEventListener("click", resetTimer);
timerApplyBtn.addEventListener("click", applyTimerToForm);

// Interactive Water Ripple on Buttons & Stat Cards
document.addEventListener("click", (event) => {
  const target = event.target.closest(".btn, .stat-card");
  if (!target) return;

  const rect = target.getBoundingClientRect();
  const size = Math.max(rect.width, rect.height) * 0.65;
  const ripple = document.createElement("span");
  ripple.className = "water-ripple";
  ripple.style.width = `${size}px`;
  ripple.style.height = `${size}px`;
  ripple.style.left = `${event.clientX - rect.left - size / 2}px`;
  ripple.style.top = `${event.clientY - rect.top - size / 2}px`;

  target.appendChild(ripple);
  ripple.addEventListener("animationend", () => ripple.remove(), { once: true });
});

// Initialize App
initTheme();
initWeeklyGoal();
renderRecords();
