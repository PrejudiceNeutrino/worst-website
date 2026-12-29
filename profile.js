"use strict";
/* The opener: Dennis's profile. Dennis is not a real person. Dennis is a shader. */
const space = el("div", { id: "space" }); $("#page").prepend(space);
space.innerHTML = `
<div class="top"><span>DennisSpace<small>.dennis — a place for Dennises</small></span><small>Home | Browse Dennis | Search Dennis | Invite Dennis | Dennis | Log Out (jammed)</small></div>
<div id="cols">
<div>
  <div class="sb"><div class="sh">~*~ tHe pRoFiLe ~*~</div><div id="pname">xX~DeNNiS~Xx</div>
    <div id="picwrap"><img id="pic" src="img/dennis_main.jpg" alt="Dennis, a bearded man with three legs, seven fingers on one hand and eight on the other, riding a giant duck across a sea of beans while holding a fish in lipstick and a burning toaster."></div>
    <div id="caption">me on a normal day (no filter)</div>
    <button id="nextpic">View My Pics (3)</button> <button id="enh">Enhance</button>
    <div>"i have never been to the moon and the moon has never been to me"<br><b>Male-ish, 47 years old</b> (since 1996)<br>The Beans, Ohio, Upstairs<br><span class="blink" style="color:#0a0;font-weight:bold">● ONLINE NOW!</span> Last login: tomorrow</div>
    <div>HOT or BOT? <span id="rateout">10</span>/10<input type="range" id="rate" min="0" max="10" step="0.1" value="10"><button id="ratego">Submit rating</button></div></div>
  <div class="sb"><div class="sh">Contacting Dennis</div><button id="hold">Add to Friends</button><div id="holdmsg">Press and hold for exactly 4.2 seconds. Dennis can tell.</div><button id="block">Block Dennis</button> <button id="poke">Poke</button></div>
  <div class="sb"><div class="sh">Dennis's Details</div><table class="dt">
    <tr><td>Status</td><td>It's complicated (toaster)</td></tr><tr><td>Here for</td><td>Networking, beans, revenge</td></tr><tr><td>Orientation</td><td>North</td></tr><tr><td>Body type</td><td>Several</td></tr><tr><td>Zodiac</td><td>Microwave</td></tr><tr><td>Smoke / Drink</td><td>The toaster does / Soup</td></tr><tr><td>Children</td><td>All of them are Dennis</td></tr><tr><td>Education</td><td>I went inside a school once</td></tr><tr><td>Job</td><td>Regional manager of a puddle</td></tr><tr><td>Fingers</td><td>15 (pending)</td></tr></table></div>
  <div class="sb"><div class="sh">Pimp This Profile</div><div>Drag to choose from 16,777,216 colours. In order.</div><input type="range" id="hex" min="0" max="16777215" value="0"><div id="hexout">#000000</div></div>
</div>
<div>
  <div class="sb"><div class="sh">Dennis's Blurbs — About me:</div><div id="bio"></div></div>
  <div class="sb"><div class="sh">Who I'd like to meet:</div><div>The man who keeps returning my calls BEFORE i make them. The other Dennis (he knows what he did to the couch). Whoever is in charge of horizontal. You, but quieter.</div></div>
  <div class="sb"><div class="sh">Dennis's Interests</div><table class="dt">
    <tr><td>General</td><td>beans, standing, un-standing, counting my fingers (results vary), knowing things about ladders</td></tr><tr><td>Music</td><td>the sound a fridge makes when it thinks you left</td></tr><tr><td>Movies</td><td>any with a door</td></tr><tr><td>Television</td><td>off. it watches better that way</td></tr><tr><td>Books</td><td>the phone book. too many characters, no ending, i am in it</td></tr><tr><td>Heroes</td><td>the duck, the toaster, my own silhouette</td></tr></table></div>
  <div class="sb"><div class="sh">Dennis's Friend Space (Top 8) <span id="fcount">0 friends</span></div><div id="top8"></div><div id="rankmsg"></div><button id="bribe">Bribe Dennis (Ð3)</button></div>
  <div class="sb"><div class="sh">Dennis's Friends Comments</div>
    <div><b>🦆 The Duck:</b> <span class="glit">my client has no comment</span></div><div><b>🔥 Toaster:</b> <span class="glit">~*~ thx 4 the add ~*~ i am in pain ~*~</span></div><div><b>🐟 Fish:</b> <span class="glit">who bought me this lipstick</span></div><div><b>🧔 Dennis:</b> <span class="glit">nice profile Dennis</span></div><div><b>🧔 Dennis:</b> <span class="glit">thanks Dennis</span></div></div>
</div>
<div id="dol">
  <div class="sb"><div class="sh">📬 DENNIS ONLINE 4.0</div><div style="font:bold 20px Arial" id="gotmail">YOU'VE GOT SNAIL!</div><div id="mail"></div><div id="mailbody">Select a message to regret.</div><button id="maildel">Delete</button></div>
  <div class="sb"><div class="sh">🏃 Buddy List (1/1,204)</div><div id="buddies"><b>▼ Dennises (1/900)</b><br>&nbsp;xX~DeNNiS~Xx<br><b>▼ Kevins (0/303)</b><br>&nbsp;<i>KeViN2000 - away: "brb forever"</i><br><b>▼ Family (0/1)</b><br>&nbsp;<i>mom - away: "on the phone"</i></div></div>
  <div class="sb"><div class="sh">💬 Instant Message with DeNNiS</div><div id="imlog"></div><input type="text" id="imtext" placeholder="say it" autocomplete="off"><span id="imbtns"></span><div id="warnlvl">Dennis's warning level: 0%</div></div>
  <div class="sb"><div class="sh">Set Your Mood</div><div id="dials"></div><div id="moodout">You are feeling: ???</div></div>
  <div class="sb"><div class="sh">⚠️ Chain Letter ⚠️</div><div>FWD: FWD: FWD: This is REAL. A girl in Ohio ignored this and Dennis stood in her kitchen for 11 years. Forward to <b id="chain">10</b> people.</div><button id="fwd">Forward to 1 person</button></div>
  <div class="sb"><div class="sh">Quiz: Which Dennis R U?</div><div id="quiz"></div></div>
</div></div>`;

/* ---------- the bio. it is slowly turning into beans ---------- */
const BIO = [
  "hi. im DENNIS. if you are reading this then i already know and the duck has been told",
  "i was born in the parking lot of a mattress store and i have been asleep TWICE",
  "THE DUCK IS NOT A PET. THE DUCK IS MY LAWYER",
  "in 1994 i looked directly at a microwave and it said my name. not \"dennis\". my REAL name. (dennis)",
  "i have 15 fingers and i know what 11 of them are for. the other 4 have not returned my letters",
  "WHO IS PRINTING ALL THE TUESDAYS??? THERE WAS ONLY SUPPOSED TO BE ONE",
  "i do not believe in stairs. i have used them. i was not convinced. every staircase is one long floor that got scared",
  "the toaster has been on fire since 2003. do not put it out. it is the only one who LISTENS",
  "i put a fish in the bank. they gave it back WITH INTEREST. now she has lipstick. we do not discuss the bank",
  "my third leg came in the mail. no return address. it fits perfectly. it knows places",
  "things they dont want you to know about horizontal: (1) everything (2) ladders (3) see 1 (4) there is no 4, STOP COUNTING",
  "FOLLOW THE BEANS. the beans go under the ocean. the ocean is ALSO beans. i have measured it with my mouth",
  "sometimes i stand in a field until the field leaves",
  "all websites are the same website. i have walked between them. it is damp in there and somebody left a chair",
  "IF YOU CAN READ THIS YOU ARE IN MY HOUSE. TAKE YOUR SHOES OFF. ALL THREE",
  "anyway i love hiking and good food!! :)"
];
BIO.forEach(t => el("div", { textContent: t }, $("#bio")));
let beaned = 0;
setInterval(() => {
  if (beaned >= 60 || document.hidden) return; beaned++;
  const d = pick([...$("#bio").children]), w = d.textContent.split(" "); w[rnd(w.length)] = "BEANS"; d.textContent = w.join(" ");
}, 9000);

/* ---------- photos ---------- */
const PICS = [["main", "me on a normal day (no filter)"], ["face", "my dentist quit"], ["low", "the duck asked for a solo shot. i said no"]]; let pi = 0;
$("#nextpic").onclick = () => { pi = (pi + 1) % 3; $("#pic").src = `img/dennis_${PICS[pi][0]}.jpg`; $("#caption").textContent = PICS[pi][1]; };
$("#enh").onclick = () => toast($("#pic").classList.toggle("enhance") ? "Enhanced." : "Un-enhanced. You will remember it, though.");
setInterval(() => { const r = $("#rate"); r.value = +r.value + .5; $("#rateout").textContent = Math.round(r.value); }, 130); // he is always a 10
$("#ratego").onclick = () => { const v = Math.round($("#rate").value); if (v < 6) award("Hater"); toast(v > 9 ? "You rated Dennis 10. He knew you would." : `You rated Dennis ${v}. We told him. He is standing up.`); };

/* ---------- friend request: hold for exactly 4.2 seconds ---------- */
let held = 0, tick, friend = false; const hm = $("#holdmsg"), hb = $("#hold");
const grip = () => { if (held) return; held = performance.now(); tick = setInterval(() => { const s = (performance.now() - held) / 1000; hm.textContent = s < 2 ? s.toFixed(1) + "s" : "(the timer is shy. keep counting)"; }, 100); };
const drop = () => {
  if (!held) return; clearInterval(tick); const s = (performance.now() - held) / 1000; held = 0;
  if (s < 3.95 || s > 4.45) return hm.textContent = `${s.toFixed(2)} seconds. ${s < 4 ? "Too eager." : "Too clingy."} Request denied.`;
  hm.textContent = `${s.toFixed(2)} seconds. Dennis has accepted. This is binding.`; $("#fcount").textContent = "1 friend"; award("Thx 4 the add");
  if (!friend) { friend = true; earn(10, "friendship bonus"); }
};
hb.addEventListener("pointerdown", grip); addEventListener("pointerup", drop); addEventListener("pointercancel", drop);
hb.addEventListener("keydown", e => { if (e.key === " ") { e.preventDefault(); grip(); } }); hb.addEventListener("keyup", drop);
$("#block").onclick = () => { popup("🚫 DENNIS BLOCKED", "Dennis has been blocked. He is now blocked in here with you."); };
let pokes = 0; $("#poke").onclick = () => { pokes++; $("#pname").style.fontSize = Math.min(90, 38 + pokes * 4) + "px"; toast(pick(["Dennis grew slightly.", "Do not do that near the duck.", "He liked it. That's worse."])); };

/* ---------- 16.7 million colours, one slider ---------- */
$("#hex").addEventListener("input", () => { const c = "#" + (+$("#hex").value).toString(16).padStart(6, "0"); $("#hexout").textContent = c + " (you missed it)"; $$("#space .sb").forEach(b => b.style.backgroundColor = c); });

/* ---------- top 8 ---------- */
let TOP = [["🦆", "The Duck (attorney)"], ["🔥", "Toaster"], ["🐟", "Fish"], ["💬", "Kevin"], ["💬", "Kevin"], ["💬", "Kevin (nights)"], ["🗜️", "Stapley"], ["🛋️", "Couch, 51"], ["🫵", "YOU"]];
const myRank = () => TOP.findIndex(t => t[1] === "YOU");
function ranks() {
  $("#top8").replaceChildren(...TOP.slice(0, 8).map(([e, n]) => { const d = el("div", { className: n === "YOU" ? "you" : "" }); el("b", { textContent: e }, d); d.append(n); return d; }));
  $("#rankmsg").textContent = myRank() === 8 ? "You are #9. This is a Top 8." : `You are #${myRank() + 1}. The others have noticed.`;
}
const swap = (a, b) => { [TOP[a], TOP[b]] = [TOP[b], TOP[a]]; ranks(); };
$("#bribe").onclick = () => {
  const r = myRank(); if (!r) return toast("You are #1. There is nowhere left to go. It is lonely and it smells of toast.");
  if (!spend(3)) return; swap(r, r - 1); if (r === 1) { award("Dennis's best friend"); toast("YOU ARE NUMBER ONE. The Duck has filed a motion."); }
};
setInterval(() => { const r = myRank(); if (r < 8 && !document.hidden && !finished) { toast(`${TOP[r + 1][1]} said something about you. You dropped to #${r + 2}.`); swap(r, r + 1); } }, 30000);
ranks();

/* ---------- mail that breeds ---------- */
let mails = [["mom", "are you on the computer", "GET OFF THE PHONE LINE. dinner is beans. love, mom"], ["Dennis", "did you get my email", "This is the email. Did you get it?"], ["Prince Dennis", "$$$ URGENT INHERITANCE $$$", "I am a prince. I have 40 million beans and no bowl. Send bowl."], ["Webmaster", "You are visitor 1,000,000", "You won!!! To claim your prize please print this website and eat it."], ["Dennis", "(no subject)", "(no message) (i just like the sound)"]], open = -1;
function inbox() {
  $("#gotmail").textContent = `YOU'VE GOT SNAIL! (${mails.length})`;
  $("#mail").replaceChildren(...mails.map((m, i) => btn(document.createDocumentFragment(), `✉ ${m[0]}: ${m[1]}`, () => { open = i; $("#mailbody").textContent = m[2]; })));
}
$("#maildel").onclick = () => {
  if (open < 0) return toast("Open one first. You have to look it in the eye.");
  const m = mails.splice(open, 1)[0]; open = -1; $("#mailbody").textContent = "Deleted. The sender has been told.";
  mails.push([m[0], "RE: why did you delete " + m[1].slice(0, 40), "I saw that. I see all of them."]); if (Math.random() < .5) mails.push(["Kevin", "FWD: your deleted email", "Hi! I'm Kevin! I found this in the trash and thought you'd want it back."]);
  if (mails.length > 10) { mails = [["Dennis", "your mailbox exploded", "i was inside it"]]; award("Inbox explosion"); toast("💥 Your mailbox exploded."); }
  inbox();
};
inbox();

/* ---------- instant messages ---------- */
const IM = ["i can hear you typing", "brb the duck needs me", "k", "what did you mean by that", "i printed this conversation", "are you the one from the ceiling", "lol. (i am not laughing)", "the toaster says hi. it says it loudly", "do you want to see my other elbow", "i am behind on my beans", "that is what the last guy said", "a/s/l? (age / shoe / ladder)"];
let warn = 0, dn = "xX~DeNNiS~Xx";
const im = (who, t, me) => { const d = el("div", { className: me ? "me" : "" }, $("#imlog")); el("b", { textContent: who + ": " }, d); d.append(t); $("#imlog").scrollTop = 1e6; };
im(dn, "hey"); im(dn, "hey"); im(dn, "i see you opened my profile. took you long enough");
function sendIM(t) {
  if (!t.trim()) return; const w = t.trim().split(/\s+/); if (Math.random() < .5) w[rnd(w.length)] = "beans"; // autocorrect
  im("you", w.join(" "), true); award("sK8rBoi_InStAnT_mEsSaGeR");
  setTimeout(() => im(dn, /\b(hi|hey|hello)\b/i.test(t) ? "we already did that part" : /bean/i.test(t) ? "FINALLY someone with SENSE" : /\bwhy\b/i.test(t) ? "because of the ladder" : /duck/i.test(t) ? "please direct all questions to the duck" : /help/i.test(t) ? "nobody helped the couch" : pick(IM)), 1100);
}
const imKeys = () => $("#imbtns").replaceChildren(...shuffle([
  ["Send", () => { const v = $("#imtext").value; $("#imtext").value = ""; sendIM(v); imKeys(); }], ["Warn", () => {
    warn += 25; if (warn > 99) { warn = 0; im("SYSTEM", dn + " was kicked."); dn = `DeNNiS_${rnd(9999)}`; im("SYSTEM", dn + " has joined."); im(dn, "hey"); award("Moderator"); }
    $("#warnlvl").textContent = `Dennis's warning level: ${warn}%`; imKeys(); }], ["Unsend", () => { im(dn, "too late i memorised it"); imKeys(); }]
]).map(([t, f]) => btn(document.createDocumentFragment(), t, f)));
imKeys();
$("#imtext").addEventListener("keydown", e => { if (e.key === "Enter") { e.preventDefault(); toast("The Enter key is for doors. Find Send. It moves."); } });

/* ---------- mood: three dials that will not hold still ---------- */
const MOOD = [["mildly", "legally", "beautifully", "reluctantly", "medically", "94%"], ["damp", "haunted", "sponsored", "horizontal", "refundable", "toasted"], ["about it", "since Tuesday", "in a beans way", "(Dennis)", "without consent of the duck", ":("]], spin = [0, 0, 0], stopd = [false, false, false];
MOOD.forEach((m, i) => btn($("#dials"), m[0], () => {
  stopd[i] = !stopd[i]; if (Math.random() < .25) { const o = (i + 1) % 3; if (stopd[o]) { stopd[o] = false; toast("That bumped another dial loose."); } }
  if (stopd.every(Boolean)) { const s = spin.map((v, k) => MOOD[k][v]).join(" "); $("#moodout").textContent = `You are feeling: ${s}`; award("In touch with your feelings"); }
}));
setInterval(() => { [...$("#dials").children].forEach((b, i) => { if (!stopd[i]) { spin[i] = (spin[i] + 1) % 6; b.textContent = MOOD[i][spin[i]]; } }); }, 420);

/* ---------- chain letter ---------- */
let chain = 10;
$("#fwd").onclick = () => {
  if (Math.random() < .2) { chain++; toast("That person forwarded it back."); } else chain--;
  if (chain <= 0) { chain = 10; earn(5, "chain letter complete"); award("Broke the curse"); popup("⚠️ CURSE LIFTED", "Dennis will not stand in your kitchen. He will stand in your hallway."); }
  $("#chain").textContent = chain;
};

/* ---------- quiz ---------- */
const QUIZ = [["Pick a wall.", ["Left", "The wet one", "I am the wall"]], ["It is 3am. What is that?", ["Dennis", "A smaller Dennis", "Mail"]], ["How many beans?", ["Yes", "9", "Do not ask me that here"]]];
function quiz(i = 0) {
  const q = $("#quiz"); q.replaceChildren();
  if (i < 3) { el("div", { textContent: `${i + 1}. ${QUIZ[i][0]}` }, q); QUIZ[i][1].forEach(a => btn(q, a, () => quiz(i + 1))); return; }
  el("div", { textContent: "RESULT: You are 98% KEVIN. We are so sorry.", style: "font-size:20px;color:red" }, q); btn(q, "Appeal", () => quiz()); award("Certified Kevin");
}
quiz();
$("#world").scrollTop = 0;
