/* ============================================================
   A LITTLE PLACE CALLED YOU ♡  —  easy-edit settings
   ============================================================ */

// 🎵 Your music file (put it at assets/background.mp3)
const MUSIC_SRC = "assets/background.mp3";
const MUSIC_VOLUME = 0.45; // 0 to 1

// 💌 Section 5: the little cards. Edit text freely.
const CARDS = [
  { title: "Your smile", text: "Something so simple, yet something I could never get tired of.", emoji: "🌸" },
  { title: "When you hold my hand", text: "Those little moments mean more than you know.", emoji: "🎀" },
  { title: "When you guide me through a crowded place", text: "There's something so comforting about knowing you're right there.", emoji: "🌷" },
  { title: "When you call me beta", text: "My favourite kind of reassurance. I don't think you understand how safe those two words make me feel.", emoji: "🧸" },
  { title: "Your maturity", text: "The reason I feel I can trust you and feel comfortable around you.", emoji: "🌼" },
  { title: "Our ordinary moments", text: "The little moments that might seem ordinary to you, but are memories I'll cherish forever.", emoji: "🎀" }
];

// 🗒️ Section 7: sticky notes
const NOTES = [
  "Your smile.", "The way you look at me.", "The little things you do without being asked.",
  "The way you hold my hand.", "The way you guide me.", "The way you make me feel reassured.",
  "The way your presence makes everything feel lighter."
];

// 📸 Section 6: YOUR PHOTOS & VIDEOS
// To add more: copy one line, change the file path and caption. That's it!
//   photo: { type:"photo", src:"assets/photos/yourfile.jpg", caption:"Your caption" }
//   video: { type:"video", src:"assets/videos/yourfile.mp4", poster:"assets/videos/yourfile.jpg", caption:"Your caption" }
// (poster is optional — a small .jpg thumbnail for the video)
const MEDIA = [
  { type: "photo", src: "assets/photos/photo1.jpg", caption: "Us, just being us ♡" },
  { type: "video", src: "assets/videos/video1.mp4", poster: "assets/videos/video1.jpg", caption: "A little moment I replay ♡" },
  { type: "photo", src: "assets/photos/photo2.jpg", caption: "Even far away, you're my comfort" },
  { type: "video", src: "assets/videos/video2.mp4", poster: "assets/videos/video2.jpg", caption: "Ordinary, yet my favourite" },
  { type: "video", src: "assets/videos/video3.mp4", poster: "assets/videos/video3.jpg", caption: "Safe place, unexpected home" },
  { type: "video", src: "assets/videos/video4.mp4", poster: "assets/videos/video4.jpg", caption: "Just you. Just us." }
];

// 🌅 Section 8 background (leave "" for a soft gradient, or e.g. "assets/photos/photo1.jpg")
const FOREVER_BG = "assets/photos/photo1.jpg";

/* ============================================================
   Code below — you don't need to edit
   ============================================================ */
const $ = (s, r = document) => r.querySelector(s);
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- floating hearts, sparkles, butterflies ---------- */
const fx = $("#fx");
const BITS = ["♥", "♡", "✦", "✧", "🌸", "♥", "♡"];
const COLORS = ["#f7a8c0", "#ffc2d4", "#e6dcf7", "#f3c9a8", "#ef7a9b"];
function floater() {
  if (document.hidden || reduce) return;
  const e = document.createElement("span");
  e.className = "float";
  e.textContent = BITS[Math.random() * BITS.length | 0];
  e.style.left = Math.random() * 100 + "vw";
  e.style.fontSize = 12 + Math.random() * 22 + "px";
  e.style.color = COLORS[Math.random() * COLORS.length | 0];
  e.style.animationDuration = 8 + Math.random() * 8 + "s";
  e.style.setProperty("--dx", (Math.random() * 120 - 60) + "px");
  e.style.setProperty("--rot", (Math.random() * 60 - 30) + "deg");
  fx.appendChild(e);
  setTimeout(() => e.remove(), 17000);
}
function butterfly() {
  if (document.hidden || reduce) return;
  const b = document.createElement("span");
  b.className = "butterfly";
  b.textContent = "🦋";
  b.style.top = 15 + Math.random() * 60 + "vh";
  b.style.animationDuration = 14 + Math.random() * 8 + "s";
  fx.appendChild(b);
  setTimeout(() => b.remove(), 23000);
}
setInterval(floater, 750);
setInterval(butterfly, 16000);
for (let i = 0; i < 8; i++) setTimeout(floater, i * 150);

function heartBurst(x, y, n = 22) {
  const layer = $("#burstLayer");
  for (let i = 0; i < n; i++) {
    const h = document.createElement("span");
    h.className = "burst";
    h.textContent = ["♥", "♡", "✦", "🌸"][i % 4];
    h.style.left = x + "px"; h.style.top = y + "px";
    h.style.color = COLORS[i % COLORS.length];
    const a = Math.random() * Math.PI * 2, d = 60 + Math.random() * 160;
    h.style.setProperty("--x", Math.cos(a) * d + "px");
    h.style.setProperty("--y", Math.sin(a) * d + "px");
    h.style.setProperty("--r", (Math.random() * 80 - 40) + "deg");
    layer.appendChild(h);
    setTimeout(() => h.remove(), 1500);
  }
}

/* ---------- music (one Audio object for the whole site) ---------- */
const music = new Audio();
music.src = MUSIC_SRC;
music.loop = true;
music.volume = MUSIC_VOLUME;
music.preload = "auto";
let musicWanted = false;     // user wants music on
let musicOk = true;
const viz = $("#viz"), ppBtn = $("#playPause"), muteBtn = $("#muteBtn");
music.addEventListener("error", () => { musicOk = false; $("#player").classList.add("hidden"); });
function syncPlayer() {
  const playing = !music.paused;
  viz.classList.toggle("on", playing);
  ppBtn.textContent = playing ? "❚❚" : "▶";
  muteBtn.textContent = music.muted ? "🔇" : "🔊";
}
function startMusic() { musicWanted = true; if (musicOk) music.play().catch(() => {}); }
ppBtn.onclick = () => {
  if (music.paused) { musicWanted = true; music.play().catch(() => {}); }
  else { musicWanted = false; music.pause(); }
};
muteBtn.onclick = () => { music.muted = !music.muted; syncPlayer(); };
music.addEventListener("play", syncPlayer);
music.addEventListener("pause", syncPlayer);

/* ---------- opening ---------- */
let opened = false;
function openSurprise() {
  if (opened) return; opened = true;
  $("#openBtn").classList.add("open");
  startMusic();                       // direct result of a click → allowed on mobile
  const r = $("#openBtn").getBoundingClientRect();
  heartBurst(r.left + r.width / 2, r.top + r.height / 2, 26);
  for (let i = 0; i < 18; i++) setTimeout(floater, i * 90);
  setTimeout(() => {
    $("#main").classList.remove("hidden");
    if (musicOk) $("#player").classList.remove("hidden");
    $("#intro").classList.add("gone");
    document.body.classList.remove("locked");
    window.scrollTo(0, 0);
    setTimeout(() => $("#intro").classList.add("hidden"), 1300);
  }, 1500);
}
$("#openBtn").onclick = $("#openBtn2").onclick = openSurprise;

/* ---------- build cards / notes / gallery ---------- */
const cardsEl = $("#cards");
CARDS.forEach(c => {
  const d = document.createElement("div");
  d.className = "card"; d.tabIndex = 0;
  d.innerHTML = `<div class="card-in">
    <div class="face front"><span class="tag">${c.emoji}</span>${c.title}<span class="tap">tap me ♡</span><span class="corner">♡</span></div>
    <div class="face back">${c.text}<span class="corner">♥</span></div></div>`;
  const flip = e => {
    d.classList.toggle("flip");
    const r = d.getBoundingClientRect(); heartBurst(r.left + r.width / 2, r.top + r.height / 2, 8);
  };
  d.onclick = flip;
  d.onkeydown = e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); flip(); } };
  cardsEl.appendChild(d);
});
NOTES.forEach(t => { const n = document.createElement("div"); n.className = "note"; n.textContent = t; $("#notes").appendChild(n); });

const gal = $("#gallery");
MEDIA.forEach(m => {
  const f = document.createElement("figure");
  f.className = "pol"; f.tabIndex = 0;
  const ph = document.createElement("div"); ph.className = "ph";
  const img = new Image(); img.loading = "lazy"; img.alt = m.caption || "";
  img.src = m.type === "video" ? (m.poster || "") : m.src;
  img.onerror = () => { img.remove(); ph.classList.add("empty"); ph.textContent = "♡"; };
  if (m.type === "video" && !m.poster) { img.remove(); ph.classList.add("empty"); ph.textContent = "♡"; }
  ph.appendChild(img);
  if (m.type === "video") { const p = document.createElement("span"); p.className = "play"; p.textContent = "▶"; ph.appendChild(p); }
  const cap = document.createElement("figcaption"); cap.textContent = m.caption || "";
  f.append(ph, cap);
  f.onclick = () => openLightbox(m);
  f.onkeydown = e => { if (e.key === "Enter") openLightbox(m); };
  gal.appendChild(f);
});

/* ---------- lightbox + video/music handoff ---------- */
const lb = $("#lightbox"), lbBody = $("#lbBody");
let resumeAfter = false;
function openLightbox(m) {
  lbBody.innerHTML = ""; $("#lbCap").textContent = m.caption || "";
  if (m.type === "video") {
    resumeAfter = musicWanted && !music.paused;
    music.pause();                    // no overlapping audio
    const v = document.createElement("video");
    v.src = m.src; if (m.poster) v.poster = m.poster;
    v.controls = true; v.playsInline = true; v.setAttribute("playsinline", ""); v.autoplay = true;
    v.onended = closeLightbox;
    v.onerror = () => { lbBody.innerHTML = '<p style="color:#fff;font-family:var(--script);font-size:26px">This video isn\'t here yet ♡</p>'; };
    lbBody.appendChild(v);
    v.play().catch(() => {});
  } else {
    const i = new Image(); i.src = m.src; i.alt = m.caption || "";
    i.onerror = () => { lbBody.innerHTML = '<p style="color:#fff;font-family:var(--script);font-size:26px">This photo isn\'t here yet ♡</p>'; };
    lbBody.appendChild(i);
  }
  lb.classList.remove("hidden");
}
function closeLightbox() {
  const v = $("video", lbBody); if (v) { v.pause(); v.removeAttribute("src"); v.load(); }
  lbBody.innerHTML = ""; lb.classList.add("hidden");
  if (resumeAfter) { music.play().catch(() => {}); resumeAfter = false; }
}
$("#lbClose").onclick = closeLightbox;
lb.addEventListener("click", e => { if (e.target === lb) closeLightbox(); });
document.addEventListener("keydown", e => { if (e.key === "Escape" && !lb.classList.contains("hidden")) closeLightbox(); });

/* ---------- typewriter letter ---------- */
const letter = $("#typeLetter");
const paras = [...letter.querySelectorAll("p")];
const full = paras.map(p => p.textContent);
let typed = false;
function resetLetter() { typed = false; paras.forEach(p => p.textContent = ""); $("#endHeart").classList.remove("show"); }
async function typeLetter() {
  if (typed) return; typed = true;
  const token = ++typeToken;
  for (let i = 0; i < paras.length; i++) {
    const p = paras[i]; p.classList.add("cursor");
    for (let c = 0; c < full[i].length; c++) {
      if (token !== typeToken) return;
      p.textContent = full[i].slice(0, c + 1);
      await new Promise(r => setTimeout(r, reduce ? 0 : 28));
    }
    p.classList.remove("cursor");
    await new Promise(r => setTimeout(r, reduce ? 0 : 350));
  }
  $("#endHeart").classList.add("show");
}
let typeToken = 0;
resetLetter();
new IntersectionObserver((es, o) => { if (es[0].isIntersecting) typeLetter(); }, { threshold: .25 }).observe(letter);

/* ---------- final envelope ---------- */
const env = $("#bigEnv");
env.querySelectorAll(".be-letter p").forEach((p, i) => p.style.setProperty("--i", i));
function toggleEnv() {
  if (env.classList.contains("open")) return;
  env.classList.add("open");
  $("#envHint").textContent = "with all my heart ♡";
  const r = env.getBoundingClientRect(); heartBurst(r.left + r.width / 2, r.top + 100, 30);
  setTimeout(() => env.scrollIntoView({ behavior: "smooth", block: "start" }), 600);
}
env.onclick = toggleEnv;
env.onkeydown = e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); toggleEnv(); } };

/* ---------- hidden heart ---------- */
$("#secretHeart").onclick = e => {
  heartBurst(e.clientX || innerWidth / 2, e.clientY || innerHeight / 2, 40);
  $("#toast").classList.remove("hidden");
};
$("#toastClose").onclick = () => $("#toast").classList.add("hidden");

/* ---------- parallax ---------- */
const fbg = $("#foreverBg");
if (FOREVER_BG) fbg.style.setProperty("--bgimg", `url("${FOREVER_BG}")`);
const fsec = $("#forever");
if (!reduce) addEventListener("scroll", () => {
  const r = fsec.getBoundingClientRect();
  if (r.bottom > 0 && r.top < innerHeight) fbg.style.transform = `translateY(${(r.top) * -0.15}px)`;
}, { passive: true });

/* ---------- read again ---------- */
$("#again").onclick = () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
  setTimeout(() => {
    env.classList.remove("open"); $("#envHint").textContent = "tap the envelope";
    document.querySelectorAll(".card.flip").forEach(c => c.classList.remove("flip"));
    typeToken++; resetLetter();
    opened = false; $("#openBtn").classList.remove("open");
    const intro = $("#intro"); intro.classList.remove("hidden");
    requestAnimationFrame(() => intro.classList.remove("gone"));
    document.body.classList.add("locked");
    $("#main").classList.add("hidden");
  }, 700);
};
