"use strict";
/* Things to do. Uses the helpers from index.html, because globals are a love language. */

/* ---------- Dennisbucks (Ð) ---------- */
let bucks = 10, cookieVaccine = 0;
const purse = el("div", { id: "purse", style: "left:42px;top:70px" }, document.body);
function wallet() {
  purse.textContent = `Ð${bucks} (${(bucks / 3.7).toFixed(2)} beans)`;
  purse.style.left = 3 + rnd(70) + "vw"; purse.style.top = 4 + rnd(80) + "vh"; // your money is somewhere safe
}
purse.textContent = "Ð10 (2.70 beans)";
purse.onclick = () => { wallet(); toast("Your wallet has moved for security reasons."); };
function earn(n, why) { bucks = Math.max(0, bucks + n); wallet(); toast(`${n < 0 ? "-" : "+"}Ð${Math.abs(n)}: ${why}`); if (bucks >= 100) award("Upper middle class"); }
function spend(n) {
  if (bucks < n) { toast(`That costs Ð${n}. You have Ð${bucks}. Get a job (there is one).`); return false; }
  bucks -= n; wallet(); return true;
}
const awards = new Set();
function award(name) {
  if (awards.has(name)) return;
  awards.add(name); $("#awards").textContent = `Achievements: ${awards.size} of ${awards.size + 40}. Latest: ${name}`;
  toast(`🏆 ACHIEVEMENT: ${name}`);
}

/* ---------- windows ---------- */
const APPS = {}, icons = $("#icons");
function openApp(id) {
  if ($("#win-" + id)) return toast("It is already open. Look under the other things.");
  const [emoji, name, build] = APPS[id];
  const w = el("div", { className: "win", id: "win-" + id }, document.body);
  const lift = () => { $$(".win").forEach(x => x.style.zIndex = 440); w.style.zIndex = 441; };
  const put = (x, y) => { w.style.left = Math.max(0, Math.min(innerWidth - 200, x)) + "px"; w.style.top = Math.max(0, Math.min(innerHeight - 60, y)) + "px"; };
  put(rnd(Math.max(1, innerWidth - 380)), rnd(Math.max(1, innerHeight - 500))); lift();
  w.addEventListener("pointerdown", lift);
  const bar = el("div", { className: "bar" }, w); el("span", { textContent: `${emoji} ${name}` }, bar);
  el("button", { textContent: "_" }, bar).onclick = () => { w.style.width = "560px"; toast("Minimised (bigger)."); };
  el("button", { textContent: "□" }, bar).onclick = () => put(rnd(innerWidth - 200), rnd(innerHeight - 200));
  const x = el("button", { textContent: "✕" }, bar); let asked = false;
  x.onclick = () => { if (asked) return w.remove(); asked = true; bar.prepend(x); toast(`${name} moved its X. Try again.`); };
  bar.addEventListener("pointerdown", e => { // left is right. up is up, as a treat
    if (e.target.closest("button")) return;
    const sx = e.clientX, sy = e.clientY, l = w.offsetLeft, t = w.offsetTop;
    bar.setPointerCapture(e.pointerId);
    bar.onpointermove = m => put(l - (m.clientX - sx), t + m.clientY - sy);
    bar.onpointerup = bar.onpointercancel = () => bar.onpointermove = null;
  });
  const body = el("div", { className: "body" }, w);
  build(body, w);
}
const btn = (p, text, fn) => { const b = el("button", { textContent: text }, p); b.onclick = fn; return b; };
const sayer = p => { const s = el("div", { className: "say" }, p); return t => s.textContent = t; };
setInterval(() => {
  const w = pick($$(".win")); if (!w || Math.random() < .4) return;
  w.classList.add("hung"); setTimeout(() => w.classList.remove("hung"), 2500);
}, 20000);

/* ---------- 💼 a job ---------- */
let shifts = 0;
APPS.job = ["💼", "Get A Job", p => {
  const RANK = ["Junior Duck Counter", "Duck Counter", "Senior Duck Counter", "Lead Duck Counter", "VP of Ducks", "Duck Emeritus"];
  el("div", { textContent: "Count the ducks 🦆. Do not count the swans 🦢. They move for morale." }, p);
  const grid = el("div", { className: "ducks" }, p), out = el("div", { style: "font-size:32px;text-align:center" }, p);
  let ducks, birds, n; const show = () => out.textContent = n;
  const birdsOut = () => { birds = shuffle(birds); grid.replaceChildren(...birds.map(b => el("div", { textContent: b }))); };
  const shift = () => { ducks = 6 + rnd(14); birds = Array.from({ length: 40 }, (_, i) => i < ducks ? "🦆" : "🦢"); n = 25 + rnd(40); birdsOut(); show(); };
  btn(p, "-1", () => { n--; show(); }); btn(p, "+7", () => { n += 7; show(); }); btn(p, "÷2", () => { n = Math.floor(n / 2); show(); });
  btn(p, "Submit timesheet", () => {
    if (n !== ducks) { earn(-1, `wrong. There were ${ducks} ducks. One of them saw you.`); say("Performance review: bad"); return shift(); }
    shifts++; earn(6, "wages"); award("Employed");
    say(`Gross Ð14. Chair rental -Ð3. Duck tax -Ð4. Dennis -Ð1. Net Ð6. Title: ${RANK[Math.min(5, Math.floor(shifts / 2))]} (same pay)`); shift();
  });
  const say = sayer(p); say(`Title: ${RANK[Math.min(5, Math.floor(shifts / 2))]}`); shift();
  const id = setInterval(() => p.isConnected ? birdsOut() : clearInterval(id), 5000);
}];

/* ---------- 🎰 slots ---------- */
APPS.slots = ["🎰", "Retirement Plan", p => {
  const F = ["🍒", "🧦", "🥫", "🐟", "🖕"], r = ["🖕", "🖕", "🖕"]; let busy = false;
  const reels = el("div", { className: "reels", textContent: r.join("") }, p);
  btn(p, "INVEST (Ð4)", () => {
    if (busy || !spend(4)) return; busy = true; say("Your money is working hard.");
    let stop = 0, t = 0;
    const id = setInterval(() => {
      for (let i = stop; i < 3; i++) r[i] = pick(F); reels.textContent = r.join("");
      if (++t === 6 || t === 13 || t === 30) stop++;
      if (stop < 3) return;
      clearInterval(id); busy = false;
      const kinds = new Set(r).size;
      if (kinds === 3) say("Nothing. The market is healthy.");
      else if (kinds === 2) { earn(3, "a pair! You only lost Ð1!"); say("SO CLOSE (it was not close)"); }
      else if (r[0] === "🖕") { earn(-10, "three fingers. The machine meant that."); say("JACKPOT (theirs)"); award("Diversified"); }
      else { earn(40, "JACKPOT. Please leave."); say("You won. This was a bug."); award("Statistically unlikely"); }
    }, 150);
  });
  const say = sayer(p); say("Past performance is the only performance.");
}];

/* ---------- 🐍 snake: the controls rotate after every apple ---------- */
APPS.snake = ["🐍", "Snake (2 good 2 b true)", (p, w) => {
  const W = 17, H = 11, S = 20, c = el("canvas", { width: W * S, height: H * S }, p), g = c.getContext("2d");
  const D = [[0, -1], [1, 0], [0, 1], [-1, 0]]; let snake, d, next, rot, apple, id;
  const drop = () => { do apple = [rnd(W), rnd(H)]; while (snake.some(s => s[0] === apple[0] && s[1] === apple[1])); };
  const draw = () => {
    g.fillStyle = "#7f0"; g.fillRect(0, 0, c.width, c.height); g.font = "17px sans-serif"; g.textBaseline = "top";
    g.fillText("", 0, 0); g.fillStyle = "#4c0"; snake.forEach(([x, y]) => g.fillRect(x * S, y * S, S - 1, S - 1)); // green on green
    g.fillStyle = "#000"; g.fillText("👀", snake[0][0] * S - 2, snake[0][1] * S); g.fillText("🍎", apple[0] * S - 2, apple[1] * S);
  };
  const steer = i => { const n = (i + rot) % 4; if ((n + 2) % 4 !== d) next = n; };
  const step = () => {
    if (!p.isConnected) return stop();
    d = next; const h = [snake[0][0] + D[d][0], snake[0][1] + D[d][1]];
    if (h[0] < 0 || h[1] < 0 || h[0] >= W || h[1] >= H || snake.some(s => s[0] === h[0] && s[1] === h[1])) { stop(); return say(`Dead. Apples: ${snake.length - 3}. The wall is fine.`); }
    snake.unshift(h);
    if (h[0] === apple[0] && h[1] === apple[1]) { rot = (rot + 1) % 4; earn(3, "apple"); say("Yum! Controls rotated 90°."); drop(); if (snake.length > 7) award("Snake charmer"); } else snake.pop();
    draw();
  };
  const stop = () => { clearInterval(id); id = 0; };
  const key = e => {
    if (!p.isConnected) return document.removeEventListener("keydown", key);
    const i = ["ArrowUp", "ArrowRight", "ArrowDown", "ArrowLeft"].indexOf(e.key);
    if (id && i >= 0) { e.preventDefault(); steer(i); }
  };
  document.addEventListener("keydown", key);
  const reset = () => { stop(); snake = [[4, 5], [3, 5], [2, 5]]; d = next = 1; rot = 0; drop(); draw(); };
  btn(p, "Start", () => { reset(); say("Arrow keys. They work correctly, for now."); id = setInterval(step, 230); });
  ["↑", "→", "↓", "←"].forEach((a, i) => btn(p, a, () => id && steer(i)));
  const say = sayer(p); reset(); say("Eat apples. Ð3 each.");
}];

/* ---------- ⭕ tic-tac-toe against Kevin, who has read the rules once ---------- */
APPS.ttt = ["⭕", "Beat Kevin", p => {
  const L = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]];
  const box = el("div", { className: "ttt" }, p); let b, cheated, over;
  const line = m => L.find(l => l.every(i => b[i] === m)), free = () => b.flatMap((v, i) => v ? [] : [i]);
  const draw = () => box.replaceChildren(...b.map((v, i) => btn(document.createDocumentFragment(), v || " ", () => move(i))));
  const tie = () => { over = true; say("Tie. Kevin wins ties."); };
  function move(i) {
    if (over || b[i]) return; b[i] = "❌";
    let msg = "Kevin is thinking. It is unpleasant.";
    if (line("❌")) {
      if (cheated) { over = true; draw(); earn(15, "Kevin insists he let you"); award("Beat a chatbot"); return say("YOU WIN. Kevin has logged this as abuse."); }
      cheated = true; b[pick(line("❌"))] = ""; msg = "Kevin tidied one of your X's away. \"It was dusty.\"";
    }
    const f = free(); if (!f.length) { draw(); return tie(); }
    const win = f.find(j => { b[j] = "⭕"; const y = line("⭕"); b[j] = ""; return y; });
    b[win ?? pick(f)] = "⭕"; draw(); say(msg);
    if (line("⭕")) { over = true; say("Kevin wins! He is telling everyone."); } else if (!free().length) tie();
  }
  const fresh = () => { b = Array(9).fill(""); cheated = over = false; draw(); };
  btn(p, "New game (forgive Kevin)", () => { fresh(); say("You are ❌. Kevin only cheats once."); });
  const say = sayer(p); fresh(); say("You are ❌. Beat Kevin for Ð15. Kevin only cheats once.");
}];

/* ---------- 🔨 whack-a-dennis ---------- */
APPS.whack = ["🔨", "Whack-A-Dennis", p => {
  const box = el("div", { className: "holes" }, p), holes = []; let score = 0, on = false, at = -1;
  const place = (i, f) => { holes.forEach(h => h.textContent = ""); at = i; holes[i].textContent = f; };
  for (let i = 0; i < 9; i++) {
    const h = btn(box, "", () => {
      if (!on || !h.textContent) return;
      if (h.textContent === "🧔") { score++; say(`Score ${score}. "Ow," says Dennis.`); } else { score -= 2; say(`Score ${score}. That was Kevin. He has a family of Kevins.`); }
      h.textContent = "";
    });
    h.addEventListener("pointerenter", () => { if (on && h.textContent === "🧔" && Math.random() < .25) place((i + 1 + rnd(8)) % 9, "🧔"); });
    holes.push(h);
  }
  btn(p, "Start (20 seconds)", () => {
    if (on) return; on = true; score = 0; let t = 0; say("Hit 🧔 Dennis. Do not hit 💬 Kevin.");
    const id = setInterval(() => {
      if (!p.isConnected) return clearInterval(id);
      if (++t > 24) { clearInterval(id); on = false; holes.forEach(h => h.textContent = ""); say(`Done. Score ${score}. Dennis is pressing charges.`); if (score) earn(score, "whacking"); if (score > 9) award("Wanted for questioning"); return; }
      place(rnd(9), Math.random() < .72 ? "🧔" : "💬");
    }, 830);
  });
  const say = sayer(p); say("Ð1 per Dennis.");
}];

/* ---------- 🎨 paint ---------- */
APPS.paint = ["🎨", "Pro Paint Studio Pro", p => {
  const c = el("canvas", { width: 340, height: 210 }, p), g = c.getContext("2d"); let last = null, hue = rnd(360), ink = 0, brown = false;
  const blank = () => { g.fillStyle = "#fff"; g.fillRect(0, 0, 340, 210); ink = 0; }; blank();
  const pos = e => { const r = c.getBoundingClientRect(); return [(e.clientX - r.left) * 340 / r.width + 22 * Math.sin(Date.now() / 900), (e.clientY - r.top) * 210 / r.height + 9]; };
  c.addEventListener("pointerdown", e => { c.setPointerCapture(e.pointerId); last = pos(e); });
  c.addEventListener("pointerup", () => last = null);
  c.addEventListener("pointermove", e => {
    if (!last) return; const n = pos(e); hue += 5; ink += Math.hypot(n[0] - last[0], n[1] - last[1]);
    g.strokeStyle = brown ? "#6b4a1f" : `hsl(${hue} 100% 50%)`; g.lineWidth = 31 - size.value; g.lineCap = "round";
    g.beginPath(); g.moveTo(...last); g.lineTo(...n); g.stroke(); last = n;
  });
  el("label", { textContent: "Brush size (small to be big)" }, p); const size = el("input", { type: "range", min: 1, max: 30, value: 24 }, p);
  btn(p, "Eraser", () => { brown = !brown; say(brown ? "Eraser on. It is brown." : "Eraser off."); });
  btn(p, "Undo", () => { const k = el("canvas", { width: 340, height: 210 }); k.getContext("2d").drawImage(c, 0, 0); g.save(); g.translate(340, 210); g.rotate(Math.PI); g.drawImage(k, 0, 0); g.restore(); say("Undone (upside down)."); });
  btn(p, "Save", () => { const k = el("canvas", { width: 34, height: 21 }); k.getContext("2d").drawImage(c, 0, 0, 34, 21); el("a", { href: k.toDataURL("image/png"), download: "masterpiece_FINAL_small.png" }).click(); say("Saved in glorious 34x21."); award("Published artist"); });
  btn(p, "Sell to a critic", () => {
    if (ink < 500) return say("The critic says it needs more of it.");
    const pay = 1 + rnd(7); earn(pay, "art"); say(pick(["\"My child could do this, and I would be worried.\"", "\"Brave. Stop.\"", "\"I will hang it facing the wall.\"", "\"Finally, a painting of a mistake.\"", "\"Is it wet? Why is it wet?\""])); blank();
  });
  const say = sayer(p); say("Draw something. Critics pay up to Ð7.");
}];

/* ---------- 🧔 look after Dennis: an idle game about rent ---------- */
let dennises = 0, food = 60, beans = 1, rentIn = 30, drawDennis = () => {};
APPS.dennis = ["🧔", "Adopt A Dennis", p => {
  if (!dennises) { dennises = 1; toast("You have adopted Dennis. This cannot be reversed."); }
  const face = el("div", { className: "dennis" }, p), info = el("div", {}, p);
  btn(p, "Feed beans", () => { if (!beans) return say("No beans."); beans--; food = Math.min(100, food + 30); say("Dennis eats the beans, and the tin."); drawDennis(); });
  btn(p, "Buy beans (Ð3)", () => { if (spend(3)) { beans++; drawDennis(); } });
  btn(p, "Pet Dennis", () => say(pick(["Dennis allows it.", "Dennis does not allow it.", "Dennis purrs. You wish he had not.", "He is damp."])));
  btn(p, "Ask Dennis to leave", () => { if (dennises < 9) dennises++; else return say("The landlord says nine is the limit."); say("He went to get his things. His things were another Dennis."); if (dennises > 3) award("Dennis infestation"); drawDennis(); });
  const say = sayer(p); say("A well-fed Dennis (over 50%) pays Ð4 rent every 30s. A starving one steals.");
  drawDennis = () => { if (!p.isConnected) return; face.textContent = (food > 50 ? "🧔" : food > 20 ? "😠" : "👹").repeat(dennises); info.textContent = `Fullness ${Math.round(food)}% | Beans: ${beans} | Dennises: ${dennises} | Rent in ${rentIn}s`; };
  drawDennis();
}];
setInterval(() => {
  if (!dennises || finished) return;
  food -= .5 * dennises;
  if (food <= 0) { food = 35; earn(-5 * dennises, "Dennis got hungry and found your wallet"); }
  if (--rentIn <= 0) { rentIn = 30; if (food > 50) { earn(4 * dennises, "rent from Dennis"); award("Landlord"); } else toast("Dennis is too hungry to pay rent."); }
  drawDennis();
}, 1000);

/* ---------- 🧮 calculator ---------- */
APPS.calc = ["🧮", "Calculator (Approximate)", p => {
  let s = "", exact = null; const out = el("div", { style: "background:#000;color:#0f0;font-size:24px;min-height:34px;overflow-wrap:anywhere" }, p), pad = el("div", { className: "calc" }, p);
  const keysOut = () => pad.replaceChildren(...shuffle([..."0123456789+-×÷.="]).map(k => btn(document.createDocumentFragment(), k, () => press(k))));
  const press = k => {
    if (k !== "=") { if (exact !== null) { s = ""; exact = null; } s += k; out.textContent = s; return keysOut(); }
    const m = s.match(/^\d+\.?\d*([+\-×÷]\d+\.?\d*)*$/); if (!m) return say("That is not maths.");
    const t = s.match(/[+\-×÷]|\d+\.?\d*/g); let a = +t[0]; // strictly left to right, like reading a book
    for (let i = 1; i < t.length; i += 2) { const n = +t[i + 1]; a = t[i] === "+" ? a + n : t[i] === "-" ? a - n : t[i] === "×" ? a * n : a / n; }
    exact = a; out.textContent = Number.isFinite(a) ? `between ${Math.floor(a - 1 - rnd(50))} and ${Math.ceil(a + 1 + rnd(50))}` : "ow"; say("For a more specific answer, pay.");
  };
  btn(p, "Reveal exact answer (Ð1)", () => { if (exact === null) return say("Ask it something first."); if (spend(1)) { out.textContent = String(+exact.toFixed(6)); say("There. Was it worth it?"); award("Paid for arithmetic"); } });
  btn(p, "Clear", () => { s = ""; exact = null; out.textContent = ""; });
  const say = sayer(p); say("Order of operations: ours."); keysOut();
}];

/* ---------- 📝 to-do ---------- */
APPS.todo = ["📝", "To-Do (To-Don't)", p => {
  const MORE = ["Apologise to Dennis", "Find out what that smell is", "Reply to Kevin", "Renew your regret", "Water the printer", "Call back the number that keeps hanging up", "Return the door", "Unsubscribe from the ocean", "Finish the other list"];
  const TWIST = [v => `Avoid "${v}"`, v => `Explain "${v}" to the police`, v => `${v} (overdue since 2011)`, v => `${v}, but wetter`, v => `Do not ${v}`];
  const i = el("input", { type: "text", placeholder: "Add a task" }, p), list = el("div");
  const add = t => {
    const r = el("label", {}, list), k = el("input", { type: "checkbox" }, r); r.append(" " + t);
    k.onchange = () => {
      r.remove(); add(pick(MORE)); add(pick(MORE)); say("Done! That created two more.");
      if (Math.random() < .35) earn(1, "productivity");
      if (list.children.length > 11) { list.replaceChildren(); earn(-5, "to-do bankruptcy"); say("You have declared to-do bankruptcy. Congratulations, you are free."); award("Inbox zero, morally"); add(pick(MORE)); }
    };
  };
  btn(p, "Add", () => { const v = i.value.trim(); if (!v) return say("Type something you will never do."); add(pick(TWIST)(v)); i.value = ""; say("Added, with edits."); });
  p.append(list); const say = sayer(p); say("Finishing tasks sometimes pays Ð1."); add(MORE[0]); add(MORE[1]);
}];

/* ---------- 🪑 dating, for furniture ---------- */
APPS.date = ["🪑", "Hot Furniture Near You", p => {
  const WHO = [["🪑", "Chair, 34", "Four legs. Looking for someone to lean on me."], ["🛋️", "Couch, 51", "I have your remote. Come and get it."], ["🚪", "Door, 28", "Open, sometimes."], ["🛁", "Bathtub, 40", "Deep. Occasionally draining."], ["🚿", "Shower, 22", "Everyone sings at me. Nobody asks how I am."], ["🗄️", "Filing Cabinet, 47", "I keep things in. Too many things."], ["🚽", "Toilet, 39", "I have seen the worst of people and I stayed."]];
  const ASK = ["Hey. Do you come here often? I am bolted down.", "What do you do for work?", "I feel like I can tell you anything. Can I have Ð5 for the bus?"];
  const box = el("div", { className: "card" }, p); let i = rnd(WHO.length);
  const show = () => {
    const [e, n, bio] = WHO[i++ % WHO.length]; box.replaceChildren(); el("b", { textContent: e }, box); el("h3", { textContent: n }, box); el("p", { textContent: bio }, box);
    btn(box, "👎 Pass", () => { say(`${n.split(",")[0]} saw that.`); show(); });
    btn(box, "❤️ Like", () => { if (Math.random() < .5) { say("They looked at your profile and left."); show(); } else { say("IT'S A MATCH! Neither of you is sure why."); award("Furnished"); chat(e, n, 0); } });
  };
  const chat = (e, n, k) => {
    box.replaceChildren(); el("b", { textContent: e }, box); el("p", { textContent: `${n}: "${ASK[k]}"` }, box);
    if (k < 2) return ["I count ducks.", "Please, I am trapped on this website.", "Creak."].forEach(t => btn(box, t, () => chat(e, n, k + 1)));
    btn(box, "Send Ð5", () => { if (!spend(5)) return; if (Math.random() < .4) { earn(20, "they paid you back with interest?!"); say("True love. They moved in with a lamp."); award("It was real"); } else say("They blocked you. A table is wearing your money."); show(); });
    btn(box, "It's over", () => { say("You will find someone else. There are seven."); show(); });
  };
  const say = sayer(p); say("7 singles. All local. All furniture."); show();
}];

/* ---------- 💸 the store: buys actual relief ---------- */
const DEALS = [
  ["Fire one Kevin", 12, () => { const k = $$(".kevin").pop(); if (!k) { toast("No Kevins to fire."); return false; } k.remove(); toast("Kevin cleared his desk. It took a while. He cried."); }],
  ["One fewer finger", 10, () => { const d = decoys.pop(); if (!d) { toast("Only your own finger remains."); return false; } d.remove(); toast("A finger has retired."); if (!decoys.length) award("Fingerless"); }],
  ["Popup blocker (2 min)", 15, () => { quietUntil = Date.now() + 120000; $$(".ad").forEach(a => a.remove()); toast("Popups blocked. You are so welcome."); }],
  ["Cookie vaccine (3 min)", 15, () => { cookieVaccine = Date.now() + 180000; toast("You are now immune to raisin."); }],
  ["60 more seconds of session", 7, () => { left += 60; toast("Time purchased. It was second-hand."); }],
  ["Straighten the page", 6, () => { tilt = 0; pose(); toast("Level. For now."); }],
  ["Nothing", 5, () => { toast("You bought nothing. It is non-refundable."); award("Collector of nothing"); }],
  ["✨ A NORMAL WEBSITE ✨", 120, () => normal()]
];
APPS.store = ["💸", "Pay To Suffer Less", p => {
  el("div", { textContent: "Everything here really works. Prices go up because you wanted it." }, p);
  DEALS.forEach(d => {
    const r = el("div", { className: "deal" }, p); el("span", { textContent: d[0] }, r);
    const b = btn(r, "Ð" + d[1], () => { if (!spend(d[1])) return; if (d[2]() === false) { bucks += d[1]; wallet(); return; } if (d[1] < 120) d[1] = Math.ceil(d[1] * 1.15); b.textContent = "Ð" + d[1]; });
  });
}];
function normal() {
  award("Saw the light"); left = Math.max(left, 75);
  $$("#cursor,.decoy").forEach(c => c.style.visibility = "hidden");
  const n = el("div", { id: "normal" }, document.body), m = el("main", {}, n);
  el("h1", { textContent: "Welcome." }, m);
  const t = el("p", { textContent: "Everything is where you would expect it to be. The text is readable. Your cursor is your cursor. Take a moment." }, m);
  btn(m, "Continue", () => t.textContent = "That button worked the first time. This is how other people live.");
  setTimeout(() => { t.textContent = "Your free trial has ended."; }, 15000);
  setTimeout(() => n.style.opacity = 0, 18000);
  setTimeout(() => { n.remove(); $$("#cursor,.decoy").forEach(c => c.style.visibility = ""); for (let i = 0; i < 3; i++) popup(); toast("Welcome home."); }, 19200);
}

/* ---------- the shop section now sells things ---------- */
function buyItem(name, price) {
  if (!spend(price)) return false;
  const USE = {
    "Sock (left)": () => toast("You own a left sock. The right one is sold separately, by nobody."),
    "Beans, pre-owned": () => { beans++; toast("Beans acquired. Dennis can smell them."); drawDennis(); },
    "Chair (photo only)": () => popup("🪑 YOUR CHAIR", "Here is the photo of your chair: 🪑"),
    "Fish subscription": () => { toast("Subscribed. Ð1 per minute, forever. No fish."); award("Subscriber"); setInterval(() => { if (!finished) earn(-1, "fish subscription (still no fish)"); }, 60000); },
    "Door, no returns": () => { $("#world").scrollTop = rnd($("#world").scrollHeight); toast("You went through the door. You are here now."); },
    "Ice (ships in 6 weeks)": () => toast("Your ice has shipped. Your ice has melted. Rate your ice."),
    "Battery (empty)": () => { left = Math.max(5, left - 20); toast("The battery drained your session by 20 seconds."); }
  };
  USE[name](); return true;
}

/* ---------- launcher ---------- */
Object.entries(APPS).forEach(([id, [e, n]]) => { const b = btn(icons, "", () => openApp(id)); b.dataset.app = id; el("b", { textContent: e }, b); b.append(n); });
setInterval(() => { if (!icons.matches(":hover")) icons.replaceChildren(...shuffle([...icons.children])); }, 7000);
