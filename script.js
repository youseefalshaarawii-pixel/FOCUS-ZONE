const STORAGE_KEY = "focuszone_app_v2";

const dayKeys = ["sunday", "monday", "tuesday", "wednesday", "thursday", "friday", "saturday"];
const eventColors = ["#6e7cff", "#9b7cff", "#38bdf8", "#22c55e", "#f59e0b", "#ef4444", "#f97316"];
const linkEmojis = ["📘", "📝", "🎯", "💻", "📚", "🔗", "🚀", "🧠", "🧪", "📂", "🌐", "✅"];

const defaultState = {
  user: {
    name: "",
    semester: "",
    loggedIn: false
  },
  theme: "dark",
  lang: "en",
  tasks: [],
  links: [],
  schedule: {
    sunday: [],
    monday: [],
    tuesday: [],
    wednesday: [],
    thursday: [],
    friday: [],
    saturday: []
  },
  timer: {
    workDuration: 25,
    breakDuration: 5,
    mode: "work",
    secondsLeft: 25 * 60,
    running: false,
    sessionsToday: 0,
    lastSessionDate: "",
    endAt: null
  },
  stats: {
    xp: 0,
    xpToday: 0,
    xpDate: "",
    streak: 0,
    lastActiveDate: ""
  },
  ui: {
    taskFilter: "all",
    activePanel: "dashboard"
  }
};

const translations = {
  en: {
    appName: "FocusZone",
    tagline: "Your space to focus, plan, and finish strong",
    welcomeTitle: "Let’s Get Started",
    welcomeSub: "Set up your dashboard and start your study grind",
    yourName: "Your Name",
    yourSemester: "Grade / Semester",
    namePlaceholder: "Enter your name",
    semesterPlaceholder: "Example: Grade 9",
    getStarted: "Enter FocusZone",
    dashboard: "Dashboard",
    pomodoro: "Focus Timer",
    tasks: "Tasks",
    schedule: "Weekly Plan",
    links: "Quick Access",
    streak: "Streak",
    focusPoints: "Focus Points",
    xpToday: "XP Today",
    dashboardHeroTitle: "Stay sharp. Finish your tasks.",
    dashboardHeroSub: "Track homework, focus sessions, and your weekly plan in one place.",
    pendingTasks: "Pending Tasks",
    sessions: "Sessions Today",
    upcomingTasks: "📝 Upcoming Tasks",
    todaySchedule: "📅 Today's Plan",
    pomodoroTitle: "Focus Time",
    workTime: "Work",
    breakTime: "Break",
    reset: "Reset",
    start: "Start",
    pause: "Pause",
    session: "Sessions Today:",
    tasksTitle: "Tasks & Homework",
    taskPlaceholder: "Add a task...",
    subjectPlaceholder: "Subject",
    addTask: "Add Task",
    all: "All",
    today: "Today",
    pending: "Pending",
    completed: "Done",
    scheduleTitle: "Weekly Plan",
    addEvent: "+ Add Event",
    linksTitle: "Quick Access",
    addLink: "+ Add Link",
    eventName: "Event / Subject",
    timeLabel: "Time (optional)",
    colorLabel: "Color",
    cancel: "Cancel",
    save: "Save",
    linkName: "Link Name",
    linkUrl: "URL",
    selectIcon: "Select Icon",
    editEventTitle: "Edit Event",
    delete: "Delete",
    noUpcomingTasks: "No upcoming tasks yet.",
    noTodayPlan: "Nothing planned for today.",
    noTasks: "No tasks here yet.",
    noSubject: "No subject",
    noTime: "No time",
    student: "Student",
    readyFocus: "Ready to focus",
    greetingFallback: "Buddy",
    greetingText: "Hey",
    greetingSub: "Let’s make today productive.",
    greetingSubSemester: "Ready to lock in for",
    loginError: "Write your name and grade first.",
    loginSuccess: "Welcome to FocusZone.",
    logoutSuccess: "Logged out.",
    taskAdded: "Task added.",
    taskDeleted: "Task deleted.",
    taskUpdated: "Task updated.",
    taskNeedText: "Write a task first.",
    taskEditPrompt: "Edit task text",
    taskDoneXp: "for finishing a task",
    taskAddXp: "for adding a task",
    eventSaved: "Event saved.",
    eventDeleted: "Event deleted.",
    eventNeedName: "Enter event name.",
    eventAddXp: "for adding an event",
    deleteEventConfirm: "Delete this event?",
    linkSaved: "Link saved.",
    linkDeleted: "Link deleted.",
    linkNeedFields: "Enter link name and URL.",
    linkAddXp: "for adding a link",
    timerWorkDone: "Nice work! Break time.",
    timerBreakDone: "Break over, back to work.",
    timerSessionXp: "for finishing a focus session",
    addedXp: "XP",
    todayLabel: "Today",
    sun: "☀️",
    moon: "🌙",
    saveEventBtn: "Save",
    addEventTitle: "Add Event"
  },
  ar: {
    appName: "FocusZone",
    tagline: "مساحتك للتركيز والتنظيم وإنجاز المطلوب",
    welcomeTitle: "يلا نبدأ",
    welcomeSub: "جهز الداشبورد وابدأ مذاكرتك",
    yourName: "اسمك",
    yourSemester: "الصف / الترم",
    namePlaceholder: "اكتب اسمك",
    semesterPlaceholder: "مثال: الصف الثالث الإعدادي",
    getStarted: "ادخل FocusZone",
    dashboard: "الرئيسية",
    pomodoro: "مؤقت التركيز",
    tasks: "المهام",
    schedule: "الخطة الأسبوعية",
    links: "روابط سريعة",
    streak: "الاستمرار",
    focusPoints: "نقاط التركيز",
    xpToday: "نقاط اليوم",
    dashboardHeroTitle: "ركز كويس وخلص المطلوب.",
    dashboardHeroSub: "تابع الواجبات وجلسات التركيز والخطة الأسبوعية من مكان واحد.",
    pendingTasks: "مهام متبقية",
    sessions: "جلسات اليوم",
    upcomingTasks: "📝 المهام القادمة",
    todaySchedule: "📅 خطة اليوم",
    pomodoroTitle: "وقت التركيز",
    workTime: "مذاكرة",
    breakTime: "استراحة",
    reset: "إعادة",
    start: "ابدأ",
    pause: "إيقاف",
    session: "جلسات اليوم:",
    tasksTitle: "المهام والواجبات",
    taskPlaceholder: "أضف مهمة...",
    subjectPlaceholder: "المادة",
    addTask: "إضافة",
    all: "الكل",
    today: "اليوم",
    pending: "غير منتهية",
    completed: "منتهية",
    scheduleTitle: "الخطة الأسبوعية",
    addEvent: "+ إضافة حدث",
    linksTitle: "روابط سريعة",
    addLink: "+ إضافة رابط",
    eventName: "اسم الحدث / المادة",
    timeLabel: "الوقت (اختياري)",
    colorLabel: "اللون",
    cancel: "إلغاء",
    save: "حفظ",
    linkName: "اسم الرابط",
    linkUrl: "الرابط",
    selectIcon: "اختر أيقونة",
    editEventTitle: "تعديل الحدث",
    delete: "حذف",
    noUpcomingTasks: "لا توجد مهام قادمة حالياً.",
    noTodayPlan: "لا يوجد شيء مخطط لليوم.",
    noTasks: "لا توجد مهام هنا حالياً.",
    noSubject: "بدون مادة",
    noTime: "بدون وقت",
    student: "طالب",
    readyFocus: "جاهز تركز",
    greetingFallback: "صاحبي",
    greetingText: "أهلاً",
    greetingSub: "خلّي يومك منظم ومفيد.",
    greetingSubSemester: "جاهز تركز في",
    loginError: "اكتب الاسم والصف الأول.",
    loginSuccess: "أهلاً بيك في FocusZone.",
    logoutSuccess: "تم تسجيل الخروج.",
    taskAdded: "تمت إضافة المهمة.",
    taskDeleted: "تم حذف المهمة.",
    taskUpdated: "تم تعديل المهمة.",
    taskNeedText: "اكتب المهمة أولاً.",
    taskEditPrompt: "عدّل نص المهمة",
    taskDoneXp: "لإنهاء مهمة",
    taskAddXp: "لإضافة مهمة",
    eventSaved: "تم حفظ الحدث.",
    eventDeleted: "تم حذف الحدث.",
    eventNeedName: "اكتب اسم الحدث.",
    eventAddXp: "لإضافة حدث",
    deleteEventConfirm: "هل تريد حذف هذا الحدث؟",
    linkSaved: "تم حفظ الرابط.",
    linkDeleted: "تم حذف الرابط.",
    linkNeedFields: "اكتب اسم الرابط والرابط نفسه.",
    linkAddXp: "لإضافة رابط",
    timerWorkDone: "أحسنت! وقت استراحة.",
    timerBreakDone: "الاستراحة انتهت، ارجع للمذاكرة.",
    timerSessionXp: "لإنهاء جلسة تركيز",
    addedXp: "نقطة",
    todayLabel: "اليوم",
    sun: "☀️",
    moon: "🌙",
    saveEventBtn: "حفظ",
    addEventTitle: "إضافة حدث"
  }
};

let state = loadState();
let timerInterval = null;
let selectedEventColor = eventColors[0];
let selectedEmoji = linkEmojis[0];

function $(id) {
  return document.getElementById(id);
}

function t(key) {
  return translations[state.lang][key] || key;
}

function clone(obj) {
  return JSON.parse(JSON.stringify(obj));
}

function deepMerge(target, source) {
  if (!source || typeof source !== "object") return target;

  for (const key in source) {
    if (
      Object.prototype.hasOwnProperty.call(source, key) &&
      source[key] &&
      typeof source[key] === "object" &&
      !Array.isArray(source[key]) &&
      target[key] &&
      typeof target[key] === "object" &&
      !Array.isArray(target[key])
    ) {
      deepMerge(target[key], source[key]);
    } else {
      target[key] = source[key];
    }
  }

  return target;
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return clone(defaultState);
    const parsed = JSON.parse(raw);
    return deepMerge(clone(defaultState), parsed);
  } catch {
    return clone(defaultState);
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function uid() {
  return `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 8)}`;
}

function getTodayISO() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function getDayDiff(a, b) {
  const aDate = new Date(`${a}T00:00:00`);
  const bDate = new Date(`${b}T00:00:00`);
  return Math.round((bDate - aDate) / 86400000);
}

function getTodayDayKey() {
  return dayKeys[new Date().getDay()];
}

function escapeHtml(text) {
  return String(text).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[char]);
}

function formatDateLabel(dateStr) {
  if (!dateStr) return "";
  const locale = state.lang === "ar" ? "ar-EG" : "en-US";
  const date = new Date(`${dateStr}T00:00:00`);
  return date.toLocaleDateString(locale, {
    month: "short",
    day: "numeric",
    weekday: "short"
  });
}

function hexToRgba(hex, alpha) {
  const value = hex.replace("#", "");
  const bigint = parseInt(value, 16);
  const r = (bigint >> 16) & 255;
  const g = (bigint >> 8) & 255;
  const b = bigint & 255;
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

function setText(id, value) {
  const el = $(id);
  if (el) el.textContent = value;
}

function setMetaThemeColor() {
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) {
    meta.setAttribute("content", state.theme === "dark" ? "#0a0b14" : "#eef2ff");
  }
}

function showToast(message, type = "") {
  const container = $("toastContainer");
  const toast = document.createElement("div");
  toast.className = `toast ${type}`.trim();
  toast.textContent = message;
  container.appendChild(toast);

  setTimeout(() => {
    toast.classList.add("out");
  }, 2500);

  setTimeout(() => {
    toast.remove();
  }, 2900);
}

function ensureDailyResets() {
  const today = getTodayISO();

  if (state.stats.xpDate !== today) {
    state.stats.xpDate = today;
    state.stats.xpToday = 0;
  }

  if (state.timer.lastSessionDate !== today) {
    state.timer.sessionsToday = 0;
  }

  if (state.stats.lastActiveDate) {
    const diff = getDayDiff(state.stats.lastActiveDate, today);
    if (diff > 1) {
      state.stats.streak = 0;
    }
  }
}

function markActiveToday() {
  const today = getTodayISO();

  if (!state.stats.lastActiveDate) {
    state.stats.streak = 1;
    state.stats.lastActiveDate = today;
    saveState();
    return;
  }

  const diff = getDayDiff(state.stats.lastActiveDate, today);

  if (diff === 1) {
    state.stats.streak += 1;
    state.stats.lastActiveDate = today;
  } else if (diff > 1) {
    state.stats.streak = 1;
    state.stats.lastActiveDate = today;
  } else if (diff === 0) {
    return;
  }

  saveState();
}

function addXP(amount, reason = "") {
  ensureDailyResets();
  state.stats.xp += amount;
  state.stats.xpToday += amount;
  saveState();
  updateStatsUI();
  if (reason) {
    showToast(`+${amount} ${t("addedXp")} ${reason}`, "xp");
  }
}

function applyTheme() {
  document.documentElement.setAttribute("data-theme", state.theme);
  setMetaThemeColor();

  const themeIcon = state.theme === "dark" ? t("sun") : t("moon");
  setText("themeIcon", themeIcon);

  const loginThemeIcon = document.querySelector("#loginThemeToggle .theme-icon");
  if (loginThemeIcon) loginThemeIcon.textContent = themeIcon;
}

function toggleTheme() {
  state.theme = state.theme === "dark" ? "light" : "dark";
  saveState();
  applyTheme();
}

function updateLanguageControls() {
  const label = state.lang === "ar" ? "EN" : "عربي";
  setText("langLabel", label);
  setText("loginLangLabel", label);
}

function applyLanguage() {
  document.documentElement.lang = state.lang === "ar" ? "ar" : "en";
  document.documentElement.dir = state.lang === "ar" ? "rtl" : "ltr";

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    if (translations[state.lang][key]) {
      el.textContent = translations[state.lang][key];
    }
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    const key = el.dataset.i18nPlaceholder;
    if (translations[state.lang][key]) {
      el.placeholder = translations[state.lang][key];
    }
  });

  document.title = state.lang === "ar"
    ? "FocusZone — منظم المذاكرة"
    : "FocusZone — Study Dashboard";

  updateLanguageControls();
  updateGreeting();
  updateDateUI();
  updateTaskFilterButtons();
  renderTasks();
  renderDashboard();
  renderSchedule();
  renderLinks();
  updateTimerDisplay();
}

function toggleLanguage() {
  state.lang = state.lang === "en" ? "ar" : "en";
  saveState();
  applyLanguage();
}

function updateGreeting() {
  const name = state.user.name || t("greetingFallback");
  const semester = state.user.semester || "";

  const greet = state.lang === "ar"
    ? `${t("greetingText")} يا ${name} 👋`
    : `${t("greetingText")} ${name} 👋`;

  const sub = semester
    ? state.lang === "ar"
      ? `${t("greetingSubSemester")} ${semester}`
      : `${t("greetingSubSemester")} ${semester}?`
    : t("greetingSub");

  setText("greeting", greet);
  setText("subGreeting", sub);
  setText("sidebarUserName", state.user.name || t("student"));
  setText("sidebarUserGrade", state.user.semester || t("readyFocus"));

  if ($("loginName")) $("loginName").value = state.user.name || "";
  if ($("loginSemester")) $("loginSemester").value = state.user.semester || "";
}

function updateDateUI() {
  const locale = state.lang === "ar" ? "ar-EG" : "en-US";
  const now = new Date();
  setText("dashDate", now.toLocaleDateString(locale, {
    weekday: "long",
    month: "long",
    day: "numeric"
  }));
}

function updateAppVisibility() {
  const showApp = state.user.loggedIn;
  $("loginScreen").classList.toggle("hidden", showApp);
  $("app").classList.toggle("hidden", !showApp);
}

function startLogin() {
  const name = $("loginName").value.trim();
  const semester = $("loginSemester").value.trim();

  if (!name || !semester) {
    showToast(t("loginError"), "error");
    return;
  }

  state.user.name = name;
  state.user.semester = semester;
  state.user.loggedIn = true;

  markActiveToday();
  saveState();
  updateGreeting();
  updateAppVisibility();
  showToast(t("loginSuccess"), "success");
}

function logout() {
  state.user.loggedIn = false;
  saveState();
  closeSidebarMobile();
  updateAppVisibility();
  showToast(t("logoutSuccess"));
}

function updateStatsUI() {
  ensureDailyResets();

  const pendingCount = state.tasks.filter((task) => !task.done).length;
  const level = Math.floor(state.stats.xp / 100) + 1;
  const levelProgress = state.stats.xp % 100;

  setText("headerStreak", state.stats.streak);
  setText("headerXP", state.stats.xp);
  setText("statPending", pendingCount);
  setText("statSessions", state.timer.sessionsToday);
  setText("statStreak", state.stats.streak);
  setText("statXPToday", state.stats.xpToday);
  setText("headerXPCard", state.stats.xp);
  setText("headerStreakCard", state.stats.streak);
  setText("sessionCount", state.timer.sessionsToday);
  setText("taskBadge", pendingCount);
  setText("sidebarLevel", `Lv.${level}`);
  setText("sidebarXpCount", `${state.stats.xp} XP`);

  const xpBar = $("sidebarXpBar");
  if (xpBar) xpBar.style.width = `${levelProgress}%`;

  saveState();
}

function sortTasks(list) {
  return [...list].sort((a, b) => {
    if (a.done !== b.done) return a.done ? 1 : -1;
    const aDate = a.date || "9999-12-31";
    const bDate = b.date || "9999-12-31";
    if (aDate !== bDate) return aDate.localeCompare(bDate);
    return b.createdAt - a.createdAt;
  });
}

function renderTasks() {
  const taskList = $("taskList");
  const today = getTodayISO();
  let tasks = sortTasks(state.tasks);

  if (state.ui.taskFilter === "today") {
    tasks = tasks.filter((task) => task.date === today);
  } else if (state.ui.taskFilter === "pending") {
    tasks = tasks.filter((task) => !task.done);
  } else if (state.ui.taskFilter === "done") {
    tasks = tasks.filter((task) => task.done);
  }

  if (!tasks.length) {
    taskList.innerHTML = `<div class="task-empty">${t("noTasks")}</div>`;
    updateStatsUI();
    return;
  }

  taskList.innerHTML = tasks.map((task) => `
    <div class="task-item ${task.done ? "done" : ""}" role="listitem">
      <button
        class="task-checkbox ${task.done ? "checked" : ""}"
        onclick="toggleTask('${task.id}')"
        aria-label="${task.done ? "Undo task" : "Complete task"}"></button>

      <div class="task-body">
        <div class="task-text">${escapeHtml(task.text)}</div>
        <div class="task-meta">
          ${task.subject ? `<span class="task-subject-tag">${escapeHtml(task.subject)}</span>` : ""}
          ${task.date ? `<span class="task-date-tag">${escapeHtml(formatDateLabel(task.date))}</span>` : ""}
        </div>
      </div>

      <div class="task-actions">
        <button class="task-action-btn" onclick="editTask('${task.id}')" title="Edit">✏</button>
        <button class="task-action-btn" onclick="deleteTask('${task.id}')" title="Delete">🗑</button>
      </div>
    </div>
  `).join("");

  updateStatsUI();
}

function addTask() {
  const text = $("taskInput").value.trim();
  const subject = $("taskSubject").value.trim();
  const date = $("taskDate").value;

  if (!text) {
    showToast(t("taskNeedText"), "error");
    return;
  }

  state.tasks.unshift({
    id: uid(),
    text,
    subject,
    date,
    done: false,
    createdAt: Date.now()
  });

  $("taskInput").value = "";
  $("taskSubject").value = "";
  $("taskDate").value = "";

  markActiveToday();
  addXP(5, t("taskAddXp"));
  saveState();
  renderTasks();
  renderDashboard();
  showToast(t("taskAdded"), "success");
}

window.toggleTask = function (id) {
  const task = state.tasks.find((item) => item.id === id);
  if (!task) return;

  const wasDone = task.done;
  task.done = !task.done;

  if (!wasDone && task.done) {
    markActiveToday();
    addXP(12, t("taskDoneXp"));
  }

  saveState();
  renderTasks();
  renderDashboard();
};

window.deleteTask = function (id) {
  state.tasks = state.tasks.filter((task) => task.id !== id);
  saveState();
  renderTasks();
  renderDashboard();
  showToast(t("taskDeleted"));
};

window.editTask = function (id) {
  const task = state.tasks.find((item) => item.id === id);
  if (!task) return;

  const updated = prompt(t("taskEditPrompt"), task.text);
  if (updated === null) return;

  const clean = updated.trim();
  if (!clean) return;

  task.text = clean;
  saveState();
  renderTasks();
  renderDashboard();
  showToast(t("taskUpdated"), "success");
};

function updateTaskFilterButtons() {
  document.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.filter === state.ui.taskFilter);
  });
}

function renderDashboard() {
  const dashTasks = $("dashTasks");
  const dashSchedule = $("dashSchedule");

  const upcomingTasks = sortTasks(state.tasks)
    .filter((task) => !task.done)
    .slice(0, 5);

  if (!upcomingTasks.length) {
    dashTasks.innerHTML = `<div class="dash-empty">${t("noUpcomingTasks")}</div>`;
  } else {
    dashTasks.innerHTML = upcomingTasks.map((task) => `
      <div class="dash-task-item">
        <div>
          <div>${escapeHtml(task.text)}</div>
          <span class="task-subject">${escapeHtml(task.subject || t("noSubject"))}</span>
        </div>
      </div>
    `).join("");
  }

  const todayEvents = [...(state.schedule[getTodayDayKey()] || [])]
    .sort((a, b) => (a.time || "99:99").localeCompare(b.time || "99:99"))
    .slice(0, 5);

  if (!todayEvents.length) {
    dashSchedule.innerHTML = `<div class="dash-empty">${t("noTodayPlan")}</div>`;
  } else {
    dashSchedule.innerHTML = todayEvents.map((event) => `
      <div class="dash-schedule-item" style="border-inline-start: 3px solid ${event.color}; background: ${hexToRgba(event.color, 0.1)};">
        <div>
          <div>${escapeHtml(event.name)}</div>
          <div class="event-time">${escapeHtml(event.time || t("noTime"))}</div>
        </div>
      </div>
    `).join("");
  }

  updateStatsUI();
}

function renderSchedule() {
  const weekGrid = $("weekGrid");
  const dayNames = state.lang === "ar"
    ? ["الأحد", "الاثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة", "السبت"]
    : ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  const todayIndex = new Date().getDay();

  weekGrid.innerHTML = dayKeys.map((dayKey, index) => {
    const events = [...(state.schedule[dayKey] || [])].sort((a, b) => {
      return (a.time || "99:99").localeCompare(b.time || "99:99");
    });

    return `
      <div class="day-column">
        <div class="day-header ${index === todayIndex ? "today-col" : ""}">${dayNames[index]}</div>
        <div class="day-events">
          ${events.map((event) => `
            <div
              class="event-card"
              onclick="openEventModal('${dayKey}', '${event.id}')"
              style="border-color: ${event.color}; background: ${hexToRgba(event.color, 0.1)};">
              <div class="event-name">${escapeHtml(event.name)}</div>
              ${event.time ? `<div class="event-time">${escapeHtml(event.time)}</div>` : ""}
            </div>
          `).join("")}
          <button class="add-event-cell" onclick="openEventModal('${dayKey}')">${state.lang === "ar" ? "+ إضافة" : "+ Add"}</button>
        </div>
      </div>
    `;
  }).join("");
}

function renderColorPicker() {
  $("eventColorPicker").innerHTML = eventColors.map((color) => `
    <button
      type="button"
      class="color-dot ${selectedEventColor === color ? "selected" : ""}"
      style="background: ${color};"
      onclick="selectEventColor('${color}')"></button>
  `).join("");
}

window.selectEventColor = function (color) {
  selectedEventColor = color;
  renderColorPicker();
};

function ensureEventDeleteButton(showDelete) {
  const actions = $("eventModal").querySelector(".modal-actions");
  let btn = $("deleteEventBtn");

  if (showDelete) {
    if (!btn) {
      btn = document.createElement("button");
      btn.id = "deleteEventBtn";
      btn.className = "btn-secondary";
      actions.prepend(btn);
    }

    btn.textContent = t("delete");
    btn.onclick = deleteCurrentEvent;
  } else if (btn) {
    btn.remove();
  }
}

window.openEventModal = function (dayKey = getTodayDayKey(), editId = "") {
  $("modalOverlay").classList.add("visible");
  $("eventModal").classList.remove("hidden");
  $("linkModal").classList.add("hidden");

  $("eventDay").value = dayKey;
  $("eventEditId").value = editId;

  const modalTitle = $("eventModalTitle");
  const event = editId
    ? (state.schedule[dayKey] || []).find((item) => item.id === editId)
    : null;

  if (event) {
    modalTitle.textContent = t("editEventTitle");
    $("eventNameInput").value = event.name || "";
    $("eventTime").value = event.time || "";
    selectedEventColor = event.color || eventColors[0];
    ensureEventDeleteButton(true);
  } else {
    modalTitle.textContent = t("addEventTitle");
    $("eventNameInput").value = "";
    $("eventTime").value = "";
    selectedEventColor = eventColors[0];
    ensureEventDeleteButton(false);
  }

  renderColorPicker();
};

function deleteCurrentEvent() {
  const dayKey = $("eventDay").value;
  const editId = $("eventEditId").value;

  if (!dayKey || !editId) return;
  if (!confirm(t("deleteEventConfirm"))) return;

  state.schedule[dayKey] = (state.schedule[dayKey] || []).filter((event) => event.id !== editId);
  saveState();
  renderSchedule();
  renderDashboard();
  closeModal();
  showToast(t("eventDeleted"));
}

function closeModal() {
  $("modalOverlay").classList.remove("visible");
  $("eventModal").classList.add("hidden");
  $("linkModal").classList.add("hidden");
  ensureEventDeleteButton(false);
}

function saveEvent() {
  const dayKey = $("eventDay").value || getTodayDayKey();
  const editId = $("eventEditId").value;
  const name = $("eventNameInput").value.trim();
  const time = $("eventTime").value;

  if (!name) {
    showToast(t("eventNeedName"), "error");
    return;
  }

  if (!state.schedule[dayKey]) {
    state.schedule[dayKey] = [];
  }

  if (editId) {
    const event = state.schedule[dayKey].find((item) => item.id === editId);
    if (event) {
      event.name = name;
      event.time = time;
      event.color = selectedEventColor;
    }
  } else {
    state.schedule[dayKey].push({
      id: uid(),
      name,
      time,
      color: selectedEventColor
    });
    markActiveToday();
    addXP(6, t("eventAddXp"));
  }

  saveState();
  renderSchedule();
  renderDashboard();
  closeModal();
  showToast(t("eventSaved"), "success");
}

function renderEmojiPicker() {
  $("emojiGrid").innerHTML = linkEmojis.map((emoji) => `
    <button
      type="button"
      class="emoji-btn ${selectedEmoji === emoji ? "selected" : ""}"
      onclick="selectEmoji('${emoji}')">${emoji}</button>
  `).join("");
}

window.selectEmoji = function (emoji) {
  selectedEmoji = emoji;
  renderEmojiPicker();
};

function openLinkModal(editId = "") {
  $("modalOverlay").classList.add("visible");
  $("linkModal").classList.remove("hidden");
  $("eventModal").classList.add("hidden");

  $("linkEditId").value = editId;

  const link = editId
    ? state.links.find((item) => item.id === editId)
    : null;

  $("linkNameInput").value = link?.name || "";
  $("linkUrlInput").value = link?.url || "";
  selectedEmoji = link?.emoji || linkEmojis[0];
  renderEmojiPicker();
}

function saveLink() {
  const editId = $("linkEditId").value;
  const name = $("linkNameInput").value.trim();
  const urlValue = $("linkUrlInput").value.trim();

  if (!name || !urlValue) {
    showToast(t("linkNeedFields"), "error");
    return;
  }

  let url = urlValue;
  if (!/^https?:\/\//i.test(url)) {
    url = `https://${url}`;
  }

  if (editId) {
    const link = state.links.find((item) => item.id === editId);
    if (link) {
      link.name = name;
      link.url = url;
      link.emoji = selectedEmoji;
    }
  } else {
    state.links.push({
      id: uid(),
      name,
      url,
      emoji: selectedEmoji
    });
    markActiveToday();
    addXP(4, t("linkAddXp"));
  }

  saveState();
  renderLinks();
  closeModal();
  showToast(t("linkSaved"), "success");
}

window.deleteLink = function (event, id) {
  event.preventDefault();
  event.stopPropagation();
  state.links = state.links.filter((link) => link.id !== id);
  saveState();
  renderLinks();
  showToast(t("linkDeleted"));
};

function renderLinks() {
  const grid = $("linksGrid");

  grid.innerHTML = `
    ${state.links.map((link) => `
      <a class="link-card" href="${escapeHtml(link.url)}" target="_blank" rel="noopener noreferrer">
        <button class="link-delete-btn" onclick="deleteLink(event, '${link.id}')" aria-label="Delete link">✕</button>
        <div class="link-emoji">${escapeHtml(link.emoji)}</div>
        <div class="link-name">${escapeHtml(link.name)}</div>
        <div class="link-url-text">${escapeHtml(link.url)}</div>
      </a>
    `).join("")}

    <button class="add-link-card" id="inlineAddLinkBtn" type="button">
      <div class="add-plus">+</div>
      <div>${state.lang === "ar" ? "إضافة رابط" : "Add Link"}</div>
    </button>
  `;

  $("inlineAddLinkBtn").addEventListener("click", () => openLinkModal());
}

function switchPanel(panelName) {
  document.querySelectorAll(".nav-btn").forEach((btn) => {
    const active = btn.dataset.panel === panelName;
    btn.classList.toggle("active", active);
    if (active) btn.setAttribute("aria-current", "page");
    else btn.removeAttribute("aria-current");
  });

  document.querySelectorAll(".panel").forEach((panel) => {
    panel.classList.remove("active");
  });

  const target = $(`panel-${panelName}`);
  if (target) {
    target.classList.add("active");
    state.ui.activePanel = panelName;
    saveState();
  }

  closeSidebarMobile();
}

function updateTimerButtons() {
  const running = state.timer.running;
  $("timerStart").style.display = running ? "none" : "";
  $("timerPause").style.display = running ? "" : "none";
}

function updateTimerDisplay() {
  const totalSeconds = (state.timer.mode === "work" ? state.timer.workDuration : state.timer.breakDuration) * 60;
  const currentSeconds = Math.max(0, Math.min(state.timer.secondsLeft, totalSeconds));
  const minutes = Math.floor(currentSeconds / 60);
  const seconds = currentSeconds % 60;

  setText("timerDisplay", `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`);
  setText("timerModeLabel", state.timer.mode === "work" ? t("workTime") : t("breakTime"));

  $("workTab").classList.toggle("active", state.timer.mode === "work");
  $("breakTab").classList.toggle("active", state.timer.mode === "break");
  $("workTab").setAttribute("aria-selected", String(state.timer.mode === "work"));
  $("breakTab").setAttribute("aria-selected", String(state.timer.mode === "break"));

  const progress = totalSeconds ? 1 - currentSeconds / totalSeconds : 0;
  const offset = 678.6 * progress;
  $("ringProgress").style.strokeDashoffset = `${offset}`;

  updateTimerButtons();
}

function stopTimerInterval() {
  if (timerInterval) {
    clearInterval(timerInterval);
    timerInterval = null;
  }
}

function completeTimerCycle() {
  stopTimerInterval();

  if (state.timer.mode === "work") {
    ensureDailyResets();
    state.timer.sessionsToday += 1;
    state.timer.lastSessionDate = getTodayISO();
    markActiveToday();
    addXP(20, t("timerSessionXp"));
    showToast(t("timerWorkDone"), "success");
    state.timer.mode = "break";
  } else {
    showToast(t("timerBreakDone"));
    state.timer.mode = "work";
  }

  state.timer.running = false;
  state.timer.endAt = null;
  state.timer.secondsLeft = (state.timer.mode === "work" ? state.timer.workDuration : state.timer.breakDuration) * 60;

  saveState();
  updateTimerDisplay();
  updateStatsUI();
  renderDashboard();
}

function syncTimerWithClock() {
  if (!state.timer.running || !state.timer.endAt) return;

  const remaining = Math.max(0, Math.ceil((state.timer.endAt - Date.now()) / 1000));

  if (remaining <= 0) {
    state.timer.secondsLeft = 0;
    updateTimerDisplay();
    completeTimerCycle();
    return;
  }

  if (remaining !== state.timer.secondsLeft) {
    state.timer.secondsLeft = remaining;
    updateTimerDisplay();
    saveState();
  }
}

function startTimerInterval() {
  stopTimerInterval();
  timerInterval = setInterval(syncTimerWithClock, 500);
}

function startTimer() {
  if (state.timer.running) return;

  if (state.timer.secondsLeft <= 0) {
    state.timer.secondsLeft = (state.timer.mode === "work" ? state.timer.workDuration : state.timer.breakDuration) * 60;
  }

  state.timer.running = true;
  state.timer.endAt = Date.now() + state.timer.secondsLeft * 1000;
  saveState();
  updateTimerDisplay();
  startTimerInterval();
}

function pauseTimer() {
  if (!state.timer.running) return;

  syncTimerWithClock();
  state.timer.running = false;
  state.timer.endAt = null;
  stopTimerInterval();
  saveState();
  updateTimerDisplay();
}

function resetTimer() {
  stopTimerInterval();
  state.timer.running = false;
  state.timer.endAt = null;
  state.timer.secondsLeft = (state.timer.mode === "work" ? state.timer.workDuration : state.timer.breakDuration) * 60;
  saveState();
  updateTimerDisplay();
}

function setTimerMode(mode) {
  state.timer.mode = mode;
  resetTimer();
}

function updateTimerDurations() {
  state.timer.workDuration = Number($("workDuration").value);
  state.timer.breakDuration = Number($("breakDuration").value);
  resetTimer();
}

function openSidebarMobile() {
  $("sidebar").classList.add("open");
  $("sidebarOverlay").classList.add("open");
  $("hamburger").classList.add("open");
  $("hamburger").setAttribute("aria-expanded", "true");
}

function closeSidebarMobile() {
  $("sidebar").classList.remove("open");
  $("sidebarOverlay").classList.remove("open");
  $("hamburger").classList.remove("open");
  $("hamburger").setAttribute("aria-expanded", "false");
}

function initParticles() {
  const canvas = $("bgCanvas");
  const ctx = canvas.getContext("2d");
  let particles = [];

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const count = window.innerWidth < 768 ? 30 : 52;
    particles = Array.from({ length: count }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 2 + 0.7,
      vx: (Math.random() - 0.5) * 0.22,
      vy: (Math.random() - 0.5) * 0.22,
      alpha: Math.random() * 0.45 + 0.15
    }));
  }

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    particles.forEach((p) => {
      p.x += p.vx;
      p.y += p.vy;

      if (p.x < 0) p.x = canvas.width;
      if (p.x > canvas.width) p.x = 0;
      if (p.y < 0) p.y = canvas.height;
      if (p.y > canvas.height) p.y = 0;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = state.theme === "dark"
        ? `rgba(140, 160, 255, ${p.alpha})`
        : `rgba(90, 110, 180, ${p.alpha * 0.7})`;
      ctx.fill();
    });

    requestAnimationFrame(draw);
  }

  resizeCanvas();
  draw();
  window.addEventListener("resize", resizeCanvas);
}

function bindEvents() {
  $("startBtn").addEventListener("click", startLogin);
  $("loginName").addEventListener("keydown", (e) => {
    if (e.key === "Enter") startLogin();
  });
  $("loginSemester").addEventListener("keydown", (e) => {
    if (e.key === "Enter") startLogin();
  });

  $("themeToggle").addEventListener("click", toggleTheme);
  $("loginThemeToggle").addEventListener("click", toggleTheme);

  $("langToggle").addEventListener("click", toggleLanguage);
  $("loginLangToggle").addEventListener("click", toggleLanguage);

  $("logoutBtn").addEventListener("click", logout);

  document.querySelectorAll(".nav-btn").forEach((btn) => {
    btn.addEventListener("click", () => switchPanel(btn.dataset.panel));
  });

  document.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.ui.taskFilter = btn.dataset.filter;
      saveState();
      updateTaskFilterButtons();
      renderTasks();
    });
  });

  $("addTaskBtn").addEventListener("click", addTask);
  $("taskInput").addEventListener("keydown", (e) => {
    if (e.key === "Enter") addTask();
  });

  $("addEventBtn").addEventListener("click", () => openEventModal(getTodayDayKey()));
  $("saveEvent").addEventListener("click", saveEvent);
  $("cancelEvent").addEventListener("click", closeModal);

  $("addLinkBtn").addEventListener("click", () => openLinkModal());
  $("saveLink").addEventListener("click", saveLink);
  $("cancelLink").addEventListener("click", closeModal);

  $("modalOverlay").addEventListener("click", (e) => {
    if (e.target === $("modalOverlay")) closeModal();
  });

  $("workTab").addEventListener("click", () => setTimerMode("work"));
  $("breakTab").addEventListener("click", () => setTimerMode("break"));
  $("timerStart").addEventListener("click", startTimer);
  $("timerPause").addEventListener("click", pauseTimer);
  $("timerReset").addEventListener("click", resetTimer);
  $("workDuration").addEventListener("change", updateTimerDurations);
  $("breakDuration").addEventListener("change", updateTimerDurations);

  $("hamburger").addEventListener("click", openSidebarMobile);
  $("sidebarClose").addEventListener("click", closeSidebarMobile);
  $("sidebarOverlay").addEventListener("click", closeSidebarMobile);

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      saveState();
    } else if (state.timer.running) {
      syncTimerWithClock();
      startTimerInterval();
    }
  });
}

function initTimerState() {
  $("workDuration").value = state.timer.workDuration;
  $("breakDuration").value = state.timer.breakDuration;

  if (state.timer.running && state.timer.endAt) {
    syncTimerWithClock();
    if (state.timer.running) {
      startTimerInterval();
    }
  } else {
    state.timer.running = false;
    state.timer.endAt = null;
  }

  updateTimerDisplay();
}

function init() {
  ensureDailyResets();

  if (state.user.loggedIn) {
    markActiveToday();
  }

  applyTheme();
  applyLanguage();
  updateGreeting();
  updateAppVisibility();
  updateStatsUI();
  renderTasks();
  renderDashboard();
  renderSchedule();
  renderLinks();
  initTimerState();
  bindEvents();
  initParticles();

  switchPanel(state.ui.activePanel || "dashboard");
  saveState();
}

document.addEventListener("DOMContentLoaded", init);
