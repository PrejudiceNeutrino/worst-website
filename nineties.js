"use strict";
/* This page is best viewed in 1997. */

/* ---------- fonts: every visitor gets the worst ones they own ---------- */
const FONTS = ['"Curlz MT"', '"Jokerman"', '"Chiller"', '"Ravie"', '"Snap ITC"', '"Papyrus"', '"Kristen ITC"', '"Harlow Solid Italic"', '"Gigi"', '"Old English Text MT"', '"Algerian"', '"Magneto"', '"Playbill"', '"Bauhaus 93"', '"Stencil"', '"Vivaldi"', '"Brush Script MT"', '"Herculanum"', '"Party LET"', '"Zapfino"', '"Trattatello"'];
const NEON = ["#f00", "#ff0", "#0f0", "#0ff", "#00f", "#f0f", "#fff", "#f80"];
const badFont = () => Math.random() < .15 ? '"Dennis Hand", cursive' : shuffle(FONTS).join(",") + ',"Comic Sans MS",cursive'; // headings only
const UGLY = ['"Comic Sans MS"', '"Papyrus"', '"Kristen ITC"', '"Courier New"', '"Trebuchet MS"', '"Times New Roman"', '"Jokerman"', '"Tempus Sans ITC"', '"Bradley Hand ITC"', '"Lucida Handwriting"', '"Chalkboard SE"', '"Marker Felt"'];
const legibleish = () => shuffle(UGLY).join(",") + ",cursive"; // anything a person has to read
function refont(quiet) {
  $$("section, .win .body, .pop, .kevin, #frame, .field, .faq, .item, button, label, #page p").forEach(e => { if (!e.closest("#normal, #chrome95")) e.style.fontFamily = legibleish(); });
  if (!quiet) toast("Your fonts have been refreshed.");
}
function ransom(h) { // every letter cut from a different magazine
  const t = h.textContent; h.setAttribute("aria-label", t);
  h.replaceChildren(...[...t].map(c => c === " " ? " " : el("span", { className: "r", textContent: c, style: `font-family:${badFont().replaceAll('"', "'")};color:${pick(NEON)};background:${pick(["#000", "#408", "#060", "#800", "#fff"])};font-size:${22 + rnd(34)}px;transform:rotate(${rnd(40) - 20}deg) translateY(${rnd(14) - 7}px)` })));
}
const h1 = $("h1"), H1 = "WELCOM 2 MY HOMEPAGE!!1!";
h1.setAttribute("aria-label", H1);
h1.replaceChildren(...[...H1].map((c, i) => el("span", { textContent: c === " " ? "\u00a0" : c, style: `color:${NEON[i % 8]};transform:translateY(${Math.sin(i / 2.6) * 26}px) rotate(${Math.cos(i / 2.6) * 13}deg)` })));

/* ---------- animated gifs ---------- */
const gifs = (p, list) => list.forEach(([c, k]) => el("span", { className: "gif " + k, textContent: c, ariaHidden: "true" }, p));
$$("#page section").forEach((s, i) => {
  const strip = el("div"); strip.style.textAlign = "center";
  gifs(strip, [["🔥", "fire"], [pick(["💀", "📧", "🌎", "@"]), "spin"], [pick(["👶", "🕺", "🐹", "👽"]), "jig"], [pick(["💿", "💀", "☎️"]), "spin"], ["🔥", "fire"]]);
  s.before(el("div", { className: "rainbow" }), strip);
  if (i % 2) { const w = el("div", { className: "wip" }); el("b", { textContent: pick(["🚧 UNDER CONSTRUCTION SINCE 1996 🚧", "👷 PARDON OUR DUST 👷 THE DUST IS PERMANENT", "🚧 COMING SOON!!! (1998) 🚧"]) }, w); s.before(w); }
  const h = s.querySelector("h2"); if (h) { h.before(el("span", { className: "new", textContent: "NEW!" })); }
});

/* ---------- guest book, awards, webring ---------- */
const gbs = el("section"); $("footer").before(gbs);
el("h2", { textContent: "SIGN MY GUESTBOOK" }, gbs);
const gb = el("table", { id: "gb" }, gbs);
const sign = (who, msg) => { const r = gb.insertRow(0); r.insertCell().textContent = who; r.insertCell().textContent = msg; if (who === "Dennis") r.cells[1].className = "dennis-wrote"; if (gb.rows.length > 9) gb.deleteRow(-1); };
[["Dennis", "nice page. i live here now"], ["~*AnGeL_oF_dArKnEsS*~", "cool site!! check out mine its the same"], ["Dennis", "who is typing"], ["webmaster", "Dennis please stop signing the guestbook"], ["Kevin", "Hi! I'm Kevin, your assistant!"]].forEach(a => sign(...a));
const gin = el("input", { type: "text", placeholder: "say something nice" }, gbs);
btn(gbs, "Sign it", () => {
  const v = gin.value.trim(); if (!v) return toast("You must say something nice.");
  const L33T = { a: "4", e: "3", i: "1", o: "0", s: "5", t: "7" };
  sign("xX_YoU_Xx", [...v].map((c, i) => Math.random() < .5 && L33T[c.toLowerCase()] || (i % 2 ? c.toLowerCase() : c.toUpperCase())).join("") + " ^_^ lol");
  gin.value = ""; award("Guest of honour"); setTimeout(() => sign("Dennis", pick(["ok", "i read this out loud", "same", "this is my favourite one", "are you going to finish that"])), 2500);
});
const hits = el("div", { className: "odo", textContent: "0000003" }); let hit = 3;
gbs.append(el("p", { textContent: "You are visitor number" }), hits, el("p", { textContent: "(every click counts as a visitor)" }));
document.addEventListener("click", () => hits.textContent = String(hit += 1 + rnd(3)).padStart(7, "0"));
const badges = el("div", {}, gbs);
["BEST VIEWED WITH EYES CLOSED", "800 x 600 OR ELSE", "MADE WITH NOTEPAD (AND RAGE)", "Y2K READY? NO", "TOP 5% OF BOTTOM 5%", "JAVA? NO THANKS I HAD TEA", "FREE PAGERS!", "NO FRAMES (LIE)", "CERTIFIED BY DENNIS"].forEach(t => el("span", { className: "b88", textContent: t }, badges));
const ring = el("p", { textContent: "This site is a member of the REGRET WEBRING " }, gbs);
["[<< prev]", "[random]", "[next >>]"].forEach(t => btn(ring, t, () => { openApp(pick(Object.keys(APPS))); toast("The webring has one website in it. This one."); }));
$$("#page h2").forEach(ransom);

/* ---------- pretend browser ---------- */
const nav95 = el("div", { id: "chrome95" }, document.body);
el("div", { className: "title", textContent: "Dennis's Home Page - Web Exploder 3.0 [Unregistered] - 47 days of trial remaining (expired)" }, nav95);
const tools = el("div", {}, nav95);
const TOOL = { "⇦ Back": "You cannot go back. None of us can.", "⇨ Forward": "Forward is where you came from.", "✖ Stop": "No.", "🏠 Home": "This is your home now.", "🖨 Print": "Printed 400 copies. The printer is on fire.", "🔍 Find": "Lost.", "📧 Mail": "You have 1 new message. It is a chain letter. You have already broken it." };
Object.entries(TOOL).forEach(([k, v]) => btn(tools, k, () => toast(v)));
const loc = el("div", { textContent: "Location: " }, nav95); el("span", { className: "url", textContent: "C:\\WINDOWS\\Desktop\\New Folder (4)\\dennis\\~index2_OLD_new.htm" }, loc); btn(loc, "Go", () => refont());
const bar95 = el("div", { id: "status95" }, document.body), CRAWL = "          *** wElCoMe 2 mY pAgE ***   dont forget 2 sign the guestbook!!!   ---   Document: Done (it is not done)   ---   call me on my beeper   ---   ";
let ci = 0; setInterval(() => { ci = (ci + 1) % CRAWL.length; bar95.textContent = (CRAWL + CRAWL).slice(ci, ci + 120); }, 140);

/* ---------- a frame, for no reason ---------- */
const frame = el("div", { id: "frame" }, document.body);
el("div", { innerHTML: "<b>~*MeNu*~</b>" }, frame);
const LINKS = {
  "My Cat": () => popup("🐈 MY CAT", "This is my cat. =^..^=  He is loading. Please wait 4 hours."),
  "My Other Cat": () => popup("🐈 MY OTHER CAT", "404 CAT NOT FOUND"),
  "Kewl Linkz": () => openApp(pick(Object.keys(APPS))),
  "GuEsTbOoK": () => gbs.scrollIntoView(),
  "Next MIDI": () => { song = (song + 1) % SONGS.length; note = 0; playing(); },
  "Stop MIDI": () => { speed = Math.min(1.9, speed * 1.2); toast("Stop command received. Playing faster."); },
  "Font Fixer": () => refont(),
  "E-Mail Me": () => toast("Could not find the mail program. Could not find the me."),
  "Text Only": () => { $("#page").style.wordSpacing = "40px"; toast("Text only version enabled. We added space for the text."); },
  "Jokes": () => popup("😂 JOKE OF THE DAY", "Why did the chicken cross the road? Page 1 of 9. Next page available Monday."),
  "Sitemap": () => popup("🗺️ SITEMAP", "Site > Site > Dennis > Site (you are not here)")
};
Object.entries(LINKS).forEach(([k, f]) => el("a", { textContent: k, onclick: f }, frame));
gifs(frame, [["📧", "spin"], ["🐹", "jig"], ["🔥", "fire"]]);

/* ---------- MIDI: public domain songs, played with public domain skill ---------- */
const SONGS = [
  ["fur_elise_FINAL2.mid", "76 75 76 75 76 71 74 72 69. - 60 64 69 71. - 64 68 71 72. - 64 76 75 76 75 76 71 74 72 69. - 60 64 69 71. - 64 72 71 69. -"],
  ["ode_2_joy(remix).mid", "64 64 65 67 67 65 64 62 60 60 62 64 64. 62 62. - 64 64 65 67 67 65 64 62 60 60 62 64 62. 60 60. -"],
  ["entertaner.mid", "62 63 64 72. 64 72. 64 72. - 72 74 75 76 72 74 76. 71 74. 72. - 62 63 64 72. 64 72. 64 72. - 69 67 66 69 72 76. 74 72 69 74. -"]
];
let song = rnd(3), note = 0, speed = 1, speakers = true, band = false;
const playing = () => toast(`♫ Now playing: ${SONGS[song][0]}`);
function tootle() {
  const seq = SONGS[song][1].split(" "), n = seq[note], long = n.endsWith("."), ms = (long ? 380 : 190) / speed;
  if (speakers && !document.hidden && !finished && !$("#normal") && ac && n !== "-") {
    const t = ac.currentTime, f = 440 * 2 ** ((parseInt(n) - 69 + (Math.random() < .07 ? pick([1, -1, 6]) : 0)) / 12);
    [1, 1.013, .5].forEach(k => { // three instruments, none in tune
      const o = ac.createOscillator(), g = ac.createGain(); o.type = "square"; o.frequency.value = f * k;
      g.gain.setValueAtTime(.011 * $("#vol").value / 100, t); g.gain.linearRampToValueAtTime(0, t + ms / 1000 * .95);
      o.connect(g).connect(ac.destination); o.start(t); o.stop(t + ms / 1000);
    });
  }
  if (!document.hidden && ++note >= seq.length) { note = 0; song = (song + 1) % SONGS.length; if (speakers && !finished) playing(); }
  setTimeout(tootle, ms);
}
document.addEventListener("click", () => { if (!band) { band = true; playing(); tootle(); } });

/* ---------- cursor sparkles and a clock nobody asked for ---------- */
if (matchMedia("(pointer: fine)").matches && !calm) {
  const bits = [..."✨⭐✨", ..."IT IS NOW ??:??:??"].map(c => ({ e: el("div", { className: "trail", textContent: c }, document.body), x: 0, y: 0 }));
  setInterval(() => { const s = "TIME " + new Date().toLocaleTimeString("en-GB") + " LATE"; bits.slice(3).forEach((b, i) => b.e.textContent = s[i] || ""); }, 1000);
  (function chase() {
    let px = cx + 20, py = cy + 22;
    bits.forEach(b => { b.x += (px - b.x) * .32; b.y += (py - b.y) * .32; b.e.style.transform = `translate(${b.x}px,${b.y}px)`; px = b.x + 11; py = b.y + 3; });
    requestAnimationFrame(chase);
  })();
}

/* ---------- Stapley, the helpful stapler ---------- */
const stap = el("div", { id: "stapley", style: "left:60vw;top:52vh" }, document.body), sp = el("div", { className: "sp" }, stap), stext = el("div", {}, sp);
let stapled = true;
btn(sp, "Get help", () => stext.textContent = pick(["Have you tried stapling it?", "I am a stapler. I do not know what I expected either.", "Searching help... help not found. Searching for you... found."]));
btn(sp, "Go away", () => { stap.style.left = rnd(75) + "vw"; stap.style.top = 12 + rnd(55) + "vh"; stext.textContent = "I went away. I am over here now."; });
el("div", { className: "me gif jig", textContent: "🗜️" }, stap);
const nag = () => stext.textContent = `It looks like you're trying to ${pick(["leave", "enjoy yourself", "read", "find the X", "write a letter", "cry", "use a website", "beat Kevin"])}. Would you like me to stop you?`;
nag(); setInterval(nag, 14000);
document.addEventListener("focusin", e => { // sits on whatever you are using
  if (!stapled || !e.target.matches("input[type=text], select")) return;
  const r = e.target.getBoundingClientRect(); stap.style.left = Math.min(innerWidth - 210, r.right + 12) + "px"; stap.style.top = Math.max(90, r.top - 60) + "px";
  stext.textContent = "It looks like you're trying to use this. I'll stand next to it and breathe.";
});

/* ---------- acts of god ---------- */
const busy = () => !started || finished || $("#normal") || $(".disaster") || document.hidden;
function pickup() {
  const d = el("div", { className: "disaster phone" }, document.body), b = el("div", {}, d), t = el("p", { textContent: "📞 CONNECTION LOST. Somebody picked up the phone." }, b); let i = 0;
  const S = ["Dialing 555-DENNIS...", "Busy. Dennis is on the other line.", "SKREEEEE KRRRR BONG BONG BONG", "Connected at 0.3 kbps!"];
  const id = setInterval(() => { if (i < S.length) t.textContent = S[i++]; else { clearInterval(id); d.remove(); } }, 900);
}
function bsod() {
  const d = el("div", { className: "disaster bsod" }, document.body); el("mark", { textContent: " WINDOWS 9.5 (OUT OF 10) " }, d);
  const t = el("p", { textContent: "A fatal exception 0D has occurred at DENNIS:0001. The website is fine. The problem is you." }, d), k = el("p", { textContent: "Press any key to continue _" }, d); let n = 0;
  const any = () => { k.textContent = ["Not that one.", "That is not the any key.", ""][n]; if (++n < 3) return; d.remove(); removeEventListener("keydown", any); award("Found the any key"); };
  d.onclick = any; addEventListener("keydown", any);
}
let idle = 0; ["pointermove", "keydown", "wheel", "pointerdown"].forEach(e => document.addEventListener(e, () => idle = 0));
function saver() {
  const d = el("div", { className: "disaster saver", textContent: "SCREEN SAVER. Click Dennis to wake up." }, document.body), b = el("b", { textContent: "🧔", style: "left:40%;top:40%" }, d);
  const id = setInterval(() => { b.style.left = rnd(90) + "%"; b.style.top = rnd(85) + "%"; }, 2400); b.onclick = () => { clearInterval(id); d.remove(); };
}
setInterval(() => { if (!busy()) pick([pickup, bsod])(); }, 150000);
setInterval(() => { if (++idle > 75 && !busy()) saver(); }, 1000);
setInterval(() => { if (!busy()) refont(true); }, 18000);

/* ---------- more relief for sale ---------- */
DEALS.splice(-1, 0,
  ["Unplug the speakers", 9, () => { if (!speakers) { toast("They are already unplugged."); return false; } speakers = false; toast("Silence. You can hear Dennis breathing."); }],
  ["Fire Stapley", 14, () => { if (!stapled) { toast("He is already gone. Let him rest."); return false; } stapled = false; stap.remove(); toast("Stapley has been let go. He took the staples."); }]);
refont(true);
