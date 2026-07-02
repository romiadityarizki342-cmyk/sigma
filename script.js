const birthday = new Date("2026-07-24T00:00:00");

const message = `
Happy Birthday princess ❤️

Di hari spesial ini,
aku cuma mau kamu tau...

Kamu berarti banget.

Terima kasih sudah bertahan,
terima kasih sudah ada,
terima kasih sudah jadi kamu.

akuuu sayanggg kamuuuuu. ❤️
`;

// ================= SAFE SELECTOR =================
const $ = (id) => document.getElementById(id);

// ================= ELEMENTS =================
const loading = $("loading");
const intro = $("intro");
const music = $("music");
const startBtn = $("startBtn");
const typing = $("typing");
const introVideo = $("introVideo");

// ================= GLOBAL STATE =================
let typingIndex = 0;
let started = false;

// ================= LOADING (CINEMATIC FADE) =================
window.addEventListener("load", () => {
  setTimeout(() => {
    if (!loading) return;
    loading.style.transition = "1s ease";
    loading.style.opacity = "0";

    setTimeout(() => loading.remove(), 1000);
  }, 1500);
});

// backup anti stuck
setTimeout(() => loading?.remove(), 4000);

// ================= START EXPERIENCE =================
startBtn?.addEventListener("click", async () => {
  if (started) return;
  started = true;

  // intro fade out
  if (intro) {
    intro.style.transition = "1s ease";
    intro.style.opacity = "0";
    setTimeout(() => intro.remove(), 1000);
  }

  // reveal sections
  document.querySelectorAll(".hidden").forEach(el => {
    el.classList.remove("hidden");
  });

  // music (safe autoplay)
  if (music) {
    try {
      music.volume = 0;
      await music.play();

      // fade in music
      let v = 0;
      const fade = setInterval(() => {
        v += 0.03;
        music.volume = Math.min(v, 1);
        if (v >= 1) clearInterval(fade);
      }, 120);
    } catch (e) {}
  }

  startTyping();
});

// ================= TYPEWRITER (CINEMATIC SLOW START) =================
function startTyping() {
  if (!typing) return;
  typing.innerHTML = "";
  typingIndex = 0;
  typeLoop();
}

function typeLoop() {
  if (typingIndex >= message.length) return;

  typing.innerHTML += message[typingIndex];
  typingIndex++;

  const speed = typingIndex < 20 ? 40 : 25; // awal lebih slow
  setTimeout(typeLoop, speed);
}

// ================= COUNTDOWN =================
function updateCountdown() {
  const now = Date.now();
  const diff = birthday - now;

  if (diff <= 0) return;

  const set = (id, val) => {
    const el = $(id);
    if (el) el.innerText = val;
  };

  set("days", Math.floor(diff / 86400000));
  set("hours", Math.floor((diff / 3600000) % 24));
  set("minutes", Math.floor((diff / 60000) % 60));
  set("seconds", Math.floor((diff / 1000) % 60));
}

setInterval(updateCountdown, 1000);

// ================= HEART SYSTEM (OPTIMIZED) =================
function spawnHeart() {
  const container = $("hearts");
  if (!container) return;

  const el = document.createElement("div");
  el.className = "heart";
  el.innerText = "💖";

  el.style.left = Math.random() * 100 + "vw";
  el.style.fontSize = 16 + Math.random() * 22 + "px";
  el.style.animationDuration = 4 + Math.random() * 3 + "s";

  container.appendChild(el);
  setTimeout(() => el.remove(), 8000);
}

setInterval(spawnHeart, 450);

// ================= PETALS =================
function spawnPetal() {
  const container = $("petals");
  if (!container) return;

  const el = document.createElement("div");
  el.className = "petal";
  el.innerText = "🌸";

  el.style.left = Math.random() * 100 + "vw";
  el.style.fontSize = 14 + Math.random() * 18 + "px";

  container.appendChild(el);
  setTimeout(() => el.remove(), 9000);
}

setInterval(spawnPetal, 700);

// ================= SLIDER (SINGLE SYSTEM ONLY) =================
const slider = document.querySelector(".slider");

setInterval(() => {
  if (!slider) return;

  slider.scrollBy({ left: 240, behavior: "smooth" });

  if (slider.scrollLeft + slider.clientWidth >= slider.scrollWidth - 5) {
    slider.scrollTo({ left: 0, behavior: "smooth" });
  }
}, 3000);

// ================= FIREWORKS (CANVAS LIGHTWEIGHT) =================
const canvas = $("fireworks");
const ctx = canvas?.getContext("2d");

if (canvas && ctx) {
  canvas.width = innerWidth;
  canvas.height = innerHeight;

  let particles = [];

  function createFirework() {
    for (let i = 0; i < 25; i++) {
      particles.push({
        x: innerWidth / 2,
        y: innerHeight / 2,
        vx: (Math.random() - 0.5) * 6,
        vy: (Math.random() - 0.5) * 6,
        life: 80
      });
    }
  }

  function animate() {
    ctx.fillStyle = "rgba(0,0,0,0.15)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    particles.forEach((p, i) => {
      p.x += p.vx;
      p.y += p.vy;
      p.life--;

      ctx.fillStyle = "hotpink";
      ctx.fillRect(p.x, p.y, 3, 3);

      if (p.life <= 0) particles.splice(i, 1);
    });

    requestAnimationFrame(animate);
  }

  animate();

  setInterval(createFirework, 2500);
}

// ================= LOVE BUTTON =================
$("loveBtn")?.addEventListener("click", () => {
  for (let i = 0; i < 40; i++) {
    const el = document.createElement("div");
    el.innerText = "❤️";

    el.style.position = "fixed";
    el.style.left = Math.random() * 100 + "vw";
    el.style.top = Math.random() * 100 + "vh";
    el.style.fontSize = 20 + Math.random() * 35 + "px";
    el.style.transition = "2s";
    el.style.zIndex = "9999";

    document.body.appendChild(el);

    setTimeout(() => {
      el.style.transform = "translateY(-250px)";
      el.style.opacity = "0";
    }, 100);

    setTimeout(() => el.remove(), 2500);
  }

  alert("❤️ I Love You Forever ❤️");
});

// ================= MUSIC UNLOCK =================
document.addEventListener("click", () => {
  music?.play().catch(() => {});
}, { once: true });

// ================= INTRO VIDEO =================
introVideo?.addEventListener("ended", () => {
  startBtn.style.display = "inline-block";
});

console.log("🌟 ULTIMATE BIRTHDAY WEBSITE LOADED ❤️");