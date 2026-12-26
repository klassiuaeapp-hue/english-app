/* Phone layout: start screen, home with two doors, bottom bar, and one list page per section.
   Below 900px only; wider screens keep the tab bar. It reads progress through window.EA and saves none of it:
   the two extra keys below only remember that the start screen was passed and which skill was opened last. */
(function () {
"use strict";
const EA = window.EA, U = EA.ui, $ = id => document.getElementById(id), esc = EA.esc;
const phone = matchMedia("(max-width:899px)");
const SEEN = "eng15-started", LAST = "eng15-last", NOINST = "eng15-noinstall";
const get = k => { try { return localStorage.getItem(k) } catch (e) { return null } };
const put = (k, v) => { try { localStorage.setItem(k, v) } catch (e) {} };

/* ---------- icons (Lucide, ISC) ---------- */
const IC = {
 home: '<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
 plan: '<path d="M8 2v3"/><path d="M16 2v3"/><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18"/><path d="m9 15 2 2 4-4"/>',
 skills: '<path d="M16 10a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 14.286V4a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/><path d="M20 9a2 2 0 0 1 2 2v10.286a.71.71 0 0 1-1.212.502l-2.202-2.202A2 2 0 0 0 17.172 19H10a2 2 0 0 1-2-2v-1"/>',
 words: '<path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20"/><path d="m8 13 4-7 4 7"/><path d="M9.1 11h5.7"/>',
 gear: '<path d="M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915"/><circle cx="12" cy="12" r="3"/>',
 go: '<path d="m15 18-6-6 6-6"/>',
 back: '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
 x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
 install: '<rect x="6" y="2" width="12" height="20" rx="2" ry="2"/><path d="M12 18h.01"/>',
 ear: '<path d="M6 8.5a6.5 6.5 0 1 1 13 0c0 6-6 6-6 10a3.5 3.5 0 1 1-7 0"/><path d="M15 8.5a2.5 2.5 0 0 0-5 0v1a2 2 0 1 1 0 4"/>',
 clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
 phone: '<path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384"/>',
 book: '<path d="M12 5v16"/><path d="M20.001 19A2 2 0 0 0 22 17V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2 5 5 0 0 1 4-2z"/>',
 work: '<path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/><rect width="20" height="14" x="2" y="6" rx="2"/>',
 chat: '<path d="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719"/>',
 map: '<path d="M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z"/><path d="M15 5.764v15"/><path d="M9 3.236v15"/>',
 mic: '<path d="M12 19v3"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><rect x="9" y="2" width="6" height="13" rx="3"/>',
 pics: '<path d="m22 11-1.296-1.296a2.4 2.4 0 0 0-3.408 0L11 16"/><path d="M4 8a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2"/><circle cx="13" cy="7" r="1" fill="currentColor"/><rect x="8" y="2" width="14" height="14" rx="2"/>',
 head: '<path d="M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3"/>',
 pen: '<path d="M13 21h8"/><path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"/>',
 lang: '<path d="m5 8 6 6"/><path d="m4 14 6-6 2-3"/><path d="M2 5h12"/><path d="M7 2h1"/><path d="m22 22-5-10-5 10"/><path d="M14 18h6"/>',
 kid: '<path d="M10 22V7a1 1 0 0 0-1-1H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5a1 1 0 0 0-1-1H2"/><rect x="14" y="2" width="8" height="8" rx="1"/>',
 session: '<path d="M13 5h8"/><path d="M13 12h8"/><path d="M13 19h8"/><path d="m3 17 2 2 4-4"/><path d="m3 7 2 2 4-4"/>',
 cards: '<path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"/><path d="M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"/><path d="M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"/>',
 bank: '<path d="m16 6 4 14"/><path d="M12 6v14"/><path d="M8 8v12"/><path d="M4 4v16"/>',
 rush: '<line x1="10" x2="14" y1="2" y2="2"/><line x1="12" x2="15" y1="14" y2="11"/><circle cx="12" cy="14" r="8"/>',
 search: '<path d="m21 21-4.34-4.34"/><circle cx="11" cy="11" r="8"/>',
 levels: '<path d="M5 21v-6"/><path d="M12 21V9"/><path d="M19 21V3"/>',
 test: '<rect width="8" height="4" x="8" y="2" rx="1" ry="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="m9 14 2 2 4-4"/>',
 star: '<path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.12 2.12 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.12 2.12 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.12 2.12 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.12 2.12 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.12 2.12 0 0 0 1.597-1.16z"/>',
 days: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M16 2v3"/><path d="M3 9h18"/><path d="M8 2v3"/><path d="M17 13h-6"/><path d="M13 17H7"/><path d="M7 13h.01"/><path d="M17 17h.01"/>',
 level: '<circle cx="12" cy="12" r="10"/><path d="m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z"/>'
};
const ic = n => `<svg class="mic" viewBox="0 0 24 24" aria-hidden="true">${IC[n]}</svg>`;

/* ---------- line drawings ---------- */
const draw = (w, h, body) => `<svg class="mart" viewBox="0 0 ${w} ${h}" aria-hidden="true">${body}</svg>`;
/* the road and its stops: the plan, day by day */
const ROAD = draw(240, 112, '<path d="M222 100H64a17 17 0 0 1 0-34h52"/><path d="M130 66h44a17 17 0 0 0 0-34H38" stroke-dasharray="1 9"/><circle cx="184" cy="100" r="7" class="f"/><circle cx="112" cy="100" r="7" class="f"/><circle cx="122" cy="66" r="7"/><path d="M34 38V6l24 8-24 8"/>');
/* two people talking */
const TALK = draw(240, 104, '<path d="M136 8h76a12 12 0 0 1 12 12v32a12 12 0 0 1-12 12h-6v16l-18-16h-52a12 12 0 0 1-12-12V20a12 12 0 0 1 12-12z"/><path d="M144 28h60M160 44h44"/><path d="M106 40H28a12 12 0 0 0-12 12v28a12 12 0 0 0 12 12h8v10l14-10h56a12 12 0 0 0 12-12V76"/><path d="M36 66v0M48 58v16M60 62v8M72 54v24M84 62v8M96 66v0"/>');
/* a signpost: the first screen */
const SIGN = draw(240, 190, '<path d="M120 12v18M120 70v18M120 128v52M84 180h72"/><path d="M66 30h112l20 20-20 20H66z"/><path d="M174 88H72l-20 20 20 20h102z"/><text x="124" y="58">English</text><text x="116" y="116">عربي</text>');

/* ---------- where everything lives ---------- */
/* [view, icon, name, line under it, mode for the conversation page] */
const SKILLS = [
 ["الأساس", [
  ["sounds", "ear", "الأصوات", "كل صوت وحده، ثم كلمات تقرؤها به"],
  ["tenses", "clock", "الأزمنة", "أربعة أشكال في ثلاثة أوقات"]]],
 ["التحدث", [
  ["call", "phone", "مكالمة مع مها", "تتحدث بصوتك، فترد وتصحح لك"],
  ["read", "book", "اقرأ قصة لمها", "اقرأ بصوتك واعرف الكلمات الخاطئة"],
  ["talk", "work", "مقابلة عمل", "تدرّب على مقابلة وظيفة معلّم", "interview"],
  ["talk", "map", "أسبوعك الأول في لندن", "قصة تعيشها وتتحدث فيها", "story"],
  ["talk", "chat", "محادثات أخرى", "زميل جديد، اجتماع، وليّ أمر"],
  ["speak", "mic", "أجب عن سؤال", "بصوتك أو كتابة، مع درجة وتصحيح"]]],
 ["الاستماع والقراءة", [
  ["stories", "pics", "قصص مصورة", "8 قصص تقرؤها وتسمعها"],
  ["listen", "head", "الاستماع والفهم", "إملاء، ونصوص عليها أسئلة"]]],
 ["الكتابة والترجمة", [
  ["hw", "pen", "صحّح كتابتك", "صوّر ورقة بخط يدك واعرف أخطاءك"],
  ["tr", "lang", "ترجم وصحّح", "من العربية إلى الإنجليزية والعكس"]]],
 ["للأطفال", [
  ["kids", "kid", "ركن الطفل", "حروف وكلمات وقصص لعمر 6 سنوات"]]]
];
const FLAT = SKILLS.flatMap(g => g[1]);
/* which section of the bar each screen belongs to */
const HOME_OF = {play: "play", settings: "play", plan: "plan", today: "plan", levels: "plan", test: "plan", progress: "plan", game: "plan", skills: "skills", words: "words", bank: "words", dict: "words", cards: "words"};
FLAT.forEach(r => HOME_OF[r[0]] = "skills");
const TABS = [["play", "home", "الرئيسية"], ["plan", "plan", "خطتي"], ["skills", "skills", "المهارات"], ["words", "words", "الكلمات"]];
const TITLE = {play: "طريقي إلى الإنجليزية", plan: "خطتي", skills: "المهارات", words: "الكلمات", settings: "الإعدادات"};
/* the same place on a wide screen */
const WIDE = {plan: "today", skills: "play", words: "bank", settings: "progress"};

/* ---------- small pieces ---------- */
const count = (n, one, two, few, many) => n === 1 ? one : n === 2 ? two : n >= 3 && n <= 10 ? n + " " + few : n + " " + many;
const daysTxt = n => count(n, "يوم واحد", "يومان متتاليان", "أيام متتالية", "يومًا متتاليًا");
const wordsTxt = n => count(n, "كلمة واحدة", "كلمتان", "كلمات", "كلمة");
const row = (attr, icon, name, sub, gold) => `<button class="mrow" ${attr}><span class="mi${gold ? " gold" : ""}">${ic(icon)}</span><span class="mt"><b>${name}</b><span>${sub}</span></span>${ic("go")}</button>`;
const list = rows => `<div class="mlist">${rows.join("")}</div>`;
const skillRow = r => row(`data-v="${r[0]}"${r[4] ? ` data-mode="${r[4]}"` : ""}`, r[1], r[2], r[3]);
const main = (attr, text) => `<button class="mmain" ${attr}>${text}</button>`;

function facts() {
 const S = EA.S, day = U.curDay(), p = U.planDay(day), done = (S.tasks[day] || []).filter(i => i < p.k.length).length;
 const started = !!(S.xp || S.sessions || (S.scores || []).length || (S.tests || []).length || Object.values(S.tasks || {}).some(a => a.length));
 return {S, day, p, done, all: p.k.length, started, due: U.due(), streak: U.streak(), pts: (S.days || {})[U.today()] || 0, goal: S.goal || 100};
}
function lastSkill() { const [v, m] = (get(LAST) || "").split(":"); return FLAT.find(r => r[0] === v && (r[4] || "") === (m || "")) || FLAT.find(r => r[0] === v) || null }

/* ---------- screens ---------- */
function home() {
 const f = facts(), l = lastSkill();
 const door = (v, art, name, sub) => `<button class="mdoor" data-v="${v}">${art}<span class="mt"><b>${name}</b><span>${sub}</span></span>${ic("go")}</button>`;
 $("mHome").innerHTML = door("plan", ROAD, "خطتي", f.started ? `اليوم ${f.day}، ${esc(f.p.h)}` : "لم تبدأ بعد") +
  door("skills", TALK, "المهارات", l ? "آخر ما فتحته: " + l[2] : "لم تبدأ بعد") +
  `<div class="minst hide" id="mInst"><button data-inst>${ic("install")}<span>ثبّت التطبيق على هاتفك</span></button><button data-noinst aria-label="إغلاق">${ic("x")}</button></div>`;
 inst();
}
function plan() {
 const f = facts(), S = f.S, box = $("mPlan");
 const lv = U.level(), tests = [
  row('data-v="levels"', "levels", "اختبارات المستويات", "مستواك الآن: " + lv),
  row('data-v="test"', "test", "تحديد المستوى", (S.tests || []).length ? `آخر نتيجة: ${S.tests[S.tests.length - 1].s} من 12` : "12 سؤالًا في القواعد والكلمات")];
 const mine = row('data-v="progress"', "star", "إنجازي", f.started ? (f.streak ? daysTxt(f.streak) + "، " : "") + `${f.pts ? f.pts + " من " + f.goal + " نقطة اليوم" : "لا نقاط اليوم بعد"}` : "نقاطك وأوسمتك ودرجاتك", f.started && f.streak > 0);
 const session = row("data-session", "session", "جلسة تدريب", "5 دقائق، 10 أسئلة متنوعة");
 if (!f.started) {
  box.innerHTML = `<p class="mlead">درس قصير كل يوم: كلمات وقاعدة ونص ومحادثة.</p>` + main('data-v="today"', "ابدأ اليوم الأول") +
   list([row('data-v="test"', "level", "حدّد مستواك", "12 سؤالًا في القواعد والكلمات"), row("data-len", "days", "اختر مدة الخطة", `من 15 يومًا إلى 6 أشهر، والآن ${U.plen()} يومًا`)]) +
   list([session, tests[0], mine]);
  return;
 }
 const over = f.done >= f.all;
 box.innerHTML = `<div class="mnow"><div><h2>اليوم ${f.day}</h2><p>${esc(f.p.h)}</p></div><span>${over ? "انتهت مهام اليوم" : f.done ? f.done + " من " + f.all + " مهام" : f.all + " مهام"}</span></div>
  <div class="mbar" role="progressbar" aria-valuemin="0" aria-valuemax="${f.all}" aria-valuenow="${f.done}" aria-label="مهام اليوم"><i style="width:${f.done / f.all * 100}%"></i></div>` +
  (over ? main("data-session", "تدرّب 5 دقائق") : main('data-v="today"', f.done ? "أكمل اليوم " + f.day : "ابدأ اليوم " + f.day)) +
  list([over ? row('data-v="today"', "plan", "درس اليوم", "الكلمات والقاعدة والنص") : session,
   row('data-v="cards"', "cards", "مراجعة الكلمات", f.due ? wordsTxt(f.due) + " للمراجعة اليوم" : "لا كلمات للمراجعة اليوم"),
   ...tests, mine, row("data-len", "days", "مدة الخطة", `${U.plen()} يومًا، تنتهي ${U.planEnd()}`)]);
}
function skills() {
 const l = lastSkill(), r = l || FLAT[0];
 $("mSkills").innerHTML = main(`data-v="${r[0]}"${r[4] ? ` data-mode="${r[4]}"` : ""}`, l ? "أكمل: " + r[2] : "ابدأ بالأصوات") +
  SKILLS.map(([g, rows]) => `<h2 class="mgrp">${g}</h2>` + list(rows.map(skillRow))).join("");
}
function words() {
 const f = facts(), S = f.S;
 $("mWords").innerHTML = `<button class="mfind" data-v="dict">${ic("search")}<span>ابحث عن كلمة بالعربية أو الإنجليزية</span></button>` +
  main('data-v="cards"', f.due ? "راجع " + wordsTxt(f.due) : "افتح بطاقات الكلمات") +
  list([row("data-today-words", "plan", "كلمات اليوم", f.p.words.length ? wordsTxt(f.p.words.length) + " من خطتك" : "لا كلمات جديدة اليوم"),
   row('data-v="bank"', "bank", "بنك الكلمات", "كل الكلمات حسب الموضوع والمستوى"),
   row("data-rush", "rush", "سباق الكلمات", S.rush ? "60 ثانية، أفضل نتيجة: " + S.rush : "كم كلمة تعرف في 60 ثانية؟")]);
}
const DRAW = {play: home, plan, skills, words};

/* ---------- install line: shows only when the browser offers it ---------- */
function inst() { const b = $("mInst"); if (b) b.classList.toggle("hide", $("installBtn").classList.contains("hide") || !!get(NOINST)) }
new MutationObserver(inst).observe($("installBtn"), {attributes: true, attributeFilter: ["class"]});

/* ---------- blocks that sit on another page on wide screens ---------- */
const MOVES = [["setPlan", "mSet"], ["setAi", "mSet"], ["setBackup", "mSet"], ["goalBox", "mDone"], ["badgeBox", "mDone"]].map(([id, to]) => { const el = $(id), mark = document.createComment(id); el.before(mark); return {el, to: $(to), mark} });
function place() { MOVES.forEach(m => phone.matches ? m.to.append(m.el) : m.mark.after(m.el)) }

/* ---------- bar, title and routing ---------- */
$("mBar").innerHTML = TABS.map(([v, i, t]) => `<a href="#${v}" data-tab="${v}">${ic(i)}<span>${t}</span></a>`).join("");
$("mBack").innerHTML = ic("back") + "<span>رجوع</span>"; $("mBack").setAttribute("aria-label", "رجوع"); $("mGear").innerHTML = ic("gear");
$("mBack").onclick = () => U.back(); $("mGear").onclick = () => location.hash = "settings";
let v = "play";
function view(x) {
 v = x;
 if (!phone.matches) { if (WIDE[v]) location.replace("#" + WIDE[v]); return }
 const tab = HOME_OF[v], hub = v in DRAW;
 document.querySelectorAll("#mBar a").forEach(a => { const on = a.dataset.tab === tab; a.classList.toggle("on", on); on ? a.setAttribute("aria-current", v === tab ? "page" : "true") : a.removeAttribute("aria-current") });
 $("mTitle").textContent = TITLE[v] || ""; $("mTitle").classList.toggle("hide", !TITLE[v]);
 $("mBack").classList.toggle("hide", hub); $("mBack").lastChild.classList.toggle("hide", !!TITLE[v]); $("mGear").classList.toggle("hide", v !== "play");
 document.body.classList.toggle("mFull", v === "game" || v === "kids");
 if (tab === "skills" && v !== "skills") put(LAST, v + (v === "talk" && ["interview", "story"].includes($("mode").value) ? ":" + $("mode").value : ""));
 if (DRAW[v]) DRAW[v]();
 scrollTo(0, 0);
}
document.addEventListener("click", e => {
 const b = e.target.closest(".mhub button"); if (!b) return; const d = b.dataset;
 if ("session" in d) return $("goSession").click();
 if ("rush" in d) return $("goRush").click();
 if ("inst" in d) return $("installBtn").click();
 if ("noinst" in d) { put(NOINST, 1); return inst() }
 if ("todayWords" in d) { location.hash = "today"; return setTimeout(() => { $("dWTitle").closest("details").open = true; $("dWTitle").scrollIntoView() }, 60) }
 if ("len" in d) { location.hash = "today"; return setTimeout(() => { if ($("planPick").classList.contains("hide")) $("planBtn").click(); scrollTo(0, 0) }, 60) }
 if (d.mode) return document.querySelector(`#v-play [data-go=talk][data-m=${d.mode}]`).click();
 if (d.v) location.hash = d.v;
});

/* ---------- start screen: a new learner, once, and never over a direct link ---------- */
function start() {
 if (!phone.matches || get(SEEN) || location.hash.length > 1 || facts().started) return;
 const s = $("mStart"); s.innerHTML = `<div>${SIGN}<h1>طريقي إلى الإنجليزية</h1><p>درس قصير كل يوم، حتى تتحدث الإنجليزية بثقة.</p></div><button class="mmain">ابدأ</button>`;
 s.classList.remove("hide"); document.body.classList.add("mFull");
 s.querySelector("button").onclick = () => { put(SEEN, 1); s.classList.add("hide"); document.body.classList.remove("mFull") };
}
/* ---------- foldable groups: plain sections on wide screens ---------- */
const GR = [...document.querySelectorAll("details.gr")];
function fold() {
 GR.forEach(d => {
  const one = d.dataset.one;
  d.removeAttribute("name"); d.open = !phone.matches || "keep" in d.dataset;
  if (phone.matches && one) d.setAttribute("name", one);
  d.firstElementChild.tabIndex = phone.matches ? 0 : -1;
 });
}
phone.addEventListener("change", () => { place(); fold(); view(v) });
window.LY = {view};
place(); fold(); view(U.current()); start();
})();
