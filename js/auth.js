/**
 * auth.js — Simulasi autentikasi + animasi archery
 * PERINGATAN: Token dummy, HANYA untuk pembelajaran.
 * Bukan autentikasi aman untuk produksi.
 */

const DEMO_USER = { username: "peserta", password: "olahraga2026", name: "Peserta Demo" };
const SESSION_KEY = "pom_session";

function fakeAuthRequest(username, password) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (username === DEMO_USER.username && password === DEMO_USER.password) {
        resolve({ token: "dummy-token-" + Date.now(), user: { username: DEMO_USER.username, name: DEMO_USER.name } });
      } else {
        reject(new Error("Username atau password salah."));
      }
    }, 1000);
  });
}

function playArcheryAnimation() {
  return new Promise((resolve) => {
    const scene = document.getElementById("archeryScene");
    const text = document.getElementById("archeryText");
    if(!scene) { resolve(); return; } // Jaga-jaga jika elemen tidak ada

    const target = scene.querySelector("circle:first-of-type");

    scene.classList.add("active", "shoot");
    target.classList.add("target-hit");
    text.textContent = "Membidik target...";

    setTimeout(() => (text.textContent = "Panah melesat! 🏹"), 600);
    setTimeout(() => {
      text.textContent = "Tepat sasaran! Login berhasil ✅";
      target.classList.remove("target-hit");
      scene.classList.remove("shoot");
    }, 1700);
    setTimeout(() => {
      scene.classList.remove("active");
      resolve();
    }, 2600);
  });
}

async function handleLogin(event) {
  event.preventDefault();
  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value;
  const feedback = document.getElementById("loginFeedback");

  feedback.textContent = "";
  feedback.className = "feedback";

  if (!username || !password) {
    feedback.textContent = "Username dan password wajib diisi.";
    feedback.classList.add("error");
    return;
  }

  feedback.textContent = "Memproses login...";
  feedback.classList.add("success");

  try {
    const result = await fakeAuthRequest(username, password);
    localStorage.setItem(SESSION_KEY, JSON.stringify({ token: result.token, user: result.user, loginAt: Date.now() }));
    await playArcheryAnimation();
    feedback.textContent = "Login berhasil. Mengalihkan...";
    feedback.classList.add("success");
    if (window.showDashboard) window.showDashboard();
  } catch (err) {
    feedback.textContent = err.message;
    feedback.className = "feedback error";
  }
}

function getSession() {
  const raw = localStorage.getItem(SESSION_KEY);
  if (!raw) return null;
  try { return JSON.parse(raw); } catch { return null; }
}

function logout() {
  localStorage.removeItem(SESSION_KEY);
  location.reload();
}

document.addEventListener("DOMContentLoaded", () => {
  const loginForm = document.getElementById("loginForm");
  if (loginForm) loginForm.addEventListener("submit", handleLogin);
  
  const logoutBtn = document.getElementById("logoutBtn");
  if (logoutBtn) logoutBtn.addEventListener("click", logout);
});

window.getSession = getSession;
