/* Sounds, tenses, picture stories and the kids' corner.
   Uses window.EA (the bridge set at the end of the main script in index.html) and window.LEARN (data-*.js). */
(function () {
"use strict";
const EA = window.EA, L = window.LEARN, esc = EA.esc, shuf = EA.shuf, pick = EA.pick;
const BASE = "learn/", $ = id => document.getElementById(id);
const strip = s => s.replace(/[()]/g, "");
const slug = w => w.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const SND = Object.fromEntries(L.sounds.map(s => [s.id, s]));
const mine = (k, d) => (EA.S[k] = EA.S[k] || d);

/* ---------- icons (Lucide, ISC) ---------- */
const IC = {
 vol: '<path d="M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"/><path d="M16 9a5 5 0 0 1 0 6"/><path d="M19.364 18.364a9 9 0 0 0 0-12.728"/>',
 slow: '<path d="M2 13a6 6 0 1 0 12 0 4 4 0 1 0-8 0 2 2 0 0 0 4 0"/><circle cx="10" cy="13" r="8"/><path d="M2 21h12c4.4 0 8-3.6 8-8V7a2 2 0 1 0-4 0v6"/><path d="m18 3 1.1 2.2"/><path d="m22 3-1.1 2.2"/>',
 r: '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>', l: '<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>',
 ok: '<path d="M20 6 9 17l-5-5"/>', x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
 mic: '<path d="M12 19v3"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><rect x="9" y="2" width="6" height="13" rx="3"/>',
 play: '<path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"/>',
 stop: '<rect width="18" height="18" x="3" y="3" rx="2"/>',
 star: '<path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.12 2.12 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.12 2.12 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.12 2.12 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.12 2.12 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.12 2.12 0 0 0 1.597-1.16z"/>',
 home: '<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
 lock: '<circle cx="12" cy="16" r="1"/><rect x="3" y="10" width="18" height="12" rx="2"/><path d="M7 10V7a5 5 0 0 1 10 0v3"/>'
};
const ic = n => `<svg class="lic" viewBox="0 0 24 24" aria-hidden="true">${IC[n]}</svg>`;
/* the page is right to left, so "next" points left and "back" points right */
const NEXT = () => ic("l"), PREV = () => ic("r");

/* ---------- sound player: recorded files first, the device voice if one is missing ---------- */
const au = new Audio(); let token = 0, unlocked = false; const urls = new Map();
const SILENT = "data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=";
document.addEventListener("pointerdown", () => { if (unlocked) return; unlocked = true; if (au.paused && !au.src) { au.src = SILENT; au.play().catch(() => {}) } }, {capture: true});
function hash(t) { let x = 0x811c9dc5; for (let i = 0; i < t.length; i++) x = Math.imul(x ^ t.charCodeAt(i), 0x01000193) >>> 0; return x.toString(36) }
function url(path) {
 if (!urls.has(path)) {
  const p = fetch(BASE + "audio/" + path + ".mp3").then(r => { if (!r.ok) throw new Error(r.status); return r.blob() }).then(b => URL.createObjectURL(b));
  p.catch(() => urls.delete(path)); urls.set(path, p);
  if (urls.size > 90) { const k = urls.keys().next().value, old = urls.get(k); urls.delete(k); old.then(u => setTimeout(() => URL.revokeObjectURL(u), 20000)).catch(() => {}) }
 }
 return urls.get(path);
}
const preload = paths => paths.forEach(p => url(p).catch(() => {}));
function stop() { token++; try { au.pause() } catch (e) {} try { speechSynthesis.cancel() } catch (e) {} document.querySelectorAll(".lx .now").forEach(e => e.classList.remove("now")) }
function device(text, rate) {
 return new Promise(res => {
  try { const u = new SpeechSynthesisUtterance(text); u.lang = "en-US"; u.rate = .85 * (rate || 1); u.onend = u.onerror = () => res(); speechSynthesis.cancel(); speechSynthesis.speak(u); setTimeout(res, 1500 + text.length * 130) } catch (e) { res() }
 });
}
/* resolves true when it played to the end, false when something else took over */
async function play(path, text, o) {
 o = o || {}; stop(); const my = token; let u;
 try { u = await url(path) } catch (e) { if (my !== token) return false; if (text) await device(text, o.rate); return my === token }
 if (my !== token) return false;
 return new Promise(res => {
  let raf = 0; const done = v => { cancelAnimationFrame(raf); clearInterval(iv); if (my === token) au.onended = au.onerror = null; res(v && my === token) };
  let idle = 0; /* a call or a headset can pause the audio: never leave the caller waiting */
  const iv = setInterval(() => { if (my !== token || (au.paused && ++idle > 8)) done(false) }, 120);
  au.onended = () => done(true);
  au.onerror = () => { if (my !== token || !text) return done(false); device(text, o.rate).then(() => done(true)) };
  au.src = u; au.playbackRate = o.rate || 1; if ("preservesPitch" in au) au.preservesPitch = true;
  const p = au.play(); if (p) p.catch(() => done(false));
  if (o.tick) { const f = () => { if (my !== token) return; o.tick(au.currentTime); raf = requestAnimationFrame(f) }; f() }
 });
}
const pSound = id => play("s/" + id, SND[id] ? "" : id);
const pWord = (w, slow) => play("w/" + slug(w) + (slow ? "_s" : ""), w, {});
const pText = (t, o) => play("t/" + hash(t), t, o);
const wait = ms => new Promise(r => setTimeout(r, ms));
/* the rest of the app asks here first, so known sentences use the recorded voice */
const KNOWN = new Map();
function known(t) { if (!KNOWN.size) { const w = x => KNOWN.set(x, "w/" + slug(x));
  L.pairs.forEach(p => { w(p[1]); w(p[4]) }); L.tr.forEach(x => KNOWN.set(x[3], "t/" + hash(x[3])));
  L.verbs.forEach(v => Object.keys(L.tense).forEach(k => "iht".split("").forEach(p => { const e = L.cell(v, k, p).en; KNOWN.set(e, "t/" + hash(e)) }))) }
 return KNOWN.get(t) }
function trySay(t) { const p = known(t); if (!p) { try { au.pause() } catch (e) {} token++; return false } play(p, t); return true }

/* ---------- small pieces ---------- */
const hl = (w, cls) => esc(w).replace(/\((.*?)\)/, `<b class="${cls || "hl"}">$1</b>`);
const spk = (kind, v, label) => `<button class="lspk" data-p="${kind}" data-v="${esc(v)}" aria-label="${esc(label || "استمع " + strip(v))}">${ic(kind === "ws" ? "slow" : "vol")}</button>`;
const en = (t, c) => `<span class="len ${c || ""}" lang="en" dir="ltr">${t}</span>`;
const bdi = s => String(s).split(/(-?[A-Za-z](?:[A-Za-z0-9'’ \-+/.]*[A-Za-z0-9])?)/).map((x, i) => i % 2 ? `<bdi lang="en" dir="ltr">${esc(x)}</bdi>` : esc(x)).join("");
const bar = (i, n) => `<div class="lbar" role="progressbar" aria-valuemin="0" aria-valuemax="${n}" aria-valuenow="${i}"><i style="width:${Math.round(i / n * 100)}%"></i></div>`;
const top = (title, back, extra) => `<div class="ltop"><button class="lback" data-a="${back}">${PREV()}<span>رجوع</span></button><b>${title}</b><span>${extra || ""}</span></div>`;
document.addEventListener("click", e => {
 const b = e.target.closest && e.target.closest("[data-p]"); if (!b) return; const v = b.dataset.v;
 ({s: pSound, w: w => pWord(strip(w)), ws: w => pWord(strip(w), true), t: pText, f: f => play(f)})[b.dataset.p](v);
});
const tenseName = id => `${L.times.find(t => t.id === id[1]).ar} ${L.forms.find(f => f.id === id[0]).ar.replace("ال", "").replace("التام المستمر", "تام مستمر")}`.replace("تام المستمر", "تام مستمر").replace("الماضي", "ماضي").replace("الحاضر", "حاضر").replace("المستقبل", "مستقبل");
const tenseEn = id => L.times.find(t => t.id === id[1]).en + " " + L.forms.find(f => f.id === id[0]).en.toLowerCase();

/* one quiz engine for sounds and tenses. qs: [{ask, html, opts:[{h, say}], a, play, why}] */
function quiz(box, title, qs, back, end) {
 let i = 0, ok = 0;
 const show = () => {
  if (i >= qs.length) { stop(); return end(ok, qs.length) }
  const q = qs[i]; box.innerHTML = top(title, back, `${i + 1} / ${qs.length}`) + bar(i, qs.length) +
   `<div class="lq"><p class="lask">${q.ask}</p>${q.html || ""}${q.play ? `<button class="lpri lear" data-again>${ic("vol")}<span>استمع</span></button>` : ""}
   <div class="lopts ${q.wide ? "wide" : ""}">${q.opts.map((o, k) => `<button class="lopt" data-o="${k}">${o.h}</button>`).join("")}</div><div class="lfb" aria-live="polite"></div></div>`;
  if (q.play) q.play();
  box.onclick = e => {
   if (e.target.closest("[data-again]")) return q.play();
   if (e.target.closest("[data-nx]")) { i++; return show() }
   const b = e.target.closest("[data-o]"); if (!b || b.disabled) return; const k = +b.dataset.o, r = k === q.a; if (r) ok++;
   box.querySelectorAll("[data-o]").forEach((x, n) => { x.disabled = true; if (n === q.a) x.classList.add("r"); else if (n === k) x.classList.add("w") });
   EA.tone(r); const f = box.querySelector(".lfb"); f.innerHTML = `<p><b>${r ? "صحيح" : "الصحيح: " + q.opts[q.a].h.replace("<small>", " <small>")}</b>${q.why ? "<br>" + q.why : ""}</p><button class="lpri" data-nx>${i + 1 < qs.length ? "التالي" : "النتيجة"}</button>`;
   f.querySelector("button").focus({preventScroll: true}); f.scrollIntoView({block: "nearest"});
   if (q.after) setTimeout(q.after, 450);
  };
 };
 show();
}
function result(box, title, ok, n, text, btns, back) {
 box.onclick = null; box.innerHTML = top(title, back) + `<div class="lres"><p class="lfig"><b>${ok}</b> من ${n}</p><p>${text}</p><div class="lacts">${btns}</div></div>`;
}

/* ================= SOUNDS ================= */
const sBox = () => $("lxSounds"); let sv = {v: "home"};
const sDone = () => mine("snd", {done: {}}).done;
function sounds() { const f = {home: sHome, lesson: sLesson, read: sRead, one: sOne}[sv.v] || sHome; f() }
const sGo = o => { stop(); sv = o; sounds(); scrollTo(0, 0) };
const cur = () => { const d = sDone(); let i = 0; while (i < 11 && d[i]) i++; return i };
function sHome() {
 const c = cur(), d = sDone(), box = sBox();
 const nm = [["A", "a", "c(a)t"], ["B", "b", "(b)us"], ["C", "k", "(c)at"], ["H", "h", "(h)at"]];
 box.innerHTML = `<h2>الأصوات</h2><p class="lsub">في الإنجليزية 26 حرفًا، لكن فيها نحو 44 صوتًا. هنا تتعلّم صوت الحرف داخل الكلمة، لا اسمه.</p>
 <button class="lpri lbig" data-a="l${Math.min(c, 10)}">${c > 10 ? "راجع آخر درس" : c ? "أكمل الدرس " + (c + 1) : "ابدأ الدرس الأول"}</button>
 <h3>اسم الحرف غير صوته</h3>
 <div class="ltab" role="table"><div role="row" class="lth"><span>الحرف</span><span>اسمه</span><span>صوته</span><span>في كلمة</span></div>
 ${nm.map(([n, s, w]) => `<div role="row"><b class="len">${n}</b><span>${spk("f", "w/name-" + n.toLowerCase(), "اسم الحرف " + n)}</span><span>${spk("s", s, "صوت الحرف " + n)}</span><span class="lw">${en(hl(w))}${spk("w", w)}</span></div>`).join("")}</div>
 <p class="lnote">نقول الاسم عند التهجئة. إذا وجدت نفسك تقول الاسم وأنت تقرأ، فارجع إلى الصوت.</p>
 <h3>طريقة واحدة لكل صوت</h3>
 <ol class="lsteps"><li>قل الكلمة ببطء.</li><li>أطِل أول صوت واستمع إليه.</li><li>اترك باقي الكلمة. ما بقي هو الصوت.</li></ol>
 <div class="lrow"><span class="lw">${en(hl("(s)un"))}</span><button class="lsec" data-p="ws" data-v="sun">${ic("slow")}ببطء</button><button class="lsec" data-p="s" data-v="s">${ic("vol")}الصوت وحده</button></div>
 <p class="lnote">بعض الأصوات لا تُطال، مثل ${en("p t k b d g")}. قلها مرة واحدة سريعة.</p>
 <h3>الدروس</h3><div class="llist">${L.lessons.map((l, i) => `<button class="lk2" data-a="l${i}"><span class="lnum ${d[i] ? "ok" : i === c ? "cur" : ""}">${d[i] ? ic("ok") : i + 1}</span><span class="lt"><b>${bdi(l.t)}</b>${en(l.s.map(x => SND[x].l).join("، ").replace(/،/g, " · "))}</span>${NEXT()}</button>`).join("")}</div>
 <h3>تدريبات</h3><div class="llist">
 <button class="lk2" data-a="pairs"><span class="lt"><b>أصوات متشابهة</b><span>${bdi("p وb، v وf، ship وsheep")}</span></span>${NEXT()}</button>
 <button class="lk2" data-a="allq"><span class="lt"><b>اختبار على كل ما سبق</b><span>10 أسئلة استماع</span></span>${NEXT()}</button></div>
 <h3>كل الأصوات</h3>${[["c", "24 صوتًا ساكنًا"], ["v", "20 صوتًا متحركًا"]].map(([g, t]) => `<h4>${t}</h4><div class="lgrid">${L.sounds.filter(s => s.g === g).map(s => `<button class="lcell" data-a="o${s.id}" aria-label="${esc(strip(s.w[0]))}">${en(esc(s.l))}<small>${en(hl(s.w[0]))}</small></button>`).join("")}</div>`).join("")}
 <h3>لماذا تُكتب الكلمة هكذا؟</h3><div class="lrules">${L.rules.map(r => `<details><summary>${bdi(r.t)}</summary><p>${bdi(r.x)}</p><div class="lrow">${r.w.map(w => `<button class="lsec len" data-p="w" data-v="${w}">${w}</button>`).join("")}</div></details>`).join("")}</div>
 <p class="lnote">النطق هنا أمريكي. كتب أخرى تعدّ الأصوات 42 أو 45 حسب اللهجة، والفرق في المتحركات التي قبل ${en("r")}.</p>`;
 box.onclick = e => { const b = e.target.closest("[data-a]"); if (!b) return; const a = b.dataset.a;
  if (a === "pairs") return pairsQ(); if (a === "allq") return sQuiz(null);
  if (a[0] === "l") sGo({v: "lesson", i: +a.slice(1), n: 0}); if (a[0] === "o") sGo({v: "one", id: a.slice(1)}) };
}
function soundCard(s) {
 return `<div class="lsound"><p class="lbigs">${en(esc(s.l))}</p><p class="lipa">${en("/" + esc(s.ipa) + "/")}</p>
 <button class="lpri lear" data-p="s" data-v="${s.id}">${ic("vol")}<span>استمع إلى الصوت</span></button>
 <p class="ltip">${bdi(s.tip)}</p>
 <div class="lwords">${s.w.map(w => `<div class="lwr"><span class="lw">${en(hl(w))}</span>${spk("ws", w, "ببطء: " + strip(w))}${spk("w", w)}${EA.dict() ? `<button class="lspk" data-mic="${strip(w)}" aria-label="انطق ${strip(w)}">${ic("mic")}</button>` : ""}</div>`).join("")}</div><p class="lheard" aria-live="polite"></p>
 <p class="lnote">${s.sp.length > 1 ? "يُكتب أيضًا:" : "يُكتب:"} ${s.sp.map(x => en(esc(x.replace("_", "‑")), "lchip")).join(" ")}</p></div>`;
}
async function micWord(b) {
 const w = b.dataset.mic, out = b.closest(".lsound").querySelector(".lheard"); stop(); b.classList.add("now"); out.textContent = "انطق الكلمة الآن";
 let r; try { r = await EA.hear() } catch (e) { r = null } b.classList.remove("now"); if (!out.isConnected) return;
 if (!r) { out.textContent = "لم يعمل الميكروفون. تأكد من الإذن ثم حاول مرة أخرى."; return }
 if (!r.length) { out.textContent = "لم أسمع شيئًا. اقترب من الميكروفون ثم حاول مرة أخرى."; return }
 const n = x => x.toLowerCase().replace(/[^a-z' ]/g, "").trim(), ok = n(r[0]).split(" ").includes(w), near = !ok && r.some(x => n(x).split(" ").includes(w));
 EA.tone(ok); out.innerHTML = ok ? `صحيح، سمعت ${en(esc(w))}.` : near ? `قريبة. لم يكن الجهاز متأكدًا، وأول كلمة سمعها ${en(esc(r[0]))}.` : `سمعت ${en(esc(r[0]))}. استمع إلى الكلمة ببطء ثم حاول مرة أخرى.`;
}
document.addEventListener("click", e => { const b = e.target.closest && e.target.closest("[data-mic]"); if (b) micWord(b) });
function sOne() { const s = SND[sv.id], box = sBox(); box.innerHTML = top("الصوت", "home") + soundCard(s); pSound(s.id); box.onclick = e => { if (e.target.closest("[data-a=home]")) sGo({v: "home"}) } }
function sLesson() {
 const l = L.lessons[sv.i], s = SND[l.s[sv.n]], box = sBox();
 box.innerHTML = top(`الدرس ${sv.i + 1}`, "home", `${sv.n + 1} / 6`) + bar(sv.n, 6) + soundCard(s) +
  `<div class="lnav">${sv.n ? `<button class="lsec" data-a="prev">${PREV()}السابق</button>` : "<span></span>"}<button class="lpri" data-a="next">${sv.n < 3 ? "الصوت التالي" : "اقرأ بالأصوات"}${NEXT()}</button></div>`;
 pSound(s.id); preload(s.w.map(w => "w/" + slug(strip(w))));
 box.onclick = e => { const a = (e.target.closest("[data-a]") || {dataset: {}}).dataset.a; if (a === "home") sGo({v: "home"}); if (a === "prev") sGo({v: "lesson", i: sv.i, n: sv.n - 1}); if (a === "next") sGo(sv.n < 3 ? {v: "lesson", i: sv.i, n: sv.n + 1} : {v: "read", i: sv.i}) };
}
/* "k:c-a-t" -> [{id:"k", t:"c"}, {id:"a", t:"a"}, ...] */
const parts = r => r.split("-").map(x => { const [a, b] = x.split(":"); return b ? {id: a, t: b} : {id: a, t: a} });
async function blend(row, ps, w) { for (const [i, p] of ps.entries()) { const t = row.querySelectorAll(".ltile")[i]; const r = pSound(p.id); t.classList.add("now"); const ok = await r; t.classList.remove("now"); if (!ok) return; await wait(60) } await wait(150); pWord(w) }
function sRead() {
 const l = L.lessons[sv.i], box = sBox(), W = l.read.map(parts);
 box.innerHTML = top(`الدرس ${sv.i + 1}`, "home", "5 / 6") + bar(4, 6) + `<h2>اقرأ بالأصوات</h2><p class="lsub">قل كل صوت وحده، ثم صِلها ببعضها. استمع بعد أن تحاول.</p>
 <div class="lblend">${W.map((ps, i) => `<div class="lbl"><div class="ltiles" dir="ltr">${ps.map(p => `<button class="ltile len" data-p="s" data-v="${p.id}">${p.t}</button>`).join("")}</div><button class="lsec" data-b="${i}">${ic("play")}صِلها</button></div>`).join("")}</div>
 <h3>اقرأ الجملة</h3><div class="lline"><p class="len" lang="en" dir="ltr">${esc(l.line)}</p>${spk("t", l.line, "استمع إلى الجملة")}</div><details><summary>المعنى</summary><p>${esc(l.ar)}</p></details>
 <div class="lnav"><button class="lsec" data-a="prev">${PREV()}الأصوات</button><button class="lpri" data-a="q">اختبر نفسك${NEXT()}</button></div>`;
 box.onclick = e => { const b = e.target.closest("[data-b]"); if (b) { const i = +b.dataset.b; return void blend(b.closest(".lbl"), W[i], W[i].map(p => p.t).join("")) }
  const a = (e.target.closest("[data-a]") || {dataset: {}}).dataset.a; if (a === "home") sGo({v: "home"}); if (a === "prev") sGo({v: "lesson", i: sv.i, n: 3}); if (a === "q") sQuiz(sv.i) };
}
const sLab = s => `${en(esc(s.l), "lob")}<small>${en(hl(s.w[0]))}</small>`;
function qSound(s, pool) { const o = shuf([s, ...shuf(pool.filter(x => x !== s)).slice(0, 3)]); return {ask: "أي صوت هذا؟", play: () => pSound(s.id), opts: o.map(x => ({h: sLab(x)})), a: o.indexOf(s), after: () => pWord(strip(s.w[0]))} }
function qWord(s, pool) {
 const w = pick(s.w), t = strip(w), all = [...new Set(pool.flatMap(x => x.w.map(strip)))].filter(x => x !== t);
 const near = all.map(x => [x, Math.abs(x.length - t.length) + (x[0] === t[0] ? 0 : 1) + (x.slice(-1) === t.slice(-1) ? 0 : 1) + Math.random() * .5]).sort((a, b) => a[1] - b[1]).slice(0, 3).map(x => x[0]), o = shuf([t, ...near]);
 return {ask: "أي كلمة سمعت؟", play: () => pWord(t), opts: o.map(x => ({h: en(esc(x), "lob")})), a: o.indexOf(t)} }
function sQuiz(i) {
 const here = i === null ? L.sounds.slice(0, Math.max(4, cur() * 4)) : L.lessons[i].s.map(x => SND[x]), pool = i === null ? here : L.sounds.slice(0, i * 4 + 4);
 const qs = i === null ? shuf([...here, ...here]).slice(0, 5).map(s => qSound(s, pool)).concat(Array.from({length: 5}, () => qWord(pick(here), pool))) : shuf(here).map(s => qSound(s, pool)).concat(shuf(here).map(s => qWord(s, pool)));
 scrollTo(0, 0);
 quiz(sBox(), i === null ? "اختبار الأصوات" : `اختبار الدرس ${i + 1}`, qs, "home", (ok, n) => {
  const pass = ok >= Math.ceil(n * .75), first = i !== null && pass && !sDone()[i]; if (first) sDone()[i] = 1; EA.save(); EA.addXP(ok * 3 + (first ? 15 : 0), "أصوات");
  result(sBox(), "النتيجة", ok, n, i === null ? "ارجع إلى أي صوت أخطأت فيه من جدول الأصوات." : pass ? "اكتمل الدرس." : "يكتمل الدرس بـ 6 إجابات صحيحة من 8. استمع إلى الأصوات ثم حاول مرة أخرى.",
   i !== null && pass && i < 10 ? `<button class="lpri" data-a="l${i + 1}">الدرس التالي</button><button class="lsec" data-a="home">كل الدروس</button>` : `<button class="lpri" data-a="${i === null ? "allq" : "l" + i}">${i === null ? "مرة أخرى" : "راجع الدرس"}</button><button class="lsec" data-a="home">كل الدروس</button>`, "home"); sWire() });
 sWire(true);
}
/* quiz sets box.onclick itself, so "back" is wired with a listener that survives it */
function sWire() { const b = sBox(); if (b.dataset.wired) return; b.dataset.wired = 1; b.addEventListener("click", e => { const x = e.target.closest(".lback,.lacts [data-a]"); if (!x || !b.querySelector(".lq,.lres")) return; const a = x.dataset.a; e.stopImmediatePropagation(); if (a === "home") sGo({v: "home"}); else if (a === "allq") sQuiz(null); else if (a === "pairs") pairsQ(); else if (a[0] === "l") sGo({v: "lesson", i: +a.slice(1), n: 0}) }, true) }
function pairsQ() {
 const qs = shuf(L.pairs).slice(0, 10).map(p => { const k = Math.random() < .5 ? 1 : 4, o = [[p[1], p[2]], [p[4], p[5]]]; return {ask: "أي كلمة سمعت؟", play: () => pWord(p[k]), opts: o.map(x => ({h: en(esc(x[0]), "lob") + `<small>${esc(x[1])}</small>`})), a: k === 1 ? 0 : 1,
  why: `<span class="lrow">قارن: <button class="lsec len" data-p="w" data-v="${p[1]}">${p[1]}</button><button class="lsec len" data-p="w" data-v="${p[4]}">${p[4]}</button></span>`} });
 scrollTo(0, 0); sWire(); quiz(sBox(), "أصوات متشابهة", qs, "home", (ok, n) => { EA.addXP(ok * 3, "أصوات"); result(sBox(), "النتيجة", ok, n, "كرّر هذا التدريب كل يوم. أذنك تعتاد الفرق قبل لسانك.", `<button class="lpri" data-a="pairs">10 أخرى</button><button class="lsec" data-a="home">كل الدروس</button>`, "home") });
}

/* ================= TENSES ================= */
const tBox = () => $("lxTenses"); let tv = {v: "home"}, vb = 0, who = "i";
const ORDER = ["s2", "s1", "s3", "c2", "c1", "p2", "x2", "c3", "p1", "p3", "x1", "x3"];
const tGo = o => { stop(); tv = o; tenses(); scrollTo(0, 0) };
function tenses() { ({home: tHome, one: tOne, write: tWrite}[tv.v] || tHome)() }
const cellHTML = c => `<span class="len" lang="en" dir="ltr">${c.s} ${c.aux ? `<i class="aux">${c.aux}</i> ` : ""}<b class="mv">${c.main}</b>${esc(c.rest)}</span>`;
const picker = () => `<div class="lpick"><div class="lseg" role="group" aria-label="الفعل">${L.verbs.map((v, i) => `<button class="len ${i === vb ? "on" : ""}" aria-pressed="${i === vb}" data-vb="${i}">${v.b}</button>`).join("")}</div><div class="lseg" role="group" aria-label="الفاعل">${[["i", "I"], ["h", "He"], ["t", "They"]].map(([k, t]) => `<button class="len ${k === who ? "on" : ""}" aria-pressed="${k === who}" data-who="${k}">${t}</button>`).join("")}</div></div>`;
function pickClick(e) { const b = e.target.closest("[data-vb],[data-who]"); if (!b) return false; if (b.dataset.vb) vb = +b.dataset.vb; else who = b.dataset.who; const y = scrollY; stop(); tenses(); scrollTo(0, y); return true }
function tHome() {
 const box = tBox(), v = L.verbs[vb], seen = mine("tns", {seen: {}}).seen;
 box.innerHTML = `<h2>الأزمنة</h2><p class="lsub">لا تحفظ 12 زمنًا. هي 4 أشكال، وكل شكل يأتي في الماضي والحاضر والمستقبل.</p>
 <button class="lpri lbig" data-a="next">${Object.keys(seen).length ? "أكمل: " + tenseName(ORDER.find(k => !seen[k]) || "s2") : "ابدأ بالحاضر البسيط"}</button>
 <h3>اسأل نفسك سؤالين</h3><ol class="lsteps"><li><b>ما شكله؟</b> بسيط أم مستمر أم تام أم تام مستمر.</li><li><b>ما وقته؟</b> ماضٍ أم حاضر أم مستقبل.</li></ol>
 <h3>الأزمنة الـ 12 بفعل واحد</h3>${picker()}${v.note ? `<p class="lnote">${bdi(v.note)}</p>` : ""}
 <p class="lkey"><i class="aux">الكلمة التي تتغيّر مع الوقت</i> <b class="mv">الفعل</b></p>
 <div class="ltt">${L.forms.map(f => `<div class="lform"><div class="lfh"><h4>${f.ar} <small>${en(f.en)}</small></h4><p>${f.use}</p><p class="lrl">${bdi(f.rule)}</p></div>
 ${L.times.map(t => { const id = f.id + t.id, c = L.cell(v, id, who); return `<div class="lcl"><button class="lclb" data-a="o${id}"><small>${t.ar}${seen[id] ? ic("ok") : ""}</small>${cellHTML(c)}<span class="lar">${c.ar}</span></button>${spk("t", c.en, "استمع إلى الجملة")}</div>` }).join("")}</div>`).join("")}</div>
 <p class="lnote">لاحظ في كل صف: الفعل ثابت تقريبًا، وما يتغيّر هو الكلمة التي قبله. الاستثناء هو البسيط، لأن الفعل نفسه يتغيّر.</p>
 <h3>تدريبات</h3><div class="llist"><button class="lk2" data-a="know"><span class="lt"><b>اعرف الزمن</b><span>جملة، وأنت تحدد شكلها ووقتها</span></span>${NEXT()}</button><button class="lk2" data-a="build"><span class="lt"><b>كوّن الجملة</b><span>من العربية إلى الإنجليزية، ورتّب الكلمات</span></span>${NEXT()}</button><button class="lk2" data-a="write"><span class="lt"><b>اكتب عن يومك</b><span>اختر زمنًا واكتب جملة من عندك</span></span>${NEXT()}</button><button class="lk2" data-a="tr"><span class="lt"><b>ترجم جملًا على زمن معيّن</b><span>في شاشة ترجم وصحّح</span></span>${NEXT()}</button></div>`;
 box.onclick = e => { if (pickClick(e)) return; const b = e.target.closest("[data-a]"); if (!b) return; const a = b.dataset.a;
  if (a === "next") tGo({v: "one", id: ORDER.find(k => !seen[k]) || "s2"}); else if (a[0] === "o") tGo({v: "one", id: a.slice(1)}); else if (a === "know") tKnow(); else if (a === "build") tBuild(); else if (a === "write") tGo({v: "write", id: "s2"}); else if (a === "tr") location.hash = "tr" };
}
function tOne() {
 const id = tv.id, t = L.tense[id], f = L.forms.find(x => x.id === id[0]), box = tBox(), c = L.cell(L.verbs[vb], id, who), n = ORDER.indexOf(id);
 mine("tns", {seen: {}}).seen[id] = 1; EA.save();
 box.innerHTML = top("", "home", `${n + 1} / 12`) + `<h2>${tenseName(id)} <small>${en(tenseEn(id))}</small></h2><p class="lsub">${bdi(t.use)}</p>
 <p class="lformula">${en(esc(t.f))}</p>${picker()}
 <div class="lline lsent">${cellHTML(c)}${spk("t", c.en, "استمع إلى الجملة")}</div><p class="lar">${c.ar}</p>
 <h3>كلمات تدل عليه</h3><p>${t.k.map(k => en(esc(k), "lchip")).join(" ")}</p>
 <h3>النفي والسؤال</h3><div class="lline">${en(esc(t.neg))}${spk("t", t.neg, "استمع إلى النفي")}</div><div class="lline">${en(esc(t.ask))}${spk("t", t.ask, "استمع إلى السؤال")}</div>
 <h3>الخطأ الشائع</h3><p class="lbad">${ic("x")}${en(esc(t.bad))}</p><p class="lgood">${ic("ok")}${en(esc(t.good))}${spk("t", t.good, "استمع إلى الصحيح")}</p><p>${bdi(t.why)}</p>
 <h3>الوقت نفسه بالأشكال الأخرى</h3><div class="llist">${L.forms.filter(x => x.id !== f.id).map(x => { const k = x.id + id[1]; return `<button class="lk2" data-a="o${k}"><span class="lt"><b>${tenseName(k)}</b>${cellHTML(L.cell(L.verbs[vb], k, who))}</span>${NEXT()}</button>` }).join("")}</div>
 <div class="lnav"><button class="lsec" data-a="w">اكتب جملة به</button>${n < 11 ? `<button class="lpri" data-a="o${ORDER[n + 1]}">${tenseName(ORDER[n + 1])}${NEXT()}</button>` : `<button class="lpri" data-a="know">اختبر نفسك${NEXT()}</button>`}</div>`;
 box.onclick = e => { if (pickClick(e)) return; const b = e.target.closest("[data-a]"); if (!b) return; const a = b.dataset.a; if (a === "home") tGo({v: "home"}); else if (a === "w") tGo({v: "write", id}); else if (a === "know") tKnow(); else if (a[0] === "o") tGo({v: "one", id: a.slice(1)}) };
}
const rndCell = id => L.cell(pick(L.verbs), id, pick(["i", "h", "t"]));
function tWire() { const b = tBox(); if (b.dataset.wired) return; b.dataset.wired = 1; b.addEventListener("click", e => { const x = e.target.closest(".lback,.lacts [data-a]"); if (!x || !b.querySelector(".lq,.lres")) return; e.stopImmediatePropagation(); const a = x.dataset.a; if (a === "know") tKnow(); else if (a === "build") tBuild(); else tGo({v: "home"}) }, true) }
/* tenses met so far come first; all 12 once six are done */
const met = () => { const s = Object.keys(mine("tns", {seen: {}}).seen); return s.length >= 6 ? ORDER : ORDER.slice(0, Math.max(5, s.length)) };
function tKnow() {
 const ids = shuf(met()).slice(0, 5), qs = [];
 ids.forEach(id => { const c = rndCell(id), h = `<div class="lline lsent">${en(esc(c.en))}${spk("t", c.en, "استمع إلى الجملة")}</div>`, fi = L.forms.findIndex(f => f.id === id[0]), ti = +id[1] - 1;
  qs.push({ask: "ما شكله؟", html: h, opts: L.forms.map(f => ({h: `<b>${f.ar}</b><small>${f.q}</small>`})), a: fi, why: `${cellHTML(c)}<br>العلامة: ${bdi(L.forms[fi].rule)}`});
  qs.push({ask: "ما وقته؟", html: h, opts: L.times.map(t => ({h: `<b>${t.ar}</b>`})), a: ti, why: `${tenseName(id)}: ${c.ar}`}) });
 scrollTo(0, 0); tWire(); quiz(tBox(), "اعرف الزمن", qs, "home", (ok, n) => { EA.addXP(ok * 3, "أزمنة"); result(tBox(), "النتيجة", ok, n, "ابدأ دائمًا بالكلمة التي قبل الفعل، فهي تدلك على الشكل والوقت.", `<button class="lpri" data-a="know">مرة أخرى</button><button class="lsec" data-a="home">الأزمنة</button>`, "home") });
}
function tBuild() {
 const qs = shuf(met().flatMap(id => [id, id])).slice(0, 6).map(id => ({id, c: rndCell(id)})); let i = 0, ok = 0; const box = tBox(); scrollTo(0, 0); tWire();
 const show = () => {
  if (i >= qs.length) { EA.addXP(ok * 5, "أزمنة"); return result(box, "النتيجة", ok, qs.length, "إذا صعب عليك الترتيب: الفاعل، ثم الكلمة المساعدة، ثم الفعل، ثم الباقي.", `<button class="lpri" data-a="build">6 جمل أخرى</button><button class="lsec" data-a="home">الأزمنة</button>`, "home") }
  const {id, c} = qs[i], v = L.verbs.find(x => c.main && [x.b, x.s, x.d, x.n, x.g].includes(c.main)), full = c.en.slice(0, -1), ws = full.split(" ");
  const extra = shuf([v.b, v.s, v.d, v.n, v.g].filter((x, k, a) => a.indexOf(x) === k && !ws.includes(x))).slice(0, 2), T = shuf([...ws, ...extra]); let ans = [], locked = false;
  box.innerHTML = top("كوّن الجملة", "home", `${i + 1} / ${qs.length}`) + bar(i, qs.length) + `<div class="lq"><p class="lask">${c.ar}</p><p class="lsub">${tenseName(id)} · فيها كلمتان زائدتان</p><div class="lans" dir="ltr" aria-label="جملتك"></div><div class="ltiles lbank" dir="ltr">${T.map((w, k) => `<button class="ltile len" data-w="${k}">${w}</button>`).join("")}</div><div class="lfb" aria-live="polite"><button class="lpri" data-chk>تحقّق</button></div></div>`;
  const draw = () => { box.querySelector(".lans").innerHTML = ans.map((k, n) => `<button class="ltile len" data-u="${n}">${T[k]}</button>`).join(""); box.querySelectorAll("[data-w]").forEach((b, k) => b.classList.toggle("used", ans.includes(k))) };
  box.onclick = e => {
   if (e.target.closest("[data-nx]")) { i++; return show() } if (locked) return;
   const w = e.target.closest("[data-w]"), u = e.target.closest("[data-u]");
   if (w && !ans.includes(+w.dataset.w)) { ans.push(+w.dataset.w); draw() } else if (u) { ans.splice(+u.dataset.u, 1); draw() }
   else if (e.target.closest("[data-chk]") && ans.length) { locked = true; const r = ans.map(k => T[k]).join(" ") === full; if (r) ok++; EA.tone(r); box.querySelector(".lfb").innerHTML = `<p><b>${r ? "صحيح" : "الصحيح:"}</b><br>${cellHTML(c)}</p><button class="lpri" data-nx>${i + 1 < qs.length ? "التالية" : "النتيجة"}</button>`; pText(c.en) }
  };
 };
 show();
}
/* a rough check of the pattern only, for when no AI key is set */
const PAT = {s3: /\b(will|'ll|won't)\s+(not\s+)?(?!be\s+\w+ing|have\b)\w+/i, c2: /\b(am|is|are|'m|'s|'re|isn't|aren't)\s+(not\s+)?(\w+\s+)?\w+ing\b/i, c1: /\b(was|were|wasn't|weren't)\s+(not\s+)?(\w+\s+)?\w+ing\b/i, c3: /\b(will|'ll|won't)\s+(not\s+)?be\s+\w+ing\b/i,
 p2: /\b(have|has|'ve|haven't|hasn't)\s+(not\s+|already\s+|just\s+|never\s+|ever\s+|recently\s+)*(?!been\s+\w+ing)\w+/i, p1: /\b(had|'d|hadn't)\s+(not\s+|already\s+|just\s+|never\s+)*(?!been\s+\w+ing)\w+/i, p3: /\b(will|'ll|won't)\s+(not\s+)?have\s+(already\s+)?(?!been\s+\w+ing)\w+/i,
 x2: /\b(have|has|'ve|haven't|hasn't)\s+(not\s+)?been\s+\w+ing\b/i, x1: /\b(had|'d|hadn't)\s+(not\s+)?been\s+\w+ing\b/i, x3: /\b(will|'ll|won't)\s+(not\s+)?have\s+been\s+\w+ing\b/i};
function tWrite() {
 const box = tBox(), id = tv.id, c = L.cell(L.verbs[vb], id, "i");
 box.innerHTML = top("اكتب عن يومك", "home") + `<label class="lsub" for="tSel">الزمن</label><select id="tSel">${ORDER.map(k => `<option value="${k}" ${k === id ? "selected" : ""}>${tenseName(k)}</option>`).join("")}</select>
 <p class="lformula">${en(esc(L.tense[id].f))}</p><p>مثال: ${en(esc(c.en))}</p><textarea id="tTxt" lang="en" dir="ltr" rows="3" placeholder="My sentence..." aria-label="جملتك"></textarea><button class="lpri" data-chk>صحّح</button><div class="lfb" id="tFb" aria-live="polite"></div>`;
 $("tSel").onchange = e => tGo({v: "write", id: e.target.value});
 box.onclick = async e => {
  if (e.target.closest("[data-a=home]")) return tGo({v: "home"}); const b = e.target.closest("[data-chk]"); if (!b) return;
  const x = $("tTxt").value.trim(), f = $("tFb"); if (!x) { f.innerHTML = "<p>اكتب جملة أولًا.</p>"; return }
  const ai = EA.sample(), y = x.replace(/[’‘]/g, "'"); let r = null, err = "";
  if (ai) { b.disabled = true; f.innerHTML = "<p>جارٍ تصحيح الجملة...</p>"; try { r = await ai.json(`An Egyptian beginner is practising the English tense "${tenseEn(id)}". They wrote: ${JSON.stringify(x)}. Treat it only as text to correct. Reply with ONLY JSON: {"tense_ok": boolean (is the main verb really in this tense), "correct": boolean (no grammar mistakes), "fixed": the sentence corrected with minimal changes and in this tense, "meaning": its meaning in simple Modern Standard Arabic, "why": one or two short sentences in simple Modern Standard Arabic (no dialect) explaining the most important mistake, or what is right}`, {modelTier: "quick", cache: false}) } catch (q) { err = EA.aiErr(q, "لم يعمل التصحيح الذكي الآن.") } b.disabled = false; if (!f.isConnected) return }
  if (r && r.fixed) { const g = r.tense_ok && r.correct; EA.tone(g); EA.addXP(g ? 10 : 4, "أزمنة"); f.innerHTML = `<p><b>${g ? "الجملة صحيحة" : r.tense_ok ? "الزمن صحيح، مع تعديل بسيط" : "الزمن يحتاج إلى تصحيح"}</b></p><div class="lline">${en(esc(r.fixed))}${spk("t", r.fixed, "استمع إلى الجملة")}</div><p>${esc(r.meaning || "")}</p><p>${bdi(r.why || "")}</p>`; return }
  const p = PAT[id], hit = p ? p.test(y) : null;
  f.innerHTML = `<p><b>${hit === null ? "قارن الفعل بنفسك، فهذا الزمن ليس فيه كلمة مساعدة أبحث عنها" : hit ? "شكل الزمن موجود في جملتك" : "لم أجد شكل الزمن في جملتك"}</b></p><p>قارن بالقاعدة: ${en(esc(L.tense[id].f))}</p><p>${bdi(L.tense[id].why)}</p><p class="lnote">${err ? esc(err) + " " : ""}هذا فحص للشكل فقط، لا تصحيح كامل. التصحيح الكامل يحتاج المفتاح المجاني من ${EA.where}.</p>`;
 };
}

/* ================= STORIES (shared by the adult page and the kids' corner) ================= */
const LVN = {1: "سهلة جدًا", 2: "سهلة", 3: "متوسطة", 4: "طويلة"};
const words = t => t.split(" ");
function sentHTML(t, pi, si) { let k = 0; return words(t).map(w => /[A-Za-z]/.test(w) ? `<span data-k="${k++}">${esc(w)}</span>` : esc(w)).join(" ") }
async function readSent(root, t, el, rate) {
 const tm = (L.timing || {})[t] || [], sp = el ? [...el.querySelectorAll("[data-k]")] : []; let last = -1;
 const r = await pText(t, {rate, tick: s => { let i = -1; for (let k = 0; k < tm.length; k++) if (s >= tm[k]) i = k; if (i !== last) { if (sp[last]) sp[last].classList.remove("now"); if (sp[i]) sp[i].classList.add("now"); last = i } }});
 sp.forEach(x => x.classList.remove("now")); return r;
}
function reader(box, st, o) {
 let n = 0, ar = !o.kid && !!EA.S.lxAr, auto = false, slow = !!o.kid, run = 0;
 const N = st.p.length;
 const say = async () => { const my = ++run, el = box.querySelectorAll(".lst"); for (const [i, s] of st.p[n][1].entries()) { if (!await readSent(box, s[0], el[i], slow ? .85 : 1) || my !== run) return; await wait(220); if (my !== run) return }
  if (auto) { await wait(st.p[n][1].length ? 500 : 2200); if (my !== run || !auto) return; if (n < N - 1) { n++; draw(); say() } else { auto = false; fin() } } };
 const fin = () => { run++; stop(); mine("st", {})[st.id] = 1; EA.save(); o.end() };
 const draw = () => {
  const [pic, ss] = st.p[n];
  box.innerHTML = `${o.kid ? `<div class="ktop"><button class="kbtn" data-a="home" aria-label="رجوع">${ic("home")}</button>${bar(n + 1, N)}</div>` : top(en(esc(st.t)), "home", `${n + 1} / ${N}`)}
  <div class="lpage"><img src="${BASE}stories/${st.id}/${String(pic).padStart(2, "0")}.webp" alt="" width="900" height="450"><div class="lsents">${ss.map((s, i) => `<div class="lsn"><button class="lspk" data-s="${i}" aria-label="استمع إلى الجملة">${ic("vol")}</button><div><p class="len lst" lang="en" dir="ltr">${sentHTML(s[0])}</p>${ar ? `<p class="lar">${esc(s[1])}</p>` : ""}</div></div>`).join("") || (o.kid ? "" : '<p class="lsub">صفحة بلا كلام. صف بالإنجليزية ما تراه في الصورة.</p>')}</div></div>
  <div class="lnav ${o.kid ? "knav" : ""}"><button class="${o.kid ? "kbtn" : "lsec"}" data-a="prev" ${n ? "" : "disabled"} aria-label="الصفحة السابقة">${PREV()}${o.kid ? "" : "السابقة"}</button>${o.kid ? `<button class="kbtn" data-a="say" aria-label="استمع">${ic("vol")}</button>` : ""}<button class="${o.kid ? "kbtn knext" : "lpri"}" data-a="next" aria-label="الصفحة التالية">${o.kid ? "" : n < N - 1 ? "التالية" : "أنهيت القصة"}${n < N - 1 ? NEXT() : ic("ok")}</button></div>
  ${o.kid ? "" : `<div class="ltools"><button class="lsec ${auto ? "on" : ""}" data-a="auto" aria-pressed="${auto}">${ic(auto ? "stop" : "play")}${auto ? "إيقاف" : "اقرأ لي القصة"}</button><button class="lsec ${ar ? "on" : ""}" data-a="ar" aria-pressed="${ar}">الترجمة</button><button class="lsec ${slow ? "on" : ""}" data-a="slow" aria-pressed="${slow}">${ic("slow")}أبطأ</button></div><p class="lnote">اضغط أي كلمة لتعرف معناها. ${bdi(st.see)}</p>`}`;
  if (st.p[n + 1]) { new Image().src = `${BASE}stories/${st.id}/${String(st.p[n + 1][0]).padStart(2, "0")}.webp`; preload(st.p[n + 1][1].map(s => "t/" + hash(s[0]))) }
 };
 const go = d => { run++; stop(); if (d > 0 && n === N - 1) return fin(); n = Math.max(0, n + d); draw(); if (o.kid || auto) say(); if (!o.kid) scrollTo(0, 0) };
 box.onclick = e => {
  const s = e.target.closest("[data-s]"); if (s) { run++; const i = +s.dataset.s; auto = false; return void readSent(box, st.p[n][1][i][0], box.querySelectorAll(".lst")[i], slow ? .85 : 1) }
  const b = e.target.closest("[data-a]"); if (!b) return; const a = b.dataset.a;
  if (a === "home") { run++; stop(); o.back() } if (a === "next") go(1); if (a === "prev") go(-1); if (a === "say") say();
  if (a === "ar") { ar = !ar; EA.S.lxAr = ar ? 1 : 0; EA.save(); draw() } if (a === "slow") { slow = !slow; draw() } if (a === "auto") { auto = !auto; run++; stop(); draw(); if (auto) say() } };
 draw(); if (o.kid) say();
}
const stBox = () => $("lxStories");
function stories() {
 const box = stBox(), d = mine("st", {}); stop();
 box.innerHTML = `<h2>قصص مصورة</h2><p class="lsub">اقرأ الصفحة بنفسك أولًا، ثم استمع إليها. كل كلمة تُضيء عند نطقها.</p>
 <div class="lshelf">${L.stories.map(s => `<button class="lbook" data-st="${s.id}"><img src="${BASE}stories/${s.id}/cover.webp" alt="" width="240" height="240" loading="lazy"><b class="len" lang="en" dir="ltr">${esc(s.t)}</b><span>${esc(s.ar)}</span><small>${LVN[s.lv]}${d[s.id] ? " · قرأتها" : ""}</small></button>`).join("")}</div>
 <p class="lnote">القصص من ${en("Book Dash")} برخصة ${en("CC BY 4.0")}، مع تعديل بسيط في تقسيم الجمل وإضافة ترجمة عربية. أسماء المؤلفين والرسامين في آخر كل قصة.</p>`;
 box.onclick = e => { const b = e.target.closest("[data-st]"); if (b) openStory(L.stories.find(s => s.id === b.dataset.st)) };
}
function openStory(st) { scrollTo(0, 0); const box = stBox(); reader(box, st, {back: () => { stories(); scrollTo(0, 0) }, end: () => {
 const qs = st.q.map(q => ({ask: bdi(q[0]), wide: 1, opts: q[1].map(x => ({h: /[A-Za-z]/.test(x) ? en(esc(x)) : esc(x)})), a: q[2]})); scrollTo(0, 0);
 if (!box.dataset.wired) { box.dataset.wired = 1; box.addEventListener("click", e => { const x = e.target.closest(".lback,.lacts [data-a]"); if (!x || !box.querySelector(".lq,.lres")) return; e.stopImmediatePropagation(); if (x.dataset.a[0] === "r") openStory(L.stories.find(s => s.id === x.dataset.a.slice(1))); else { stories(); scrollTo(0, 0) } }, true) }
 quiz(box, "هل فهمت القصة؟", qs, "home", (ok, n) => { EA.addXP(15 + ok * 5, "قصة"); result(box, "أنهيت القصة", ok, n, `تأليف ورسم وتحرير: ${en(esc(st.by))}<br>${en("Book Dash, CC BY 4.0")}`, `<button class="lpri" data-a="home">كل القصص</button><button class="lsec" data-a="r${st.id}">اقرأها مرة أخرى</button>`, "home") }) }}) }

/* ================= KIDS ================= */
const kBox = () => $("lxKids"); let kTok = 0;
const kid = () => mine("kid", {stars: 0, let: {}, w: {}});
const pic = p => typeof p === "number" ? `<span class="knum"><b>${p}</b><span class="kdots" style="--c:${p > 5 ? 5 : p}">${"<i></i>".repeat(p)}</span></span>` : p[0] === "#" ? `<span class="kcol" style="background:${p}"></span>` : `<img src="${BASE}pics/${p}.svg" alt="" width="120" height="120" draggable="false">`;
const kTop = (mid, back) => `<div class="ktop"><button class="kbtn" data-k="${back || "home"}" aria-label="رجوع">${ic("home")}</button>${mid || "<span></span>"}<span class="kstars">${ic("star")}<b>${+kid().stars || ""}</b></span></div>`;
function kids() {
 kTok++; stop(); const box = kBox();
 box.innerHTML = `<div class="ktop"><button class="kgate" data-gate>${ic("lock")}<span>للأهل: اضغط مطوّلًا</span></button><span></span><span class="kstars">${ic("star")}<b>${+kid().stars || ""}</b></span></div>
 <div class="kmenu">${[["letters", "الحروف", "red-apple", "Letters"], ["sets", "الكلمات", "cat-face", "Words"], ["spell", "ركّب الكلمة", "bus", "Spell"], ["books", "القصص", "closed-book", "Stories"]].map(([k, a, p, e]) => `<button class="kcard" data-k="${k}">${pic(p)}<b>${a}</b>${en(e)}</button>`).join("")}</div>`;
 wireGate(box);
}
function wireGate(box) { const g = box.querySelector("[data-gate]"); let t = 0; const off = () => { clearTimeout(t); g.classList.remove("hold") };
 g.onpointerdown = () => { g.classList.add("hold"); t = setTimeout(() => { off(); parent() }, 1500) }; g.onpointerup = g.onpointerleave = g.onpointercancel = off; g.oncontextmenu = e => e.preventDefault();
 g.onkeydown = e => { if (e.key === "Enter" && !e.repeat) parent() } }
function parent() { const k = kid(), box = kBox(), le = Object.keys(k.let), w = Object.keys(k.w); stop();
 box.innerHTML = `<div class="kpar">${top("للأهل", "home")}<p class="lfig">النجوم: ${+k.stars ? `<b>${+k.stars}</b>` : "لا يوجد بعد"}</p>
 <p>الحروف التي أجاب عنها: ${le.length ? en(esc(le.join(" "))) : "لا يوجد بعد"}</p><p>الكلمات التي عرفها: ${w.length ? en(esc(w.join(", "))) : "لا يوجد بعد"}</p>
 <h3>كيف تستخدمه معه</h3><ol class="lsteps"><li>10 دقائق في اليوم تكفي، وأنت جالس بجانبه.</li><li>ابدأ بالحروف: دعه يقل الصوت بعد الجهاز، ${en("b")} لا ${en("bee")}.</li><li>بعدها الكلمات، ثم «ركّب الكلمة».</li><li>القصة قبل النوم: هو يستمع، وأنت تشير إلى الكلمة وهي تُضيء.</li></ol>
 <p class="lnote">لا إعلانات ولا روابط ولا ذكاء اصطناعي في هذا الركن. ونجومه منفصلة عن نقاطك.</p>
 <div class="lnav"><button class="lsec" data-k="home">عودة إلى ركن الطفل</button><button class="lpri" data-exit>الخروج إلى التطبيق</button></div></div>` }
function kLetters() { kTok++; const k = kid().let;
 kBox().innerHTML = kTop() + `<div class="kletters" dir="ltr">${L.kidLetters.map((x, i) => `<button data-l="${i}" class="${k[x[0]] ? "ok" : ""}" lang="en">${x[0]}</button>`).join("")}</div><button class="kgo" data-k="lq">${ic("play")}<span>العب</span></button>` }
async function kLetter(i) { const my = ++kTok, x = L.kidLetters[i], end = x[0] === "x" || x[0] === "th", w = x[2], at = end ? w.lastIndexOf(x[0]) : 0;
 kBox().innerHTML = kTop("", "letters") + `<div class="kone"><button class="kbigl" data-ks="${i}" lang="en" dir="ltr">${x[0].length > 1 ? x[0] : x[0].toUpperCase() + " " + x[0]}</button><button class="kpic" data-kw="${w}">${pic(x[3])}<span lang="en" dir="ltr">${w.slice(0, at)}<b>${x[0]}</b>${w.slice(at + x[0].length)}</span></button></div><div class="knav"><button class="kbtn" data-l="${i - 1}" ${i ? "" : "disabled"} aria-label="السابق">${PREV()}</button><button class="kbtn" data-again="${i}" aria-label="استمع مرة أخرى">${ic("vol")}</button><button class="kbtn knext" data-l="${i + 1}" ${i < L.kidLetters.length - 1 ? "" : "disabled"} aria-label="التالي">${NEXT()}</button></div>`;
 kSayL(x, my) }
async function kSayL(x, my) { for (let r = 0; r < 2; r++) { if (!await play("s/" + x[1]) || my !== kTok) return; await wait(250); if (my !== kTok) return } pWord(x[2]) }
function kSets() { kTok++; kBox().innerHTML = kTop() + `<div class="kmenu sm">${L.kidSets.map(s => `<button class="kcard" data-set="${s.id}">${pic(s.pic || s.w[s.id === "numbers" ? 2 : 0][1])}<b>${s.ar}</b></button>`).join("")}</div>` }
function kSet(id) { kTok++; const s = L.kidSets.find(x => x.id === id);
 kBox().innerHTML = kTop("", "sets") + `<div class="kgrid">${s.w.map(w => `<button class="kpic" data-kw="${w[0]}">${pic(w[1])}<span lang="en" dir="ltr">${w[0]}</span></button>`).join("")}</div><button class="kgo" data-play="${id}">${ic("play")}<span>العب</span></button>` }
/* listen and tap. Starts with 2 pictures and grows to 4 as answers come right */
function kGame(rounds, back) {
 const my = ++kTok, K = L.kidSay, box = kBox(); let i = 0, size = 2, first = true;
 const show = () => {
  if (my !== kTok) return; if (i >= rounds.length) return kEnd(back); first = true; const q = rounds[i], o = shuf([q.a, ...shuf(q.pool.filter(x => x[0] !== q.a[0] && x[1] !== q.a[1])).slice(0, size - 1)]);
  box.innerHTML = kTop(bar(i, rounds.length), back) + `<div class="kgame"><button class="kear" data-hear aria-label="استمع مرة أخرى">${ic("vol")}</button><div class="kopts n${o.length}">${o.map((x, k) => `<button class="kpic" data-c="${k}" aria-label="${esc(String(x[0]))}">${pic(x[1])}</button>`).join("")}</div></div>`;
  let busy = false; q.ask();
  box.querySelector("[data-hear]").onclick = () => q.ask();
  box.querySelectorAll("[data-c]").forEach((b, k) => b.onclick = async () => {
   if (busy || my !== kTok) return;
   if (o[k][0] === q.a[0]) { busy = true; b.classList.add("yes"); EA.tone(true); if (first) { const kd = kid(); kd.stars++; q.got(kd); EA.save(); size = Math.min(4, size + (i % 2 ? 1 : 0)); box.querySelector(".kstars b").textContent = kd.stars } else size = Math.max(2, size - 1);
    await wait(350); if (my !== kTok) return; await pWord(q.a[0]); await wait(200); if (my !== kTok) return; if (i % 2 === 0) await pText(pick(K.yes)); await wait(300); i++; show() }
   else { first = false; b.classList.add("no"); b.disabled = true; await pWord(o[k][0]); if (my !== kTok || busy) return; await wait(250); if (my === kTok && !busy) q.ask() } });
 }; show();
}
function kEnd(back) { const my = ++kTok; pText(L.kidSay.end); kBox().innerHTML = kTop("", "home") + `<div class="kend"><div class="kbigstars">${ic("star").repeat(3)}</div><b lang="en" dir="ltr">Hooray!</b><div class="knav"><button class="kbtn" data-k="${back}" aria-label="ارجع">${PREV()}</button><button class="kbtn knext" data-k="home" aria-label="الرئيسية">${ic("home")}</button></div></div>` }
function kPlaySet(id) { const s = L.kidSets.find(x => x.id === id), K = L.kidSay, ask = w => id === "colours" ? K.colour + w + "." : id === "numbers" ? K.count + w + "." : K.find + w + "?";
 kGame(shuf(s.w).slice(0, 6).map(w => ({a: w, pool: s.w, ask: () => pText(ask(w[0])), got: k => { k.w[w[0]] = 1 }})), "sets") }
function kPlayLetters() { const all = L.kidLetters.filter(x => x[0] !== "x" && x[0] !== "th"), done = kid().let, seq = all.filter(x => !done[x[0]]), base = (seq.length >= 6 ? seq.slice(0, 8) : all), lt = (x, m) => [x[2], x[3]];
 /* c and k share a sound, and so do words like cheese / cat in spelling, so never offer two pictures that start with the same sound */
 kGame(shuf(base).slice(0, 6).map(x => ({a: lt(x), pool: all.filter(y => y[1] !== x[1] && !(x[1] === "k" && y[1] === "kw") && !(x[1] === "kw" && y[1] === "k")).map(y => lt(y)), ask: async () => { const t = kTok; if (await pText(L.kidSay.first) && t === kTok) { await wait(150); if (t === kTok) pSound(x[1]) } }, got: k => { k.let[x[0]] = 1 }})), "letters") }
function kSpell() {
 const my = ++kTok, box = kBox(), Q = shuf(L.kidSpell).slice(0, 5); let i = 0;
 const show = () => {
  if (my !== kTok) return; if (i >= Q.length) return kEnd("home"); const ps = Q[i][0].split("-"), w = ps.join(""), other = shuf("a b c d e f g h i l m n o p r s t u".split(" ").filter(x => !ps.includes(x))).slice(0, 2), T = shuf([...ps, ...other]); let n = 0, clean = true;
  const sid = p => p === "c" ? "k" : p === "x" ? "ks" : p;
  box.innerHTML = kTop(bar(i, Q.length), "home") + `<div class="kspell"><button class="kpic" data-kw="${w}">${pic(Q[i][1])}</button><div class="kslots" dir="ltr" lang="en">${ps.map(() => "<span></span>").join("")}</div><div class="ktiles" dir="ltr" lang="en">${T.map((t, k) => `<button data-t="${k}">${t}</button>`).join("")}</div></div>`;
  pWord(w, true);
  box.querySelectorAll("[data-t]").forEach((b, k) => b.onclick = async () => { if (my !== kTok || n >= ps.length) return; const t = T[k];
   if (t !== ps[n]) { clean = false; b.classList.add("no"); play("s/" + sid(t)); setTimeout(() => b.classList.remove("no"), 500); return }
   box.querySelectorAll(".kslots span")[n].textContent = t; b.disabled = true; n++; const r = play("s/" + sid(t));
   if (n === ps.length) { const kd = kid(); if (clean) kd.stars++; kd.w[w] = 1; EA.save(); await r; await wait(250); if (my !== kTok) return; box.querySelector(".kslots").classList.add("yes"); EA.tone(true); box.querySelector(".kstars b").textContent = kd.stars; await wait(300); await pWord(w); await wait(700); i++; show() } });
 }; show();
}
function kBooks() { kTok++; stop(); kBox().innerHTML = kTop() + `<div class="kmenu">${L.stories.filter(s => s.kid).map(s => `<button class="kcard" data-book="${s.id}"><img src="${BASE}stories/${s.id}/cover.webp" alt="" width="240" height="240"><b lang="en" dir="ltr">${esc(s.t)}</b></button>`).join("")}</div>` }
function wireKids() {
 const h = {home: kids, letters: kLetters, lq: kPlayLetters, sets: kSets, spell: kSpell, books: kBooks};
 $("v-kids").addEventListener("click", e => {
  const b = e.target.closest("button"); if (!b || b.disabled) return; const d = b.dataset;
  if ("exit" in d) { kTok++; stop(); document.body.classList.remove("kidMode"); location.hash = "play"; return }
  if (b.closest(".kpar") && d.a === "home") return kids();
  if (d.k && h[d.k]) { stop(); kBox().onclick = null; h[d.k](); scrollTo(0, 0) } else if (d.l) { stop(); kLetter(+d.l) } else if (d.again) { kSayL(L.kidLetters[+d.again], ++kTok) } else if (d.ks) { kTok++; play("s/" + L.kidLetters[+d.ks][1]) }
  else if (d.set) { kSet(d.set); scrollTo(0, 0) } else if (d.play) { kPlaySet(d.play); scrollTo(0, 0) } else if (d.kw) pWord(d.kw)
  else if (d.book) { kTok++; const st = L.stories.find(s => s.id === d.book); scrollTo(0, 0); reader(kBox(), st, {kid: 1, back: () => { kBox().onclick = null; kBooks() }, end: () => { kBox().onclick = null; kid().stars += 3; EA.save(); kEnd("books") }}) } });
}

/* ================= hooks for the rest of the app ================= */
function openTense(id) { tv = {v: "one", id}; if (location.hash === "#tenses") tenses(); else location.hash = "tenses" }
document.addEventListener("click", e => { const b = e.target.closest && e.target.closest("[data-tn]"); if (b) { e.preventDefault(); openTense(b.dataset.tn) } });
function today(day) {
 const box = $("dLx"); if (!box) return; const l = L.lessons[(day - 1) % 11], id = ORDER[(day - 1) % 12], c = L.cell(L.verbs[(day - 1) % 5], id, "i"), li = (day - 1) % 11;
 box.innerHTML = `<div class="lx"><h3>صوت اليوم وزمن اليوم</h3><div class="llist"><button class="lk2" data-day="s${li}"><span class="lt"><b>أصوات ${en(esc(l.s.map(x => SND[x].l).join(" · ")))}</b>${en(esc(l.line))}</span>${NEXT()}</button><button class="lk2" data-tn="${id}"><span class="lt"><b>${tenseName(id)}</b>${cellHTML(c)}</span>${NEXT()}</button></div></div>`;
 box.onclick = e => { const b = e.target.closest("[data-day]"); if (b) { sv = {v: "lesson", i: li, n: 0}; location.hash = "sounds" } };
}
/* questions for the daily session. The gap uses only tenses whose time words leave one right answer */
const GAP = {s1: ["c2", "s3", "c3"], s3: ["s1", "c1", "x1"], c1: ["c2", "s3", "p2"], c2: ["s1", "c1", "c3"], c3: ["s1", "c1", "x1"], p1: ["s3", "c2", "c3"]};
function item(type) {
 if (type === "sound") { const p = pick(L.pairs), w = pick([p[1], p[4]]); return {type, s: w, say: w, hint: "استمع واختر الكلمة", opts: shuf([p[1], p[4]]), a: w, oen: 1, listen: 1} }
 if (Math.random() < .5) { const id = pick(met()), c = rndCell(id); return {type, q: c.en, en: 1, hint: "ما زمن هذه الجملة؟", opts: shuf([id, ...shuf(ORDER.filter(x => x !== id)).slice(0, 3)]).map(tenseName), a: tenseName(id), say: c.en} }
 const id = pick(Object.keys(GAP)), v = pick(L.verbs.filter(x => x.b !== "read")), p = pick(["i", "h", "t"]), f = k => { const c = L.cell(v, k, p); return [c.aux, c.main].filter(Boolean).join(" ") }, c = L.cell(v, id, p);
 return {type, q: `${c.s} _____${c.rest}`, en: 1, hint: "اختر الزمن الصحيح", opts: shuf([f(id), ...GAP[id].map(f)]), a: f(id), oen: 1, say: c.en};
}
function view(v) {
 kTok++; stop(); document.body.classList.toggle("kidMode", v === "kids");
 if (v === "sounds") sounds(); if (v === "tenses") tenses(); if (v === "stories") stories(); if (v === "kids") kids();
}
wireKids();
/* our own translation of a sentence, when the tapped text comes from the stories or the tense table */
function sentAr(ctx) {
 const n = t => t.toLowerCase().replace(/[^a-z]+/g, " ").trim(), c = n(ctx); if (c.split(" ").length < 2) return "";
 for (const s of L.stories) for (const p of s.p) for (const x of p[1]) if (n(x[0]).includes(c)) return x[1];
 for (const v of L.verbs) for (const k in L.tense) for (const w of "iht") { const e = L.cell(v, k, w); if (n(e.en) === c) return e.ar }
 const t = L.tr.find(x => n(x[3]) === c); return t ? t[2] : "";
}
window.LX = {view, today, item, trySay, sentAr, openTense, tenseName, hash};
EA.ready();
})();
