"use strict";

const STORAGE_KEY = "infrastructure-meetings-v3";
const LEGACY_STORAGE_KEY = "infrastructure-meetings-v2";
const THEME_KEY = "infrastructure-meetings-theme";
const AUTH_KEY = "infrastructure-meetings-auth";
const DEFAULT_CREDENTIALS = {
  admin: {
    username: "admin",
    password: "Admin@2026"
  },
  user: {
    username: "user",
    password: "User@2026"
  }
};

const ICONS = {
  dashboard: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/></svg>',
  calendar: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/><path d="M8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01"/></svg>',
  today: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
  week: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 4h16v16H4zM4 9h16M9 4v16M15 4v16"/></svg>',
  gantt: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 5h16M4 19h16"/><rect x="5" y="8" width="9" height="3" rx="1"/><rect x="10" y="13" width="9" height="3" rx="1"/></svg>',
  meetings: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
  actions: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>',
  reports: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 19V9M10 19V5M16 19v-7M22 19V3"/></svg>',
  templates: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h8M8 9h2"/></svg>',
  plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 5v14M5 12h14"/></svg>',
  moon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>',
  sun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.42 1.42M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.42-1.42M17.66 6.34l1.41-1.41"/></svg>',
  menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 6h16M4 12h16M4 18h16"/></svg>',
  close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6L6 18M6 6l12 12"/></svg>',
  chevron: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 18l6-6-6-6"/></svg>',
  filter: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 5h16M7 12h10M10 19h4"/></svg>',
  download: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 3v12M7 10l5 5 5-5"/><path d="M5 21h14"/></svg>',
  upload: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 16V4M7 9l5-5 5 5"/><path d="M5 21h14"/></svg>',
  save: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M5 3h12l2 2v16H5z"/><path d="M8 3v6h8V3M8 21v-7h8v7"/></svg>',
  print: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M6 9V2h12v7M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/></svg>',
  edit: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L8 18l-4 1 1-4z"/></svg>',
  trash: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 6h18M8 6V4h8v2M19 6l-1 15H6L5 6M10 11v6M14 11v6"/></svg>',
  eye: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>',
  search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg>',
  alert: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M10.3 2.9L1.8 17a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 2.9a2 2 0 0 0-3.4 0z"/><path d="M12 9v4M12 17h.01"/></svg>',
  file: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/></svg>',
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 6L9 17l-5-5"/></svg>',
  empty: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M3 6h18M6 6V4h12v2M5 6l1 15h12l1-15"/><path d="M9 11h6M9 15h6"/></svg>'
};

const AGENCIES = [
  "وكالة البنية التحتية",
  "مكتب نائب الأمين",
  "وكالة الطرق",
  "وكالة الحدائق والأنسنة",
  "وكالة الدراسات والتصاميم",
  "وكالة الشؤون الفنية",
  "مركز العمليات البلدية",
  "تنسيق المشروعات",
  "المخططات الخاصة",
  "PMU - إدارة مشاريع البنية التحتية",
  "الجهات الخدمية والخارجية"
];

const TYPES = {
  "استراتيجي": { color: "#7656a8", label: "استراتيجي" },
  "تشغيلي": { color: "#0d8a64", label: "تشغيلي" },
  "PMU": { color: "#3479b8", label: "مشاريع PMU" },
  "فني": { color: "#b38a38", label: "فني" },
  "تنسيقي": { color: "#d7782b", label: "تنسيقي" },
  "خارجي": { color: "#626f78", label: "خارجي" }
};

const STATUSES = ["مجدول", "مؤكد", "مسودة", "مكتمل", "متأخر", "ملغي"];
const PRIORITIES = ["عاجل جدًا", "عالٍ", "متوسط", "منخفض"];
const TASK_STATUSES = ["لم يبدأ", "قيد التنفيذ", "تسليم جزئي", "متأخر", "مكتمل"];
const DAYS = ["الأحد", "الاثنين", "الثلاثاء", "الأربعاء", "الخميس"];

const PRIORITY_CRITERIA = [
  { id: "leadership", label: "مرتبط بقرار قيادي", points: 20 },
  { id: "risk", label: "مخاطر عالية الأثر", points: 15 },
  { id: "delayedProject", label: "مشروع متعثر أو متأخر", points: 15 },
  { id: "criticalReport", label: "بلاغ حرج", points: 15 },
  { id: "safety", label: "سلامة أو جودة", points: 10 },
  { id: "strategic", label: "مستهدف استراتيجي", points: 10 },
  { id: "escalation", label: "إجراء يحتاج تصعيدًا", points: 10 },
  { id: "external", label: "جهة خارجية أو خدمية", points: 5 }
];

const NAV_ITEMS = [
  { id: "dashboard", label: "لوحة المتابعة", icon: "dashboard" },
  { id: "calendar", label: "التقويم", icon: "calendar" },
  { id: "today", label: "اجتماعات اليوم", icon: "today", count: true },
  { id: "weekly", label: "الجدول الأسبوعي", icon: "week" },
  { id: "gantt", label: "مخطط Gantt", icon: "gantt" },
  { id: "meetings", label: "إدارة الاجتماعات", icon: "meetings" },
  { id: "actions", label: "القرارات والإجراءات", icon: "actions", count: true },
  { id: "reports", label: "مؤشرات الأداء", icon: "reports" },
  { id: "templates", label: "النماذج التشغيلية", icon: "templates" }
];

const PAGE_TITLES = {
  dashboard: "لوحة المتابعة التنفيذية",
  calendar: "تقويم الاجتماعات",
  today: "اجتماعات اليوم",
  weekly: "الجدول الأسبوعي",
  gantt: "مخطط الاجتماعات الزمني",
  meetings: "إدارة الاجتماعات",
  actions: "القرارات والإجراءات",
  reports: "مؤشرات الأداء",
  templates: "النماذج التشغيلية"
};

const state = {
  activeView: "dashboard",
  calendarDate: new Date(),
  calendarMode: "month",
  meetingSearch: "",
  filters: {
    agency: "all",
    type: "all",
    priority: "all",
    status: "all"
  },
  actionFilters: {
    date: "",
    status: "all",
    agency: "all",
    meeting: "all",
    owner: "all",
    escalation: "all"
  },
  meetings: [],
  actions: [],
  pendingExcelImport: null,
  hasUnsavedChanges: false,
  lastSavedAt: null
};

const $ = (selector, scope = document) => scope.querySelector(selector);
const $$ = (selector, scope = document) => Array.from(scope.querySelectorAll(selector));

function localDateKey(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function parseDate(value) {
  const [year, month, day] = value.split("-").map(Number);
  return new Date(year, month - 1, day);
}

function addDays(date, days) {
  const result = new Date(date);
  result.setDate(result.getDate() + days);
  return result;
}

function startOfWeek(date) {
  const result = new Date(date);
  result.setHours(0, 0, 0, 0);
  result.setDate(result.getDate() - result.getDay());
  return result;
}

function formatDate(date, options = {}) {
  return new Intl.DateTimeFormat("ar-SA-u-ca-gregory", {
    day: "numeric",
    month: "long",
    year: "numeric",
    ...options
  }).format(date);
}

function formatShortDate(value) {
  return new Intl.DateTimeFormat("ar-SA-u-ca-gregory", {
    day: "numeric",
    month: "short"
  }).format(parseDate(value));
}

function formatWeekday(value) {
  return new Intl.DateTimeFormat("ar-SA-u-ca-gregory", { weekday: "long" }).format(parseDate(value));
}

function escapeHtml(value = "") {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function timeToMinutes(time) {
  const [hours, minutes] = time.split(":").map(Number);
  return hours * 60 + minutes;
}

function durationText(meeting) {
  const duration = Math.max(0, timeToMinutes(meeting.end) - timeToMinutes(meeting.start));
  if (duration < 60) return `${duration} دقيقة`;
  if (duration === 60) return "ساعة";
  const hours = Math.floor(duration / 60);
  const minutes = duration % 60;
  return minutes ? `${hours} س و${minutes} د` : `${hours} ساعة`;
}

function priorityFromScore(score) {
  if (score >= 80) return "عاجل جدًا";
  if (score >= 60) return "عالٍ";
  if (score >= 35) return "متوسط";
  return "منخفض";
}

function priorityClass(priority) {
  return {
    "عاجل جدًا": "urgent",
    "عالٍ": "high",
    "متوسط": "medium",
    "منخفض": "low"
  }[priority] || "low";
}

function statusClass(status) {
  return {
    "مؤكد": "confirmed",
    "مجدول": "scheduled",
    "مسودة": "draft",
    "مكتمل": "completed",
    "متأخر": "delayed",
    "ملغي": "cancelled"
  }[status] || "draft";
}

function taskStatusClass(status) {
  return {
    "مكتمل": "completed",
    "متأخر": "delayed",
    "قيد التنفيذ": "scheduled",
    "تسليم جزئي": "confirmed",
    "لم يبدأ": "draft"
  }[status] || "draft";
}

function actionBelongsToMeeting(action, meetingId) {
  return action.meetingId === meetingId ||
    action.originMeetingId === meetingId ||
    (action.meetingHistory || []).includes(meetingId);
}

function relatedActionsForMeeting(meetingId) {
  return state.actions.filter((action) => actionBelongsToMeeting(action, Number(meetingId)));
}

function typeColor(type) {
  return TYPES[type]?.color || "#0d8a64";
}

function getWeekDates(reference = new Date()) {
  const start = startOfWeek(reference);
  return DAYS.map((day, index) => ({
    day,
    date: addDays(start, index),
    key: localDateKey(addDays(start, index))
  }));
}

function makeMeeting(id, title, type, agency, dayOffset, start, options = {}) {
  const date = addDays(startOfWeek(new Date()), dayOffset);
  const score = options.score ?? 35;
  return {
    id,
    number: `M-${String(id).padStart(3, "0")}`,
    title,
    type,
    agency,
    participatingAgency: options.participatingAgency || "",
    attendees: options.attendees || ["نائب الأمين", "الوكيل المختص"],
    date: localDateKey(date),
    start,
    end: options.end || addHour(start),
    mode: options.mode || "حضوري",
    location: options.location || "قاعة الاجتماعات التنفيذية",
    objective: options.objective || "متابعة الأداء واتخاذ القرارات المطلوبة.",
    agenda: options.agenda || ["مراجعة مؤشرات الأداء", "مناقشة التحديات والمعوقات", "تحديد القرارات والإجراءات"],
    preData: options.preData || ["تقرير الأداء المحدث", "قائمة المخاطر والمعوقات"],
    outputs: options.outputs || "قرارات واضحة وخطة إجراءات محددة المسؤوليات.",
    decisions: options.decisions || [],
    status: options.status || "مؤكد",
    score,
    priority: priorityFromScore(score),
    criteria: options.criteria || [],
    notes: options.notes || ""
  };
}

function addHour(time) {
  const minutes = timeToMinutes(time) + 60;
  return `${String(Math.floor(minutes / 60)).padStart(2, "0")}:${String(minutes % 60).padStart(2, "0")}`;
}

function seedData() {
  const meetings = [
    makeMeeting(1, "مراجعة مستهدفات البنية التحتية الشهرية", "استراتيجي", "وكالة البنية التحتية", 0, "10:00", {
      score: 85,
      criteria: ["leadership", "risk", "strategic", "escalation", "external", "safety"],
      attendees: ["نائب الأمين", "وكيل الأمين", "الوكلاء المساعدون", "PMU", "مركز العمليات"],
      objective: "مراجعة المستهدفات الاستراتيجية واعتماد أولويات الشهر وخطة المعالجة.",
      agenda: ["مؤشرات الأداء الاستراتيجية", "حالة المشاريع الكبرى", "المخاطر عالية الأثر", "القرارات المطلوبة"],
      outputs: "اعتماد خطة الشهر والقرارات القيادية المطلوبة."
    }),
    makeMeeting(2, "التشغيل اليومي والبلاغات الحرجة", "تشغيلي", "مركز العمليات البلدية", 0, "08:30", {
      score: 75,
      criteria: ["criticalReport", "risk", "safety", "escalation", "delayedProject", "strategic"],
      attendees: ["مركز العمليات", "الوكلاء المساعدون", "ممثلو الإدارات"],
      objective: "متابعة البلاغات الحرجة والمواقع الهامة وتوجيه الفرق الميدانية.",
      agenda: ["بلاغات 940", "المواقع الحرجة", "خطة فرق العمل", "ملاحظات السلامة"],
      mode: "هجين"
    }),
    makeMeeting(3, "الموقف العام لتنفيذ المشاريع", "PMU", "PMU - إدارة مشاريع البنية التحتية", 0, "09:00", {
      end: "10:00",
      score: 80,
      criteria: ["leadership", "risk", "delayedProject", "strategic", "escalation", "safety"],
      attendees: ["مدير PMU", "مديرو الإدارات", "الوكلاء"],
      objective: "متابعة تقدم المشاريع المتأخرة والمتعثرة وتحديث خطط المعالجة.",
      agenda: ["مؤشر الصرف والأداء", "المشاريع المتأخرة والمتعثرة", "المخاطر والمعوقات", "الدعم المطلوب"],
      mode: "عن بُعد",
      location: "Microsoft Teams"
    }),
    makeMeeting(4, "معالجة تعارضات المشاريع والموافقات", "تنسيقي", "تنسيق المشروعات", 0, "12:00", {
      score: 55,
      criteria: ["delayedProject", "external", "escalation", "risk", "strategic"],
      attendees: ["تنسيق المشروعات", "الجهات الخدمية"],
      objective: "معالجة تعارضات المشاريع وتسريع الموافقات والتصاريح.",
      agenda: ["خطة الحفريات", "التعارضات", "الموافقات العالقة", "الجدول الأسبوعي"]
    }),
    makeMeeting(5, "متابعة مشاريع الطرق والسلامة المرورية", "تشغيلي", "وكالة الطرق", 1, "09:00", {
      score: 65,
      criteria: ["delayedProject", "safety", "risk", "strategic", "escalation", "external"],
      attendees: ["الوكيل المساعد للطرق", "مدير إدارة الطرق", "مدير السلامة المرورية"],
      agenda: ["المشاريع الكبرى", "المواقع الهامة", "مؤشرات الأداء", "التحديات والدعم المطلوب"]
    }),
    makeMeeting(6, "شبكات تصريف مياه الأمطار والجاهزية الموسمية", "فني", "وكالة الطرق", 1, "11:00", {
      score: 70,
      criteria: ["risk", "safety", "strategic", "criticalReport", "escalation", "external"],
      attendees: ["إدارة تصريف مياه الأمطار", "مركز العمليات", "السلامة"],
      objective: "قياس جاهزية الشبكات وخطط الاستجابة لموسم الأمطار.",
      agenda: ["المواقع الحرجة", "جاهزية الفرق والمعدات", "مؤشرات التصريف", "خطة الطوارئ"]
    }),
    makeMeeting(7, "خطط الحدائق وأنسنة الطرق والأحياء", "تشغيلي", "وكالة الحدائق والأنسنة", 2, "09:00", {
      score: 40,
      criteria: ["strategic", "delayedProject", "risk"],
      attendees: ["الوكيل المساعد للحدائق", "مديرو الإدارات التابعة"],
      agenda: ["المشاريع الكبرى", "المستهدفات الشهرية", "المواقع الهامة", "المبادرات والمقترحات"]
    }),
    makeMeeting(8, "الأودية والتأهيل البيئي", "فني", "وكالة الحدائق والأنسنة", 2, "10:00", {
      score: 55,
      criteria: ["risk", "safety", "strategic", "delayedProject", "external"],
      attendees: ["إدارة الأودية", "التأهيل البيئي", "مركز العمليات"]
    }),
    makeMeeting(9, "مراجعة العقود والمنافسات", "PMU", "وكالة الشؤون الفنية", 3, "09:00", {
      score: 60,
      criteria: ["delayedProject", "risk", "escalation", "leadership"],
      attendees: ["الشؤون الفنية", "PMU", "إدارة العقود"],
      agenda: ["موقف طرح المنافسات", "التأخيرات", "أوامر التغيير", "المطالبات"]
    }),
    makeMeeting(10, "الصحة والسلامة المهنية في المواقع", "فني", "وكالة الشؤون الفنية", 3, "10:00", {
      score: 72,
      criteria: ["safety", "risk", "criticalReport", "leadership", "escalation", "external"],
      attendees: ["مدير الصحة والسلامة", "مديرو المشاريع", "الجودة"],
      agenda: ["ملاحظات السلامة", "الحوادث", "الإغلاقات الحرجة", "الإجراءات التصحيحية"]
    }),
    makeMeeting(11, "اعتماد التصاميم التفصيلية للمشاريع", "فني", "وكالة الدراسات والتصاميم", 3, "11:00", {
      score: 45,
      criteria: ["safety", "strategic", "delayedProject", "external"],
      attendees: ["الدراسات والتصاميم", "الجودة", "التخطيط"],
      agenda: ["التصاميم التفصيلية", "ملاحظات الجودة", "إجراءات الاعتماد"]
    }),
    makeMeeting(12, "المخططات الخاصة وآليات العمل", "تشغيلي", "المخططات الخاصة", 4, "09:00", {
      score: 35,
      criteria: ["strategic", "external", "escalation", "risk"],
      attendees: ["إدارة المخططات الخاصة", "التخطيط"],
      agenda: ["مواقع المخططات", "آليات العمل", "مؤشرات الأداء", "المواقع الحرجة"]
    }),
    makeMeeting(13, "التحول الرقمي وجودة البيانات", "استراتيجي", "وكالة البنية التحتية", 4, "10:00", {
      score: 62,
      criteria: ["leadership", "strategic", "risk", "external", "escalation", "safety"],
      attendees: ["نائب الأمين", "التحول الرقمي", "ملاك الأنظمة"],
      agenda: ["تبني الأنظمة", "تكامل مركز التحكم", "جودة البيانات", "الأتمتة"],
      mode: "هجين"
    }),
    makeMeeting(14, "تنسيق المبادرات مع الجهات الخدمية", "خارجي", "الجهات الخدمية والخارجية", 4, "11:00", {
      score: 50,
      criteria: ["external", "strategic", "risk", "escalation", "delayedProject"],
      attendees: ["الجهات الخدمية", "تنسيق المشروعات", "PMU"],
      agenda: ["مستجدات المشاريع المشتركة", "التعارضات", "التنسيق التنفيذي", "التوصيات المشتركة"],
      location: "مقر الجهة الخدمية"
    })
  ];

  const actions = [
    { id: "A-001", meetingId: 2, title: "إغلاق البلاغات الحرجة المفتوحة", owner: "مركز العمليات البلدية", due: localDateKey(addDays(new Date(), 1)), status: "قيد التنفيذ", priority: "عاجل جدًا" },
    { id: "A-002", meetingId: 3, title: "رفع خطة معالجة المشاريع المتعثرة", owner: "PMU - إدارة مشاريع البنية التحتية", due: localDateKey(addDays(new Date(), 2)), status: "قيد التنفيذ", priority: "عالٍ" },
    { id: "A-003", meetingId: 4, title: "حصر الموافقات العالقة مع الجهات الخدمية", owner: "تنسيق المشروعات", due: localDateKey(addDays(new Date(), 4)), status: "لم يبدأ", priority: "متوسط" },
    { id: "A-004", meetingId: 6, title: "تحديث خطة جاهزية موسم الأمطار", owner: "وكالة الطرق", due: localDateKey(addDays(new Date(), -1)), status: "متأخر", priority: "عالٍ" },
    { id: "A-005", meetingId: 10, title: "إغلاق ملاحظات السلامة الحرجة", owner: "وكالة الشؤون الفنية", due: localDateKey(addDays(new Date(), 3)), status: "قيد التنفيذ", priority: "عاجل جدًا" },
    { id: "A-006", meetingId: 13, title: "اعتماد قاموس البيانات الموحد", owner: "وكالة البنية التحتية", due: localDateKey(addDays(new Date(), 7)), status: "مكتمل", priority: "متوسط" }
  ];

  return { meetings, actions };
}

function loadData() {
  let saved = null;
  try {
    saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || localStorage.getItem(LEGACY_STORAGE_KEY));
  } catch (error) {
    console.warn("تعذر قراءة البيانات المحلية", error);
  }

  const base = saved?.meetings?.length && saved?.actions ? saved : seedData();
  const imported = window.IMPORTED_MEETING_DATA || { meetings: [], actions: [] };
  const existingMeetingKeys = new Set(base.meetings.map((meeting) => meeting.sourceKey).filter(Boolean));
  const existingMeetingIds = new Set(base.meetings.map((meeting) => meeting.id));
  const importedMeetings = imported.meetings.filter((meeting) =>
    !existingMeetingKeys.has(meeting.sourceKey) && !existingMeetingIds.has(meeting.id)
  );
  const existingActionIds = new Set(base.actions.map((action) => action.id));
  const importedActions = imported.actions.filter((action) => !existingActionIds.has(action.id));

  state.meetings = [...base.meetings, ...importedMeetings].map(normalizeMeeting);
  state.actions = [...base.actions, ...importedActions].map(normalizeAction);
  state.lastSavedAt = saved?.savedAt || new Date().toISOString();
  state.hasUnsavedChanges = false;
  persistData(false);
}

function normalizeMeeting(meeting) {
  return {
    carriedActionIds: [],
    source: "local",
    isHistorical: false,
    minutesAvailable: false,
    attendees: [],
    agenda: [],
    preData: [],
    decisions: [],
    ...meeting
  };
}

function normalizeAction(action) {
  const due = /^\d{4}-\d{2}-\d{2}$/.test(String(action.due || "")) ? action.due : localDateKey(new Date());
  return {
    originMeetingId: action.meetingId,
    meetingHistory: [],
    carriedFromMeetingId: null,
    carriedCount: 0,
    feedback: "",
    escalation: "",
    source: "local",
    ...action,
    due
  };
}

function normalizeImportText(value) {
  return String(value ?? "").trim().replace(/\s+/g, " ");
}

function normalizeLookupKey(value) {
  return normalizeImportText(value)
    .normalize("NFKD")
    .replace(/[\u064B-\u065F\u0670\u0640]/g, "")
    .replace(/[أإآ]/g, "ا")
    .replace(/ى/g, "ي")
    .replace(/ة/g, "ه")
    .replace(/ؤ/g, "و")
    .replace(/ئ/g, "ي")
    .replace(/[^\p{L}\p{N}]+/gu, "");
}

function normalizeExcelDate(value, fallback = "") {
  if (typeof value === "number" && value > 1000) {
    return new Date(Date.UTC(1899, 11, 30) + Math.floor(value) * 86400000).toISOString().slice(0, 10);
  }
  const text = normalizeImportText(value)
    .replace(/[٠-٩]/g, (digit) => String("٠١٢٣٤٥٦٧٨٩".indexOf(digit)));
  if (/^\d{4}-\d{2}-\d{2}$/.test(text)) return text;
  const isoMatch = text.match(/^(\d{4})[/-](\d{1,2})[/-](\d{1,2})/);
  if (isoMatch) {
    return `${isoMatch[1]}-${String(isoMatch[2]).padStart(2, "0")}-${String(isoMatch[3]).padStart(2, "0")}`;
  }
  const localMatch = text.match(/^(\d{1,2})[/-](\d{1,2})[/-](\d{4})/);
  if (localMatch) {
    const year = Number(localMatch[3]);
    const month = Math.min(12, Math.max(1, Number(localMatch[2])));
    const day = Math.min(new Date(year, month, 0).getDate(), Math.max(1, Number(localMatch[1])));
    return `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
  }
  return fallback;
}

function normalizeImportedTaskStatus(value) {
  const key = normalizeLookupKey(value);
  if (key.includes("تمالانتهاء") || key.includes("مكتمل") || key.includes("منجز")) return "مكتمل";
  if (key.includes("متاخر")) return "متأخر";
  if (key.includes("تسليمجزيي") || key.includes("جزيي")) return "تسليم جزئي";
  if (key.includes("جاريالعمل") || key.includes("قيدالتنفيذ")) return "قيد التنفيذ";
  return "لم يبدأ";
}

function normalizeImportedAgency(value) {
  const source = normalizeImportText(value);
  const key = normalizeLookupKey(source);
  const agencyMap = new Map([
    ["تنسيقالمشروعات", "تنسيق المشروعات"],
    ["الدرساتوالتصاميم", "وكالة الدراسات والتصاميم"],
    ["الدراساتوالتصاميم", "وكالة الدراسات والتصاميم"],
    ["الشوونالفنيه", "وكالة الشؤون الفنية"],
    ["مركزمتابعهالعملياتالبلديه", "مركز العمليات البلدية"],
    ["مركزالعملياتالبلديه", "مركز العمليات البلدية"],
    ["شبكاتتصريفمياهالامطار", "وكالة الطرق"],
    ["الحدايق", "وكالة الحدائق والأنسنة"],
    ["الطرق", "وكالة الطرق"],
    ["المخططاتالخاصه", "المخططات الخاصة"]
  ]);
  return agencyMap.get(key) || source || "وكالة البنية التحتية";
}

function inferImportedMeetingType(agency, title) {
  const key = normalizeLookupKey(`${agency} ${title}`);
  if (key.includes("تنسيق")) return "تنسيقي";
  if (["دراسات", "تصاميم", "فنيه", "امطار", "مخططات"].some((word) => key.includes(word))) return "فني";
  return "تشغيلي";
}

function zipUint16(view, offset) {
  return view.getUint16(offset, true);
}

function zipUint32(view, offset) {
  return view.getUint32(offset, true);
}

async function unzipXlsxEntries(file) {
  const bytes = new Uint8Array(await file.arrayBuffer());
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  let endOffset = -1;
  for (let offset = bytes.length - 22; offset >= Math.max(0, bytes.length - 65557); offset -= 1) {
    if (zipUint32(view, offset) === 0x06054b50) {
      endOffset = offset;
      break;
    }
  }
  if (endOffset < 0) throw new Error("الملف لا يحتوي على بنية XLSX صالحة.");

  const entryCount = zipUint16(view, endOffset + 10);
  let centralOffset = zipUint32(view, endOffset + 16);
  const decoder = new TextDecoder("utf-8");
  const entries = new Map();

  for (let index = 0; index < entryCount; index += 1) {
    if (zipUint32(view, centralOffset) !== 0x02014b50) throw new Error("تعذر قراءة فهرس ملف Excel.");
    const compression = zipUint16(view, centralOffset + 10);
    const compressedSize = zipUint32(view, centralOffset + 20);
    const nameLength = zipUint16(view, centralOffset + 28);
    const extraLength = zipUint16(view, centralOffset + 30);
    const commentLength = zipUint16(view, centralOffset + 32);
    const localOffset = zipUint32(view, centralOffset + 42);
    const name = decoder.decode(bytes.slice(centralOffset + 46, centralOffset + 46 + nameLength)).replaceAll("\\", "/");
    const localNameLength = zipUint16(view, localOffset + 26);
    const localExtraLength = zipUint16(view, localOffset + 28);
    const dataOffset = localOffset + 30 + localNameLength + localExtraLength;
    const compressed = bytes.slice(dataOffset, dataOffset + compressedSize);
    let content;
    if (compression === 0) {
      content = compressed;
    } else if (compression === 8) {
      if (typeof DecompressionStream === "undefined") {
        throw new Error("المتصفح الحالي لا يدعم فك ضغط ملفات XLSX.");
      }
      const stream = new Blob([compressed]).stream().pipeThrough(new DecompressionStream("deflate-raw"));
      content = new Uint8Array(await new Response(stream).arrayBuffer());
    } else {
      throw new Error(`نوع ضغط غير مدعوم داخل ملف Excel: ${compression}`);
    }
    entries.set(name, content);
    centralOffset += 46 + nameLength + extraLength + commentLength;
  }
  return entries;
}

function parseXmlEntry(entries, path) {
  const bytes = entries.get(path);
  if (!bytes) return null;
  const xml = new TextDecoder("utf-8").decode(bytes);
  const documentNode = new DOMParser().parseFromString(xml, "application/xml");
  if (documentNode.querySelector("parsererror")) throw new Error(`تعذر قراءة ${path} داخل ملف Excel.`);
  return documentNode;
}

function xmlNodes(documentNode, localName) {
  return Array.from(documentNode?.getElementsByTagNameNS("*", localName) || []);
}

function resolveZipPath(basePath, targetPath) {
  if (targetPath.startsWith("/")) return targetPath.slice(1);
  const parts = `${basePath}/${targetPath}`.split("/");
  const output = [];
  parts.forEach((part) => {
    if (!part || part === ".") return;
    if (part === "..") output.pop();
    else output.push(part);
  });
  return output.join("/");
}

function excelColumnIndex(reference) {
  const letters = String(reference || "").match(/^[A-Z]+/i)?.[0]?.toUpperCase() || "A";
  return [...letters].reduce((value, letter) => value * 26 + letter.charCodeAt(0) - 64, 0) - 1;
}

function parseWorksheetRows(documentNode, sharedStrings) {
  return xmlNodes(documentNode, "row").map((rowNode, rowIndex) => {
    const values = [];
    xmlNodes(rowNode, "c").forEach((cellNode) => {
      const column = excelColumnIndex(cellNode.getAttribute("r"));
      const type = cellNode.getAttribute("t");
      const valueNode = xmlNodes(cellNode, "v")[0];
      let value = "";
      if (type === "inlineStr") {
        value = xmlNodes(cellNode, "t").map((node) => node.textContent || "").join("");
      } else if (type === "s") {
        value = sharedStrings[Number(valueNode?.textContent || 0)] || "";
      } else if (type === "str") {
        value = valueNode?.textContent || "";
      } else if (valueNode?.textContent !== undefined) {
        const raw = valueNode.textContent;
        value = raw !== "" && Number.isFinite(Number(raw)) ? Number(raw) : raw;
      }
      values[column] = value;
    });
    return {
      rowNumber: Number(rowNode.getAttribute("r") || rowIndex + 1),
      values
    };
  });
}

async function readActionsFromXlsx(file) {
  if (!file.name.toLowerCase().endsWith(".xlsx")) throw new Error("يرجى اختيار ملف بصيغة XLSX.");
  const entries = await unzipXlsxEntries(file);
  const sharedDocument = parseXmlEntry(entries, "xl/sharedStrings.xml");
  const sharedStrings = xmlNodes(sharedDocument, "si").map((item) =>
    xmlNodes(item, "t").map((node) => node.textContent || "").join("")
  );
  const workbookDocument = parseXmlEntry(entries, "xl/workbook.xml");
  const relationshipsDocument = parseXmlEntry(entries, "xl/_rels/workbook.xml.rels");
  const relationshipPaths = new Map(xmlNodes(relationshipsDocument, "Relationship").map((relationship) => [
    relationship.getAttribute("Id"),
    resolveZipPath("xl", relationship.getAttribute("Target") || "")
  ]));
  const worksheets = xmlNodes(workbookDocument, "sheet").map((sheet, index) => {
    const relationshipId = sheet.getAttribute("r:id") || sheet.getAttributeNS("http://schemas.openxmlformats.org/officeDocument/2006/relationships", "id");
    const path = relationshipPaths.get(relationshipId) || `xl/worksheets/sheet${index + 1}.xml`;
    return {
      name: sheet.getAttribute("name") || `ورقة ${index + 1}`,
      rows: parseWorksheetRows(parseXmlEntry(entries, path), sharedStrings)
    };
  });
  if (!worksheets.length) {
    const fallbackPaths = [...entries.keys()].filter((path) => /^xl\/worksheets\/sheet\d+\.xml$/i.test(path)).sort();
    fallbackPaths.forEach((path, index) => worksheets.push({
      name: `ورقة ${index + 1}`,
      rows: parseWorksheetRows(parseXmlEntry(entries, path), sharedStrings)
    }));
  }

  let selectedSheet = null;
  let headerIndex = -1;
  worksheets.some((worksheet) => worksheet.rows.some((row, index) => {
    const keys = row.values.map(normalizeLookupKey);
    const isHeader = keys.some((key) => key.includes("المهمه")) && keys.some((key) => key.includes("محضراجتماع"));
    if (isHeader) {
      selectedSheet = worksheet;
      headerIndex = index;
      return true;
    }
    return false;
  }));
  if (!selectedSheet) {
    selectedSheet = [...worksheets].sort((a, b) => b.rows.length - a.rows.length)[0];
    headerIndex = Math.max(0, selectedSheet?.rows.findIndex((row) => row.rowNumber === 4) ?? 0);
  }
  if (!selectedSheet?.rows.length) throw new Error("لم يتم العثور على بيانات قابلة للقراءة داخل الملف.");

  const headers = selectedSheet.rows[headerIndex]?.values.map(normalizeLookupKey) || [];
  const findColumn = (predicate, fallback) => {
    const index = headers.findIndex(predicate);
    return index >= 0 ? index : fallback;
  };
  const columns = {
    feedback: findColumn((key) => key.includes("الافاده"), 0),
    status: findColumn((key) => key === "الحاله", 1),
    escalation: findColumn((key) => key.includes("التصعيد"), 2),
    dueDate: findColumn((key) => key === "التاريخ", 3),
    owner: findColumn((key) => key.includes("المسوول"), 4),
    task: findColumn((key) => key.includes("المهمه"), 5),
    taskNumber: findColumn((key) => key === "م", 6),
    minutesTitle: findColumn((key) => key.includes("محضراجتماع"), 7),
    tasksCount: findColumn((key) => key.includes("عددالمهام"), 8),
    meetingDate: findColumn((key) => key.includes("تاريخالاجتماع"), 9),
    agency: findColumn((key) => key.includes("جههالاجتماع"), 10)
  };

  const context = { minutesTitle: "", meetingDate: "", agency: "", tasksCount: "" };
  const rows = [];
  selectedSheet.rows.slice(headerIndex + 1).forEach((row) => {
    const cell = (column) => row.values[column] ?? "";
    const meetingDate = normalizeExcelDate(cell(columns.meetingDate), context.meetingDate);
    const minutesTitle = normalizeImportText(cell(columns.minutesTitle)) || context.minutesTitle;
    const agency = normalizeImportText(cell(columns.agency)) || context.agency;
    const tasksCount = normalizeImportText(cell(columns.tasksCount)) || context.tasksCount;
    if (meetingDate) context.meetingDate = meetingDate;
    if (minutesTitle) context.minutesTitle = minutesTitle;
    if (agency) context.agency = agency;
    if (tasksCount) context.tasksCount = tasksCount;
    const task = normalizeImportText(cell(columns.task));
    if (!task) return;
    const statusValue = cell(columns.status) || cell(15);
    rows.push({
      sourceRow: row.rowNumber,
      feedback: normalizeImportText(cell(columns.feedback)),
      status: normalizeImportedTaskStatus(statusValue),
      escalation: normalizeImportText(cell(columns.escalation)),
      due: normalizeExcelDate(cell(columns.dueDate), meetingDate || localDateKey(new Date())),
      owner: normalizeImportText(cell(columns.owner)) || "غير محدد",
      task,
      taskNumber: normalizeImportText(cell(columns.taskNumber)),
      minutesTitle: minutesTitle || `محضر اجتماع مستورد ${row.rowNumber}`,
      tasksCount,
      meetingDate: meetingDate || localDateKey(new Date()),
      sourceAgency: agency,
      agency: normalizeImportedAgency(agency)
    });
  });
  if (!rows.length) throw new Error("لم يتم العثور على مهام تحت عمود «المهمة المسندة».");
  return { sheetName: selectedSheet.name, rows };
}

function findNextPeriodicMeeting(meetings, originMeeting, currentMeetingId = null) {
  const agencyKey = normalizeLookupKey(originMeeting.agency);
  const isEligible = (meeting) =>
    meeting.id !== originMeeting.id &&
    meeting.status !== "ملغي" &&
    normalizeLookupKey(meeting.agency) === agencyKey &&
    meeting.date > originMeeting.date &&
    !meeting.isHistorical;
  const current = meetings.find((meeting) => meeting.id === currentMeetingId);
  if (current && isEligible(current)) return current;
  return meetings.filter(isEligible).sort((a, b) =>
    `${a.date}T${a.start || "00:00"}`.localeCompare(`${b.date}T${b.start || "00:00"}`)
  )[0] || null;
}

function prepareActionsExcelImport(parsed, file) {
  const meetings = JSON.parse(JSON.stringify(state.meetings));
  const actions = JSON.parse(JSON.stringify(state.actions));
  const createdMeetingIds = new Set();
  const previewRows = [];
  let added = 0;
  let updated = 0;
  let linked = 0;
  let pending = 0;

  const meetingIdentity = (date, agency, title) =>
    `${date}|${normalizeLookupKey(agency)}|${normalizeLookupKey(title)}`;
  const meetingByIdentity = new Map(meetings.map((meeting) => [
    meetingIdentity(meeting.date, meeting.agency, meeting.title),
    meeting
  ]));
  const actionBySourceRow = new Map(actions
    .filter((action) => action.sourceRow)
    .map((action) => [String(action.sourceRow), action]));
  const matchedActionIds = new Set();

  parsed.rows.forEach((row, rowIndex) => {
    const title = row.minutesTitle || `محضر اجتماع مستورد ${rowIndex + 1}`;
    const identity = meetingIdentity(row.meetingDate, row.agency, title);
    let sourceMeeting = meetingByIdentity.get(identity);
    if (!sourceMeeting) {
      const nextMeetingId = Math.max(0, ...meetings.map((meeting) => Number(meeting.id) || 0)) + 1;
      sourceMeeting = normalizeMeeting({
        id: nextMeetingId,
        number: `XLS-UP-${String(nextMeetingId).padStart(3, "0")}`,
        sourceKey: `${row.meetingDate}|${row.sourceAgency}|${title}`,
        source: "excel-upload",
        isHistorical: row.meetingDate < localDateKey(new Date()),
        minutesAvailable: true,
        title,
        type: inferImportedMeetingType(row.agency, title),
        agency: row.agency,
        participatingAgency: "",
        attendees: [],
        date: row.meetingDate,
        start: "08:30",
        end: "09:30",
        mode: "حضوري",
        location: "محضر محدث من ملف Excel",
        objective: "متابعة القرارات والإجراءات الواردة في ملف التحديث.",
        agenda: ["مراجعة حالة المهام", "تحديث الإفادات", "ترحيل المهام غير المكتملة"],
        preData: ["ملف القرارات والإجراءات"],
        outputs: "تحديث حالة القرارات والإجراءات وربط المفتوح بالاجتماع الدوري التالي.",
        decisions: [],
        status: row.meetingDate < localDateKey(new Date()) ? "مكتمل" : "مجدول",
        score: 45,
        priority: "متوسط",
        criteria: ["escalation"],
        notes: `تم إنشاؤه من الملف ${file.name}.`,
        carriedActionIds: []
      });
      meetings.push(sourceMeeting);
      meetingByIdentity.set(identity, sourceMeeting);
      createdMeetingIds.add(sourceMeeting.id);
    }

    const taskKey = normalizeLookupKey(row.task);
    const ownerKey = normalizeLookupKey(row.owner);
    const matchesTask = (action) =>
      !matchedActionIds.has(action.id) &&
      normalizeLookupKey(action.title) === taskKey &&
      normalizeLookupKey(action.owner) === ownerKey;
    const exactMeetingAction = actions.find((action) => {
      if (!matchesTask(action)) return false;
      const origin = meetings.find((meeting) => meeting.id === action.originMeetingId);
      return origin &&
        origin.date === row.meetingDate &&
        normalizeLookupKey(origin.agency) === normalizeLookupKey(row.agency);
    });
    const sourceRowAction = actionBySourceRow.get(String(row.sourceRow));
    const safeSourceRowAction = sourceRowAction && matchesTask(sourceRowAction) ? sourceRowAction : null;
    const sameTaskAndDueAction = actions.find((action) => matchesTask(action) && action.due === row.due);
    let action = exactMeetingAction || safeSourceRowAction || sameTaskAndDueAction;
    const changeType = action ? "تحديث" : "إضافة";
    if (action) {
      matchedActionIds.add(action.id);
      updated += 1;
      Object.assign(action, {
        source: "excel-upload",
        sourceFile: file.name,
        sourceRow: row.sourceRow,
        originMeetingId: sourceMeeting.id,
        title: row.task,
        owner: row.owner,
        due: row.due,
        status: row.status,
        feedback: row.feedback,
        escalation: row.escalation,
        taskNumber: row.taskNumber || action.taskNumber,
        priority: row.status === "متأخر" || row.escalation ? "عالٍ" : action.priority || "متوسط",
        completedAt: row.status === "مكتمل" ? localDateKey(new Date()) : null,
        lastExcelUpdate: new Date().toISOString()
      });
    } else {
      added += 1;
      const suffix = `${Date.now().toString().slice(-6)}-${String(rowIndex + 1).padStart(3, "0")}`;
      action = normalizeAction({
        id: `UPL-${suffix}`,
        source: "excel-upload",
        sourceFile: file.name,
        sourceRow: row.sourceRow,
        originMeetingId: sourceMeeting.id,
        meetingId: sourceMeeting.id,
        title: row.task,
        owner: row.owner,
        due: row.due,
        status: row.status,
        priority: row.status === "متأخر" || row.escalation ? "عالٍ" : "متوسط",
        feedback: row.feedback,
        escalation: row.escalation,
        taskNumber: row.taskNumber || rowIndex + 1,
        lastExcelUpdate: new Date().toISOString()
      });
      actions.push(action);
      actionBySourceRow.set(String(row.sourceRow), action);
      matchedActionIds.add(action.id);
    }

    let linkedMeeting = meetings.find((meeting) => meeting.id === action.meetingId) || sourceMeeting;
    if (action.status !== "مكتمل") {
      const nextMeeting = findNextPeriodicMeeting(meetings, sourceMeeting, action.meetingId);
      if (nextMeeting) {
        if (action.meetingId !== nextMeeting.id) {
          const previousMeetingId = action.meetingId || sourceMeeting.id;
          const previousMeeting = meetings.find((meeting) => meeting.id === previousMeetingId);
          if (previousMeeting) {
            previousMeeting.carriedActionIds = (previousMeeting.carriedActionIds || []).filter((id) => id !== action.id);
          }
          action.meetingHistory = [...new Set([...(action.meetingHistory || []), previousMeetingId])];
          action.meetingId = nextMeeting.id;
          action.carriedFromMeetingId = previousMeetingId;
          action.carriedCount = (action.carriedCount || 0) + 1;
          action.lastCarriedAt = nextMeeting.date;
          linked += 1;
        }
        action.pendingNextPeriodic = false;
        nextMeeting.carriedActionIds = [...new Set([...(nextMeeting.carriedActionIds || []), action.id])];
        linkedMeeting = nextMeeting;
      } else {
        action.pendingNextPeriodic = true;
        pending += 1;
      }
    } else {
      action.pendingNextPeriodic = false;
    }

    previewRows.push({
      title: action.title,
      changeType,
      status: action.status,
      meetingTitle: linkedMeeting?.title || sourceMeeting.title
    });
  });

  const completed = actions.filter((action) => action.status === "مكتمل").length;
  return {
    fileName: file.name,
    fileSize: file.size,
    sheetName: parsed.sheetName,
    meetings,
    actions,
    previewRows,
    summary: {
      rows: parsed.rows.length,
      updated,
      added,
      meetingsAdded: createdMeetingIds.size,
      linked,
      pending,
      completed,
      open: actions.length - completed
    }
  };
}

function openImportPreview(importData) {
  state.pendingExcelImport = importData;
  const { summary } = importData;
  $("#importFileName").textContent = importData.fileName;
  $("#importFileMeta").textContent = `${importData.sheetName} · ${(importData.fileSize / 1024).toFixed(1)} كيلوبايت · ${summary.rows} صف مهمة`;
  $("#importSummary").innerHTML = [
    [summary.rows, "صف مقروء"],
    [summary.updated, "مهمة محدثة"],
    [summary.added, "مهمة جديدة"],
    [summary.linked, "رُبطت باجتماع تالٍ"],
    [summary.pending, "بانتظار اجتماع تالٍ"]
  ].map(([value, label]) => `<div class="import-summary-item"><strong>${value}</strong><span>${label}</span></div>`).join("");
  $("#importNote").textContent = summary.pending
    ? `سيتم حفظ ${summary.pending} مهمة مفتوحة بانتظار أول اجتماع دوري جديد لنفس الجهة، وستظهر محددة تلقائيا ضمن مهام الترحيل عند إنشاء الاجتماع.`
    : "جميع المهام غير المكتملة التي لها اجتماع دوري لاحق تم ربطها بالاجتماع التالي لنفس الجهة.";
  $("#importPreviewBody").innerHTML = importData.previewRows.slice(0, 20).map((row) => `
    <tr>
      <td><strong>${escapeHtml(row.title)}</strong></td>
      <td><span class="import-change">${row.changeType}</span></td>
      <td><span class="status-badge ${taskStatusClass(row.status)}">${row.status}</span></td>
      <td>${escapeHtml(row.meetingTitle)}</td>
    </tr>
  `).join("");
  $("#importError").classList.remove("show");
  $("#confirmExcelImport").disabled = false;
  $("#importModalBackdrop").classList.add("open");
}

function closeImportModal() {
  $("#importModalBackdrop").classList.remove("open");
  state.pendingExcelImport = null;
}

async function handleActionsExcelFile(event) {
  const file = event.target.files?.[0];
  event.target.value = "";
  if (!file) return;
  try {
    showToast("جاري قراءة ملف Excel وتجهيز المعاينة...");
    const parsed = await readActionsFromXlsx(file);
    openImportPreview(prepareActionsExcelImport(parsed, file));
    showToast("تمت قراءة الملف. راجع المعاينة ثم اعتمد التحديث.");
  } catch (error) {
    console.error(error);
    showToast(error.message || "تعذر قراءة ملف Excel.", true);
  }
}

function confirmActionsExcelImport() {
  const importData = state.pendingExcelImport;
  if (!importData) return;
  state.meetings = importData.meetings.map(normalizeMeeting);
  state.actions = importData.actions.map(normalizeAction);
  const summary = importData.summary;
  markUnsavedChanges();
  closeImportModal();
  renderApp();
  showToast(`تم تطبيق تحديث ${summary.updated} مهمة وإضافة ${summary.added} مهمة. اضغط «حفظ الكل» لتثبيت التغييرات.`);
}

function persistData(updateTimestamp = true) {
  if (updateTimestamp) state.lastSavedAt = new Date().toISOString();
  localStorage.setItem(STORAGE_KEY, JSON.stringify({
    meetings: state.meetings,
    actions: state.actions,
    savedAt: state.lastSavedAt
  }));
}

function updateSaveControl() {
  const button = $("#saveAllChanges");
  const control = button?.closest(".save-control");
  const status = $("#saveStateText");
  if (!button || !control || !status) return;
  button.classList.toggle("has-changes", state.hasUnsavedChanges);
  control.classList.toggle("dirty", state.hasUnsavedChanges);
  button.innerHTML = `${state.hasUnsavedChanges ? ICONS.save : ICONS.check}<span>${state.hasUnsavedChanges ? "حفظ الكل" : "تم الحفظ"}</span>`;
  status.textContent = state.hasUnsavedChanges
    ? "تعديلات غير محفوظة"
    : state.lastSavedAt
      ? `آخر حفظ ${new Intl.DateTimeFormat("ar-SA", { hour: "numeric", minute: "2-digit" }).format(new Date(state.lastSavedAt))}`
      : "جميع التعديلات محفوظة";
}

function markUnsavedChanges() {
  state.hasUnsavedChanges = true;
  updateSaveControl();
}

function saveAllChanges() {
  persistData();
  state.hasUnsavedChanges = false;
  updateSaveControl();
  showToast("تم حفظ جميع تعديلات البرنامج. ستبقى البيانات محفوظة عند فتحه من جديد.");
}

function filteredMeetings() {
  return state.meetings.filter((meeting) => {
    if (state.filters.agency !== "all" && meeting.agency !== state.filters.agency) return false;
    if (state.filters.type !== "all" && meeting.type !== state.filters.type) return false;
    if (state.filters.priority !== "all" && meeting.priority !== state.filters.priority) return false;
    if (state.filters.status !== "all" && meeting.status !== state.filters.status) return false;
    if (state.meetingSearch) {
      const haystack = [meeting.title, meeting.agency, meeting.type, meeting.number, meeting.attendees.join(" ")].join(" ").toLowerCase();
      if (!haystack.includes(state.meetingSearch.toLowerCase())) return false;
    }
    return true;
  });
}

function sortMeetings(meetings) {
  return [...meetings].sort((a, b) => `${a.date}T${a.start}`.localeCompare(`${b.date}T${b.start}`));
}

function meetingCountForToday() {
  return state.meetings.filter((meeting) => meeting.date === localDateKey(new Date()) && meeting.status !== "ملغي").length;
}

function openActionsCount() {
  return state.actions.filter((action) => action.status !== "مكتمل").length;
}

function renderNav() {
  $("#mainNav").innerHTML = NAV_ITEMS.map((item) => {
    let count = "";
    if (item.id === "today") count = meetingCountForToday();
    if (item.id === "actions") count = openActionsCount();
    return `
      <button class="nav-button ${item.id === state.activeView ? "active" : ""}" type="button" data-view="${item.id}">
        ${ICONS[item.icon]}
        <span class="nav-label">${item.label}</span>
        ${item.count ? `<span class="nav-count">${count}</span>` : ""}
      </button>
    `;
  }).join("");
}

function optionList(items, allLabel) {
  return `<option value="all">${allLabel}</option>${items.map((item) => `<option value="${escapeHtml(item)}">${escapeHtml(item)}</option>`).join("")}`;
}

function setupStaticUi() {
  $("#quickAddMeeting").innerHTML = `${ICONS.plus}<span>اجتماع جديد</span>`;
  $("#themeToggle").innerHTML = document.body.classList.contains("dark") ? ICONS.sun : ICONS.moon;
  $("#mobileMenu").innerHTML = ICONS.menu;
  $("#closeDrawer").innerHTML = ICONS.close;
  $("#closeModal").innerHTML = ICONS.close;
  $("#closeImportModal").innerHTML = ICONS.close;
  $("#importFileIcon").innerHTML = ICONS.file;
  $("#sidebarCollapse").innerHTML = ICONS.chevron;
  $("#filterIcon").innerHTML = ICONS.filter;
  updateSaveControl();

  $("#agencyFilter").innerHTML = optionList(AGENCIES, "جميع الجهات");
  $("#typeFilter").innerHTML = optionList(Object.keys(TYPES), "جميع الأنواع");
  $("#priorityFilter").innerHTML = optionList(PRIORITIES, "جميع الأولويات");
  $("#statusFilter").innerHTML = optionList(STATUSES, "جميع الحالات");
  $("#meetingType").innerHTML = Object.keys(TYPES).map((type) => `<option value="${type}">${TYPES[type].label}</option>`).join("");
  $("#meetingAgency").innerHTML = AGENCIES.map((agency) => `<option value="${agency}">${agency}</option>`).join("");
  $("#meetingStatus").innerHTML = STATUSES.map((status) => `<option value="${status}">${status}</option>`).join("");
  $("#priorityCriteria").innerHTML = PRIORITY_CRITERIA.map((criterion) => `
    <label class="criterion">
      <input type="checkbox" value="${criterion.id}" data-points="${criterion.points}" />
      <span>${criterion.label}</span>
      <strong>+${criterion.points}</strong>
    </label>
  `).join("");

  const now = new Date();
  $("#currentDate").innerHTML = `
    <span>${new Intl.DateTimeFormat("ar-SA-u-ca-gregory", { weekday: "long" }).format(now)}</span>
    <strong>${formatDate(now)}</strong>
  `;
}

function updateFilterStatus() {
  const total = filteredMeetings().length;
  const active = Object.values(state.filters).some((value) => value !== "all");
  $("#filterResult").textContent = active ? `${total} اجتماع مطابق` : `${state.meetings.length} اجتماع`;
  for (const [key, value] of Object.entries(state.filters)) {
    const control = $(`#${key}Filter`);
    if (control) control.value = value;
  }
}

function renderApp() {
  renderNav();
  updateFilterStatus();
  updateSaveControl();
  $("#pageTitle").textContent = PAGE_TITLES[state.activeView];
  const renderers = {
    dashboard: renderDashboard,
    calendar: renderCalendar,
    today: renderToday,
    weekly: renderWeekly,
    gantt: renderGantt,
    meetings: renderMeetings,
    actions: renderActions,
    reports: renderReports,
    templates: renderTemplates
  };
  renderers[state.activeView]();
  bindViewEvents();
}

function kpiCard(icon, value, label, trend, color = "var(--brand-700)", tint = "var(--brand-100)") {
  return `
    <article class="kpi-card" style="--card-color:${color};--card-tint:${tint}">
      <div class="kpi-top">
        <span class="kpi-icon">${ICONS[icon]}</span>
        <span class="kpi-trend">${trend}</span>
      </div>
      <div class="kpi-value">${value}</div>
      <div class="kpi-label">${label}</div>
    </article>
  `;
}

function meetingRow(meeting, options = {}) {
  const actions = options.actions === false ? "" : `
    <td>
      <div class="table-actions">
        <button class="mini-icon-button" type="button" data-detail="${meeting.id}" aria-label="عرض">${ICONS.eye}</button>
        <button class="mini-icon-button" type="button" data-edit="${meeting.id}" aria-label="تعديل">${ICONS.edit}</button>
        <button class="mini-icon-button danger" type="button" data-delete="${meeting.id}" aria-label="حذف">${ICONS.trash}</button>
      </div>
    </td>
  `;
  return `
    <tr>
      <td><span class="agenda-time">${escapeHtml(meeting.start)}</span></td>
      <td>
        <div class="meeting-cell">
          <strong>${escapeHtml(meeting.title)}</strong>
          <small>${escapeHtml(meeting.number)} · ${escapeHtml(meeting.mode)}</small>
        </div>
      </td>
      <td>${escapeHtml(meeting.agency)}</td>
      <td><span class="type-badge" style="--type-color:${typeColor(meeting.type)}">${escapeHtml(TYPES[meeting.type]?.label || meeting.type)}</span></td>
      <td><span class="priority-badge ${priorityClass(meeting.priority)}">${escapeHtml(meeting.priority)}</span></td>
      <td><span class="status-badge ${statusClass(meeting.status)}">${escapeHtml(meeting.status)}</span></td>
      ${actions}
    </tr>
  `;
}

function renderDashboard() {
  const weekKeys = getWeekDates().map((item) => item.key);
  const weekMeetings = filteredMeetings().filter((meeting) => weekKeys.includes(meeting.date) && meeting.status !== "ملغي");
  const todayMeetings = sortMeetings(weekMeetings.filter((meeting) => meeting.date === localDateKey(new Date())));
  const highPriority = weekMeetings.filter((meeting) => ["عاجل جدًا", "عالٍ"].includes(meeting.priority)).length;
  const overdueActions = state.actions.filter((action) => action.status === "متأخر" || (action.status !== "مكتمل" && action.due < localDateKey(new Date()))).length;
  const upcoming = sortMeetings(weekMeetings).slice(0, 6);

  $("#app").innerHTML = `
    <div class="view-stack">
      <div class="view-header">
        <div>
          <p class="eyebrow">نظرة تنفيذية موحدة</p>
          <h2>مرحبًا بك في منظومة الاجتماعات</h2>
          <p>متابعة فورية للاجتماعات والقرارات والإجراءات ضمن نطاق البنية التحتية.</p>
        </div>
        <div class="view-actions">
          <button class="secondary-button" type="button" data-view-link="weekly">${ICONS.week} الجدول الأسبوعي</button>
          <button class="primary-button" type="button" data-add-meeting>${ICONS.plus} إضافة اجتماع</button>
        </div>
      </div>

      <section class="kpi-grid">
        ${kpiCard("today", todayMeetings.length, "اجتماعات اليوم", "من الساعة 8:30 صباحًا")}
        ${kpiCard("calendar", weekMeetings.length, "اجتماعات الأسبوع", "الأحد إلى الخميس", "var(--blue)", "var(--blue-soft)")}
        ${kpiCard("alert", highPriority, "اجتماعات عالية الأولوية", "تتطلب انتباهًا تنفيذيًا", "var(--red)", "var(--red-soft)")}
        ${kpiCard("actions", openActionsCount(), "إجراءات مفتوحة", `${overdueActions} متأخر عن الاستحقاق`, "var(--orange)", "var(--orange-soft)")}
      </section>

      <section class="dashboard-grid">
        <article class="panel flush">
          <div class="panel-header" style="padding:18px 18px 0">
            <div>
              <h3>الاجتماعات القادمة</h3>
              <p>أقرب الاجتماعات المجدولة خلال الأسبوع الحالي</p>
            </div>
            <button class="text-button" type="button" data-view-link="meetings">عرض الكل</button>
          </div>
          <div class="table-wrap">
            <table class="data-table">
              <thead><tr><th>الوقت</th><th>الاجتماع</th><th>الجهة</th><th>النوع</th><th>الأولوية</th><th>الحالة</th><th></th></tr></thead>
              <tbody>${upcoming.map((meeting) => meetingRow(meeting)).join("") || emptyTableRow(7)}</tbody>
            </table>
          </div>
        </article>

        <article class="panel">
          <div class="panel-header">
            <div>
              <h3>أجندة اليوم</h3>
              <p>${formatDate(new Date(), { year: undefined })}</p>
            </div>
            <span class="day-count">${todayMeetings.length}</span>
          </div>
          <div class="agenda-list">
            ${todayMeetings.length ? todayMeetings.map((meeting) => `
              <div class="agenda-item">
                <span class="agenda-time">${meeting.start}</span>
                <span class="agenda-line" style="--type-color:${typeColor(meeting.type)}"></span>
                <div class="agenda-copy">
                  <strong>${escapeHtml(meeting.title)}</strong>
                  <small>${escapeHtml(meeting.agency)}</small>
                </div>
              </div>
            `).join("") : emptyState("لا توجد اجتماعات اليوم", "يمكن إضافة اجتماع جديد من الزر العلوي.")}
          </div>
        </article>
      </section>

      <section class="dashboard-grid">
        <article class="panel">
          <div class="panel-header">
            <div>
              <h3>مؤشرات فعالية الاجتماعات</h3>
              <p>قراءة تشغيلية لأداء المنظومة</p>
            </div>
            <button class="text-button" type="button" data-view-link="reports">التفاصيل</button>
          </div>
          <div class="indicator-list">
            ${progressRow("الالتزام الزمني", 88)}
            ${progressRow("الالتزام بالدورية", 94)}
            ${progressRow("إغلاق الإجراءات", 73)}
            ${progressRow("جودة التقارير", 86)}
          </div>
        </article>
        <article class="panel">
          <div class="panel-header">
            <div>
              <h3>توزيع الأولويات</h3>
              <p>اجتماعات الأسبوع الحالي</p>
            </div>
          </div>
          <div class="indicator-list">
            ${PRIORITIES.map((priority) => {
              const count = weekMeetings.filter((meeting) => meeting.priority === priority).length;
              const percentage = weekMeetings.length ? Math.round((count / weekMeetings.length) * 100) : 0;
              return progressRow(`${priority} (${count})`, percentage);
            }).join("")}
          </div>
        </article>
      </section>
    </div>
  `;
}

function progressRow(label, value) {
  return `
    <div class="progress-row">
      <div class="progress-meta"><span>${label}</span><span>${value}%</span></div>
      <div class="progress-track"><span style="width:${value}%"></span></div>
    </div>
  `;
}

function calendarDays(reference) {
  const first = new Date(reference.getFullYear(), reference.getMonth(), 1);
  const gridStart = addDays(first, -first.getDay());
  return Array.from({ length: 42 }, (_, index) => addDays(gridStart, index));
}

function renderCalendar() {
  const meetings = filteredMeetings();
  const monthTitle = new Intl.DateTimeFormat("ar-SA-u-ca-gregory", { month: "long", year: "numeric" }).format(state.calendarDate);
  const weekdays = ["الأحد", "الاثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة", "السبت"];
  const days = calendarDays(state.calendarDate);

  $("#app").innerHTML = `
    <div class="view-stack">
      <div class="view-header">
        <div>
          <p class="eyebrow">التخطيط الزمني</p>
          <h2>تقويم الاجتماعات</h2>
          <p>عرض الاجتماعات وإدارتها حسب الشهر والأسبوع واليوم.</p>
        </div>
        <button class="primary-button" type="button" data-add-meeting>${ICONS.plus} إضافة اجتماع</button>
      </div>
      <section class="panel calendar-shell">
        <div class="calendar-toolbar">
          <div class="segmented-control">
            <button class="active" type="button">شهري</button>
            <button type="button" data-view-link="weekly">أسبوعي</button>
            <button type="button" data-view-link="today">يومي</button>
          </div>
          <div class="calendar-nav">
            <button class="icon-button" type="button" data-calendar-next aria-label="الشهر التالي">${ICONS.chevron}</button>
            <strong class="calendar-title">${monthTitle}</strong>
            <button class="icon-button" type="button" data-calendar-prev aria-label="الشهر السابق" style="transform:rotate(180deg)">${ICONS.chevron}</button>
          </div>
          <button class="secondary-button" type="button" data-calendar-today>اليوم</button>
        </div>
        <div class="calendar-grid">
          ${weekdays.map((day) => `<div class="calendar-weekday">${day}</div>`).join("")}
          ${days.map((date) => {
            const key = localDateKey(date);
            const events = sortMeetings(meetings.filter((meeting) => meeting.date === key));
            const outside = date.getMonth() !== state.calendarDate.getMonth();
            const today = key === localDateKey(new Date());
            return `
              <div class="calendar-day ${outside ? "outside" : ""} ${today ? "today" : ""}" data-add-date="${key}">
                <div class="calendar-day-number">
                  <span>${date.getDate()}</span>
                  ${today ? "<small>اليوم</small>" : ""}
                </div>
                ${events.slice(0, 4).map((meeting) => `
                  <button class="calendar-event" type="button" data-detail="${meeting.id}" style="--type-color:${typeColor(meeting.type)}" title="${escapeHtml(meeting.title)}">
                    ${meeting.start} · ${escapeHtml(meeting.title)}
                  </button>
                `).join("")}
                ${events.length > 4 ? `<small>+${events.length - 4} اجتماعات</small>` : ""}
              </div>
            `;
          }).join("")}
        </div>
      </section>
    </div>
  `;
}

function renderToday() {
  const today = localDateKey(new Date());
  const meetings = sortMeetings(filteredMeetings().filter((meeting) => meeting.date === today));
  $("#app").innerHTML = `
    <div class="view-stack">
      <div class="view-header">
        <div>
          <p class="eyebrow">الملخص اليومي</p>
          <h2>اجتماعات اليوم</h2>
          <p>${formatDate(new Date())} · ${meetings.length} اجتماعات مجدولة</p>
        </div>
        <div class="view-actions">
          <button class="secondary-button" type="button" data-print>${ICONS.print} طباعة</button>
          <button class="primary-button" type="button" data-export-today>${ICONS.download} تصدير PNG</button>
        </div>
      </div>
      <section class="kpi-grid">
        ${kpiCard("today", meetings.length, "إجمالي الاجتماعات", "البرنامج اليومي")}
        ${kpiCard("alert", meetings.filter((m) => ["عاجل جدًا", "عالٍ"].includes(m.priority)).length, "أولوية عالية", "تحتاج متابعة", "var(--red)", "var(--red-soft)")}
        ${kpiCard("actions", state.actions.filter((a) => meetings.some((m) => m.id === a.meetingId) && a.status !== "مكتمل").length, "إجراءات مفتوحة", "مرتبطة باجتماعات اليوم", "var(--orange)", "var(--orange-soft)")}
        ${kpiCard("meetings", meetings.reduce((sum, m) => sum + m.attendees.length, 0), "مشاركون", "إجمالي الحضور المتوقع", "var(--blue)", "var(--blue-soft)")}
      </section>
      <section class="panel flush" id="todayExportArea">
        <div class="panel-header" style="padding:18px 18px 0">
          <div><h3>البرنامج التنفيذي لليوم</h3><p>مرتب زمنيًا حسب وقت البداية</p></div>
        </div>
        <div class="table-wrap">
          <table class="data-table">
            <thead><tr><th>الوقت</th><th>الموضوع</th><th>الجهة</th><th>النوع</th><th>الأولوية</th><th>الحالة</th><th></th></tr></thead>
            <tbody>${meetings.map((meeting) => meetingRow(meeting)).join("") || emptyTableRow(7, "لا توجد اجتماعات مجدولة لهذا اليوم")}</tbody>
          </table>
        </div>
      </section>
    </div>
  `;
}

function renderWeekly() {
  const week = getWeekDates();
  const meetings = filteredMeetings();
  $("#app").innerHTML = `
    <div class="view-stack">
      <div class="view-header">
        <div>
          <p class="eyebrow">الأحد إلى الخميس</p>
          <h2>الجدول الأسبوعي</h2>
          <p>${formatShortDate(week[0].key)} إلى ${formatShortDate(week[4].key)}</p>
        </div>
        <div class="view-actions">
          <button class="secondary-button" type="button" data-print>${ICONS.print} طباعة</button>
          <button class="primary-button" type="button" data-export-week>${ICONS.download} تصدير PNG</button>
        </div>
      </div>
      <section class="weekly-board" id="weeklyExportArea">
        ${week.map((day) => {
          const dayMeetings = sortMeetings(meetings.filter((meeting) => meeting.date === day.key));
          return `
            <article class="day-column ${day.key === localDateKey(new Date()) ? "today" : ""}">
              <div class="day-heading">
                <strong>${day.day}<small>${formatShortDate(day.key)}</small></strong>
                <span class="day-count">${dayMeetings.length}</span>
              </div>
              <div class="day-meetings">
                ${dayMeetings.map((meeting) => `
                  <button class="week-meeting-card" type="button" data-detail="${meeting.id}" style="--type-color:${typeColor(meeting.type)}">
                    <span class="week-meeting-time"><b>${meeting.start}</b><span>${durationText(meeting)}</span></span>
                    <strong>${escapeHtml(meeting.title)}</strong>
                    <small>${escapeHtml(meeting.agency)}</small>
                    <span class="priority-badge ${priorityClass(meeting.priority)}">${meeting.priority}</span>
                  </button>
                `).join("") || `<div class="empty-state" style="padding:20px 8px">${ICONS.calendar}<small>لا توجد اجتماعات</small></div>`}
              </div>
            </article>
          `;
        }).join("")}
      </section>
    </div>
  `;
}

function renderGantt() {
  const week = getWeekDates();
  const meetings = filteredMeetings();
  const startMinute = 8 * 60;
  const totalMinutes = 10 * 60;
  $("#app").innerHTML = `
    <div class="view-stack">
      <div class="view-header">
        <div>
          <p class="eyebrow">التوزيع الزمني</p>
          <h2>مخطط Gantt للاجتماعات</h2>
          <p>المحور الزمني من الساعة 8:00 صباحًا حتى 6:00 مساءً.</p>
        </div>
        <button class="primary-button" type="button" data-export-gantt>${ICONS.download} تصدير المخطط</button>
      </div>
      <section class="panel">
        <div class="gantt-wrapper" id="ganttExportArea">
          <div class="gantt">
            <div class="gantt-header">
              <div class="gantt-label-header">اليوم</div>
              <div class="gantt-hours">
                ${Array.from({ length: 10 }, (_, i) => `<div class="gantt-hour">${String(i + 8).padStart(2, "0")}:00</div>`).join("")}
              </div>
            </div>
            ${week.map((day) => {
              const dayMeetings = sortMeetings(meetings.filter((meeting) => meeting.date === day.key));
              return `
                <div class="gantt-row">
                  <div class="gantt-day-label">${day.day}<small>${formatShortDate(day.key)} · ${dayMeetings.length} اجتماعات</small></div>
                  <div class="gantt-track">
                    ${dayMeetings.map((meeting, index) => {
                      const left = Math.max(0, ((timeToMinutes(meeting.start) - startMinute) / totalMinutes) * 100);
                      const width = Math.max(2.5, ((timeToMinutes(meeting.end) - timeToMinutes(meeting.start)) / totalMinutes) * 100);
                      return `
                        <button class="gantt-bar ${priorityClass(meeting.priority)}" type="button" data-detail="${meeting.id}"
                          title="${escapeHtml(meeting.title)}"
                          style="--type-color:${typeColor(meeting.type)};--bar-left:${left}%;--bar-width:${width}%;--bar-top:${9 + (index % 2) * 32}px">
                          ${escapeHtml(meeting.title)}
                        </button>
                      `;
                    }).join("")}
                  </div>
                </div>
              `;
            }).join("")}
          </div>
        </div>
        <div class="legend-list">
          ${Object.entries(TYPES).map(([type, data]) => `<span class="legend-item"><i class="legend-dot" style="--type-color:${data.color}"></i>${data.label}</span>`).join("")}
        </div>
      </section>
    </div>
  `;
}

function renderMeetings() {
  const currentSearch = state.meetingSearch.toLowerCase();
  const meetings = sortMeetings(state.meetings.filter((meeting) => {
    if (state.filters.agency !== "all" && meeting.agency !== state.filters.agency) return false;
    if (state.filters.type !== "all" && meeting.type !== state.filters.type) return false;
    if (state.filters.priority !== "all" && meeting.priority !== state.filters.priority) return false;
    if (state.filters.status !== "all" && meeting.status !== state.filters.status) return false;
    return true;
  }));
  const visibleCount = meetings.filter((meeting) =>
    [meeting.title, meeting.agency, meeting.type, meeting.number, meeting.attendees.join(" ")]
      .join(" ")
      .toLowerCase()
      .includes(currentSearch)
  ).length;
  $("#app").innerHTML = `
    <div class="view-stack">
      <div class="view-header">
        <div>
          <p class="eyebrow">السجل الموحد</p>
          <h2>إدارة الاجتماعات</h2>
          <p>إضافة الاجتماعات وتعديلها ومراجعة بياناتها ودورة حياتها.</p>
        </div>
        <button class="primary-button" type="button" data-add-meeting>${ICONS.plus} إضافة اجتماع</button>
      </div>
      <div class="search-toolbar">
        <label class="search-box">
          ${ICONS.search}
          <input id="meetingSearch" value="${escapeHtml(state.meetingSearch)}" placeholder="بحث بالعنوان أو الجهة أو رقم الاجتماع" />
        </label>
        <span class="secondary-button" id="meetingSearchCount">${visibleCount} نتيجة</span>
      </div>
      <section class="panel flush">
        <div class="table-wrap">
          <table class="data-table">
            <thead><tr><th>التاريخ والوقت</th><th>الاجتماع</th><th>الجهة</th><th>النوع</th><th>الأولوية</th><th>الحالة</th><th>الإجراءات</th></tr></thead>
            <tbody>${meetings.map((meeting) => `
              <tr data-meeting-row data-search="${escapeHtml([meeting.title, meeting.agency, meeting.type, meeting.number, meeting.attendees.join(" ")].join(" ").toLowerCase())}" class="${currentSearch && ![meeting.title, meeting.agency, meeting.type, meeting.number, meeting.attendees.join(" ")].join(" ").toLowerCase().includes(currentSearch) ? "search-hidden" : ""}">
                <td><div class="meeting-cell"><strong>${formatShortDate(meeting.date)}</strong><small class="agenda-time">${meeting.start} - ${meeting.end}</small></div></td>
                <td><div class="meeting-cell"><strong>${escapeHtml(meeting.title)}</strong><small>${escapeHtml(meeting.number)} · ${escapeHtml(meeting.mode)}${meeting.source === "excel" ? " · محضر سابق" : ""}</small></div></td>
                <td>${escapeHtml(meeting.agency)}</td>
                <td><span class="type-badge" style="--type-color:${typeColor(meeting.type)}">${escapeHtml(TYPES[meeting.type]?.label || meeting.type)}</span></td>
                <td><span class="priority-badge ${priorityClass(meeting.priority)}">${meeting.priority}</span></td>
                <td><span class="status-badge ${statusClass(meeting.status)}">${meeting.status}</span></td>
                <td><div class="table-actions">
                  <button class="mini-icon-button" type="button" data-detail="${meeting.id}" aria-label="عرض">${ICONS.eye}</button>
                  <button class="mini-icon-button" type="button" data-edit="${meeting.id}" aria-label="تعديل">${ICONS.edit}</button>
                  <button class="mini-icon-button danger" type="button" data-delete="${meeting.id}" aria-label="حذف">${ICONS.trash}</button>
                </div></td>
              </tr>
            `).join("") || emptyTableRow(7, "لا توجد اجتماعات مطابقة للفلاتر")}</tbody>
          </table>
        </div>
      </section>
    </div>
  `;
}

function getFilteredActions() {
  const filters = state.actionFilters;
  return [...state.actions]
    .filter((action) => {
      if (filters.date && action.due !== filters.date) return false;
      if (filters.status !== "all" && action.status !== filters.status) return false;
      if (filters.escalation === "needs" && !String(action.escalation || "").trim()) return false;
      if (filters.escalation === "none" && String(action.escalation || "").trim()) return false;
      const meeting = state.meetings.find((item) => item.id === action.meetingId);
      if (filters.agency !== "all" && meeting?.agency !== filters.agency) return false;
      if (filters.meeting !== "all" && String(meeting?.id || "") !== filters.meeting) return false;
      if (filters.owner !== "all" && action.owner !== filters.owner) return false;
      return true;
    })
    .sort((a, b) => a.due.localeCompare(b.due));
}

function renderActions() {
  const actions = getFilteredActions();
  const completed = actions.filter((action) => action.status === "مكتمل").length;
  const overdue = actions.filter((action) => action.status === "متأخر").length;
  const carried = actions.filter((action) => action.carriedCount > 0).length;
  const agencies = [...new Set(state.meetings.map((meeting) => meeting.agency).filter(Boolean))].sort();
  const meetings = [...state.meetings].sort((a, b) => a.title.localeCompare(b.title));
  const owners = [...new Set(state.actions.map((action) => action.owner).filter(Boolean))].sort();
  const statusDistribution = TASK_STATUSES.map((status) => ({
    status,
    count: actions.filter((action) => action.status === status).length
  }));
  $("#app").innerHTML = `
    <div class="view-stack">
      <div class="view-header">
        <div>
          <p class="eyebrow">ما بعد الاجتماع</p>
          <h2>القرارات والإجراءات</h2>
          <p>تحديث حالة المهام وترحيل غير المكتمل منها إلى محضر المتابعة التالي.</p>
        </div>
        <div class="view-actions">
          <button class="secondary-button" type="button" data-upload-actions>${ICONS.upload} رفع ملف Excel</button>
        </div>
      </div>
      <section class="action-filter-panel panel">
        <div class="action-filter-grid">
          <label class="action-filter-field">
            <span>التاريخ</span>
            <input type="date" id="actionDateFilter" value="${escapeHtml(state.actionFilters.date)}" />
          </label>
          <label class="action-filter-field">
            <span>الحالة</span>
            <select id="actionStatusFilter">
              <option value="all" ${state.actionFilters.status === "all" ? "selected" : ""}>جميع الحالات</option>
              ${TASK_STATUSES.map((status) => `<option value="${status}" ${state.actionFilters.status === status ? "selected" : ""}>${status}</option>`).join("")}
            </select>
          </label>
          <label class="action-filter-field">
            <span>الجهة</span>
            <select id="actionAgencyFilter">
              <option value="all" ${state.actionFilters.agency === "all" ? "selected" : ""}>جميع الجهات</option>
              ${agencies.map((agency) => `<option value="${agency}" ${state.actionFilters.agency === agency ? "selected" : ""}>${agency}</option>`).join("")}
            </select>
          </label>
          <label class="action-filter-field">
            <span>المحضر</span>
            <select id="actionMeetingFilter">
              <option value="all" ${state.actionFilters.meeting === "all" ? "selected" : ""}>جميع المحاضر</option>
              ${meetings.map((meeting) => `<option value="${meeting.id}" ${state.actionFilters.meeting === String(meeting.id) ? "selected" : ""}>${meeting.title}</option>`).join("")}
            </select>
          </label>
          <label class="action-filter-field">
            <span>المسؤول</span>
            <select id="actionOwnerFilter">
              <option value="all" ${state.actionFilters.owner === "all" ? "selected" : ""}>جميع المسؤولين</option>
              ${owners.map((owner) => `<option value="${owner}" ${state.actionFilters.owner === owner ? "selected" : ""}>${owner}</option>`).join("")}
            </select>
          </label>
          <label class="action-filter-field">
            <span>حالة التصعيد</span>
            <select id="actionEscalationFilter">
              <option value="all" ${state.actionFilters.escalation === "all" ? "selected" : ""}>جميع الحالات</option>
              <option value="needs" ${state.actionFilters.escalation === "needs" ? "selected" : ""}>يحتاج تصعيدًا</option>
              <option value="none" ${state.actionFilters.escalation === "none" ? "selected" : ""}>بدون تصعيد</option>
            </select>
          </label>
          <button class="text-button" type="button" id="clearActionFilters">مسح الفلاتر</button>
        </div>
        <div class="action-filter-summary">عرض ${actions.length} من ${state.actions.length} قرار/إجراء</div>
      </section>
      <section class="action-summary four">
        <div class="summary-tile"><span>${ICONS.actions}</span><div><strong>${actions.length}</strong><small>إجمالي النتائج</small></div></div>
        <div class="summary-tile"><span>${ICONS.check}</span><div><strong>${completed}</strong><small>إجراءات مغلقة</small></div></div>
        <div class="summary-tile"><span>${ICONS.alert}</span><div><strong>${overdue}</strong><small>إجراءات متأخرة</small></div></div>
        <div class="summary-tile"><span>${ICONS.meetings}</span><div><strong>${carried}</strong><small>مهام تم ترحيلها</small></div></div>
      </section>
      <section class="panel action-status-chart-panel">
        <div class="panel-header">
          <div>
            <h3>توزيع الحالات في النتائج الحالية</h3>
            <p>عدد الإجراءات في كل حالة ونسبتها من النتائج المصفاة.</p>
          </div>
        </div>
        <div class="action-status-chart">
          ${statusDistribution.map(({ status, count }) => {
            const percent = actions.length ? Math.round((count / actions.length) * 100) : 0;
            return `
              <div class="chart-row">
                <div class="chart-meta">
                  <span>${escapeHtml(status)}</span>
                  <strong>${count}</strong>
                </div>
                <div class="chart-track"><div class="chart-bar" style="width:${percent}%"></div></div>
                <div class="chart-percent">${percent}%</div>
              </div>
            `;
          }).join("")}
        </div>
      </section>
      <section class="panel flush">
        <div class="table-wrap">
          <table class="data-table">
            <thead><tr><th>المهمة</th><th>الحالة</th><th>الإفادة</th><th>المحضر الحالي</th><th>المسؤول</th><th>الاستحقاق</th><th>الترحيل</th><th>الأولوية</th></tr></thead>
            <tbody>${actions.map((action) => {
              const meeting = state.meetings.find((item) => item.id === action.meetingId);
              const isCompleted = action.status === "مكتمل";
              return `
                <tr class="${isCompleted ? "completed-row" : ""}">
                  <td><div class="meeting-cell"><strong>${escapeHtml(action.title)}</strong><small>${action.id}${action.feedback ? ` · ${escapeHtml(action.feedback)}` : ""}</small></div></td>
                  <td>
                    <select class="task-status-select" data-action-status="${action.id}" aria-label="حالة المهمة">
                      ${TASK_STATUSES.map((status) => `<option value="${status}" ${status === action.status ? "selected" : ""}>${status}</option>`).join("")}
                    </select>
                  </td>
                  <td><input class="task-feedback-input" data-action-feedback="${action.id}" value="${escapeHtml(action.feedback)}" placeholder="إضافة إفادة" /></td>
                  <td><button class="text-button" type="button" data-detail="${meeting?.id || ""}">${escapeHtml(meeting?.title || "اجتماع محذوف")}</button></td>
                  <td>${escapeHtml(action.owner)}</td>
                  <td>${formatShortDate(action.due)}</td>
                  <td><span class="status-badge ${action.pendingNextPeriodic ? "delayed" : action.carriedCount ? "confirmed" : "draft"}">${action.pendingNextPeriodic ? "بانتظار الاجتماع التالي" : action.carriedCount ? `${action.carriedCount} مرة` : "لم ترحّل"}</span></td>
                  <td><span class="priority-badge ${priorityClass(action.priority)}">${action.priority}</span></td>
                </tr>
              `;
            }).join("") || emptyTableRow(8, "لا توجد قرارات أو إجراءات تطابق الفلاتر")}</tbody>
          </table>
        </div>
      </section>
    </div>
  `;
}

function renderReports() {
  const total = state.meetings.length || 1;
  const completed = state.meetings.filter((m) => m.status === "مكتمل").length;
  const confirmed = state.meetings.filter((m) => ["مؤكد", "مكتمل"].includes(m.status)).length;
  const actionsClosed = state.actions.filter((a) => a.status === "مكتمل").length;
  const metrics = [
    ["الالتزام الزمني", 88, "بدء وانتهاء الاجتماعات في الوقت المحدد"],
    ["الالتزام بالدورية", Math.round((confirmed / total) * 100), "انتظام الاجتماعات حسب الجدول المعتمد"],
    ["القرارات المنجزة", 79, "نسبة القرارات التي تم تنفيذها بنجاح"],
    ["الإجراءات المغلقة", Math.round((actionsClosed / Math.max(1, state.actions.length)) * 100), "إغلاق الإجراءات ضمن مدة الاستحقاق"],
    ["جودة التقارير", 86, "دقة واكتمال التقارير والبيانات المسبقة"],
    ["رضا الإدارة", 91, "تقييم فعالية الاجتماعات ومخرجاتها"]
  ];
  $("#app").innerHTML = `
    <div class="view-stack">
      <div class="view-header">
        <div>
          <p class="eyebrow">قياس الفعالية</p>
          <h2>مؤشرات أداء الاجتماعات</h2>
          <p>مؤشرات الحوكمة والالتزام وجودة المخرجات.</p>
        </div>
        <button class="secondary-button" type="button" data-print>${ICONS.print} طباعة التقرير</button>
      </div>
      <section class="kpi-grid">
        ${kpiCard("reports", `${metrics[0][1]}%`, metrics[0][0], "الهدف 90%")}
        ${kpiCard("calendar", `${metrics[1][1]}%`, metrics[1][0], "الهدف 95%", "var(--blue)", "var(--blue-soft)")}
        ${kpiCard("actions", `${metrics[3][1]}%`, metrics[3][0], "الهدف 85%", "var(--orange)", "var(--orange-soft)")}
        ${kpiCard("meetings", `${metrics[5][1]}%`, metrics[5][0], "آخر قياس", "var(--purple)", "var(--purple-soft)")}
      </section>
      <section class="dashboard-grid">
        <article class="panel">
          <div class="panel-header"><div><h3>تفاصيل المؤشرات</h3><p>القيمة الحالية مقابل مستهدف الأداء</p></div></div>
          <div class="indicator-list">
            ${metrics.map(([label, value]) => progressRow(label, value)).join("")}
          </div>
        </article>
        <article class="panel">
          <div class="panel-header"><div><h3>ملخص الحوكمة</h3><p>قراءة آلية لبيانات المنظومة</p></div></div>
          <div class="activity-list">
            ${metrics.map(([label, value, note]) => `
              <div class="detail-item">
                <span>${label}</span>
                <strong>${value}% · ${note}</strong>
              </div>
            `).join("")}
          </div>
        </article>
      </section>
    </div>
  `;
}

function renderTemplates() {
  const templates = [
    ["أجندة قبل الاجتماع", "تحديد الهدف والمحاور والنطاق والتحديات والبدائل قبل بدء الاجتماع.", "calendar"],
    ["محضر اجتماع", "توثيق الحضور والمناقشات والقرارات والإجراءات والمسؤوليات.", "file"],
    ["متابعة القرارات", "سجل موحد للقرارات وحالتها ومالك القرار وتاريخ الإنجاز.", "check"],
    ["متابعة الإجراءات", "قائمة الإجراءات الناتجة مع المسؤول والاستحقاق وحالة الإغلاق.", "actions"],
    ["الملخص التنفيذي اليومي", "ملخص جاهز للمشاركة لاجتماعات اليوم وأهم القرارات المطلوبة.", "today"],
    ["الملخص الأسبوعي", "قراءة أسبوعية للاجتماعات والمخرجات والمخاطر والإجراءات المتأخرة.", "reports"]
  ];
  $("#app").innerHTML = `
    <div class="view-stack">
      <div class="view-header">
        <div>
          <p class="eyebrow">التشغيل الموحد</p>
          <h2>النماذج التشغيلية</h2>
          <p>نماذج عملية تغطي دورة حياة الاجتماع قبل الانعقاد وأثناءه وبعده.</p>
        </div>
      </div>
      <section class="template-grid">
        ${templates.map(([title, description, icon]) => `
          <article class="template-card">
            <span class="template-card-icon">${ICONS[icon]}</span>
            <h3>${title}</h3>
            <p>${description}</p>
            <button class="secondary-button" type="button" data-template="${title}">${ICONS.eye} معاينة النموذج</button>
          </article>
        `).join("")}
      </section>
    </div>
  `;
}

function emptyTableRow(columns, message = "لا توجد بيانات") {
  return `<tr><td colspan="${columns}">${emptyState(message, "جرّب تغيير الفلاتر أو إضافة اجتماع جديد.")}</td></tr>`;
}

function emptyState(title, message) {
  return `<div class="empty-state">${ICONS.empty}<h3>${title}</h3><p>${message}</p></div>`;
}

function openMeetingDrawer(id) {
  const meeting = state.meetings.find((item) => item.id === Number(id));
  if (!meeting) return;
  const relatedActions = relatedActionsForMeeting(meeting.id);
  const openRelatedActions = relatedActions.filter((action) => action.status !== "مكتمل" && action.meetingId === meeting.id);
  $("#drawerTitle").textContent = meeting.title;
  $("#drawerContent").innerHTML = `
    <div class="detail-hero">
      <div class="detail-badges">
        <span class="type-badge" style="--type-color:${typeColor(meeting.type)}">${TYPES[meeting.type]?.label || meeting.type}</span>
        <span class="priority-badge ${priorityClass(meeting.priority)}">${meeting.priority} · ${meeting.score} نقطة</span>
        <span class="status-badge ${statusClass(meeting.status)}">${meeting.status}</span>
        ${meeting.source === "excel" ? '<span class="status-badge scheduled">مستورد من Excel</span>' : ""}
      </div>
      <strong>${escapeHtml(meeting.objective)}</strong>
      <small>${escapeHtml(meeting.number)}</small>
    </div>
    <div class="detail-grid">
      <div class="detail-item"><span>التاريخ</span><strong>${formatDate(parseDate(meeting.date))}</strong></div>
      <div class="detail-item"><span>الوقت والمدة</span><strong>${meeting.start} - ${meeting.end} · ${durationText(meeting)}</strong></div>
      <div class="detail-item"><span>الجهة المالكة</span><strong>${escapeHtml(meeting.agency)}</strong></div>
      <div class="detail-item"><span>النمط والموقع</span><strong>${escapeHtml(meeting.mode)} · ${escapeHtml(meeting.location)}</strong></div>
    </div>
    <section class="detail-section">
      <h3>الحضور</h3>
      <p>${meeting.attendees.map(escapeHtml).join("، ") || "لم يحدد"}</p>
    </section>
    <section class="detail-section">
      <h3>جدول الأعمال</h3>
      <ul>${meeting.agenda.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>
    </section>
    <section class="detail-section">
      <h3>البيانات المطلوبة قبل الاجتماع</h3>
      <ul>${meeting.preData.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>
    </section>
    <section class="detail-section">
      <h3>المخرجات المتوقعة</h3>
      <p>${escapeHtml(meeting.outputs)}</p>
    </section>
    <section class="detail-section">
      <h3>الإجراءات المرتبطة (${relatedActions.length})</h3>
      ${relatedActions.length ? relatedActions.map((action) => `
        <div class="detail-item">
          <span>${action.id} · الاستحقاق ${formatShortDate(action.due)}${action.carriedCount ? ` · رُحّلت ${action.carriedCount} مرة` : ""}</span>
          <strong>${escapeHtml(action.title)}</strong>
          <span class="status-badge ${taskStatusClass(action.status)}">${escapeHtml(action.status)}</span>
        </div>
      `).join("") : "<p>لا توجد إجراءات مسجلة.</p>"}
    </section>
    <div class="drawer-actions">
      <button class="primary-button" type="button" data-edit="${meeting.id}">${ICONS.edit} تعديل الاجتماع</button>
      ${openRelatedActions.length ? `<button class="secondary-button" type="button" data-follow-up="${meeting.id}">${ICONS.meetings} محضر متابعة جديد (${openRelatedActions.length})</button>` : ""}
      <button class="secondary-button" type="button" data-close-drawer>إغلاق</button>
    </div>
  `;
  $("#detailsDrawer").classList.add("open");
  $("#drawerBackdrop").classList.add("open");
  $("#detailsDrawer").setAttribute("aria-hidden", "false");
  bindViewEvents($("#drawerContent"));
}

function closeDrawer() {
  $("#detailsDrawer").classList.remove("open");
  $("#drawerBackdrop").classList.remove("open");
  $("#detailsDrawer").setAttribute("aria-hidden", "true");
}

function resetMeetingForm(date = localDateKey(new Date())) {
  $("#meetingForm").reset();
  $("#meetingId").value = "";
  $("#meetingDate").value = date;
  $("#meetingStart").value = "08:30";
  $("#meetingEnd").value = "09:30";
  $("#meetingStatus").value = "مؤكد";
  $("#carryFromMeetingId").value = "";
  $("#carryoverPanel").hidden = false;
  $("#carryoverDescription").textContent = "يتم عرض المهام غير المكتملة للجهة المختارة وترحيل المحدد منها إلى الاجتماع الجديد.";
  $("#modalTitle").textContent = "إضافة اجتماع جديد";
  $$("#priorityCriteria input").forEach((input) => { input.checked = false; });
  $("#formError").classList.remove("show");
  updatePriorityPreview();
  renderCarryoverTasks();
}

function openMeetingModal(id = null, date = null, carryFromId = null) {
  closeDrawer();
  if (id) {
    const meeting = state.meetings.find((item) => item.id === Number(id));
    if (!meeting) return;
    $("#modalTitle").textContent = "تعديل بيانات الاجتماع";
    $("#meetingId").value = meeting.id;
    $("#meetingTitle").value = meeting.title;
    $("#meetingType").value = meeting.type;
    $("#meetingAgency").value = meeting.agency;
    $("#meetingDate").value = meeting.date;
    $("#meetingStart").value = meeting.start;
    $("#meetingEnd").value = meeting.end;
    $("#meetingMode").value = meeting.mode;
    $("#meetingStatus").value = meeting.status;
    $("#meetingLocation").value = meeting.location;
    $("#meetingAttendees").value = meeting.attendees.join("، ");
    $("#meetingObjective").value = meeting.objective;
    $("#meetingAgenda").value = meeting.agenda.join("\n");
    $("#meetingOutputs").value = meeting.outputs;
    $$("#priorityCriteria input").forEach((input) => {
      input.checked = meeting.criteria.includes(input.value);
    });
    $("#carryFromMeetingId").value = "";
    $("#carryoverPanel").hidden = true;
    $("#formError").classList.remove("show");
    updatePriorityPreview();
  } else {
    resetMeetingForm(date || localDateKey(new Date()));
    if (carryFromId) {
      const previousMeeting = state.meetings.find((item) => item.id === Number(carryFromId));
      if (previousMeeting) {
        $("#carryFromMeetingId").value = previousMeeting.id;
        $("#meetingTitle").value = `متابعة: ${previousMeeting.title}`;
        $("#meetingType").value = previousMeeting.type;
        $("#meetingAgency").value = previousMeeting.agency;
        $("#meetingObjective").value = "متابعة استكمال المهام المفتوحة من المحضر السابق وتحديث حالتها.";
        $("#meetingAgenda").value = ["مراجعة المهام المرحّلة", "تحديث الإفادات ونسب الإنجاز", "إغلاق المكتمل وتحديد الاستحقاقات الجديدة"].join("\n");
        $("#carryoverDescription").textContent = `المهام المفتوحة من محضر: ${previousMeeting.title}`;
        renderCarryoverTasks(previousMeeting.id);
      }
    }
  }
  $("#modalBackdrop").classList.add("open");
  $(".modal").scrollTop = 0;
}

function carryoverCandidates(sourceMeetingId = null) {
  const agency = $("#meetingAgency").value;
  return state.actions.filter((action) => {
    if (action.status === "مكتمل") return false;
    if (sourceMeetingId) return action.meetingId === Number(sourceMeetingId);
    const currentMeeting = state.meetings.find((meeting) => meeting.id === action.meetingId);
    const originMeeting = state.meetings.find((meeting) => meeting.id === action.originMeetingId);
    return currentMeeting?.agency === agency || originMeeting?.agency === agency;
  });
}

function renderCarryoverTasks(sourceMeetingId = null) {
  if ($("#carryoverPanel").hidden) return;
  const sourceId = sourceMeetingId || Number($("#carryFromMeetingId").value) || null;
  const tasks = carryoverCandidates(sourceId);
  $("#carryoverTasks").innerHTML = tasks.length ? tasks.map((action) => {
    const sourceMeeting = state.meetings.find((meeting) => meeting.id === action.meetingId);
    return `
      <label class="carryover-task">
        <input type="checkbox" value="${action.id}" checked />
        <span class="carryover-task-copy">
          <strong>${escapeHtml(action.title)}</strong>
          <small>${escapeHtml(action.owner)} · ${escapeHtml(sourceMeeting?.title || "محضر سابق")}</small>
        </span>
        <span class="priority-badge ${priorityClass(action.priority)}">${escapeHtml(action.status)}</span>
      </label>
    `;
  }).join("") : '<div class="carryover-empty">لا توجد مهام غير مكتملة مرتبطة بهذه الجهة.</div>';
}

function closeMeetingModal() {
  $("#modalBackdrop").classList.remove("open");
}

function selectedCriteria() {
  return $$("#priorityCriteria input:checked").map((input) => input.value);
}

function selectedPriorityScore() {
  return $$("#priorityCriteria input:checked").reduce((sum, input) => sum + Number(input.dataset.points), 0);
}

function updatePriorityPreview() {
  const score = selectedPriorityScore();
  const label = priorityFromScore(score);
  $("#priorityScore").textContent = score;
  $("#priorityLabel").textContent = label;
  $("#priorityLabel").className = `priority-badge ${priorityClass(label)}`;
}

function submitMeetingForm(event) {
  event.preventDefault();
  const start = $("#meetingStart").value;
  const end = $("#meetingEnd").value;
  const error = $("#formError");
  if (timeToMinutes(end) <= timeToMinutes(start)) {
    error.textContent = "يجب أن يكون وقت النهاية بعد وقت البداية.";
    error.classList.add("show");
    return;
  }

  const date = $("#meetingDate").value;
  const id = Number($("#meetingId").value);
  const conflict = state.meetings.find((meeting) =>
    meeting.id !== id &&
    meeting.date === date &&
    start < meeting.end &&
    end > meeting.start &&
    meeting.status !== "ملغي"
  );
  if (conflict) {
    error.textContent = `يوجد تعارض زمني مع اجتماع: ${conflict.title}. عدّل الوقت للمتابعة.`;
    error.classList.add("show");
    return;
  }

  const score = selectedPriorityScore();
  const existing = state.meetings.find((meeting) => meeting.id === id);
  const nextId = existing ? existing.id : Math.max(0, ...state.meetings.map((meeting) => meeting.id)) + 1;
  const carriedActionIds = existing ? (existing.carriedActionIds || []) : $$("#carryoverTasks input:checked").map((input) => input.value);
  const meeting = {
    ...(existing || {}),
    id: nextId,
    number: existing?.number || `M-${String(nextId).padStart(3, "0")}`,
    source: existing?.source || "local",
    isHistorical: existing?.isHistorical || false,
    minutesAvailable: existing?.minutesAvailable || false,
    title: $("#meetingTitle").value.trim(),
    type: $("#meetingType").value,
    agency: $("#meetingAgency").value,
    participatingAgency: existing?.participatingAgency || "",
    attendees: $("#meetingAttendees").value.split(/[،,]/).map((item) => item.trim()).filter(Boolean),
    date,
    start,
    end,
    mode: $("#meetingMode").value,
    location: $("#meetingLocation").value.trim() || ($("#meetingMode").value === "عن بُعد" ? "Microsoft Teams" : "قاعة الاجتماعات"),
    objective: $("#meetingObjective").value.trim() || "متابعة الموضوع واتخاذ القرارات المطلوبة.",
    agenda: $("#meetingAgenda").value.split("\n").map((item) => item.trim()).filter(Boolean),
    preData: existing?.preData || ["تقرير الأداء المحدث", "البيانات الداعمة"],
    outputs: $("#meetingOutputs").value.trim() || "قرارات وإجراءات محددة.",
    decisions: existing?.decisions || [],
    status: $("#meetingStatus").value,
    score,
    priority: priorityFromScore(score),
    criteria: selectedCriteria(),
    notes: existing?.notes || "",
    carriedActionIds
  };

  if (existing) {
    state.meetings = state.meetings.map((item) => item.id === id ? meeting : item);
    showToast("تم تحديث بيانات الاجتماع. اضغط «حفظ الكل» لتثبيت التغييرات.");
  } else {
    state.meetings.push(meeting);
    if (carriedActionIds.length) {
      state.actions = state.actions.map((action) => {
        if (!carriedActionIds.includes(action.id) || action.status === "مكتمل") return action;
        const previousMeetingId = action.meetingId;
        return {
          ...action,
          meetingId: nextId,
          meetingHistory: [...new Set([...(action.meetingHistory || []), previousMeetingId])],
          carriedFromMeetingId: previousMeetingId,
          carriedCount: (action.carriedCount || 0) + 1,
          lastCarriedAt: date
        };
      });
    }
    showToast(carriedActionIds.length ? `تم إنشاء المحضر وترحيل ${carriedActionIds.length} مهمة. اضغط «حفظ الكل».` : "تمت إضافة الاجتماع. اضغط «حفظ الكل» لتثبيته.");
  }
  markUnsavedChanges();
  closeMeetingModal();
  renderApp();
}

function deleteMeeting(id) {
  const meeting = state.meetings.find((item) => item.id === Number(id));
  if (!meeting) return;
  if (!window.confirm(`هل تريد حذف اجتماع "${meeting.title}"؟`)) return;
  state.meetings = state.meetings.filter((item) => item.id !== meeting.id);
  state.actions = state.actions.flatMap((action) => {
    if (action.meetingId !== meeting.id) return [action];
    const history = [...(action.meetingHistory || [])];
    const previousMeetingId = history.pop();
    if (previousMeetingId) {
      return [{
        ...action,
        meetingId: previousMeetingId,
        meetingHistory: history,
        carriedFromMeetingId: history.at(-1) || null,
        carriedCount: Math.max(0, (action.carriedCount || 0) - 1)
      }];
    }
    return action.originMeetingId === meeting.id ? [] : [{ ...action, meetingId: action.originMeetingId }];
  });
  markUnsavedChanges();
  closeDrawer();
  renderApp();
  showToast("تم حذف الاجتماع والإجراءات المرتبطة به. اضغط «حفظ الكل» لتثبيت الحذف.");
}

function updateActionStatus(id, status) {
  state.actions = state.actions.map((action) => action.id === id ? {
    ...action,
    status,
    completedAt: status === "مكتمل" ? localDateKey(new Date()) : null
  } : action);
  markUnsavedChanges();
  renderApp();
  showToast(status === "مكتمل" ? "تم إغلاق المهمة. اضغط «حفظ الكل» لتثبيت التغيير." : `تم تحديث حالة المهمة إلى: ${status}. اضغط «حفظ الكل».`);
}

function updateActionFeedback(id, feedback) {
  state.actions = state.actions.map((action) => action.id === id ? {
    ...action,
    feedback: feedback.trim()
  } : action);
  markUnsavedChanges();
  showToast("تم تحديث إفادة المهمة. اضغط «حفظ الكل» لتثبيتها.");
}

function showTemplate(title) {
  const content = {
    "أجندة قبل الاجتماع": ["الهدف والمخرج المتوقع", "3 إلى 5 محاور رئيسية", "نطاق الاجتماع", "التحديات والأثر", "الحلول والبدائل والدعم المطلوب"],
    "محضر اجتماع": ["بيانات الاجتماع والحضور", "ملخص المناقشات", "القرارات المعتمدة", "الإجراءات والمسؤوليات", "تواريخ الاستحقاق"],
    "متابعة القرارات": ["نص القرار", "صاحب الصلاحية", "الجهة المنفذة", "حالة التنفيذ", "تاريخ الإغلاق"],
    "متابعة الإجراءات": ["وصف الإجراء", "المسؤول", "الأولوية", "تاريخ الاستحقاق", "حالة الإغلاق"],
    "الملخص التنفيذي اليومي": ["اجتماعات اليوم", "الأولويات العالية", "القرارات المطلوبة", "الإجراءات المفتوحة", "المخاطر والتصعيدات"],
    "الملخص الأسبوعي": ["الاجتماعات المنعقدة", "نسبة الالتزام", "أبرز القرارات", "الإجراءات المتأخرة", "خطة الأسبوع القادم"]
  }[title] || [];
  $("#drawerTitle").textContent = title;
  $("#drawerContent").innerHTML = `
    <div class="detail-hero">
      <span class="template-card-icon">${ICONS.file}</span>
      <strong>${title}</strong>
      <small>نموذج تشغيلي موحد قابل للتعبئة والطباعة.</small>
    </div>
    <section class="detail-section">
      <h3>حقول النموذج</h3>
      <ul>${content.map((item) => `<li>${item}</li>`).join("")}</ul>
    </section>
    <section class="detail-section">
      <h3>إرشادات الاستخدام</h3>
      <p>يُستكمل النموذج من مالك الاجتماع، ويُراجع قبل المشاركة لضمان وضوح المسؤوليات والمخرجات.</p>
    </section>
    <div class="drawer-actions">
      <button class="secondary-button" type="button" data-print>${ICONS.print} طباعة النموذج</button>
      <button class="primary-button" type="button" data-close-drawer>إغلاق</button>
    </div>
  `;
  $("#detailsDrawer").classList.add("open");
  $("#drawerBackdrop").classList.add("open");
  $("#detailsDrawer").setAttribute("aria-hidden", "false");
  bindViewEvents($("#drawerContent"));
}

function bindViewEvents(scope = $("#app")) {
  $$("[data-view-link]", scope).forEach((button) => button.addEventListener("click", () => navigate(button.dataset.viewLink)));
  $$("[data-add-meeting]", scope).forEach((button) => button.addEventListener("click", () => openMeetingModal()));
  $$("[data-detail]", scope).forEach((button) => button.addEventListener("click", (event) => {
    event.stopPropagation();
    if (button.dataset.detail) openMeetingDrawer(button.dataset.detail);
  }));
  $$("[data-edit]", scope).forEach((button) => button.addEventListener("click", () => openMeetingModal(button.dataset.edit)));
  $$("[data-delete]", scope).forEach((button) => button.addEventListener("click", () => deleteMeeting(button.dataset.delete)));
  $$("[data-close-drawer]", scope).forEach((button) => button.addEventListener("click", closeDrawer));
  $$("[data-print]", scope).forEach((button) => button.addEventListener("click", () => window.print()));
  $$("[data-template]", scope).forEach((button) => button.addEventListener("click", () => showTemplate(button.dataset.template)));
  $$("[data-follow-up]", scope).forEach((button) => button.addEventListener("click", () => openMeetingModal(null, null, button.dataset.followUp)));
  $$("[data-upload-actions]", scope).forEach((button) => button.addEventListener("click", () => $("#actionsExcelInput").click()));

  const search = $("#meetingSearch", scope);
  if (search) search.addEventListener("input", (event) => {
    const query = event.target.value.toLowerCase();
    state.meetingSearch = event.target.value;
    let visible = 0;
    $$("[data-meeting-row]", scope).forEach((row) => {
      const matches = row.dataset.search.includes(query);
      row.classList.toggle("search-hidden", !matches);
      if (matches) visible += 1;
    });
    const count = $("#meetingSearchCount", scope);
    if (count) count.textContent = `${visible} نتيجة`;
  });

  const calendarNext = $("[data-calendar-next]", scope);
  if (calendarNext) calendarNext.addEventListener("click", () => {
    state.calendarDate = new Date(state.calendarDate.getFullYear(), state.calendarDate.getMonth() + 1, 1);
    renderApp();
  });
  const calendarPrev = $("[data-calendar-prev]", scope);
  if (calendarPrev) calendarPrev.addEventListener("click", () => {
    state.calendarDate = new Date(state.calendarDate.getFullYear(), state.calendarDate.getMonth() - 1, 1);
    renderApp();
  });
  const calendarToday = $("[data-calendar-today]", scope);
  if (calendarToday) calendarToday.addEventListener("click", () => {
    state.calendarDate = new Date();
    renderApp();
  });

  $$("[data-add-date]", scope).forEach((day) => day.addEventListener("dblclick", (event) => {
    if (!event.target.closest("[data-detail]")) openMeetingModal(null, day.dataset.addDate);
  }));

  $$("[data-action-status]", scope).forEach((select) => select.addEventListener("change", () => updateActionStatus(select.dataset.actionStatus, select.value)));
  $$("[data-action-feedback]", scope).forEach((input) => input.addEventListener("change", () => updateActionFeedback(input.dataset.actionFeedback, input.value)));

  const actionDateFilter = $("#actionDateFilter", scope);
  if (actionDateFilter) actionDateFilter.addEventListener("change", (event) => {
    state.actionFilters.date = event.target.value;
    renderApp();
  });
  const actionStatusFilter = $("#actionStatusFilter", scope);
  if (actionStatusFilter) actionStatusFilter.addEventListener("change", (event) => {
    state.actionFilters.status = event.target.value;
    renderApp();
  });
  const actionAgencyFilter = $("#actionAgencyFilter", scope);
  if (actionAgencyFilter) actionAgencyFilter.addEventListener("change", (event) => {
    state.actionFilters.agency = event.target.value;
    renderApp();
  });
  const actionMeetingFilter = $("#actionMeetingFilter", scope);
  if (actionMeetingFilter) actionMeetingFilter.addEventListener("change", (event) => {
    state.actionFilters.meeting = event.target.value;
    renderApp();
  });
  const actionOwnerFilter = $("#actionOwnerFilter", scope);
  if (actionOwnerFilter) actionOwnerFilter.addEventListener("change", (event) => {
    state.actionFilters.owner = event.target.value;
    renderApp();
  });
  const actionEscalationFilter = $("#actionEscalationFilter", scope);
  if (actionEscalationFilter) actionEscalationFilter.addEventListener("change", (event) => {
    state.actionFilters.escalation = event.target.value;
    renderApp();
  });
  const clearActionFilters = $("#clearActionFilters", scope);
  if (clearActionFilters) clearActionFilters.addEventListener("click", () => {
    state.actionFilters = { date: "", status: "all", agency: "all", meeting: "all", owner: "all", escalation: "all" };
    renderApp();
  });

  const exportToday = $("[data-export-today]", scope);
  if (exportToday) exportToday.addEventListener("click", exportTodayPng);
  const exportWeek = $("[data-export-week]", scope);
  if (exportWeek) exportWeek.addEventListener("click", exportWeekPng);
  const exportGantt = $("[data-export-gantt]", scope);
  if (exportGantt) exportGantt.addEventListener("click", exportGanttPng);
}

function navigate(view) {
  state.activeView = view;
  state.meetingSearch = view === "meetings" ? state.meetingSearch : "";
  document.body.classList.remove("sidebar-open");
  renderApp();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function makeCanvas(width, height) {
  const canvas = document.createElement("canvas");
  const scale = 2;
  canvas.width = width * scale;
  canvas.height = height * scale;
  canvas.style.width = `${width}px`;
  canvas.style.height = `${height}px`;
  const ctx = canvas.getContext("2d");
  ctx.scale(scale, scale);
  ctx.direction = "rtl";
  ctx.textBaseline = "middle";
  return { canvas, ctx, width, height };
}

function drawExportHeader(ctx, width, title, subtitle) {
  const gradient = ctx.createLinearGradient(0, 0, width, 0);
  gradient.addColorStop(0, "#0b4537");
  gradient.addColorStop(1, "#087052");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, width, 110);
  ctx.fillStyle = "#ffffff";
  ctx.textAlign = "right";
  ctx.font = "700 28px Segoe UI, Arial";
  ctx.fillText(title, width - 38, 40);
  ctx.fillStyle = "#cce8dc";
  ctx.font = "16px Segoe UI, Arial";
  ctx.fillText(subtitle, width - 38, 76);
  ctx.textAlign = "left";
  ctx.fillStyle = "#ffffff";
  ctx.font = "700 15px Segoe UI, Arial";
  ctx.fillText("أمانة منطقة المدينة المنورة", 38, 54);
}

function drawTable(ctx, width, y, columns, rows, rowHeight = 62) {
  const margin = 30;
  const available = width - margin * 2;
  const totalWeight = columns.reduce((sum, col) => sum + col.weight, 0);
  const colWidths = columns.map((col) => (available * col.weight) / totalWeight);
  const xPositions = [];
  let cursor = width - margin;
  colWidths.forEach((colWidth) => {
    xPositions.push(cursor);
    cursor -= colWidth;
  });
  ctx.fillStyle = "#edf4f0";
  ctx.fillRect(margin, y, available, 42);
  columns.forEach((col, index) => {
    ctx.fillStyle = "#50645c";
    ctx.textAlign = "right";
    ctx.font = "700 13px Segoe UI, Arial";
    ctx.fillText(col.label, xPositions[index] - 10, y + 21);
  });
  rows.forEach((row, rowIndex) => {
    const rowY = y + 42 + rowIndex * rowHeight;
    ctx.fillStyle = rowIndex % 2 ? "#f7faf8" : "#ffffff";
    ctx.fillRect(margin, rowY, available, rowHeight);
    ctx.strokeStyle = "#dfe7e2";
    ctx.beginPath();
    ctx.moveTo(margin, rowY + rowHeight);
    ctx.lineTo(width - margin, rowY + rowHeight);
    ctx.stroke();
    columns.forEach((col, index) => {
      ctx.fillStyle = "#17231f";
      ctx.textAlign = "right";
      ctx.font = index === 1 ? "700 13px Segoe UI, Arial" : "13px Segoe UI, Arial";
      const text = String(row[col.key] ?? "");
      ctx.fillText(truncateCanvasText(ctx, text, colWidths[index] - 18), xPositions[index] - 10, rowY + rowHeight / 2);
    });
  });
}

function truncateCanvasText(ctx, text, maxWidth) {
  if (ctx.measureText(text).width <= maxWidth) return text;
  let output = text;
  while (output.length > 3 && ctx.measureText(`${output}…`).width > maxWidth) output = output.slice(0, -1);
  return `${output}…`;
}

function downloadCanvas(canvas, filename) {
  const link = document.createElement("a");
  link.download = filename;
  link.href = canvas.toDataURL("image/png");
  link.click();
  showToast("تم إنشاء الصورة وتنزيلها بنجاح.");
}

function exportTodayPng() {
  const today = localDateKey(new Date());
  const meetings = sortMeetings(filteredMeetings().filter((meeting) => meeting.date === today));
  if (!meetings.length) {
    showToast("لا توجد اجتماعات اليوم لتصديرها.", true);
    return;
  }
  const height = 190 + meetings.length * 64;
  const { canvas, ctx, width } = makeCanvas(1400, height);
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, width, height);
  drawExportHeader(ctx, width, "اجتماعات اليوم", `${formatDate(new Date())} · البرنامج التنفيذي لنائب الأمين للبنية التحتية`);
  drawTable(ctx, width, 140, [
    { key: "time", label: "الوقت", weight: 0.8 },
    { key: "title", label: "الموضوع", weight: 2.3 },
    { key: "agency", label: "الجهة", weight: 1.5 },
    { key: "type", label: "النوع", weight: 1 },
    { key: "priority", label: "الأولوية", weight: 1 },
    { key: "status", label: "الحالة", weight: 1 }
  ], meetings.map((m) => ({ time: m.start, title: m.title, agency: m.agency, type: m.type, priority: m.priority, status: m.status })));
  downloadCanvas(canvas, `اجتماعات-اليوم-${today}.png`);
}

function exportWeekPng() {
  const week = getWeekDates();
  const meetings = filteredMeetings();
  const rows = week.flatMap((day) => sortMeetings(meetings.filter((meeting) => meeting.date === day.key)).map((meeting) => ({
    day: day.day,
    time: meeting.start,
    title: meeting.title,
    agency: meeting.agency,
    priority: meeting.priority
  })));
  if (!rows.length) {
    showToast("لا توجد اجتماعات في الأسبوع لتصديرها.", true);
    return;
  }
  const height = 190 + rows.length * 58;
  const { canvas, ctx, width } = makeCanvas(1400, height);
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, width, height);
  drawExportHeader(ctx, width, "الجدول الأسبوعي للاجتماعات", `${formatShortDate(week[0].key)} إلى ${formatShortDate(week[4].key)} · الأحد إلى الخميس`);
  drawTable(ctx, width, 140, [
    { key: "day", label: "اليوم", weight: 1 },
    { key: "time", label: "الوقت", weight: 0.8 },
    { key: "title", label: "الموضوع", weight: 2.5 },
    { key: "agency", label: "الجهة", weight: 1.7 },
    { key: "priority", label: "الأولوية", weight: 1 }
  ], rows, 58);
  downloadCanvas(canvas, `الجدول-الأسبوعي-${week[0].key}.png`);
}

function exportGanttPng() {
  const week = getWeekDates();
  const meetings = filteredMeetings();
  const width = 1500;
  const height = 610;
  const { canvas, ctx } = makeCanvas(width, height);
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, width, height);
  drawExportHeader(ctx, width, "مخطط Gantt للاجتماعات", `${formatShortDate(week[0].key)} إلى ${formatShortDate(week[4].key)} · 8:00 ص حتى 6:00 م`);
  const margin = 40;
  const labelWidth = 170;
  const trackX = margin;
  const trackWidth = width - margin * 2 - labelWidth;
  const startMinute = 8 * 60;
  const totalMinutes = 10 * 60;
  for (let i = 0; i <= 10; i += 1) {
    const x = trackX + (trackWidth / 10) * i;
    ctx.strokeStyle = "#dfe7e2";
    ctx.beginPath();
    ctx.moveTo(x, 155);
    ctx.lineTo(x, 560);
    ctx.stroke();
    if (i < 10) {
      ctx.fillStyle = "#697771";
      ctx.textAlign = "center";
      ctx.font = "12px Segoe UI, Arial";
      ctx.fillText(`${String(i + 8).padStart(2, "0")}:00`, x + trackWidth / 20, 140);
    }
  }
  week.forEach((day, dayIndex) => {
    const y = 175 + dayIndex * 76;
    ctx.fillStyle = dayIndex % 2 ? "#f7faf8" : "#ffffff";
    ctx.fillRect(margin, y - 25, width - margin * 2, 70);
    ctx.fillStyle = "#17231f";
    ctx.textAlign = "right";
    ctx.font = "700 15px Segoe UI, Arial";
    ctx.fillText(day.day, width - margin, y);
    const dayMeetings = sortMeetings(meetings.filter((meeting) => meeting.date === day.key));
    dayMeetings.forEach((meeting, index) => {
      const x = trackX + ((timeToMinutes(meeting.start) - startMinute) / totalMinutes) * trackWidth;
      const barWidth = Math.max(42, ((timeToMinutes(meeting.end) - timeToMinutes(meeting.start)) / totalMinutes) * trackWidth);
      const barY = y - 16 + (index % 2) * 30;
      ctx.fillStyle = typeColor(meeting.type);
      roundRect(ctx, x, barY, barWidth, 24, 6);
      ctx.fill();
      ctx.fillStyle = "#ffffff";
      ctx.textAlign = "center";
      ctx.font = "700 10px Segoe UI, Arial";
      ctx.fillText(truncateCanvasText(ctx, meeting.title, barWidth - 10), x + barWidth / 2, barY + 12);
    });
  });
  downloadCanvas(canvas, `مخطط-Gantt-${week[0].key}.png`);
}

function roundRect(ctx, x, y, width, height, radius) {
  const r = Math.min(radius, width / 2, height / 2);
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + width, y, x + width, y + height, r);
  ctx.arcTo(x + width, y + height, x, y + height, r);
  ctx.arcTo(x, y + height, x, y, r);
  ctx.arcTo(x, y, x + width, y, r);
  ctx.closePath();
}

function showToast(message, isError = false) {
  const toast = $("#toast");
  toast.textContent = message;
  toast.classList.toggle("error", isError);
  toast.classList.add("show");
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => toast.classList.remove("show"), 2800);
}

function applyAuthState() {
  const authState = sessionStorage.getItem(AUTH_KEY);
  const authenticated = authState === "authenticated" || authState?.startsWith("authenticated:");
  document.body.classList.toggle("auth-locked", !authenticated);
  $("#loginScreen").hidden = authenticated;
  if (!authenticated) {
    $("#loginUsername").focus();
  }
}

function getSelectedRole() {
  return "admin";
}

function submitLogin(event) {
  event.preventDefault();
  const username = $("#loginUsername").value.trim();
  const password = $("#loginPassword").value;
  const role = username === DEFAULT_CREDENTIALS.admin.username || username === DEFAULT_CREDENTIALS.user.username
    ? (username === DEFAULT_CREDENTIALS.admin.username ? "admin" : "user")
    : null;
  const credentials = role ? DEFAULT_CREDENTIALS[role] : null;

  if (credentials && username === credentials.username && password === credentials.password) {
    sessionStorage.setItem(AUTH_KEY, `authenticated:${role}`);
    $("#loginError").classList.remove("show");
    $("#loginForm").reset();
    applyAuthState();
    const roleLabel = role === "admin" ? "مدير النظام" : "المستخدم";
    showToast(`مرحبًا بك، تم تسجيل الدخول ك${roleLabel}.`);
    return;
  }
  $("#loginError").textContent = "اسم المستخدم أو كلمة المرور غير صحيحة.";
  $("#loginError").classList.add("show");
}

function logout() {
  if (state.hasUnsavedChanges && !window.confirm("توجد تعديلات غير محفوظة. هل تريد تسجيل الخروج دون حفظها؟")) return;
  sessionStorage.removeItem(AUTH_KEY);
  closeDrawer();
  closeMeetingModal();
  closeImportModal();
  document.body.classList.remove("sidebar-open");
  applyAuthState();
}

function bindGlobalEvents() {
  $("#loginForm").addEventListener("submit", submitLogin);
  $("#togglePassword").addEventListener("click", () => {
    const password = $("#loginPassword");
    const visible = password.type === "text";
    password.type = visible ? "password" : "text";
    $("#togglePassword").textContent = visible ? "إظهار" : "إخفاء";
  });
  $("#logoutButton").addEventListener("click", logout);
  $("#mainNav").addEventListener("click", (event) => {
    const button = event.target.closest("[data-view]");
    if (button) navigate(button.dataset.view);
  });
  $("#quickAddMeeting").addEventListener("click", () => openMeetingModal());
  $("#saveAllChanges").addEventListener("click", saveAllChanges);
  $("#closeDrawer").addEventListener("click", closeDrawer);
  $("#drawerBackdrop").addEventListener("click", closeDrawer);
  $("#closeModal").addEventListener("click", closeMeetingModal);
  $("#cancelModal").addEventListener("click", closeMeetingModal);
  $("#modalBackdrop").addEventListener("click", (event) => {
    if (event.target === $("#modalBackdrop")) closeMeetingModal();
  });
  $("#actionsExcelInput").addEventListener("change", handleActionsExcelFile);
  $("#closeImportModal").addEventListener("click", closeImportModal);
  $("#cancelImportModal").addEventListener("click", closeImportModal);
  $("#confirmExcelImport").addEventListener("click", confirmActionsExcelImport);
  $("#importModalBackdrop").addEventListener("click", (event) => {
    if (event.target === $("#importModalBackdrop")) closeImportModal();
  });
  $("#meetingForm").addEventListener("submit", submitMeetingForm);
  $("#priorityCriteria").addEventListener("change", updatePriorityPreview);
  $("#meetingAgency").addEventListener("change", () => {
    if (!$("#meetingId").value && !$("#carryFromMeetingId").value) renderCarryoverTasks();
  });

  ["agency", "type", "priority", "status"].forEach((key) => {
    $(`#${key}Filter`).addEventListener("change", (event) => {
      state.filters[key] = event.target.value;
      renderApp();
    });
  });
  $("#clearFilters").addEventListener("click", () => {
    state.filters = { agency: "all", type: "all", priority: "all", status: "all" };
    renderApp();
  });

  $("#themeToggle").addEventListener("click", () => {
    document.body.classList.toggle("dark");
    localStorage.setItem(THEME_KEY, document.body.classList.contains("dark") ? "dark" : "light");
    $("#themeToggle").innerHTML = document.body.classList.contains("dark") ? ICONS.sun : ICONS.moon;
  });
  $("#sidebarCollapse").addEventListener("click", () => document.body.classList.toggle("sidebar-collapsed"));
  $("#mobileMenu").addEventListener("click", () => document.body.classList.toggle("sidebar-open"));
  document.addEventListener("keydown", (event) => {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "s") {
      event.preventDefault();
      saveAllChanges();
      return;
    }
    if (event.key === "Escape") {
      closeDrawer();
      closeMeetingModal();
      closeImportModal();
      document.body.classList.remove("sidebar-open");
    }
  });
  window.addEventListener("beforeunload", (event) => {
    if (!state.hasUnsavedChanges) return;
    event.preventDefault();
    event.returnValue = "";
  });
}

function initialize() {
  if (localStorage.getItem(THEME_KEY) === "dark") document.body.classList.add("dark");
  loadData();
  setupStaticUi();
  bindGlobalEvents();
  renderApp();
  applyAuthState();
}

initialize();
