/* ================= helpers ================= */
const $ = (s, el = document) => el.querySelector(s);
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
// [[telugu|english]] -> tappable span
// {{her exact message}} -> her chat bubble   |   {{me:reply}} -> Santa's reply bubble
const tx = (s = "") =>
  String(s)
    .replace(/\[\[([^|\]]+)\|([^\]]+)\]\]/g, (_, te, en) =>
      `<span class="te" role="button" tabindex="0" data-te="${esc(te)}" data-en="${esc(en)}">${te}</span>`)
    .replace(/\{\{me:([\s\S]+?)\}\}/g, (_, t) => `<span class="bubble me"><span class="txt">${t}</span><span class="meta">Santa ✓✓</span></span>`)
    .replace(/\{\{([\s\S]+?)\}\}/g, (_, t) => `<span class="bubble her"><span class="txt">${t}</span><span class="meta">— you, 12 Dec</span></span>`);

const params = new URLSearchParams(location.search);
const PREVIEW = params.get("preview") === CONFIG.previewKey;
const now = () => {
  const d = params.get("date"); // testing: ?preview=santa&date=2026-12-21
  if (PREVIEW && d) { const [y, m, dd] = d.split("-").map(Number); return new Date(y, m - 1, dd, 10); }
  return new Date();
};
const openDate = (day) => new Date(CONFIG.year, CONFIG.month, day);
const ALL = () => [...DAYS, BONUS];
const findDay = (day) => ALL().find((x) => x.day === day);
const dateOf = (d) => (d.date ? new Date(d.date[0], d.date[1], d.date[2]) : openDate(d.day));
const isOpen = (day) => (PREVIEW && !params.get("date")) || now() >= dateOf(findDay(day));

const KEY = "sneham_v1";
const state = Object.assign({ done: {}, answers: {}, sent: {}, plan: null, sealed: false }, JSON.parse(localStorage.getItem(KEY) || "{}"));
const save = () => localStorage.setItem(KEY, JSON.stringify(state));

function toast(html, ms = 2600) {
  const t = $("#toast"); t.innerHTML = html; t.classList.add("show");
  clearTimeout(toast._t); toast._t = setTimeout(() => t.classList.remove("show"), ms);
}
function loadImg(src) {
  return new Promise((res) => { const i = new Image(); i.onload = () => res(src); i.onerror = () => res(null); i.src = src; });
}
const shuffle = (a) => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

/* Telugu tap to translate */
function flipTe(el) {
  const en = el.classList.toggle("en");
  el.textContent = en ? el.dataset.en : el.dataset.te;
}
document.addEventListener("click", (e) => { const t = e.target.closest(".te"); if (t) { e.stopPropagation(); flipTe(t); } }, true);
document.addEventListener("keydown", (e) => {
  const t = e.target.closest && e.target.closest(".te");
  if (t && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); flipTe(t); }
  if (e.key === "Escape") closeModal();
});

/* ================= home ================= */
function renderHome() {
  $("#heroLine").innerHTML = `<span class="bubble her" id="heroBubble"><span class="txt"></span><span class="meta">— you, 12 Dec ✓✓</span></span>
    <span class="hero-reply" style="display:block;margin-top:16px;opacity:0;transition:opacity 1.2s">${tx(HOME.heroLine)}</span>`;
  const type = (i = 0) => {
    const b = $("#heroBubble"), q = HOME.heroQuote;
    b.querySelector(".txt").textContent = q.slice(0, i);
    if (i < q.length) setTimeout(() => type(i + 1), 38);
    else { b.classList.add("typed"); setTimeout(() => ($(".hero-reply").style.opacity = 1), 500); }
  };
  if (window.GATE_PENDING) addEventListener("gateopen", () => setTimeout(type, 700), { once: true }); else type();
  $("#intro").innerHTML = tx(HOME.intro);
  $("#doorsTitle").innerHTML = tx(HOME.doorsTitle);
  $("#frameTitle").innerHTML = tx(HOME.frameTitle);
  $("#frameSub").innerHTML = tx(HOME.frameSub);
  $("#galleryTitle").innerHTML = tx(HOME.galleryTitle);
  $("#foot").innerHTML = tx(HOME.foot);
  renderDoors(); renderFrame(); renderGallery(); tickCountdown();
  setInterval(tickCountdown, 1000);
}

function renderDoors() {
  const n = now();
  $("#doors").innerHTML = ALL().map((d) => {
    const open = isOpen(d.day), dt = dateOf(d);
    const today = n.toDateString() === dt.toDateString();
    const cls = ["door", open ? "" : "locked", today ? "today" : "", state.done[d.day] ? "done" : "", d.day === 25 ? "big" : "", d === BONUS ? "big bonus" : ""].join(" ");
    const st = state.done[d.day] ? "opened" : open ? (today ? "today ✨" : "open") : "🔒";
    return `<button class="${cls}" data-day="${d.day}" aria-label="${d.mon || "Dec"} ${d.label || d.day}">
      <span class="d-icon">${d.icon}</span><span class="d-num">${d.label || d.day}</span><span class="d-mon">${d.mon || "Dec"}</span><span class="d-state">${st}</span></button>`;
  }).join("");
  $("#doors").onclick = (e) => {
    const b = e.target.closest(".door"); if (!b) return;
    const day = +b.dataset.day;
    if (!isOpen(day)) {
      b.classList.remove("shake"); void b.offsetWidth; b.classList.add("shake");
      const d = findDay(day);
      toast(d.lockedNote ? tx(d.lockedNote) + " 🎆" : tx(HOME.lockedMsg) + ` · Dec ${day}`);
      return;
    }
    openDay(day);
  };
}

async function renderFrame() {
  const img = await loadImg(PHOTOS.convocation);
  const pieces = DAYS.slice(0, 6).map((d, i) => {
    const on = state.done[d.day];
    const pos = `${(i % 3) * 50}% ${Math.floor(i / 3) * 100}%`;
    const bg = on && img ? `background-image:url('${img}');background-position:${pos}` : "";
    return `<div class="piece ${on ? "" : "hidden"}" style="${bg}">${on ? (img ? "" : "💗") : d.day}</div>`;
  });
  $("#memoryFrame").innerHTML = pieces.join("");
  const all = DAYS.slice(0, 6).every((d) => state.done[d.day]);
  $("#frameCaption").innerHTML = tx(all ? HOME.frameComplete : HOME.frameIncomplete);
}

async function renderGallery() {
  const items = await Promise.all(PHOTOS.gallery.map(async (g) => {
    if (g.unlock && !state.done[g.unlock]) {
      // locked: the photo isn't even loaded until its day is done
      return `<figure class="polaroid locked-ph"><div class="ph"><span>🔒</span><small>${g.label || "Dec " + g.unlock}</small></div>
        <p>${tx("[[Ee photo aa roju thalupu tho terustundi.|This photo unlocks with that day's door.]]")}</p></figure>`;
    }
    const ok = await loadImg(g.src);
    return `<figure class="polaroid new-ph"><div class="ph">${ok ? `<img src="${ok}" alt="" loading="lazy">` : "🌸"}</div><p>${tx(g.cap)}</p></figure>`;
  }));
  $("#gallery").innerHTML = items.join("");
}

function tickCountdown() {
  const n = now(), first = openDate(19), next = ALL().map(dateOf).find((t) => t > n);
  const fmt = (ms) => {
    const s = Math.floor(ms / 1000), d = Math.floor(s / 86400), h = Math.floor((s % 86400) / 3600), m = Math.floor((s % 3600) / 60), sec = s % 60;
    return (d ? `<b>${d}</b>d ` : "") + `<b>${h}</b>h <b>${m}</b>m <b>${sec}</b>s`;
  };
  let html;
  if (n < first) html = `${tx("[[Modati thalupu terichedi|First door opens in]]")} ${fmt(first - n)}`;
  else if (next && +next === +dateOf(BONUS)) html = `${tx("[[Inka oka thalupu migilindi…|One more door is left…]]")} 🌟 ${fmt(next - n)}`;
  else if (next) html = `${tx("[[Ee roju thalupu terichi undi ✨|Today's door is open ✨]]")} · next in ${fmt(next - n)}`;
  else html = tx("[[Anni thalupulu terichi unnayi. Eppatiki.|Every door is open. Forever.]]") + " 🌟";
  $("#countdown").innerHTML = html;
}

/* ================= modal / day ================= */
function openDay(day) {
  const d = findDay(day);
  const done = !!state.done[day];
  const after = day === 25 ? "" : `
    <div class="after ${done ? "show" : ""}" id="after">
      <div class="day-letter">${tx(d.after)}</div>
      ${d.clue ? `<div class="clue"><b>🕵️ Santa clue #${day - 18}</b>${tx(d.clue)}</div>` : ""}
      <div class="qod">
        <label>💭 ${tx("[[Ee roju prashna|Today's question]]")}</label>
        <small>${esc(d.question)}</small>
        <textarea rows="3" id="ans" placeholder="Take your time…">${esc(state.answers[day] || "")}</textarea>
        <div class="saved" id="savedNote"></div>
        <p class="privacy">🔒 ${tx("[[Idi nee phone lone save avutundi.|This saves only on your phone.]]")} Santa can't see it, unless you choose to send it.</p>
        <div class="send-row"><button class="btn ghost" id="sendBtn" type="button">💌 Send to Santa</button><span id="sendNote"></span></div>
      </div>
      ${d.teaser ? `<p class="teaser">${tx(d.teaser)}</p>` : ""}
    </div>`;
  $("#dayContent").innerHTML = `
    <div class="day-head">
      <div class="d-date">${d.dateLabel || "December " + day}</div>
      <h2 id="dayTitle">${d.icon} ${esc(d.title)}</h2>
      <div class="d-te">${tx(d.te)}</div>
    </div>
    <div class="day-letter">${tx(d.letter)}</div>
    <div class="stage" id="stage"></div>
    ${after}`;
  $("#modal").classList.add("open"); $("#modal").setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  $(".sheet").scrollTop = 0;
  const ta = $("#ans");
  if (ta) {
    const btn = $("#sendBtn"), note = $("#sendNote");
    const sync = () => {
      const v = ta.value.trim(), sent = state.sent[day];
      btn.disabled = !v || sent === v;
      btn.textContent = sent && sent === v ? "Sent to Santa ✓" : sent ? "💌 Send the update" : "💌 Send to Santa";
    };
    sync();
    ta.addEventListener("input", () => {
      state.answers[day] = ta.value; save();
      $("#savedNote").textContent = "saved on your phone ✓"; note.textContent = ""; sync();
    });
    btn.onclick = async () => {
      const v = ta.value.trim(); if (!v) return;
      btn.disabled = true; btn.textContent = "Sending…";
      try {
        const r = await fetch("/api/send", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ day, question: d.question, answer: v }) });
        if (!r.ok) throw 0;
        state.sent[day] = v; save(); sync();
        note.innerHTML = tx("[[Santa ki cheri poyindi. Thank you.|It reached Santa. Thank you.]]") + " 💌";
      } catch (e) {
        sync(); note.textContent = "Couldn't send right now. It's still saved on your phone, try again later.";
      }
    };
  }
  setTimeout(() => GAMES[d.game]($("#stage"), d, done), 30);
}
function closeModal() {
  $("#modal").classList.remove("open"); $("#modal").setAttribute("aria-hidden", "true");
  document.body.style.overflow = ""; $("#dayContent").innerHTML = "";
  if (GAMES._cleanup) { GAMES._cleanup(); GAMES._cleanup = null; }
}
$("#closeModal").onclick = closeModal;
$("#modal").addEventListener("click", (e) => { if (e.target.id === "modal") closeModal(); });

function complete(day) {
  const first = !state.done[day];
  state.done[day] = true; save();
  const a = $("#after");
  if (a && !a.classList.contains("show")) {
    a.classList.add("show");
    setTimeout(() => a.scrollIntoView({ behavior: "smooth", block: "start" }), 350);
  }
  if (first) {
    confetti(day === 25 ? 220 : 90);
    if (day <= 24) toast(tx("[[Memory Frame lo oka kotha mukka!|A new piece in your Memory Frame!]]") + " 🧩", 3200);
  }
  renderDoors(); renderFrame(); renderGallery();
}

/* ================= games ================= */
const GAMES = {};

/* Dec 19: scratch cards */
GAMES.notebook = (stage, d, done) => {
  stage.innerHTML = `<div class="scratch-grid">${d.cards.map((c, i) =>
    `<div class="scratch ${done ? "cleared" : ""}"><div class="msg">${tx(c)}</div><canvas data-i="${i}"></canvas></div>`).join("")}</div>
    <p class="center mt" style="color:var(--muted);font-size:.9rem">Rub each card with your finger ✨</p>`;
  if (done) return;
  let cleared = 0;
  stage.querySelectorAll(".scratch canvas").forEach((cv) => {
    const box = cv.parentElement, r = box.getBoundingClientRect(), dpr = window.devicePixelRatio || 1;
    cv.width = r.width * dpr; cv.height = r.height * dpr;
    const ctx = cv.getContext("2d"); ctx.scale(dpr, dpr);
    const g = ctx.createLinearGradient(0, 0, r.width, r.height);
    g.addColorStop(0, "#f4b6c2"); g.addColorStop(1, "#f9d4c2");
    ctx.fillStyle = g; ctx.fillRect(0, 0, r.width, r.height);
    ctx.fillStyle = "rgba(255,255,255,.9)"; ctx.font = "600 22px Caveat, cursive"; ctx.textAlign = "center";
    ctx.fillText(`scratch me ✨ (${+cv.dataset.i + 1}/6)`, r.width / 2, r.height / 2 + 6);
    ctx.globalCompositeOperation = "destination-out";
    let down = false, moves = 0;
    const pt = (e) => { const b = cv.getBoundingClientRect(); return [e.clientX - b.left, e.clientY - b.top]; };
    const rub = (e) => {
      if (!down) return; e.preventDefault();
      const [x, y] = pt(e); ctx.beginPath(); ctx.arc(x, y, 22, 0, Math.PI * 2); ctx.fill();
      if (++moves % 12 === 0) check();
    };
    const check = () => {
      const data = ctx.getImageData(0, 0, cv.width, cv.height).data; let clear = 0, tot = 0;
      for (let i = 3; i < data.length; i += 4 * 40) { tot++; if (data[i] === 0) clear++; }
      if (clear / tot > 0.45 && !box.classList.contains("cleared")) {
        box.classList.add("cleared");
        if (++cleared === d.cards.length) setTimeout(() => complete(d.day), 600);
      }
    };
    cv.addEventListener("pointerdown", (e) => { down = true; cv.setPointerCapture(e.pointerId); rub(e); });
    cv.addEventListener("pointermove", rub);
    cv.addEventListener("pointerup", () => { down = false; check(); });
    cv.addEventListener("pointercancel", () => (down = false));
  });
};

/* Dec 20: spin the wheel, 5 Telugu questions */
GAMES.qa = (stage, d, done) => {
  const N = d.qa.length, seg = 360 / N;
  const cols = ["#f4b6c2", "#fbe3e6", "#f9d4c2", "#cfe8dc", "#fff0dc"];
  const grad = d.qa.map((_, i) => `${cols[i % cols.length]} ${i * seg}deg ${(i + 1) * seg}deg`).join(",");
  stage.innerHTML = `
    ${tx("{{" + d.startQuote + "}}")}
    <div class="wheel-wrap">
      <div class="pointer">▼</div>
      <div class="wheel" id="wheel" style="background:conic-gradient(${grad})">
        ${d.qa.map((_, i) => `<span class="wnum" style="transform:rotate(${i * seg + seg / 2}deg)">${i + 1}</span>`).join("")}
        <div class="hub">❓</div>
      </div>
    </div>
    <p class="center mt"><button class="btn" id="spin">${done ? "Read again" : "Spin 🎡"}</button> <span id="left" class="qa-left"></span></p>
    <div class="chat" id="chat"></div>`;
  const chat = $("#chat", stage), wheel = $("#wheel", stage), btn = $("#spin", stage), left = $("#left", stage);
  let asked = [], rot = 0, busy = false;
  const show = (i, instant) => {
    chat.insertAdjacentHTML("beforeend", `<div class="qa-q">${tx("{{" + d.qa[i].q + "}}")}</div>`);
    chat.lastElementChild.querySelector(".meta").textContent = "— you";
    const ans = () => {
      chat.insertAdjacentHTML("beforeend", `<div class="qa-a">${tx("{{me:" + d.qa[i].a + "}}")}</div>`);
      chat.lastElementChild.scrollIntoView({ behavior: "smooth", block: "nearest" });
    };
    if (instant) return ans();
    chat.insertAdjacentHTML("beforeend", `<div class="typing" id="typing"><span></span><span></span><span></span></div>`);
    chat.lastElementChild.scrollIntoView({ behavior: "smooth", block: "nearest" });
    setTimeout(() => { $("#typing", stage)?.remove(); ans(); }, 1400);
  };
  const upd = () => (left.textContent = asked.length < N ? `${N - asked.length} left` : "");
  if (done) { d.qa.forEach((_, i) => show(i, true)); btn.remove(); return; }
  upd();
  btn.onclick = () => {
    if (busy || asked.length >= N) return;
    busy = true; btn.disabled = true;
    const remaining = d.qa.map((_, i) => i).filter((i) => !asked.includes(i));
    const pick = remaining[Math.floor(Math.random() * remaining.length)];
    // land the pointer (top) on segment `pick`
    const target = 360 - (pick * seg + seg / 2);
    rot += 1440 + ((target - (rot % 360)) + 360) % 360;
    wheel.style.transform = `rotate(${rot}deg)`;
    setTimeout(() => {
      asked.push(pick); show(pick); upd(); busy = false;
      if (asked.length < N) { btn.disabled = false; btn.textContent = "Spin again 🎡"; }
      else { btn.remove(); setTimeout(() => complete(d.day), 2600); }
    }, 3200);
  };
};

/* Dec 21: mirror */
GAMES.mirror = (stage, d, done) => {
  stage.innerHTML = `<div class="mirror ${done ? "clear" : ""}" id="mir">
    ${d.labels.map(([a, b], i) => `<button class="label ${done ? "flipped" : ""}" style="--rot:${(i % 2 ? 1 : -1) * (2 + i)}deg" data-b="${esc(b)}">${done ? esc(b) : esc(a)}</button>`).join("")}
    <div class="truth"><img src="${PHOTOS.mirror}" alt="" onerror="this.remove()"><span>${tx(d.mirrorTruth)}</span></div></div>
    <p class="center mt" style="color:var(--muted);font-size:.9rem">Tap every label on the mirror</p>`;
  if (done) return;
  let n = 0;
  stage.querySelectorAll(".label").forEach((l) => l.onclick = () => {
    if (l.classList.contains("flipped")) return;
    l.classList.add("flipped"); l.textContent = l.dataset.b;
    if (++n === d.labels.length) setTimeout(() => { $("#mir", stage).classList.add("clear"); setTimeout(() => complete(d.day), 1600); }, 900);
  });
};

/* Dec 22: Overthinking Pop */
GAMES.pop = (stage, d, done) => {
  const TIME = 30;
  stage.innerHTML = `
    <div class="hud"><span>🫧 Popped: <b id="pp">0</b></span><span>⏱ <b id="pt">${TIME}</b>s</span><span>🧠 <b id="pm">0</b>%</span></div>
    <div class="meter"><div class="meter-fill" id="mf"></div></div>
    <div class="pop-arena" id="pa"><div class="overlay" id="pov">
      <div style="font-size:2.4rem">🧠</div>
      <p><b>${done ? "Play again?" : "Your head, right now."}</b></p>
      <p style="font-size:.9rem">Pop the overthinking before it fills up.</p>
      <button class="btn" id="pgo">${done ? "Again" : "Start"}</button></div></div>
    <p class="center mt"><button class="btn ghost" id="lagaam" disabled>🪢 Lagaam (use once)</button></p>`;
  const A = $("#pa", stage); let popped = 0, meter = 0, t = TIME, slow = 1, timers = [];
  const setMeter = (v) => { meter = Math.max(0, Math.min(100, v)); $("#pm", stage).textContent = meter; $("#mf", stage).style.width = meter + "%"; };
  const spawn = () => {
    const [q, a] = d.bubbles[Math.floor(Math.random() * d.bubbles.length)];
    const b = document.createElement("button"); b.className = "thought"; b.textContent = q;
    b.style.left = 4 + Math.random() * 56 + "%";
    const dur = (5200 + Math.random() * 1800) * slow;
    b.style.animationDuration = dur + "ms";
    b.onpointerdown = (e) => {
      e.preventDefault(); if (b.classList.contains("popped")) return;
      b.classList.add("popped"); b.textContent = a; popped++; $("#pp", stage).textContent = popped;
      setMeter(meter - 4); setTimeout(() => b.remove(), 1100);
    };
    b.addEventListener("animationend", () => { if (!b.classList.contains("popped")) { setMeter(meter + 12); b.remove(); } });
    A.appendChild(b);
  };
  const end = () => {
    timers.forEach(clearInterval); A.querySelectorAll(".thought").forEach((x) => x.remove());
    $("#lagaam", stage).disabled = true;
    setMeter(0);
    const ov = document.createElement("div"); ov.className = "overlay";
    ov.innerHTML = `<div style="font-size:2.6rem">😌</div><p><b>${popped} thoughts popped.</b></p><p>Overthink level: <b>Chill</b>.</p>
      <p style="font-size:.9rem">${tx("[[Migathavi nenu chusukuntanu.|I'll handle the rest.]]")}</p>`;
    A.appendChild(ov); complete(d.day);
  };
  $("#pgo", stage).onclick = () => {
    $("#pov", stage).remove(); popped = 0; t = TIME; slow = 1; setMeter(20);
    $("#pp", stage).textContent = 0; $("#lagaam", stage).disabled = false;
    spawn();
    timers.push(setInterval(spawn, 850));
    timers.push(setInterval(() => { t--; $("#pt", stage).textContent = t; if (t <= 0) end(); }, 1000));
  };
  $("#lagaam", stage).onclick = (e) => {
    e.currentTarget.disabled = true; slow = 2.2;
    A.querySelectorAll(".thought:not(.popped)").forEach((b) => b.style.animationPlayState = "paused");
    toast(tx("[[Lagaam naa chetilo. Nemmadiga.|Reins in my hands. Slowly now.]]") + " 🪢");
    setTimeout(() => { slow = 1; A.querySelectorAll(".thought").forEach((b) => b.style.animationPlayState = "running"); }, 4000);
  };
  GAMES._cleanup = () => timers.forEach(clearInterval);
};

/* Dec 23: plan a Pune Saturday */
GAMES.saturday = (stage, d, done) => {
  const pick = Object.assign({}, state.plan || {});
  const ticket = () => `
    <div class="ticket"><div class="main">
      <h3>🎟️ One Saturday in Pune</h3><small>Issued by: Secret Santa · Valid: forever</small>
      <ul>${d.plan.map((p) => `<li><b>${p.slot}:</b> ${esc(pick[p.slot] || "")}</li>`).join("")}</ul>
      <p class="mt" style="font-size:.85rem"><b>Valid on:</b> "${esc(d.ticketValid)}"</p>
      ${tx("{{" + d.ticketPunch + "}}")}</div>
      <div class="stub"><big>2</big>ADMIT<br>No expiry</div></div>`;
  stage.innerHTML = d.plan.map((p) => `<div class="slot"><h4>${p.slot}</h4><div class="opts">${p.opts.map((o) =>
      `<button class="opt ${pick[p.slot] === o ? "sel" : ""}" data-s="${p.slot}">${esc(o)}</button>`).join("")}</div></div>`).join("")
    + `<p class="center"><button class="btn" id="issue">Issue my ticket 🎟️</button></p><div id="tk">${done && state.plan ? ticket() : ""}</div>`;
  stage.querySelectorAll(".opt").forEach((b) => b.onclick = () => {
    pick[b.dataset.s] = b.textContent;
    stage.querySelectorAll(`.opt[data-s="${b.dataset.s}"]`).forEach((x) => x.classList.toggle("sel", x === b));
  });
  $("#issue", stage).onclick = () => {
    const missing = d.plan.find((p) => !pick[p.slot]);
    if (missing) { toast(`Pick something for ${missing.slot} too ✨`); return; }
    state.plan = pick; save(); $("#tk", stage).innerHTML = ticket(); complete(d.day);
  };
};

/* Dec 24: swap puzzle */
GAMES.puzzle = async (stage, d, done) => {
  const img = await loadImg(PHOTOS.puzzle);
  let order = done ? [...Array(9).keys()] : shuffle([...Array(9).keys()]);
  while (!done && order.every((v, i) => v === i)) order = shuffle(order);
  let sel = null;
  const draw = () => {
    const solved = order.every((v, i) => v === i);
    stage.innerHTML = `${tx("{{" + d.puzzleQuote + "}}")}<div class="puzzle ${solved ? "solved" : ""}">${order.map((v, i) => {
      const pos = `${(v % 3) * 50}% ${Math.floor(v / 3) * 50}%`;
      const bg = img ? `background-image:url('${img}');background-position:${pos}` : `background:hsl(${340 + v * 4},70%,${92 - v * 3}%)`;
      return `<button class="tile ${sel === i ? "sel" : ""}" data-i="${i}" style="${bg}">${v + 1}</button>`; }).join("")}</div>
      <ul class="timeline" id="tl">${d.timeline.map((t) => `<li>${tx(t)}</li>`).join("")}</ul>`;
    if (solved) {
      stage.querySelectorAll("#tl li").forEach((li, i) => setTimeout(() => li.classList.add("in"), done ? 0 : 500 + i * 900));
      if (!done) { done = true; setTimeout(() => complete(d.day), 500 + d.timeline.length * 900); }
      return;
    }
    stage.querySelectorAll(".tile").forEach((t) => t.onclick = () => {
      const i = +t.dataset.i;
      if (sel === null) sel = i;
      else { [order[sel], order[i]] = [order[i], order[sel]]; sel = null; }
      draw();
    });
  };
  draw();
};

/* Dec 25: reveal */
GAMES.reveal = async (stage, d, done) => {
  const sp = await loadImg(PHOTOS.santa);
  const answers = DAYS.filter((x) => x.question && (state.answers[x.day] || "").trim())
    .map((x) => `<div class="a"><small>Dec ${x.day} · ${esc(x.question)}${state.sent[x.day] ? " · 💌 sent to Santa" : " · 🔒 kept for you"}</small>${esc(state.answers[x.day])}</div>`).join("");
  const wa = CONFIG.whatsapp ? `<p class="center mt"><a class="btn" href="https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent("Deal 🤜 — Merry Christmas, Santa!")}" target="_blank" rel="noopener">Reply to Santa on WhatsApp</a></p>` : "";
  const body = `
    <p class="center" style="font-family:Caveat,cursive;font-size:1.4rem">Your Secret Santa is…</p>
    <div class="santa-photo">${sp ? `<img src="${sp}" alt="">` : "🎅"}</div>
    <div class="reveal-name">${esc(CONFIG.santaName)} ${CONFIG.santaEmoji}</div>
    <div class="center-bubble">${tx("{{" + d.nameQuote + "}}")}</div>
    <div class="day-letter" style="background:#fff;border-radius:16px;padding:18px 18px 6px">${tx(d.reveal)}</div>
    <div class="badges"><h3>${tx(d.badgesTitle)}</h3>
      <figure class="badge-photo"><img src="${d.badgesPhoto}" alt="Badges" loading="lazy"></figure>
      <div class="day-letter">${tx(d.badgesCaption)}</div></div>
    <div class="answers"><div class="mt day-letter">${tx(d.answersIntro)}</div>${answers ? `<div class="mt">${answers}</div>` : `<p class="mt" style="color:var(--muted)">(You left these blank. Bring the answers anyway 😉)</p>`}</div>
    <div class="empty-polaroid"><div class="ph">📸</div><p>${tx(d.emptyPhoto)}</p></div>
    <div class="center-bubble">${tx("{{" + d.emptyQuote + "}}")}</div><p class="center" style="color:var(--muted);font-size:.9rem">${esc(d.emptyPhotoSub)}</p>
    <div class="pact"><h3>${tx(d.pactTitle)}</h3><ol>${d.pact.map((p) => `<li>${tx(p)}</li>`).join("")}</ol>
      ${tx("{{" + d.pactQuote + "}}")}
      <p class="center mt"><button class="btn" id="deal">${state.sealed ? "Sealed 🤜🤛" : esc(d.pactButton)}</button></p>
      <div id="pactReply">${state.sealed ? tx("{{" + d.pactReply + "}}") : ""}</div>
      <div class="sealed" id="sealedMsg">${state.sealed ? tx(d.sealed) : ""}</div></div>
    ${wa}
    <p class="teaser" style="margin-top:28px">${tx(d.closing)}</p>`;
  const show = () => {
    stage.innerHTML = body;
    $("#deal", stage).onclick = () => {
      state.sealed = true; save(); $("#deal", stage).textContent = "Sealed 🤜🤛";
      $("#pactReply", stage).innerHTML = tx("{{" + d.pactReply + "}}");
      setTimeout(() => { $("#sealedMsg", stage).innerHTML = tx(d.sealed); confetti(160); }, 900);
    };
  };
  if (done) return show();
  stage.innerHTML = `<button class="gift" id="gift" aria-label="Open the gift">🎁</button><p class="center" style="color:var(--muted)">tap tap tap…</p>`;
  let taps = 0;
  $("#gift", stage).onclick = (e) => {
    taps++; e.currentTarget.style.transform = `scale(${1 + taps * 0.12}) rotate(${taps % 2 ? 8 : -8}deg)`;
    if (taps >= 3) { show(); complete(25); }
  };
};

/* Bonus (14 March): tarot card flip */
GAMES.star = (stage, d, done) => {
  stage.innerHTML = `<div class="tarot ${done ? "flipped" : ""}" id="tarot" role="button" tabindex="0" aria-label="Flip the card">
      <div class="tarot-inner">
        <div class="tarot-back"><span>✦</span><b>XVII</b><small>tap to draw</small></div>
        <div class="tarot-front"><img src="${d.photo}" alt="The Star"></div>
      </div></div>`;
  if (done) return;
  const t = $("#tarot", stage);
  const flip = () => { if (t.classList.contains("flipped")) return; t.classList.add("flipped"); setTimeout(() => complete(d.day), 1400); };
  t.onclick = flip; t.onkeydown = (e) => { if (e.key === "Enter" || e.key === " ") flip(); };
};

/* ================= snow ================= */
(function snow() {
  const c = $("#snow"), x = c.getContext("2d"); let W, H, flakes;
  const size = () => {
    W = c.width = innerWidth; H = c.height = innerHeight;
    flakes = Array.from({ length: Math.min(70, Math.floor(W / 14)) }, () => ({ x: Math.random() * W, y: Math.random() * H, r: 1 + Math.random() * 3, s: 0.3 + Math.random() * 0.8, d: Math.random() * 6 }));
  };
  size(); addEventListener("resize", size);
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  (function loop(t) {
    x.clearRect(0, 0, W, H);
    for (const f of flakes) {
      f.y += f.s; f.x += Math.sin(t / 1500 + f.d) * 0.4;
      if (f.y > H) { f.y = -5; f.x = Math.random() * W; }
      x.beginPath(); x.arc(f.x, f.y, f.r, 0, 7); x.fillStyle = f.r > 2.5 ? "rgba(244,182,194,.8)" : "rgba(255,255,255,.95)"; x.fill();
    }
    requestAnimationFrame(loop);
  })(0);
})();

/* ================= confetti ================= */
function confetti(n = 100) {
  const c = $("#confetti"), x = c.getContext("2d");
  c.width = innerWidth; c.height = innerHeight;
  const cols = ["#f4b6c2", "#e07a93", "#e9b872", "#cfe8dc", "#fff"];
  const ps = Array.from({ length: n }, () => ({ x: innerWidth / 2, y: innerHeight * 0.35, vx: (Math.random() - 0.5) * 14, vy: -Math.random() * 14 - 4, r: 4 + Math.random() * 5, c: cols[Math.floor(Math.random() * cols.length)], a: Math.random() * 6, heart: Math.random() < 0.25 }));
  let f = 0;
  (function loop() {
    x.clearRect(0, 0, c.width, c.height);
    for (const p of ps) {
      p.vy += 0.35; p.x += p.vx; p.y += p.vy; p.vx *= 0.99; p.a += 0.1;
      x.save(); x.translate(p.x, p.y); x.rotate(p.a); x.fillStyle = p.c;
      if (p.heart) { x.font = `${p.r * 3}px serif`; x.fillText("💗", 0, 0); } else x.fillRect(-p.r / 2, -p.r / 2, p.r, p.r * 1.6);
      x.restore();
    }
    if (++f < 180) requestAnimationFrame(loop); else x.clearRect(0, 0, c.width, c.height);
  })();
}

/* ================= soft music box (generated, no file) ================= */
const Music = (() => {
  let ctx, master, playing = false, timer, step = 0;
  // original gentle melody (C major pentatonic), 16 steps; 0 = rest
  const N = (m) => 440 * Math.pow(2, (m - 69) / 12);
  const mel = [76, 79, 81, 79, 76, 74, 72, 0, 74, 76, 79, 84, 81, 79, 76, 0, 72, 74, 76, 79, 76, 74, 72, 0, 69, 72, 74, 76, 74, 72, 0, 0];
  const bass = [48, 45, 41, 43];
  const note = (freq, t, dur, vol, type = "sine") => {
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = type; o.frequency.value = freq;
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(master); o.start(t); o.stop(t + dur + 0.05);
  };
  const tick = () => {
    const t = ctx.currentTime + 0.05, m = mel[step % mel.length];
    if (m) { note(N(m), t, 1.8, 0.12); note(N(m + 12), t, 0.9, 0.03, "triangle"); }
    if (step % 8 === 0) note(N(bass[(step / 8) % 4]), t, 3.2, 0.07);
    step++;
  };
  return {
    toggle() {
      if (!ctx) {
        ctx = new (window.AudioContext || window.webkitAudioContext)();
        master = ctx.createGain(); master.gain.value = 0.8;
        const dl = ctx.createDelay(), fb = ctx.createGain(), wet = ctx.createGain();
        dl.delayTime.value = 0.33; fb.gain.value = 0.35; wet.gain.value = 0.35;
        master.connect(ctx.destination); master.connect(dl); dl.connect(fb); fb.connect(dl); dl.connect(wet); wet.connect(ctx.destination);
      }
      if (ctx.state === "suspended") ctx.resume();
      playing = !playing;
      if (playing) { tick(); timer = setInterval(tick, 420); } else clearInterval(timer);
      return playing;
    },
  };
})();
$("#musicBtn").onclick = (e) => {
  const on = Music.toggle(); const b = e.currentTarget;
  b.classList.toggle("on", on); b.querySelector("span").textContent = on ? "playing" : "music";
};

renderHome();
if (PREVIEW) toast(params.get("date") ? `Preview as of ${params.get("date")}` : "Preview mode: every door is unlocked 🔓", 3500);
