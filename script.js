/* ========= EDIT YOUR DETAILS HERE ========= */
const CONFIG = {
  name: "Aziel Benjamin C. Castro",
  dateText: "December 19, 2026",
  timeText: "10:00 AM",
  venue: "McDonald's Tunasan, Muntinlupa City",
  dress: "Hawaiian-themed outfit",
  eventStart: "2026-12-19T10:00:00+08:00", // Philippine time (UTC+8)
  mainPhoto: "assets/images/image 1.png",
  gallery: ["assets/images/image 2.png", "assets/images/image 3.png", "assets/images/image 4.png"],
  music: "assets/audio/love.mp3",
  rsvpEndpoint: "https://formspree.io/f/moewjzew", // e.g. a Formspree URL. Empty = RSVP shows "unavailable"
  thankYou: { enabled: false, onlyAfterEvent: true } // set enabled:true after the party
};
/* ========= END OF SETTINGS ========= */

const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const enc = encodeURI, reduce = matchMedia("(prefers-reduced-motion:reduce)").matches;
const target = new Date(CONFIG.eventStart).getTime();
let guest = "";

// Fill details & images
$$("[data-b]").forEach(e => e.textContent = CONFIG[e.dataset.b]);
const imgMap = { main: CONFIG.mainPhoto, g0: CONFIG.gallery[0], g1: CONFIG.gallery[1], g2: CONFIG.gallery[2] };
$$("[data-img]").forEach(i => { i.src = enc(imgMap[i.dataset.img]); i.onerror = () => { i.style.visibility = "hidden"; }; });

// Background stars
const low = (navigator.hardwareConcurrency || 4) <= 2;
for (let i = 0; i < (low ? 20 : 45); i++) {
  const s = document.createElement("i"); s.className = "star";
  s.style.cssText = `left:${Math.random() * 100}%;top:${Math.random() * 100}%;animation-delay:${Math.random() * 3}s`;
  $("#stars").appendChild(s);
}

function toast(m) { const t = $("#toast"); t.textContent = m; t.classList.add("show"); clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove("show"), 4000); }

// ---- Music (ONE audio instance) ----
let audio = null;
function setPlay(on) {}
function getAudio() {
  if (!audio) {
    audio = new Audio(enc(CONFIG.music)); audio.loop = true; audio.preload = "auto";
    audio.addEventListener("playing", () => setPlay(true));
    audio.addEventListener("pause", () => setPlay(false));
    audio.addEventListener("error", () => { setPlay(false); });
  }
  return audio;
}
function startMusic() {
  const p = getAudio().play();
  if (p && p.catch) p.catch(() => retryOnTap());
}
// If the browser blocks music, the next tap anywhere on the screen starts it
let waiting = false;
function retryOnTap() {
  if (waiting) return; waiting = true;
  document.addEventListener("pointerdown", () => { waiting = false; if (getAudio().paused) startMusic(); }, { once: true });
}

// ---- Loader -> envelope ----
const show = el => { el.hidden = false; requestAnimationFrame(() => el.classList.remove("gone")); };
const hide = el => { el.classList.add("gone"); setTimeout(() => el.hidden = true, 800); };
let opened = false; try { opened = sessionStorage.getItem("opened") === "1"; } catch (e) {}
setTimeout(() => { hide($("#loader")); if (opened) { showMain(); retryOnTap(); } else show($("#envScreen")); }, reduce ? 300 : 2800);

// ---- Envelope click: music + animation from the SAME click ----
let busy = false;
$("#env").addEventListener("click", () => {
  if (busy) return; busy = true;
  startMusic();                       // inside the user's click
  $("#env").classList.add("open");
  setTimeout(confetti, 1500);
  try { sessionStorage.setItem("opened", "1"); } catch (e) {}
  setTimeout(() => { hide($("#envScreen")); show($("#greet")); }, 2800);
});

// ---- Guest greeting ----
$("#gc").onclick = () => { guest = $("#gn").value.trim(); goMain(); };
$("#gs").onclick = () => { guest = ""; goMain(); };
function goMain() { hide($("#greet")); showMain(); }
function showMain() {
  $("#main").hidden = false;
  if (guest) { const h = $("#hello"); h.hidden = false; h.textContent = ""; h.append("Hello, ", document.createTextNode(guest), "!"); h.append(document.createElement("br"), "You've got a special invitation!"); }
  const th = CONFIG.thankYou;
  if (th.enabled && (!th.onlyAfterEvent || Date.now() > target)) $("#thanks").hidden = false;
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: .15 });
  $$(".rv").forEach(e => io.observe(e));
  scrollTo(0, 0); onScroll();
}

// ---- Atmosphere (day -> magical night) ----
let tk = false;
function onScroll() { if (tk) return; tk = true; requestAnimationFrame(() => { const m = document.documentElement.scrollHeight - innerHeight; document.documentElement.style.setProperty("--t", m > 0 ? Math.min(1, scrollY / m) : 0); tk = false; }); }
addEventListener("scroll", onScroll, { passive: true });
document.addEventListener("visibilitychange", () => document.body.classList.toggle("paused", document.hidden));

// ---- Countdown ----
function tick() {
  let d = target - Date.now();
  if (d <= 0) { const c = $("#cd"); c.className = "cd done rv in"; c.textContent = "🎉 It's party time! Let's celebrate Aziel's first birthday! 🎉"; clearInterval(tick.i); return; }
  const v = { d: Math.floor(d / 864e5), h: Math.floor(d / 36e5) % 24, m: Math.floor(d / 6e4) % 60, s: Math.floor(d / 1e3) % 60 };
  for (const k in v) { const e = $("#" + k), t = String(v[k]); if (e.textContent !== t) { e.textContent = t; e.classList.remove("tick"); void e.offsetWidth; e.classList.add("tick"); } }
}
tick(); tick.i = setInterval(tick, 1000);

// ---- RSVP (honest: no fake confirmations) ----
$$(".rsvp").forEach(b => b.onclick = async () => {
  $$(".rsvp").forEach(x => x.classList.toggle("sel", x === b));
  const msg = $("#rmsg");
  if (!CONFIG.rsvpEndpoint) { msg.textContent = "RSVP submission is currently unavailable. Please reply to the host directly."; return; }
  msg.textContent = "Sending...";
  try {
    const r = await fetch(CONFIG.rsvpEndpoint, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify({ guest: guest || "Guest", response: b.dataset.a === "yes" ? "Attending" : "Not attending" }) });
    msg.textContent = r.ok ? "Thank you! Your RSVP was sent." : "Sorry, your RSVP could not be sent. Please try again later.";
  } catch (e) { msg.textContent = "Sorry, your RSVP could not be sent. Please check your connection."; }
});

// ---- Outfit cards: tap on mobile ----
$$(".oc").forEach(c => c.addEventListener("click", () => c.classList.toggle("tap")));

// ---- Confetti (short, light) ----
function confetti() {
  if (reduce) return;
  const cv = $("#cf"), x = cv.getContext("2d"); cv.width = innerWidth; cv.height = innerHeight;
  const cols = ["#fff", "#8fd3ff", "#3d9be9", "#ffe38a", "#0b2a5b"];
  const p = Array.from({ length: low ? 50 : 100 }, () => ({ x: cv.width / 2, y: cv.height / 2, vx: (Math.random() - .5) * 14, vy: -Math.random() * 14 - 2, c: cols[Math.random() * 5 | 0], r: Math.random() * 6 }));
  let f = 0;
  (function draw() {
    x.clearRect(0, 0, cv.width, cv.height);
    p.forEach(q => { q.x += q.vx; q.y += q.vy; q.vy += .3; q.r += .2; x.fillStyle = q.c; x.fillRect(q.x, q.y, 7, 4 + Math.sin(q.r) * 3); });
    if (++f < 150) requestAnimationFrame(draw); else x.clearRect(0, 0, cv.width, cv.height);
  })();
}

// ---- Save invitation as image (client-side canvas) ----
$("#save").onclick = () => {
  const cv = document.createElement("canvas");
  if (!cv.getContext || !cv.toBlob) return toast("Image export isn't supported in this browser.");
  const img = new Image();
  img.onload = () => draw(img); img.onerror = () => draw(null);
  img.src = enc(CONFIG.mainPhoto);
  function fit(x, t, w, s, wt) { do { x.font = `${wt} ${s}px Georgia,serif`; s -= 2; } while (x.measureText(t).width > w && s > 14); }
  function draw(im) {
    cv.width = 1080; cv.height = 1500; const x = cv.getContext("2d");
    const g = x.createLinearGradient(0, 0, 0, 1500); g.addColorStop(0, "#bfe7ff"); g.addColorStop(1, "#3d9be9");
    x.fillStyle = g; x.fillRect(0, 0, 1080, 1500);
    x.strokeStyle = "#fff"; x.lineWidth = 8; x.strokeRect(30, 30, 1020, 1440);
    x.textAlign = "center"; x.fillStyle = "#0b2a5b";
    x.font = "bold 70px Georgia,serif"; x.fillText("YOU'RE INVITED!", 540, 140);
    x.save(); x.beginPath(); x.arc(540, 450, 230, 0, 7); x.clip();
    if (im) { const s = Math.max(460 / im.width, 460 / im.height), w = im.width * s, h = im.height * s; x.drawImage(im, 540 - w / 2, 450 - h / 2, w, h); } else { x.fillStyle = "#fff"; x.fillRect(300, 220, 480, 460); }
    x.restore(); x.beginPath(); x.arc(540, 450, 230, 0, 7); x.strokeStyle = "#fff"; x.lineWidth = 12; x.stroke();
    x.fillStyle = "#0b2a5b"; x.font = "italic 36px Georgia,serif"; x.fillText("Join us as we celebrate the first birthday of", 540, 770);
    fit(x, CONFIG.name.toUpperCase(), 900, 66, "bold"); x.fillText(CONFIG.name.toUpperCase(), 540, 860);
    x.fillStyle = "#1c6fd1"; x.font = "bold 52px Georgia,serif"; x.fillText(CONFIG.dateText.toUpperCase(), 540, 990); x.fillText(CONFIG.timeText, 540, 1060);
    x.fillStyle = "#0b2a5b"; fit(x, CONFIG.venue, 900, 42, "normal"); x.fillText(CONFIG.venue, 540, 1160);
    fit(x, "DRESS CODE: " + CONFIG.dress.toUpperCase(), 900, 38, "bold"); x.fillText("DRESS CODE: " + CONFIG.dress.toUpperCase(), 540, 1250);
    x.font = "italic 34px Georgia,serif"; x.fillText("We can't wait to celebrate with you!", 540, 1370);
    try {
      cv.toBlob(b => {
        if (!b) return toast("Couldn't create the image in this browser.");
        const a = document.createElement("a"); a.href = URL.createObjectURL(b); a.download = "aziel-first-birthday-invitation.png";
        document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000);
      }, "image/png");
    } catch (e) { toast("Image export failed. Please open the site through your GitHub Pages link."); }
  }
};
