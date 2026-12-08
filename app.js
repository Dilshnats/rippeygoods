(() => {
"use strict";
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
const reduce = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);

/* ---------- icons: constant markup only, never data ---------- */
const AMAZON = '<svg viewBox="0 0 40 40"><rect class="o" x="2" y="2" width="36" height="36" rx="11" fill="#232F3E"/><text x="20" y="22" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="17" font-weight="700" fill="#fff">a</text><path d="M10.5 24.5q9.5 6.5 19 0" fill="none" stroke="#FF9900" stroke-width="3" stroke-linecap="round"/><path d="M26.6 22.4l3.3 1.9-1.2 3.4" fill="none" stroke="#FF9900" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const TT_NOTE = 'd="M21.5 10.5V24a5 5 0 1 1-5-5M21.5 10.5c.8 3.2 3.2 5.4 6.4 5.6"';
const I = {
  pinterest: '<svg viewBox="0 0 40 40"><rect class="o" x="2" y="2" width="36" height="36" rx="11" fill="#E60023"/><path d="M15.6 22.6C13 17 16.6 11.4 21.6 11.4c5 0 7 3.6 6.5 7.2-.6 4-3.5 6.5-6.5 6.5-1.5 0-2.5-.6-2.8-1.4M19.6 17.4 16.6 31" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  instagram: '<svg viewBox="0 0 40 40"><rect class="o" x="2" y="2" width="36" height="36" rx="11" fill="url(#igg)"/><rect x="11" y="11" width="18" height="18" rx="5.5" fill="none" stroke="#fff" stroke-width="3"/><circle cx="20" cy="20" r="4.4" fill="none" stroke="#fff" stroke-width="3"/><circle cx="25.4" cy="14.6" r="1.5" fill="#fff"/></svg>',
  tiktok: '<svg viewBox="0 0 40 40"><rect class="o" x="2" y="2" width="36" height="36" rx="11" fill="#111"/><g fill="none" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"><path stroke="#25F4EE" transform="translate(-1.2 -1)" ' + TT_NOTE + '/><path stroke="#FE2C55" transform="translate(1.2 1)" ' + TT_NOTE + '/><path stroke="#fff" ' + TT_NOTE + '/></g></svg>',
  etsy: '<svg viewBox="0 0 40 40"><rect class="o" x="2" y="2" width="36" height="36" rx="11" fill="#F1641E"/><text x="20" y="28.5" text-anchor="middle" font-family="Georgia,\'Times New Roman\',serif" font-size="23" font-weight="700" fill="#fff">E</text></svg>',
  kdp: AMAZON,
  merch: AMAZON,
  redbubble: '<svg viewBox="0 0 40 40"><rect class="o" x="2" y="2" width="36" height="36" rx="11" fill="#E41321"/><text x="20" y="26.5" text-anchor="middle" font-family="Fredoka,Arial,sans-serif" font-size="16" font-weight="700" fill="#fff">rb</text></svg>',
  zazzle: '<svg viewBox="0 0 40 40"><rect class="o" x="2" y="2" width="36" height="36" rx="11" fill="#2B9FD8"/><path d="M13 13h14L13 27h14" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  teepublic: '<svg viewBox="0 0 40 40"><rect class="o" x="2" y="2" width="36" height="36" rx="11" fill="#3B4E6B"/><path d="M15 11l3 1.6h4l3-1.6 6 3.6-2.4 4.4-2.6-1.3V29H14V17.7l-2.6 1.3L9 14.6z" fill="#fff"/></svg>',
  ebay: '<svg viewBox="0 0 40 40"><rect class="o" x="2" y="2" width="36" height="36" rx="11" fill="#fff"/><text x="20" y="25" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="12.5" font-weight="700"><tspan fill="#E53238">e</tspan><tspan fill="#0064D2">b</tspan><tspan fill="#F5AF02">a</tspan><tspan fill="#86B817">y</tspan></text></svg>',
  tiktokshop: '<svg viewBox="0 0 40 40"><rect class="o" x="2" y="2" width="36" height="36" rx="11" fill="#111"/><path d="M12 16h16l-1.4 13H13.4z" fill="none" stroke="#fff" stroke-width="2.8" stroke-linejoin="round"/><path d="M16 16v-2a4 4 0 0 1 8 0v2" fill="none" stroke="#fff" stroke-width="2.8" stroke-linecap="round"/><path d="M20.6 19.5v5.2a2 2 0 1 1-2-2" fill="none" stroke="#FE2C55" stroke-width="2" stroke-linecap="round"/></svg>',
  tee: '<svg viewBox="0 0 32 32"><path class="ln" fill="#FFB3CF" d="M11 5l4 2h2l4-2 6.5 4-2.5 5-3-1.5V27H10V12.5L7 14 4.5 9z"/></svg>',
  sweatshirt: '<svg viewBox="0 0 32 32"><path class="ln" fill="#C9B8FF" d="M11 5l4 2h2l4-2 5 3 3 13-3.5 1-3.5-8.5V27H10V13.5L6.5 22 3 21l3-13z"/><path class="ln" fill="none" d="M10 24h12"/></svg>',
  hoodie: '<svg viewBox="0 0 32 32"><path class="ln" fill="#9FD8FF" d="M11 6l4 2h2l4-2 5 3 3 13-3.5 1-3.5-8.5V27H10V14.5L6.5 23 3 22l3-13z"/><path class="ln" fill="#9FD8FF" d="M12 7c0-4 8-4 8 0l-4 3z"/><path class="ln" fill="none" d="M12.5 19h7v4h-7z"/></svg>',
  mug: '<svg viewBox="0 0 32 32"><path class="ln" fill="#FFFFFF" d="M6 9h15v14a4 4 0 0 1-4 4h-7a4 4 0 0 1-4-4z"/><path class="ln" fill="none" d="M21 12h2.5a3.5 3.5 0 0 1 0 7H21"/><path fill="#FF5C9E" d="M13.5 20.5c-3-2.2-4.4-3.6-3.4-5.1.8-1 2.2-.8 3.4.5 1.2-1.3 2.6-1.5 3.4-.5 1 1.5-.4 2.9-3.4 5.1z"/></svg>',
  tote: '<svg viewBox="0 0 32 32"><path class="ln" fill="#F6E3C6" d="M6 12h20l-1.6 16H7.6z"/><path class="ln" fill="none" d="M11 12V9.5a5 5 0 0 1 10 0V12"/></svg>',
  card: '<svg viewBox="0 0 32 32"><path class="ln" fill="#FFD3E3" d="M5 7h22v18H5z"/><path fill="#FF5C9E" d="M16 21.5c-4-3-5.8-4.8-4.5-6.8 1-1.4 3-1.1 4.5.7 1.5-1.8 3.5-2.1 4.5-.7 1.3 2-.5 3.8-4.5 6.8z"/></svg>',
  printable: '<svg viewBox="0 0 32 32"><path class="ln" fill="#FFFFFF" d="M8 4h11l6 6v18H8z"/><path class="ln" fill="#FFE7A6" d="M19 4v6h6"/><path class="ln" fill="none" d="M11.5 15h10M11.5 19h10M11.5 23h6"/></svg>',
  book: '<svg viewBox="0 0 32 32"><path class="ln" fill="#B8E8D2" d="M4.5 7c4-2 8-1.5 11.5 1.2C19.5 5.5 23.5 5 27.5 7v19c-4-1.6-8-1.1-11.5 1.3C12.5 24.9 8.5 24.4 4.5 26z"/><path class="ln" fill="none" d="M16 8.2V27"/></svg>',
  megaphone: '<svg viewBox="0 0 32 32"><path class="ln" fill="#FFB3CF" d="M4 13h5l12-7v20L9 19H4z"/><path class="ln" fill="#FFFFFF" d="M9 19l2 7h3.5l-1.6-7"/><path class="ln" fill="none" d="M25 12c1.8 2.4 1.8 5.6 0 8M27.6 9.5c3 3.8 3 9.2 0 13"/></svg>',
  store: '<svg viewBox="0 0 32 32"><path class="ln" fill="#FFFFFF" d="M6 14h20v13H6z"/><path class="ln" fill="#FF8DBA" d="M4 8l2.5-4h19L28 8v3a3 3 0 0 1-6 0 3 3 0 0 1-6 0 3 3 0 0 1-6 0 3 3 0 0 1-6 0z"/><path class="ln" fill="#FFC93D" d="M13 27v-7h6v7"/></svg>',
  calendar: '<svg viewBox="0 0 32 32"><rect class="ln" fill="#FFFFFF" x="4.5" y="7" width="23" height="21" rx="4"/><path class="ln" fill="#FF8DBA" d="M4.5 11a4 4 0 0 1 4-4h15a4 4 0 0 1 4 4v3h-23z"/><path class="ln" fill="none" d="M10 4.5v5M22 4.5v5"/><circle cx="11" cy="19.5" r="1.6" fill="#41233A"/><circle cx="16" cy="19.5" r="1.6" fill="#41233A"/><circle cx="21" cy="19.5" r="1.8" fill="#FF5C9E"/><circle cx="11" cy="24" r="1.6" fill="#41233A"/><circle cx="16" cy="24" r="1.6" fill="#41233A"/></svg>',
  flame: '<svg viewBox="0 0 32 32"><path class="ln" fill="#FF8A3D" d="M16 3c1 6 8 8.5 8 16a8 8 0 0 1-16 0c0-3.4 1.6-5.6 3.4-7.2 0 2.8 1.2 4.4 2.8 5C13.4 12 12.6 7 16 3z"/><path class="ln" fill="#FFC93D" d="M16 16c.6 2.6 3.5 3.6 3.5 6.6a3.5 3.5 0 0 1-7 0c0-2.2 1.6-3.4 3.5-6.6z"/></svg>',
  sprout: '<svg viewBox="0 0 32 32"><path class="ln" fill="none" d="M16 28V15"/><path class="ln" fill="#7EDCB0" d="M16 17c-6 0-9-4-9-8.5 5.5 0 9 3.3 9 8.5z"/><path class="ln" fill="#4CC995" d="M16 15c0-5.3 3.8-9.3 10-9.3 0 5.6-4 9.3-10 9.3z"/><path class="ln" fill="none" d="M9 28h14"/></svg>',
  seed: '<svg viewBox="0 0 32 32"><path class="ln" fill="#D9A373" d="M16 5c5 4 7.5 9 6 13.5S12.5 26 10.2 22 11 9 16 5z"/><path class="ln" fill="none" d="M15.2 10.5c-1.6 3-2.1 6.2-1.1 9"/></svg>',
  bloom: '<svg viewBox="0 0 32 32"><path class="ln" fill="none" d="M16 18v10"/><path class="ln" fill="#7EDCB0" d="M16 25c-3.5 0-5.5-2-6-4.5 3 0 5.5 1.6 6 4.5z"/><g class="ln" fill="#FF8DBA"><circle cx="16" cy="7.5" r="3.8"/><circle cx="21.5" cy="11.5" r="3.8"/><circle cx="19.5" cy="17.5" r="3.8"/><circle cx="12.5" cy="17.5" r="3.8"/><circle cx="10.5" cy="11.5" r="3.8"/></g><circle class="ln" fill="#FFC93D" cx="16" cy="13" r="3.2"/></svg>',
  trophy: '<svg viewBox="0 0 32 32"><path class="ln" fill="none" d="M9 8H5.5a4 4 0 0 0 4.5 6M23 8h3.5a4 4 0 0 1-4.5 6"/><path class="ln" fill="#FFC93D" d="M9 4h14v8a7 7 0 0 1-14 0z"/><path class="ln" fill="#FFC93D" d="M14 19h4v4h-4z"/><path class="ln" fill="#FF8DBA" d="M10 23h12v5H10z"/></svg>',
  tag: '<svg viewBox="0 0 32 32"><path class="ln" fill="#9FD8FF" d="M4 16.5V6a2 2 0 0 1 2-2h10.5L28 15.5 15.5 28z"/><circle class="ln" fill="#FFFFFF" cx="10" cy="10" r="2.4"/></svg>',
  clock: '<svg viewBox="0 0 24 24"><circle class="ln" fill="#FFFFFF" cx="12" cy="12" r="9"/><path class="ln" fill="none" d="M12 7v5l3 2"/></svg>',
  star: '<svg viewBox="0 0 24 24"><path class="ln" fill="#FFC93D" d="M12 2.8l2.7 5.6 6.1.8-4.5 4.2 1.1 6.1L12 16.6l-5.4 2.9 1.1-6.1-4.5-4.2 6.1-.8z"/></svg>',
  heart: '<svg viewBox="0 0 24 24"><path class="ln" fill="#FF5C9E" d="M12 20.5C5.5 16 3 12.8 3 9.5 3 6.9 5 5 7.4 5c1.9 0 3.5 1.1 4.6 2.8C13.1 6.1 14.7 5 16.6 5 19 5 21 6.9 21 9.5c0 3.3-2.5 6.5-9 11z"/></svg>',
  flag: '<svg viewBox="0 0 24 24"><path class="ln" fill="none" d="M5 21V4"/><path class="ln" fill="#9FD8FF" d="M5 4h12l-2.5 4L17 12H5z"/></svg>',
  sparkle: '<svg viewBox="0 0 24 24"><path class="ln" fill="#FFC93D" d="M12 2.5c.9 4.6 2.9 6.6 7.5 7.5-4.6.9-6.6 2.9-7.5 7.5-.9-4.6-2.9-6.6-7.5-7.5 4.6-.9 6.6-2.9 7.5-7.5z"/></svg>',
  go: '<svg viewBox="0 0 24 24"><path class="ln" fill="none" stroke-width="3" d="M7.5 16.5l9-9M9.5 7.5h7v7"/></svg>',
  chart: '<svg viewBox="0 0 32 32"><path class="ln" fill="#9FD8FF" d="M6 18h5v9H6z"/><path class="ln" fill="#7EDCB0" d="M13.5 12h5v15h-5z"/><path class="ln" fill="#FF8DBA" d="M21 6h5v21h-5z"/><path class="ln" fill="none" d="M3.5 27h25"/></svg>',
  eye: '<svg viewBox="0 0 24 24"><path class="ln" fill="#FFFFFF" d="M2.5 12C5 7.5 8.3 5.5 12 5.5s7 2 9.5 6.5c-2.5 4.5-5.8 6.5-9.5 6.5S5 16.5 2.5 12z"/><circle class="ln" fill="#9FD8FF" cx="12" cy="12" r="3.6"/><circle cx="12" cy="12" r="1.4" fill="#41233A"/></svg>',
  tap: '<svg viewBox="0 0 24 24"><path class="ln" fill="#FFB3CF" d="M6 3.5l12.5 8-5.6 1.3 3.2 6.2-2.6 1.3-3.2-6.2L6 18z"/></svg>',
  coin: '<svg viewBox="0 0 24 24"><circle class="ln" fill="#FFC93D" cx="12" cy="12" r="9"/><path class="ln" fill="none" d="M14.8 8.8c-.6-.9-1.6-1.3-2.8-1.3-1.7 0-2.9.9-2.9 2.2 0 3 5.9 1.6 5.9 4.6 0 1.3-1.3 2.2-3 2.2-1.3 0-2.4-.5-3-1.4M12 5.8v1.7M12 16.5v1.7"/></svg>',
  box: '<svg viewBox="0 0 24 24"><path class="ln" fill="#F6E3C6" d="M3.5 8L12 4l8.5 4v9L12 21l-8.5-4z"/><path class="ln" fill="none" d="M3.5 8L12 12l8.5-4M12 12v9M7.8 6l8.5 4"/></svg>',
  camera: '<svg viewBox="0 0 24 24"><path class="ln" fill="#C9B8FF" d="M3 8.5a2 2 0 0 1 2-2h2.5L9 4h6l1.5 2.5H19a2 2 0 0 1 2 2V18a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><circle class="ln" fill="#FFFFFF" cx="12" cy="13" r="3.8"/></svg>',
  chat: '<svg viewBox="0 0 24 24"><path class="ln" fill="#7EDCB0" d="M6.5 4h11A2.5 2.5 0 0 1 20 6.5v7a2.5 2.5 0 0 1-2.5 2.5H11l-4.5 4v-4A2.5 2.5 0 0 1 4 13.5v-7A2.5 2.5 0 0 1 6.5 4z"/></svg>'
};
const ICON_OK = name => Object.prototype.hasOwnProperty.call(I, name);
/* card links: https only, opened in a new tab */
const linkOf = u => (typeof u === "string" && u.length < 300 && /^https:\/\/[a-z0-9.-]+\.[a-z]{2,}(\/[^\s"'<>\\]*)?$/i.test(u)) ? u : null;
const goTo = (url, title) => url ? { href: url, target: "_blank", rel: "noopener noreferrer", title: title || null } : {};

function h(tag, attrs, ...kids) {
  const el = document.createElement(tag);
  if (attrs) for (const [k, v] of Object.entries(attrs)) {
    if (v == null || v === false) continue;
    if (k === "class") el.className = v;
    else if (k === "text") el.textContent = v;
    else el.setAttribute(k, v === true ? "" : String(v));
  }
  for (const kid of kids.flat()) {
    if (kid == null || kid === false) continue;
    el.append(kid instanceof Node ? kid : document.createTextNode(String(kid)));
  }
  return el;
}
function ic(name, cls) {
  const s = document.createElement("span");
  s.className = "ic " + (cls || "");
  s.setAttribute("aria-hidden", "true");
  s.innerHTML = ICON_OK(name) ? I[name] : I.sparkle;
  return s;
}

/* ---------- dates ---------- */
const MONTHS = ["January","February","March","April","May","June","July","August","September","October","November","December"];
const MON = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
const DOW = ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];
const DAY_RE = /^\d{4}-\d{2}-\d{2}$/;
const MONTH_RE = /^\d{4}-\d{2}$/;
const pad = n => String(n).padStart(2, "0");
const ymd = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const today = () => ymd(new Date());
const nowKey = () => { const d = new Date(); return `${ymd(d)}T${pad(d.getHours())}:${pad(d.getMinutes())}`; };
const parseDay = s => { const p = s.split("-").map(Number); return new Date(p[0], p[1] - 1, p[2] || 1); };
const fmtShort = s => MONTH_RE.test(s) ? MON[+s.slice(5, 7) - 1] : (DAY_RE.test(s) ? `${MON[parseDay(s).getMonth()]} ${parseDay(s).getDate()}` : "");
const fmtDay = s => { const d = parseDay(s); return `${DOW[d.getDay()]}, ${MON[d.getMonth()]} ${d.getDate()}`; };
function fmtTime(t) {
  if (!/^\d{2}:\d{2}$/.test(t || "")) return "";
  let [hh, mm] = t.split(":").map(Number);
  const ap = hh >= 12 ? "PM" : "AM"; hh = hh % 12 || 12;
  return mm ? `${hh}:${pad(mm)} ${ap}` : `${hh} ${ap}`;
}
function relDay(s) {
  if (!DAY_RE.test(s)) return fmtShort(s);
  const t = new Date(); const tm = new Date(t.getFullYear(), t.getMonth(), t.getDate() + 1);
  if (s === ymd(t)) return "Today";
  if (s === ymd(tm)) return "Tomorrow";
  return fmtShort(s);
}
const keyOf = e => e.date.length === 7 ? `${e.date}-31T23:59` : `${e.date}T${e.time || "23:59"}`;

/* ---------- data helpers ---------- */
const str = (v, max = 80) => (typeof v === "string" ? v : (v == null ? "" : String(v))).slice(0, max);
const num = v => (typeof v === "number" && isFinite(v)) ? v : ((typeof v === "string" && v.trim() !== "" && isFinite(+v)) ? +v : 0);
const POSTS = new Set(["pinterest", "instagram", "tiktok"]);
const STAGES = [
  { id: "seed", name: "Ideas", icon: "seed" },
  { id: "sprout", name: "Making", icon: "sprout" },
  { id: "bloom", name: "Listed", icon: "bloom" },
  { id: "buzz", name: "Promoting", icon: "megaphone" },
  { id: "front", name: "Front page", icon: "trophy" }
];
const STAGE_IX = Object.fromEntries(STAGES.map((s, i) => [s.id, i]));
const EMOJI = ["💡","☕","👕","🧸","🐰","🐻","📚","🎁","💕","🌷","🧦","🎀","🕯️","🧶","🎓","🐶","🐱","🍓","✨","🛍️","📒","🖍️","🌈","🍪"];
const AWNING = { etsy: "#F1641E", kdp: "#FF9900", merch: "#FF9900", redbubble: "#E41321", zazzle: "#2B9FD8", tiktokshop: "#FE2C55", teepublic: "#3B4E6B", ebay: "#0064D2" };
const RESELL_C = { rejected: "var(--grey)", blocked: "var(--pink-2)", sourcing: "var(--sky)", verify: "var(--butter)", screened: "var(--lilac)" };
const STATUSES = ["live", "open", "testing", "waiting", "todo", "planned", "paused"];

const S = {
  db: null, canWrite: false, dbState: "connecting",
  channels: new Map(), hq: new Map(), events: new Map(), ideas: new Map(),
  got: { channels: false, hq: false, events: false, ideas: false },
  live: { channels: false, hq: false, events: false, ideas: false },
  ev: [], month: null, sel: today(), filter: "all",
  showAllSeeds: false, pending: new Set(), flash: null, focusId: null,
  emoji: "💡", seen: new Set(), armed: null, armTimer: 0, dragging: false
};
{ const d = new Date(); S.month = [d.getFullYear(), d.getMonth()]; }

function events() {
  const out = [];
  for (const doc of S.events.values()) {
    const items = Array.isArray(doc.items) ? doc.items : [];
    for (const it of items) {
      if (!it || typeof it.date !== "string" || !(DAY_RE.test(it.date) || MONTH_RE.test(it.date))) continue;
      out.push({ date: it.date, time: /^\d{2}:\d{2}$/.test(it.time || "") ? it.time : "", type: str(it.type, 20) || "task", title: str(it.title, 60), status: str(it.status, 12) });
    }
  }
  for (const [id, x] of S.ideas) {
    if (!x || (x.stage !== "seed" && x.stage !== "sprout")) continue;
    const lb = str(x.launchBy, 10);
    if (DAY_RE.test(lb) || MONTH_RE.test(lb)) out.push({ date: lb, time: "", type: "launch", title: str(x.title, 60) || "Idea", emoji: str(x.emoji, 8), ideaId: id });
  }
  out.sort((a, b) => keyOf(a) < keyOf(b) ? -1 : keyOf(a) > keyOf(b) ? 1 : 0);
  return out;
}
function pass(e) {
  if (S.filter === "all") return true;
  if (S.filter === "posts") return POSTS.has(e.type);
  if (S.filter === "launch") return e.type === "launch";
  return e.type === "holiday" || e.type === "task";
}
const evIcon = e => POSTS.has(e.type) ? e.type : e.type === "launch" ? "star" : e.type === "holiday" ? "heart" : "flag";
function evItem(e, opt) {
  const o = opt || {};
  const when = o.timeOnly ? (fmtTime(e.time) || "All day") : (o.rel ? relDay(e.date) : fmtShort(e.date)) + (e.time ? " · " + fmtTime(e.time) : "");
  return h("li", { class: "li" }, ic(evIcon(e), "li-ic"), h("span", { class: "when", text: when }), h("span", { class: "what", text: (e.emoji ? e.emoji + " " : "") + e.title }));
}
const listOr = (arr, msg) => arr.length ? arr : [h("li", { class: "empty", text: msg })];
function pill(status, text) {
  const s = STATUSES.includes(status) ? status : "planned";
  return h("span", { class: "pill", "data-s": s }, h("i", { class: "dot" }), h("span", { text: str(text || s, 24) }));
}
const phs = n => { const w = h("div", { class: "ph-wrap" }); for (let i = 0; i < n; i++) w.append(h("div", { class: "ph" })); return w; };
function firstTime(name, ready) { const f = ready && !S.seen.has(name); if (f) S.seen.add(name); return f; }
function postStats(net) {
  const now = nowKey(); let out = 0, up = 0, next = null;
  for (const e of S.ev) if (e.type === net) { if (keyOf(e) < now) out++; else { up++; if (!next) next = e; } }
  return { out, up, next };
}

/* ---------- top, banner, footer ---------- */
function renderTop() {
  const sum = S.hq.get("summary") || {};
  const u = str(sum.updated, 16);
  const ok = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(u);
  const txt = ok ? `Updated ${fmtShort(u.slice(0, 10))}, ${fmtTime(u.slice(11, 16))}` : (S.got.hq ? "" : "Loading…");
  $("#updated").textContent = txt;
  $("#footText").textContent = "Cozy Rippey HQ" + (ok ? ` · data from ${fmtDay(u.slice(0, 10))}, ${fmtTime(u.slice(11, 16))}` : "");
  $("#todayChip").textContent = fmtDay(today());
  const b = $("#banner"); let msg = "";
  if (S.dbState === "none") msg = "Open the HQ from its link to load the data.";
  else if (S.dbState === "off") msg = "Can't reach the HQ data. Check your internet.";
  else if (S.dbState === "slow") msg = "HQ data is slow to load. What you see may be out of date.";
  else if (S.dbState === "error") msg = "Some HQ data couldn't load in this view.";
  b.hidden = !msg; $("#bannerText").textContent = msg;
}

/* ---------- hero ---------- */
function renderHero() {
  const inv = S.hq.get("inventory") || {};
  const items = Array.isArray(inv.items) ? inv.items : [];
  const listings = items.filter(x => x && x.type !== "book").reduce((a, x) => a + num(x.n), 0);
  const now = nowKey(); let out = 0, up = 0;
  for (const e of S.ev) if (POSTS.has(e.type)) { if (keyOf(e) < now) out++; else up++; }
  const ready = S.got.hq && S.got.events && S.got.ideas;
  const first = firstTime("stats", ready);
  const data = [
    { v: S.got.hq ? listings : null, l: "Listings live", i: "tag", t: "pink" },
    { v: S.got.events ? out : null, l: "Posts out", i: "megaphone", t: "mint" },
    { v: S.got.events ? up : null, l: "Posts lined up", i: "calendar", t: "sky" },
    { v: S.got.ideas ? S.ideas.size : null, l: "Ideas growing", i: "sprout", t: "butter" }
  ];
  $("#stats").replaceChildren(...data.map((d, i) => h("div", { class: `stat sticker pop tone-${d.t}` + (first ? " rise" : ""), style: `--i:${i}` },
    ic(d.i, "stat-ic"), h("b", { text: d.v == null ? "–" : String(d.v) }), h("span", { text: d.l }))));

  const upc = S.ev.filter(e => e.date.length === 10 && keyOf(e) >= now);
  const picks = [upc.find(e => POSTS.has(e.type)), upc.find(e => e.type === "launch"), upc.find(e => e.type === "task" || e.type === "holiday")].filter(Boolean);
  $("#nextUp").replaceChildren(...(S.got.events ? listOr(picks.map(e => evItem(e, { rel: true })), "Nothing scheduled") : [h("li", { class: "empty", text: "Loading…" })]));

  const sum = S.hq.get("summary") || {};
  const wait = Array.isArray(sum.waiting) ? sum.waiting.slice(0, 6) : [];
  $("#waiting").replaceChildren(...(S.got.hq ? listOr(wait.map(w => {
    const kids = [ic(ICON_OK(w && w.icon) ? w.icon : "flag", "li-ic"), h("span", { class: "what", text: str(w && w.t, 70) })];
    const url = linkOf(w && w.url);
    return url ? h("li", null, h("a", { class: "li linked", ...goTo(url) }, ...kids, ic("go", "go go-sm"))) : h("li", { class: "li" }, ...kids);
  }), "Nothing waiting on you") : [h("li", { class: "empty", text: "Loading…" })]));
}

/* ---------- marketing ---------- */
function renderMarket() {
  const grid = $("#mktGrid");
  if (!S.got.channels || !S.got.events) { if (!grid.firstChild) grid.append(phs(4)); return; }
  const nets = [...S.channels.entries()].filter(([, c]) => c && c.kind === "market").sort((a, b) => num(a[1].order) - num(b[1].order));
  const first = firstTime("market", true);
  const cards = nets.map(([id, c], i) => {
    const st = postStats(id);
    const next = st.next
      ? h("div", { class: "next" }, ic("clock", "next-ic"), h("b", { text: relDay(st.next.date) + (st.next.time ? " · " + fmtTime(st.next.time) : "") }), h("span", { text: st.next.title }))
      : h("div", { class: "next" }, ic("clock", "next-ic"), h("span", { text: "Nothing lined up yet" }));
    const url = linkOf(c.url);
    return h(url ? "a" : "article", { class: "mkt sticker pop" + (url ? " linked" : "") + (first ? " rise" : ""), style: `--i:${i}`, ...goTo(url, "Open " + str(c.name, 30)) },
      h("div", { class: "mkt-top" },
        ic(ICON_OK(id) ? id : "sparkle", "brand-tile"),
        h("div", { class: "mkt-name" }, h("h3", { text: str(c.name, 30) }), c.handle ? h("span", { class: "handle", text: "@" + str(c.handle, 30) }) : null),
        pill(c.status, c.statusText)),
      h("div", { class: "nums" },
        h("div", { class: "num" }, h("b", { text: String(st.out) }), h("span", { text: "posted" })),
        h("div", { class: "num" }, h("b", { text: String(st.up) }), h("span", { text: "lined up" }))),
      next,
      url ? ic("go", "go") : null);
  });
  const m = S.hq.get("marketing") || {};
  const cap = num(m.cap) || 20;
  const counts = new Map();
  for (const e of S.ev) if (POSTS.has(e.type)) { const k = e.date.slice(0, 7); counts.set(k, (counts.get(k) || 0) + 1); }
  const d = new Date(); const jars = [];
  for (let k = 0; k < 4; k++) {
    const dt = new Date(d.getFullYear(), d.getMonth() + k, 1);
    const used = counts.get(`${dt.getFullYear()}-${pad(dt.getMonth() + 1)}`) || 0;
    const pct = Math.min(100, Math.round(used / cap * 100));
    jars.push(h("div", { class: "jar", title: `${MONTHS[dt.getMonth()]}: ${used} of ${cap}` },
      h("div", { class: "jar-lid" }),
      h("div", { class: "jar-glass" }, h("div", { class: "jar-fill" + (used >= cap ? " full" : "") + (used === 0 ? " zero" : ""), style: `--h:${pct}%` }), h("b", { class: "jar-n", text: String(used) })),
      h("span", { class: "jar-m", text: MON[dt.getMonth()] })));
  }
  const murl = linkOf(m.url);
  cards.push(h(murl ? "a" : "article", { class: "quota sticker pop" + (murl ? " linked" : "") + (first ? " rise" : ""), style: `--i:${nets.length}`, ...goTo(murl, "Open " + str(m.tool || "Metricool", 20)) },
    h("div", { class: "quota-top" }, h("h3", { text: "Free posts" }), h("span", { class: "chip", text: `${str(m.tool || "Metricool", 20)} · ${cap} a month` })),
    h("div", { class: "jars" }, ...jars),
    murl ? ic("go", "go") : null));
  grid.replaceChildren(...cards);
}

/* ---------- shops + shelf ---------- */
function renderShops() {
  const street = $("#street");
  if (!S.got.channels) { if (!street.firstChild) street.append(phs(4)); }
  else {
    const shops = [...S.channels.entries()].filter(([, c]) => c && c.kind === "sell").sort((a, b) => num(a[1].order) - num(b[1].order));
    const first = firstTime("shops", true);
    street.replaceChildren(...shops.map(([id, c], i) => {
      const s = ["open", "waiting", "todo", "planned"].includes(c.status) ? c.status : "planned";
      const lines = Array.isArray(c.lines) ? c.lines.slice(0, 3) : [];
      const url = linkOf(c.url);
      return h(url ? "a" : "article", { class: "shop" + (url ? " linked" : "") + (first ? " rise" : ""), "data-s": s, style: `--i:${i};--c:${AWNING[id] || "var(--pink)"}`, ...goTo(url, "Open " + str(c.name, 30)) },
        h("div", { class: "awning" }),
        h("div", { class: "facade" }, h("i", { class: "lamp" }), ic(ICON_OK(id) ? id : "store", "shop-sign"), h("div", { class: "doorway" }, h("div", { class: "door" }))),
        h("div", { class: "shop-info" }, h("h3", { text: str(c.name, 30) }), pill(s, c.statusText), h("ul", { class: "shop-lines" }, ...lines.map(l => h("li", { text: str(l, 40) })))),
        url ? ic("go", "go") : null);
    }));
  }
  const shelf = $("#shelf"); const inv = S.hq.get("inventory");
  if (!S.got.hq) { if (!shelf.firstChild) shelf.append(h("span", { class: "empty", text: "Loading…" })); return; }
  const items = inv && Array.isArray(inv.items) ? inv.items.filter(x => x && num(x.n) > 0) : [];
  shelf.replaceChildren(...(items.length
    ? items.map(x => h("div", { class: "prod" }, ic(ICON_OK(x.type) ? x.type : "sparkle", "pi"), h("b", { text: String(num(x.n)) }), h("span", { text: str(x.label, 20) })))
    : [h("span", { class: "empty", text: "Nothing on the shelf yet" })]));
  const r = inv && inv.results;
  $("#shelfStats").replaceChildren(...(r ? [h("span", { class: "chip" }, ic("etsy", "chip-ic"), h("span", { text: `${num(r.views)} views · ${num(r.favorites)} favorites · ${num(r.sales)} sales` }))] : []));
}

/* ---------- calendar ---------- */
const markRank = e => ({ launch: 0, holiday: 1, task: 2, pinterest: 3, instagram: 4, tiktok: 5 })[e.type] ?? 6;
function mark(e) {
  if (e.type === "launch") return ic("star", "mk mk-ic");
  if (e.type === "holiday") return ic("heart", "mk mk-ic");
  if (e.type === "task") return ic("flag", "mk mk-ic");
  return h("i", { class: "mk dotm " + (POSTS.has(e.type) ? e.type : "") });
}
function renderLegend() {
  const items = [["pinterest", "Pinterest"], ["instagram", "Instagram"], ["tiktok", "TikTok"], ["launch", "Launch"], ["holiday", "Holiday"], ["task", "To-do"]];
  $("#legend").replaceChildren(...items.map(([t, l]) => h("span", {}, mark({ type: t }), l)));
}
function renderCalendar() {
  const [y, m] = S.month;
  $("#calTitle").textContent = `${MONTHS[m]} ${y}`;
  $$(".fchip").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.f === S.filter)));
  const grid = $("#calGrid");
  const prefix = `${y}-${pad(m + 1)}`;
  const byDay = new Map(); const due = [];
  for (const e of S.ev) {
    if (!pass(e)) continue;
    if (e.date.length === 7) { if (e.date === prefix) due.push(e); continue; }
    if (!e.date.startsWith(prefix)) continue;
    if (!byDay.has(e.date)) byDay.set(e.date, []);
    byDay.get(e.date).push(e);
  }
  const dueEl = $("#calDue");
  dueEl.replaceChildren(...due.map(e => h("span", { class: "chip" }, ic(e.type === "launch" ? "star" : "flag", "chip-ic"), h("span", { text: `${MON[m]}: ${e.emoji ? e.emoji + " " : ""}${e.title}` }))));
  dueEl.hidden = due.length === 0;
  const cells = DOW.map(d => h("div", { class: "dow", text: d.slice(0, 2), "aria-hidden": "true" }));
  const start = new Date(y, m, 1).getDay();
  const days = new Date(y, m + 1, 0).getDate();
  const t = today();
  for (let i = 0; i < start; i++) cells.push(h("div", { class: "day blank", "aria-hidden": "true" }));
  for (let d = 1; d <= days; d++) {
    const date = `${prefix}-${pad(d)}`;
    const list = (byDay.get(date) || []).slice().sort((a, b) => markRank(a) - markRank(b));
    const marks = h("span", { class: "marks" });
    const cap = list.length > 4 ? 3 : 4;
    list.slice(0, cap).forEach(e => marks.append(mark(e)));
    if (list.length > 4) marks.append(h("span", { class: "more", text: `+${list.length - 3}` }));
    const cls = "day" + (date === t ? " today" : "") + (date === S.sel ? " sel" : "") + (date < t ? " past" : "");
    cells.push(h("button", { type: "button", class: cls, "data-date": date, "aria-pressed": String(date === S.sel), "aria-label": `${fmtDay(date)}: ${list.length ? list.length + (list.length === 1 ? " item" : " items") : "nothing planned"}` }, h("span", { class: "dn", text: String(d) }), marks));
  }
  grid.replaceChildren(...cells);
  renderDayPanel();
}
function renderDayPanel() {
  const sel = S.sel;
  $("#dayTitle").textContent = (sel === today() ? "Today · " : "") + fmtDay(sel);
  const list = S.ev.filter(e => e.date === sel && pass(e));
  $("#dayList").replaceChildren(...(S.got.events ? listOr(list.map(e => evItem(e, { timeOnly: true })), "Nothing planned") : [h("li", { class: "empty", text: "Loading…" })]));
  const now = nowKey();
  const up = S.ev.filter(e => e.date.length === 10 && keyOf(e) >= now);
  $("#nextPosts").replaceChildren(...listOr(up.filter(e => POSTS.has(e.type)).slice(0, 3).map(e => evItem(e, { rel: true })), S.got.events ? "No posts lined up" : "Loading…"));
  $("#nextDates").replaceChildren(...listOr(up.filter(e => !POSTS.has(e.type)).slice(0, 4).map(e => evItem(e, { rel: true })), S.got.events ? "No dates coming up" : "Loading…"));
}

/* ---------- trends ---------- */
function renderTrends() {
  const wrap = $("#trendWrap");
  if (!S.got.hq) { if (!wrap.firstChild) wrap.append(phs(4)); return; }
  const t = S.hq.get("trends");
  if (!t || !Array.isArray(t.items) || !t.items.length) {
    wrap.replaceChildren(h("div", { class: "empty-card sticker" }, ic("flame"), h("b", { text: "The trend check is on its way." })));
    return;
  }
  const first = firstTime("trends", true);
  const planted = new Set([...S.ideas.values()].map(x => str(x && x.title, 80).toLowerCase()));
  const parts = [];
  const fn = t.frontNow;
  if (fn && Array.isArray(fn.items) && fn.items.length) {
    parts.push(h("div", { class: "front-now sticker" },
      h("h3", {}, ic("tiktokshop"), "On the Shop front page"),
      h("div", { class: "fn-items" }, ...fn.items.slice(0, 6).map(x => h("span", { class: "chip" }, h("span", { text: str(x && x.name, 30) }), x && x.sold ? h("b", { text: str(x.sold, 12) + " sold" }) : null))),
      fn.note ? h("span", { class: "fn-note", text: str(fn.note, 90) }) : null));
  }
  const guesses = Array.isArray(t.guesses) ? t.guesses.slice(0, 4) : [];
  if (guesses.length) parts.push(h("div", { class: "guess-row" }, ...guesses.map(g => h("div", { class: "guess sticker pop" },
    h("span", { class: "q", text: str(g && g.q, 30) }),
    h("span", { class: "verdict", "data-t": ["yes", "no", "maybe"].includes(g && g.tone) ? g.tone : "maybe", text: str(g && g.a, 24) }),
    g && g.note ? h("span", { class: "gnote", text: str(g.note, 90) }) : null))));
  const canPlant = !!(S.db && S.canWrite);
  parts.push(h("div", { class: "trend-grid" }, ...t.items.slice(0, 12).map((it, i) => {
    const name = str(it && it.name, 40); const done = planted.has(name.toLowerCase());
    const heat = Math.max(1, Math.min(3, Math.round(num(it && it.heat)) || 1));
    const fit = ["make", "resell", "watch"].includes(it && it.fit) ? it.fit : "watch";
    return h("article", { class: "trend sticker pop" + (first ? " rise" : ""), style: `--i:${i}` },
      h("div", { class: "te", text: str(it && it.emoji, 8) || "✨" }),
      h("h3", { text: name }),
      h("div", { class: "heat", role: "img", "aria-label": `Heat ${heat} of 3` }, ...[1, 2, 3].map(n => ic("flame", n <= heat ? "fl on" : "fl"))),
      h("span", { class: "fit fit-" + fit, text: { make: "We can make it", resell: "Resell idea", watch: "Just watch" }[fit] }),
      it && it.note ? h("span", { class: "tnote", text: str(it.note, 80) }) : null,
      canPlant && fit !== "watch" ? h("button", { type: "button", class: "plant-btn" + (done ? " done" : ""), "data-name": name, "data-emoji": str(it.emoji, 8), disabled: done || null, text: done ? "Planted ✓" : "Plant idea" }) : null);
  })));
  const src = Array.isArray(t.sources) ? t.sources.filter(s => s && typeof s.url === "string" && s.url.startsWith("https://")).slice(0, 6) : [];
  parts.push(h("div", { class: "src" }, h("span", { text: t.asOf ? `Checked ${fmtShort(str(t.asOf, 10))}` : "Sources" }),
    ...src.map(s => h("a", { href: s.url, target: "_blank", rel: "noopener noreferrer", text: str(s.name, 40) }))));
  wrap.replaceChildren(...parts);
}

/* ---------- idea garden ---------- */
function dateRank(x) {
  const lb = str(x.launchBy, 10);
  if (x.from && x.from !== "claude" && !lb && x.soon !== true) return "0";
  if (x.soon === true) return "1";
  if (DAY_RE.test(lb)) return "2" + lb;
  if (MONTH_RE.test(lb)) return "2" + lb + "-32";
  return "3";
}
const seedSort = (a, b) => {
  const ra = dateRank(a[1]), rb = dateRank(b[1]);
  if (ra !== rb) return ra < rb ? -1 : 1;
  return ra === "0" ? num(b[1].order) - num(a[1].order) : num(a[1].order) - num(b[1].order);
};
const orderSort = (a, b) => num(a[1].order) - num(b[1].order);
function ideaCard(id, x, si) {
  const edit = !!(S.db && S.canWrite);
  const card = h("article", { class: "idea" + (S.flash === id ? " bounce" : "") + (S.pending.has(id) ? " busy" : ""), "data-id": id, draggable: edit ? "true" : null });
  card.append(h("span", { class: "ie", text: str(x.emoji, 8) || "💡", "aria-hidden": "true" }));
  const body = h("div", { class: "ib" }, h("h4", { text: str(x.title, 60) || "Untitled idea" }));
  const meta = h("div", { class: "imeta" });
  const lb = str(x.launchBy, 10);
  if (x.soon === true) meta.append(h("span", { class: "tagd soon", text: "Now" }));
  else if (DAY_RE.test(lb) || MONTH_RE.test(lb)) meta.append(h("span", { class: "tagd", text: "By " + fmtShort(lb) }));
  if (x.personal === true) meta.append(h("span", { class: "tagd names", text: "Names" }));
  const where = Array.isArray(x.where) ? x.where.filter(w => typeof w === "string" && ICON_OK(w)).slice(0, 4) : [];
  if (where.length) meta.append(h("span", { class: "where", role: "img", "aria-label": "Sells on " + where.join(", ") }, ...where.map(w => ic(w, "wi"))));
  if (meta.childNodes.length) body.append(meta);
  if (x.note) body.append(h("span", { class: "inote", text: str(x.note, 50) }));
  card.append(body);
  if (edit) {
    const t = str(x.title, 40);
    const acts = h("div", { class: "acts" });
    if (si > 0) acts.append(h("button", { type: "button", class: "mini", "data-act": "back", "aria-label": `Move ${t} back to ${STAGES[si - 1].name}`, text: "‹" }));
    if (si < STAGES.length - 1) acts.append(h("button", { type: "button", class: "mini go", "data-act": "fwd", "aria-label": `Move ${t} on to ${STAGES[si + 1].name}`, text: "›" }));
    acts.append(h("button", { type: "button", class: "mini del" + (S.armed === id ? " arm" : ""), "data-act": "del", "aria-label": S.armed === id ? `Confirm removing ${t}` : `Remove ${t}`, text: S.armed === id ? "Remove?" : "×" }));
    card.append(acts);
  }
  return card;
}
function renderGarden() {
  const board = $("#board");
  $("#addIdea").hidden = !(S.db && S.canWrite);
  if (!S.got.ideas) { if (!board.firstChild) board.append(phs(5)); return; }
  if (S.dragging) return;
  const groups = Object.fromEntries(STAGES.map(s => [s.id, []]));
  for (const [id, x] of S.ideas) { if (!x) continue; groups[STAGE_IX[x.stage] != null ? x.stage : "seed"].push([id, x]); }
  STAGES.forEach(s => groups[s.id].sort(s.id === "seed" ? seedSort : orderSort));
  const tr = S.hq.get("trends");
  const factors = tr && Array.isArray(tr.factors) ? tr.factors.slice(0, 5) : [];
  const cols = STAGES.map((s, si) => {
    const items = groups[s.id];
    const limit = s.id === "seed" && !S.showAllSeeds ? 8 : Infinity;
    const col = h("section", { class: "col", "data-stage": s.id, "aria-label": `${s.name}: ${items.length}` },
      h("div", { class: "col-head" }, ic(s.icon, "col-ic"), h("h3", { text: s.name }), h("span", { class: "count", text: String(items.length) })));
    if (s.id === "front") col.append(h("div", { class: "goal" },
      h("div", { class: "goal-icons" }, ic("trophy", "goal-ic"), ic("tiktokshop", "goal-ic")),
      h("span", { text: "Goal: the TikTok Shop front page" }),
      factors.length ? h("div", { class: "factors" }, ...factors.map(f => h("span", { class: "chip", text: str(f, 24) }))) : null));
    items.slice(0, limit).forEach(([id, x]) => col.append(ideaCard(id, x, si)));
    if (items.length > limit) col.append(h("button", { type: "button", class: "more-btn", "data-act": "more", text: `Show all ${items.length}` }));
    else if (s.id === "seed" && S.showAllSeeds && items.length > 8) col.append(h("button", { type: "button", class: "more-btn", "data-act": "less", text: "Show fewer" }));
    if (!items.length && s.id !== "front") col.append(h("div", { class: "drop-hint", text: S.db && S.canWrite ? "Drag an idea here" : "Nothing here yet" }));
    return col;
  });
  board.replaceChildren(...cols);
  if (S.focusId) {
    const card = $$(".idea", board).find(c => c.dataset.id === S.focusId);
    const btn = card && (card.querySelector(".mini.go") || card.querySelector(".mini"));
    if (btn) btn.focus({ preventScroll: true });
    S.focusId = null;
  }
}

/* ---------- resell ---------- */
function renderResell() {
  const box = $("#resellBox");
  if (!S.got.hq) { if (!box.firstChild) box.append(phs(2)); return; }
  const r = S.hq.get("resell");
  if (!r) { box.replaceChildren(h("span", { class: "empty", text: "Resell numbers are on their way." })); return; }
  const parts = Array.isArray(r.parts) ? r.parts.filter(p => p && num(p.n) > 0) : [];
  const total = num(r.total) || parts.reduce((a, p) => a + num(p.n), 0);
  const color = p => RESELL_C[p.key] || "var(--grey)";
  box.replaceChildren(
    h("div", { class: "big0" }, h("b", { text: String(num(r.worth)) }), h("span", { text: "worth buying yet" })),
    h("div", { class: "rmain" },
      h("div", { class: "rtop" }, h("span", { class: "rtotal", text: `${total} products checked` }), r.asOf ? h("span", { class: "chip", text: fmtShort(str(r.asOf, 10)) }) : null),
      h("div", { class: "rbar", role: "img", "aria-label": parts.map(p => `${str(p.label, 30)}: ${num(p.n)}`).join(", ") },
        ...parts.map((p, i) => h("i", { class: "rseg", style: `--n:${num(p.n)};--c:${color(p)};--i:${i}` }))),
      h("ul", { class: "rlegend" }, ...parts.map(p => h("li", { class: "chip" }, h("i", { class: "sw", style: `--c:${color(p)}` }), h("b", { text: String(num(p.n)) }), h("span", { text: str(p.label, 30) })))),
      r.next ? h("span", { class: "rnext" }, ic("flag"), h("span", { text: "Next: " + str(r.next, 40) })) : null));
}

/* ---------- ads + Amazon books ---------- */
function adDays(start, end) {
  const out = [];
  if (!DAY_RE.test(start) || !DAY_RE.test(end)) return out;
  const d = parseDay(start);
  for (let k = 0; k < 62 && ymd(d) <= end; k++) { out.push(ymd(d)); d.setDate(d.getDate() + 1); }
  return out;
}
const adNum = (icon, v, label) => h("div", { class: "num ad-num" }, ic(icon, "an-ic"), h("b", { text: v }), h("span", { text: label }));
const BOOK_IMG = /^media\/books\/[a-z0-9-]+\.webp$/;
/* One card per ad. An Amazon ad (kind "kdp", the default) shows day pips and Seen / Clicks / Spent / Orders from the
   owner's Ads screenshots. A short promotion (e.g. TikTok Promote) sets "hours" instead of pips and its own "nums"
   ([icon, results key, label], at most 4) and "src" line. */
const AD_NUMS = [["eye", "seen", "Seen"], ["tap", "clicks", "Clicks"], ["coin", "spent", "Spent"], ["box", "orders", "Orders"]];
function adCard(ad, first) {
  const start = str(ad.start, 10), end = str(ad.end, 10), t = today(), hours = num(ad.hours);
  const kind = ICON_OK(str(ad.kind, 20)) ? str(ad.kind, 20) : "kdp";
  const days = adDays(start, end);
  const done = days.length && t > days[days.length - 1];
  const dayTxt = !days.length ? "" : t < days[0] ? `Starts ${fmtShort(days[0])}` : done ? "Finished" : `Day ${days.filter(d => d <= t).length} of ${days.length}`;
  const r = ad.results && typeof ad.results === "object" ? ad.results : null;
  const val = (k, money) => r && r[k] != null && r[k] !== "" ? (money ? "$" + num(r[k]).toFixed(2) : num(r[k]).toLocaleString("en-US")) : "–";
  const url = linkOf(ad.url);
  const src = str(ad.src, 70) || (r && DAY_RE.test(str(r.asOf, 10)) ? `Your Ads screenshot · ${fmtShort(str(r.asOf, 10))}`
    : DAY_RE.test(str(ad.nextCheck, 10)) ? `Fills from your Ads screenshot · ${fmtShort(str(ad.nextCheck, 10))}` : "Fills from your Ads screenshot");
  const handle = hours ? `$${num(ad.max)} · ${hours} hours · ${fmtShort(start)}` : `$${num(ad.perDay)} a day · ${fmtShort(start)} – ${fmtShort(end)}`;
  const nums = (Array.isArray(ad.nums) && ad.nums.length ? ad.nums : AD_NUMS).filter(n => Array.isArray(n) && n.length >= 3).slice(0, 4);
  return h(url ? "a" : "article", { class: "adcard sticker pop" + (url ? " linked" : "") + (first ? " rise" : ""), ...goTo(url, kind === "kdp" ? "Open Amazon Ads" : "Open the post") },
    h("div", { class: "mkt-top" },
      ic(kind, "brand-tile"),
      h("div", { class: "mkt-name" }, h("h3", { text: str(ad.name, 40) }), h("span", { class: "handle", text: handle })),
      pill(done ? "paused" : ad.status, done ? "Finished" : ad.statusText)),
    days.length && !hours ? h("div", { class: "ad-days" },
      h("div", { class: "pips", role: "img", "aria-label": dayTxt },
        ...days.map((d, i) => h("i", { class: "pip" + (d < t ? " done" : d === t ? " now" : ""), title: fmtDay(d), style: `--i:${i}` }))),
      h("span", { class: "chip", text: dayTxt })) : null,
    h("div", { class: "ad-nums" }, ...nums.map(([icon, key, label]) => {
      const money = key === "spent";
      return adNum(str(icon, 20), val(str(key, 20), money), money && num(ad.max) ? `${str(label, 20)} of $${num(ad.max)}` : str(label, 20));
    })),
    h("span", { class: "ad-src" }, ic(kind === "kdp" ? "camera" : "chart", "chip-ic"), h("span", { text: src })),
    url ? ic("go", "go") : null);
}
function renderAds() {
  const box = $("#adsBox");
  if (!S.got.hq) { if (!box.firstChild) box.append(phs(3)); return; }
  const a = S.hq.get("ads");
  if (!a) { box.replaceChildren(h("span", { class: "empty", text: "Ad numbers are on their way." })); return; }
  const first = firstTime("ads", true);
  const kids = [];
  const ads = (Array.isArray(a.ads) ? a.ads : a.ad ? [a.ad] : []).filter(x => x && typeof x === "object").slice(0, 4);
  for (const ad of ads) kids.push(adCard(ad, first));
  const books = Array.isArray(a.books) ? a.books.filter(b => b && typeof b === "object").slice(0, 8) : [];
  const cards = books.map((b, i) => {
    const url = linkOf(b.url), rank = num(b.rank), img = BOOK_IMG.test(str(b.img, 60)) ? b.img : null;
    return h(url ? "a" : "article", { class: "bk sticker pop" + (url ? " linked" : "") + (first ? " rise" : ""), style: `--i:${i + 1}`, ...goTo(url, "Open on Amazon") },
      img ? h("img", { class: "bk-cover", src: img, width: 84, height: 108, alt: "", loading: "lazy" }) : ic("book", "bk-cover"),
      h("div", { class: "bk-info" },
        h("h3", { text: str(b.title, 40) }),
        h("b", { class: "bk-price", text: "$" + num(b.price).toFixed(2) }),
        rank > 0 ? h("span", { class: "bk-sale sold" }, ic("star", "chip-ic"), h("span", { text: "Sold! #" + rank.toLocaleString("en-US") }))
          : h("span", { class: "bk-sale", text: "0 sales yet" }),
        b.ad ? h("span", { class: "chip chip-pink" }, ic("megaphone", "chip-ic"), h("span", { text: "Ad on" })) : null),
      url ? ic("go", "go") : null);
  });
  const e = a.etsy && typeof a.etsy === "object" ? a.etsy : null;
  if (e) {
    const url = linkOf(e.url);
    cards.push(h(url ? "a" : "article", { class: "bk sticker pop" + (url ? " linked" : "") + (first ? " rise" : ""), style: `--i:${books.length + 1}`, ...goTo(url, "Open the Etsy shop") },
      ic("etsy", "bk-logo"),
      h("div", { class: "bk-info" },
        h("h3", { text: "Etsy shop" }),
        h("b", { class: "bk-price", text: `${num(e.listings)} listings` }),
        h("span", { class: "bk-sale" + (num(e.sales) > 0 ? " sold" : "") , text: num(e.sales) > 0 ? `${num(e.sales)} sold!` : "0 sales yet" }),
        h("span", { class: "chip" }, ic("eye", "chip-ic"), h("span", { text: `${num(e.views)} views · ${num(e.favorites)} ♥` }))),
      url ? ic("go", "go") : null));
  }
  if (cards.length) {
    const c = str(a.checked, 16);
    kids.push(h("div", { class: "bk-head" }, h("h3", { text: "Sales check" }),
      /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(c) ? h("span", { class: "chip", text: `Checked ${fmtShort(c.slice(0, 10))}, ${fmtTime(c.slice(11, 16))}` }) : null));
    kids.push(h("div", { class: "bk-row" }, ...cards));
  }
  box.replaceChildren(...kids);
}

/* ---------- render loop ---------- */
function renderAll() {
  S.ev = events();
  renderTop(); renderHero(); renderMarket(); renderShops(); renderAds(); renderCalendar(); renderTrends(); renderGarden(); renderResell();
  S.flash = null;
}
let raf = 0;
function scheduleRender() { if (raf) return; raf = requestAnimationFrame(() => { raf = 0; renderAll(); }); }

/* ---------- toast + confetti ---------- */
let toastTimer = 0;
function toast(msg) {
  const t = $("#toast"); t.textContent = msg; t.classList.add("show");
  clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove("show"), 2600);
}
function confetti(x, y) {
  if (reduce || typeof document.body.animate !== "function") return;
  const cs = getComputedStyle(document.documentElement);
  const colors = ["--pink", "--butter", "--mint", "--sky", "--lilac", "--pink-2"].map(v => cs.getPropertyValue(v).trim() || "#FF5C9E");
  for (let i = 0; i < 40; i++) {
    const p = document.createElement("i"); p.className = "confetti";
    p.style.background = colors[i % colors.length]; p.style.left = x + "px"; p.style.top = y + "px";
    document.body.append(p);
    const a = Math.random() * Math.PI * 2, dist = 70 + Math.random() * 170;
    const dx = Math.cos(a) * dist, dy = Math.sin(a) * dist - 90;
    p.animate([
      { transform: "translate(-50%,-50%) rotate(0deg)", opacity: 1 },
      { transform: `translate(calc(-50% + ${dx}px), calc(-50% + ${dy + 190}px)) rotate(${Math.random() * 720 - 360}deg)`, opacity: 0 }
    ], { duration: 1100 + Math.random() * 600, easing: "cubic-bezier(.2,.8,.3,1)" }).onfinish = () => p.remove();
  }
}

/* ---------- writes (one at a time per idea) ---------- */
async function withRetry(fn) {
  try { return await fn(); }
  catch (e) {
    if (e && e.code === "unavailable") { await new Promise(r => setTimeout(r, 400 + Math.random() * 600)); return fn(); }
    throw e;
  }
}
function onWriteError(e) {
  const code = e && e.code;
  if (code === "invalid_argument" || code === "not_granted" || code === "revoked" || code === "capability_disabled") { S.canWrite = false; toast("This board is view-only for you."); scheduleRender(); return; }
  if (code === "bad_key") { lock("That GitHub key didn't work. Unlock again."); return; }
  if (code === "no_write") { lock("That key can't save ideas."); return; }
  if (code === "conflict") { toast("Someone else saved first. Try again."); pull(true); return; }
  if (code === "quota_exceeded") { toast("The garden is full. Remove a few ideas first."); return; }
  if (code === "resource_exhausted") { toast("That was fast! Try again in a moment."); return; }
  toast("Couldn't save that. Check your connection and try again.");
}
async function addIdea(f) {
  if (!S.db || !S.canWrite) return false;
  const title = str(f.title, 60).trim(); if (!title) return false;
  const date = DAY_RE.test(f.date || "") ? f.date : "";
  const doc = { title, emoji: str(f.emoji, 8) || "💡", stage: "seed", launchBy: date, soon: false, personal: false, where: [], note: "", from: f.from || "owner", order: Date.now(), created: new Date().toISOString() };
  try {
    const ref = await withRetry(() => S.db.collection("ideas").add(doc));
    S.flash = ref && ref.id; toast(f.from === "trend" ? "Planted in the idea garden" : "Planted!");
    scheduleRender();
    return true;
  } catch (e) { onWriteError(e); return false; }
}
async function moveIdea(id, to) {
  if (!S.db || !S.canWrite || S.pending.has(id) || STAGE_IX[to] == null) return;
  const cur = S.ideas.get(id); if (!cur || cur.stage === to) return;
  S.pending.add(id); S.focusId = id; scheduleRender();
  let ok = false;
  try {
    await withRetry(() => S.db.collection("ideas").doc(id).update({ stage: to, moved: new Date().toISOString() }));
    ok = true;
    if (to === "front") {
      toast("Front page! Huge win.");
      const col = $('.col[data-stage="front"]');
      if (col) { const r = col.getBoundingClientRect(); confetti(r.left + r.width / 2, Math.max(60, r.top + 70)); }
    } else toast(`Moved to ${STAGES[STAGE_IX[to]].name}`);
  } catch (e) { onWriteError(e); }
  finally { S.pending.delete(id); if (ok) S.flash = id; S.focusId = id; scheduleRender(); }
}
async function removeIdea(id) {
  if (!S.db || !S.canWrite || S.pending.has(id)) return;
  S.pending.add(id); scheduleRender();
  try { await withRetry(() => S.db.collection("ideas").doc(id).delete()); toast("Removed"); }
  catch (e) { onWriteError(e); }
  finally { S.pending.delete(id); scheduleRender(); }
}

/* ---------- events ---------- */
function wire() {
  $$("[data-ic]").forEach(el => { el.innerHTML = ICON_OK(el.dataset.ic) ? I[el.dataset.ic] : ""; el.setAttribute("aria-hidden", "true"); });
  renderLegend();

  $("#calPrev").addEventListener("click", () => { const [y, m] = S.month; const d = new Date(y, m - 1, 1); S.month = [d.getFullYear(), d.getMonth()]; renderCalendar(); });
  $("#calNext").addEventListener("click", () => { const [y, m] = S.month; const d = new Date(y, m + 1, 1); S.month = [d.getFullYear(), d.getMonth()]; renderCalendar(); });
  $$(".fchip").forEach(b => b.addEventListener("click", () => { S.filter = b.dataset.f; renderCalendar(); }));
  $("#calGrid").addEventListener("click", e => {
    const b = e.target.closest(".day[data-date]"); if (!b) return;
    S.sel = b.dataset.date; renderCalendar();
    const again = $$(".day[data-date]", $("#calGrid")).find(x => x.dataset.date === S.sel); if (again) again.focus({ preventScroll: true });
  });

  $("#trendWrap").addEventListener("click", e => {
    const b = e.target.closest(".plant-btn"); if (!b || b.disabled) return;
    b.disabled = true;
    addIdea({ title: b.dataset.name || "", emoji: b.dataset.emoji || "💡", from: "trend" }).then(ok => { if (!ok) b.disabled = false; });
  });

  const pop = $("#emojiPop"), ebtn = $("#emojiBtn");
  pop.replaceChildren(...EMOJI.map(em => h("button", { type: "button", "data-e": em, "aria-label": "Use " + em, "aria-pressed": String(em === S.emoji), text: em })));
  const closePop = () => { pop.hidden = true; ebtn.setAttribute("aria-expanded", "false"); };
  ebtn.addEventListener("click", () => { const open = pop.hidden; pop.hidden = !open; ebtn.setAttribute("aria-expanded", String(open)); if (open) { const cur = pop.querySelector('[aria-pressed="true"]') || pop.firstChild; if (cur) cur.focus(); } });
  pop.addEventListener("click", e => {
    const b = e.target.closest("button[data-e]"); if (!b) return;
    S.emoji = b.dataset.e; ebtn.textContent = S.emoji;
    $$("button", pop).forEach(x => x.setAttribute("aria-pressed", String(x === b)));
    closePop(); ebtn.focus();
  });
  document.addEventListener("click", e => { if (!pop.hidden && !pop.contains(e.target) && e.target !== ebtn) closePop(); });
  document.addEventListener("keydown", e => { if (e.key === "Escape" && !pop.hidden) { closePop(); ebtn.focus(); } });

  $("#addIdea").addEventListener("submit", async e => {
    e.preventDefault();
    const input = $("#ideaTitle"); const title = input.value.trim();
    if (!title) { input.focus(); toast("Type the idea first."); return; }
    const btn = $("#plantBtn"); btn.disabled = true;
    const ok = await addIdea({ title, emoji: S.emoji, date: $("#ideaDate").value, from: "owner" });
    btn.disabled = false;
    if (ok) { input.value = ""; $("#ideaDate").value = ""; input.focus(); }
  });

  const board = $("#board");
  board.addEventListener("click", e => {
    const b = e.target.closest("button"); if (!b) return;
    const act = b.dataset.act;
    if (act === "more" || act === "less") { S.showAllSeeds = act === "more"; renderGarden(); return; }
    const card = b.closest(".idea"); if (!card) return;
    const id = card.dataset.id; const x = S.ideas.get(id); if (!x) return;
    const si = STAGE_IX[x.stage] != null ? STAGE_IX[x.stage] : 0;
    if (act === "fwd" && si < STAGES.length - 1) moveIdea(id, STAGES[si + 1].id);
    else if (act === "back" && si > 0) moveIdea(id, STAGES[si - 1].id);
    else if (act === "del") {
      if (S.armed === id) { S.armed = null; removeIdea(id); }
      else {
        S.armed = id; S.focusId = id; renderGarden();
        const c2 = $$(".idea", board).find(c => c.dataset.id === id); const del = c2 && c2.querySelector(".mini.del"); if (del) del.focus({ preventScroll: true });
        clearTimeout(S.armTimer);
        S.armTimer = setTimeout(() => { if (S.armed === id) { S.armed = null; renderGarden(); } }, 3500);
      }
    }
  });
  board.addEventListener("dragstart", e => {
    const card = e.target.closest && e.target.closest(".idea"); if (!card || !S.canWrite) return;
    S.dragging = true; e.dataTransfer.setData("text/plain", card.dataset.id); e.dataTransfer.effectAllowed = "move";
    requestAnimationFrame(() => card.classList.add("dragging"));
  });
  board.addEventListener("dragend", e => {
    S.dragging = false;
    const card = e.target.closest && e.target.closest(".idea"); if (card) card.classList.remove("dragging");
    $$(".col.drop", board).forEach(c => c.classList.remove("drop"));
    scheduleRender();
  });
  board.addEventListener("dragover", e => { const col = e.target.closest(".col"); if (!col || !S.dragging) return; e.preventDefault(); e.dataTransfer.dropEffect = "move"; if (!col.classList.contains("drop")) { $$(".col.drop", board).forEach(c => c.classList.remove("drop")); col.classList.add("drop"); } });
  board.addEventListener("dragleave", e => { const col = e.target.closest(".col"); if (col && !col.contains(e.relatedTarget)) col.classList.remove("drop"); });
  board.addEventListener("drop", e => {
    const col = e.target.closest(".col"); if (!col) return;
    e.preventDefault(); col.classList.remove("drop"); S.dragging = false;
    const id = e.dataTransfer.getData("text/plain");
    if (id && S.ideas.has(id)) moveIdea(id, col.dataset.stage);
  });

  const links = $$(".nav a");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(entries => {
      for (const en of entries) if (en.isIntersecting) links.forEach(a => a.classList.toggle("on", a.getAttribute("href") === "#" + en.target.id));
    }, { rootMargin: "-40% 0px -55% 0px" });
    $$("main section[id]").forEach(s => io.observe(s));
  }
  setInterval(() => { if (S.dragging) return; S.ev = events(); renderTop(); renderHero(); renderMarket(); renderCalendar(); }, 60000);
}

/* ---------- GitHub site: everyone reads the data files; the owner's GitHub key saves the idea board ---------- */
const SITE = !!document.querySelector('meta[name="hq-site"]');
const GH_FILE = "https://api.github.com/repos/Dilshnats/rippeygoods/contents/data/ideas.json";
const GH_WHO = { name: "Dilshnats", email: "340461194+Dilshnats@users.noreply.github.com" };
const KEY_STORE = "rippeygoods-hq-key";
let ghKey = "", ghSha = "", ghIdeas = null, lastSnap = "", lastIdeas = "", pulling = null, pullAgain = false, writeSeq = 0, writing = 0;
/* New versions: index.html loads app.js?v=<stamp> and version.json holds the newest stamp (tools/stamp.py writes both).
   When they differ, the page reloads itself, but never while the owner is typing, dragging or saving. */
const RUN_V = (() => { try { return new URL(document.currentScript.src).searchParams.get("v") || ""; } catch (_) { return ""; } })();
const RELOAD_KEY = "rippeygoods-hq-reload";
let newV = "";
async function checkVersion() {
  if (!RUN_V) return;
  let v = "";
  try { const j = JSON.parse(await fetchText("version.json")); v = j && typeof j.v === "string" ? j.v : ""; } catch (_) { return; }
  if (!/^[0-9a-f]{8,40}$/.test(v) || v === RUN_V) return;
  newV = v; maybeReload();
}
function busy() {
  if (S.dragging || writing > 0) return true;
  for (const id of ["ideaTitle", "keyInput"]) { const el = document.getElementById(id); if (el && el.value.trim()) return true; }
  const a = document.activeElement;
  return !!a && /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName);
}
function maybeReload() {
  if (!newV || busy()) return;
  let rec = null;
  try { rec = JSON.parse(sessionStorage.getItem(RELOAD_KEY) || "null"); } catch (_) {}
  const now = Date.now(), again = !!rec && rec.v === newV;
  if (again && (rec.n >= 3 || now - rec.t < 120000)) return;   // the site is still catching up: 3 tries, 2 minutes apart
  try { sessionStorage.setItem(RELOAD_KEY, JSON.stringify({ v: newV, n: again ? rec.n + 1 : 1, t: now, y: Math.round(window.scrollY) })); }
  catch (_) { return; }   // without the guard a reload could repeat, so stay on this version
  location.reload();
}
/* A self-reload that landed on the new version: say so, put the page back where it was, and clear the guard. */
function afterUpdate() {
  let rec = null;
  try { rec = JSON.parse(sessionStorage.getItem(RELOAD_KEY) || "null"); } catch (_) {}
  if (!rec || !RUN_V || rec.v !== RUN_V) return;
  try { sessionStorage.removeItem(RELOAD_KEY); } catch (_) {}
  toast("Updated ✨");
  const y = Number(rec.y) || 0;
  if (y > 0) pull().then(() => setTimeout(() => window.scrollTo({ top: y, behavior: "instant" }), 150));
}
const keyLoad = () => { try { return localStorage.getItem(KEY_STORE) || ""; } catch (_) { return ""; } };
const keySave = v => { try { if (v) localStorage.setItem(KEY_STORE, v); else localStorage.removeItem(KEY_STORE); } catch (_) {} };
const fail = (code, msg) => Object.assign(new Error(msg || code), { code });
function sortDeep(v) {
  if (Array.isArray(v)) return v.map(sortDeep);
  if (v && typeof v === "object") { const o = {}; for (const k of Object.keys(v).sort()) o[k] = sortDeep(v[k]); return o; }
  return v;
}
function b64encode(text) {
  const bytes = new TextEncoder().encode(text); let s = "";
  for (let i = 0; i < bytes.length; i += 0x8000) s += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000));
  return btoa(s);
}
function b64decode(b64) {
  const bin = atob(String(b64 || "").replace(/\s/g, "")); const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return new TextDecoder().decode(bytes);
}
async function fetchText(url) {   // a file on the site itself
  let r;
  try { r = await fetch(url, { cache: "no-cache" }); } catch (_) { throw fail("unavailable"); }
  if (!r.ok) throw fail("failed", "HTTP " + r.status);
  return r.text();
}
async function gh(method, body) {   // the board file on GitHub, with the owner's key
  const headers = { Accept: "application/vnd.github+json", Authorization: "Bearer " + ghKey, "X-GitHub-Api-Version": "2022-11-28" };
  if (body) headers["Content-Type"] = "application/json";
  let r;
  try { r = await fetch(method === "GET" ? GH_FILE + "?ref=main" : GH_FILE, { method, headers, cache: "no-store", body: body ? JSON.stringify(body) : undefined }); }
  catch (_) { throw fail("unavailable"); }
  if (r.ok) return r.json();
  const s = r.status;
  if (s === 409) throw fail("conflict");
  if (s === 403 && r.headers.get("x-ratelimit-remaining") === "0") throw fail("resource_exhausted");
  if (s === 403 && method !== "GET") throw fail("no_write");
  if (s === 401 || s === 403 || s === 404) throw fail("bad_key");
  throw fail("failed", "GitHub " + s);
}
async function ghRead() {
  const j = await gh("GET");
  const obj = JSON.parse(b64decode(j.content) || "{}");
  return { ideas: obj && typeof obj === "object" && !Array.isArray(obj) ? obj : {}, sha: j.sha || "" };
}
function setIdeas(obj) {
  const m = new Map();
  for (const [id, v] of Object.entries(obj || {})) if (v && typeof v === "object") m.set(id, v);
  S.ideas = m; S.got.ideas = true; S.live.ideas = true;
  lastIdeas = JSON.stringify(sortDeep(obj || {}));
}
/* change(ideas) edits a copy; returning false means nothing to save. A save that lost a race reads again and redoes the change. */
async function ghWrite(change, message) {
  writeSeq++; writing++;
  try {
    for (let attempt = 0; ; attempt++) {
      if (!ghSha || !ghIdeas) { const g = await ghRead(); ghSha = g.sha; ghIdeas = g.ideas; }
      const next = JSON.parse(JSON.stringify(ghIdeas));
      if (change(next) === false) { setIdeas(next); return; }
      try {
        const j = await gh("PUT", { message: message.slice(0, 90), content: b64encode(JSON.stringify(sortDeep(next), null, 1) + "\n"), sha: ghSha, branch: "main", committer: GH_WHO, author: GH_WHO });
        ghSha = (j && j.content && j.content.sha) || ""; ghIdeas = next;
        setIdeas(next);
        return;
      } catch (e) {
        if (e.code === "conflict" && attempt < 2) { ghSha = ""; ghIdeas = null; continue; }
        throw e;
      }
    }
  } finally { writeSeq++; writing--; }
}
const newId = () => "n" + Array.from(crypto.getRandomValues(new Uint8Array(5)), b => b.toString(16).padStart(2, "0")).join("");
const titleOf = id => str((S.ideas.get(id) || {}).title, 60) || id;
/* Same calls the page makes on a database: collection().add, doc().update, doc().delete */
const siteDb = {
  collection() {
    return {
      async add(doc) {
        const id = newId();
        await ghWrite(next => { next[id] = doc; }, "Plant idea: " + doc.title);
        return { id };
      },
      doc(id) {
        return {
          async update(patch) {
            const what = patch.stage && STAGE_IX[patch.stage] != null ? " to " + STAGES[STAGE_IX[patch.stage]].name : "";
            await ghWrite(next => { if (!next[id]) throw fail("failed", "gone"); Object.assign(next[id], patch); }, "Move idea: " + titleOf(id) + what);
          },
          async delete() {
            const t = titleOf(id);
            await ghWrite(next => { if (!next[id]) return false; delete next[id]; }, "Remove idea: " + t);
          }
        };
      }
    };
  }
};
/* Everyone reads the files on the site; with a key, the board comes straight from GitHub (no wait for the site to update). */
function pull(force) {
  if (pulling) { if (force) pullAgain = true; return pulling; }
  const seq = writeSeq;
  pulling = (async () => {
    try {
      const snapTxt = await fetchText("data/snapshot.json");
      let ideas = null, sha = "";
      if (ghKey) {
        try { const g = await ghRead(); ideas = g.ideas; sha = g.sha; }
        catch (e) { if (e.code === "bad_key") lock("Your GitHub key stopped working. Unlock again."); else throw e; }
      }
      if (!ideas) { const o = JSON.parse(await fetchText("data/ideas.json") || "{}"); ideas = o && typeof o === "object" && !Array.isArray(o) ? o : {}; }
      if (seq !== writeSeq) { pullAgain = true; return; }
      let changed = S.dbState !== "ok"; S.dbState = "ok";
      if (snapTxt !== lastSnap) {
        const all = JSON.parse(snapTxt) || {};
        for (const name of ["channels", "hq", "events"]) {
          const src = all[name] && typeof all[name] === "object" ? all[name] : {};
          const m = new Map();
          for (const [id, v] of Object.entries(src)) if (v && typeof v === "object") m.set(id, v);
          S[name] = m; S.got[name] = true; S.live[name] = true;
        }
        lastSnap = snapTxt; changed = true;
      }
      if (sha) { ghSha = sha; ghIdeas = ideas; }
      if (!S.got.ideas || JSON.stringify(sortDeep(ideas)) !== lastIdeas) { setIdeas(ideas); changed = true; }
      if (changed) scheduleRender();
    } catch (e) {
      const st = e && e.code === "unavailable" ? "off" : "error";
      if (S.dbState !== st) { S.dbState = st; scheduleRender(); }
    } finally {
      pulling = null;
      if (pullAgain) { pullAgain = false; setTimeout(() => pull(), 150); }
    }
  })();
  return pulling;
}
function renderKey() {
  const b = $("#keyBtn"); if (!b) return;
  b.hidden = !SITE;
  b.textContent = ghKey ? "🔓 Lock" : "🔑 Edit";
  b.setAttribute("aria-label", ghKey ? "Lock the idea board" : "Unlock the idea board with your GitHub key");
  if (ghKey) { $("#keyForm").hidden = true; b.setAttribute("aria-expanded", "false"); }
}
function lock(msg) {
  ghKey = ""; ghSha = ""; ghIdeas = null; keySave("");
  S.canWrite = false;
  if (msg) toast(msg);
  renderKey(); scheduleRender();
}
async function unlock(key) {
  ghKey = key;
  try {
    const g = await ghRead();
    ghSha = g.sha; ghIdeas = g.ideas; keySave(key);
    S.canWrite = true; setIdeas(g.ideas);
    toast("Unlocked");
    renderKey(); scheduleRender();
    return true;
  } catch (e) {
    ghKey = "";
    toast(e && e.code === "unavailable" ? "Can't reach GitHub. Try again." : "That key didn't work.");
    return false;
  }
}
function wireKey() {
  const kb = $("#keyBtn"), kf = $("#keyForm"), ki = $("#keyInput"), go = $("#keyGo");
  kb.addEventListener("click", () => {
    if (ghKey) { lock("Locked"); return; }
    const open = kf.hidden; kf.hidden = !open; kb.setAttribute("aria-expanded", String(open));
    if (open) ki.focus();
  });
  kf.addEventListener("submit", async e => {
    e.preventDefault();
    const v = ki.value.trim(); if (!v) { ki.focus(); return; }
    go.disabled = true;
    const ok = await unlock(v);
    go.disabled = false;
    if (ok) ki.value = ""; else ki.select();
  });
}
function connectSite() {
  S.db = siteDb;
  ghKey = keyLoad(); S.canWrite = !!ghKey;
  wireKey(); renderKey();
  const slow = setTimeout(() => { if (S.dbState === "connecting") { S.dbState = "slow"; scheduleRender(); } }, 10000);
  pull().finally(() => clearTimeout(slow));
  afterUpdate();
  checkVersion();
  setInterval(() => { if (document.visibilityState === "visible" && !S.dragging) { pull(); checkVersion(); } }, 60000);
  document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible") { pull(); checkVersion(); } else maybeReload(); });
  window.addEventListener("focus", () => { pull(); checkVersion(); });
  scheduleRender();
}

/* ---------- database ---------- */
async function connect() {
  if (SITE) { connectSite(); return; }
  const api = window.claude && typeof window.claude.use === "function" ? window.claude : null;
  if (!api) { S.dbState = "none"; renderAll(); return; }
  let db = null;
  try { db = await api.use("db"); } catch (_) { db = null; }
  if (!db) { S.dbState = "none"; renderAll(); return; }
  S.db = db; S.canWrite = true;
  api.use("user").then(async u => {
    if (!u || typeof u.can !== "function") return;
    try { const c = await u.can("data.write"); if (c === false) { S.canWrite = false; scheduleRender(); } } catch (_) {}
  }).catch(() => {});
  const timer = setTimeout(() => { if (Object.values(S.live).some(v => !v) && S.dbState === "connecting") { S.dbState = "slow"; scheduleRender(); } }, 10000);
  const settle = () => { if (Object.values(S.live).every(Boolean)) { clearTimeout(timer); if (S.dbState !== "error") S.dbState = "ok"; } };
  for (const name of ["channels", "hq", "events", "ideas"]) {
    try {
      db.collection(name).onSnapshot(snap => {
        const m = new Map();
        for (const d of snap.docs) if (d.exists) { const v = d.data(); if (v && typeof v === "object") m.set(d.id, v); }
        S[name] = m; S.got[name] = true;
        if (!snap.metadata.fromCache) { S.live[name] = true; settle(); }
        scheduleRender();
      }, err => {
        S.got[name] = true; S.live[name] = true; S.dbState = "error"; clearTimeout(timer);
        if (err && (err.code === "not_granted" || err.code === "revoked")) S.canWrite = false;
        scheduleRender();
      });
    } catch (_) { S.got[name] = true; S.dbState = "error"; }
  }
  scheduleRender();
}

wire();
renderAll();
connect();
})();
