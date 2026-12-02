/**
 * app.js — Logika utama aplikasi
 * - Data cabang olahraga
 * - Validasi form pendaftaran
 * - Render tabel peserta
 * - Dashboard: jumlah peserta per cabang
 */

const REG_KEY = "pom_registrations";
let filterAktif = "Semua"; 

const SPORTS = [
  { id: "futsal",  name: "Futsal",  hari: "Senin",   lokasi: "Lapangan A", kuota: 16 },
  { id: "basket",  name: "Basket",  hari: "Selasa",  lokasi: "GOR Kampus", kuota: 12 },
  { id: "badminton", name: "Badminton", hari: "Rabu", lokasi: "Aula B", kuota: 32 },
  { id: "voli",    name: "Voli",    hari: "Kamis",   lokasi: "Lapangan B", kuota: 16 },
  { id: "renang",  name: "Renang",  hari: "Jumat",   lokasi: "Kolam Kampus", kuota: 20 },
];

function getRegistrations() {
  const raw = localStorage.getItem(REG_KEY);
  if (!raw) return [];
  try { return JSON.parse(raw); } catch { return []; }
}

function saveRegistrations(list) {
  localStorage.setItem(REG_KEY, JSON.stringify(list));
}

/* ===== 1. LOGIKA NAVIGASI ===== */
function setupNavigation() {
  const links = document.querySelectorAll(".nav-list a");
  
  links.forEach(link => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const targetId = link.getAttribute("href").substring(1);
      pindahHalaman(targetId);
    });
  });
}

function pindahHalaman(targetId) {
  const hero = document.querySelector(".hero");
  const navHeader = document.querySelector(".nav-header");
  
  // Sembunyikan semua section di dalam main
  document.querySelectorAll("main > section").forEach(sec => sec.classList.add("hidden"));
  
  if (targetId === "beranda") {
    // KEMBALI KE BERANDA: Munculkan piala, hapus warna solid navbar
    if(hero) hero.classList.remove("hidden");
    if(navHeader) navHeader.classList.remove("solid");
  } else {
    
    // PINDAH HALAMAN: Hilangkan piala, beri warna solid navbar agar menu terbaca
    if(hero) hero.classList.add("hidden");
    if(navHeader) navHeader.classList.add("solid");
    
    // Tampilkan section target
    const targetSection = document.getElementById(targetId);
    if (targetSection) {
      targetSection.classList.remove("hidden");
    }
  }
  window.scrollTo({ top: 0, behavior: "instant" });
}

// Fungsi global untuk memfilter (dipanggil saat kartu diklik)
window.filterBySport = function(cabang) {
  filterAktif = cabang;
  document.getElementById("judulTabel").textContent = `Peserta Cabang ${cabang}`;
  renderTable();
  pindahHalaman("peserta");
};

/* ===== 2. VALIDASI FORM ===== */
function setError(id, msg) {
  const el = document.getElementById(id);
  if (el) el.textContent = msg || "";
}

function validateForm(data) {
  const errors = {};
  if (!data.nama || data.nama.length < 3) errors.nama = "Nama minimal 3 karakter.";
  if (!/^\d{9}$/.test(data.nim)) errors.nim = "NIM harus 9 digit angka.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) errors.email = "Format email tidak valid.";
  if (!/^[0-9+\-\s]{9,15}$/.test(data.telepon)) errors.telepon = "Nomor telepon tidak valid.";
  if (!data.cabang) errors.cabang = "Pilih cabang olahraga.";
  if (!data.kategori) errors.kategori = "Pilih kategori peserta.";
  if (!data.tim || data.tim.length < 3) errors.tim = "Nama tim minimal 3 karakter.";
  if (!data.setuju) errors.setuju = "Anda harus menyetujui ketentuan.";
  return errors;
}

function handleRegistration(event) {
  event.preventDefault();
  const form = event.target;
  
  const data = {
    nama: form.nama.value.trim(),
    nim: form.nim.value.trim(),
    email: form.email.value.trim(),
    telepon: form.telepon.value.trim(),
    cabang: form.cabang.value,
    kategori: form.kategori.value,
    tim: form.tim.value.trim(),
    setuju: form.setuju.checked,
  };

  ["nama","nim","email","telepon","cabang","kategori","tim","setuju"].forEach((k) => setError("err-" + k, ""));
  const feedback = document.getElementById("formFeedback");
  feedback.textContent = "";
  feedback.className = "feedback";

  const errors = validateForm(data);
  if (Object.keys(errors).length > 0) {
    Object.entries(errors).forEach(([k, msg]) => setError("err-" + k, msg));
    feedback.textContent = "Periksa kembali data yang belum valid.";
    feedback.classList.add("error");
    return;
  }

  const list = getRegistrations();
  const duplicate = list.some((r) => r.nim === data.nim && r.cabang === data.cabang);
  if (duplicate) {
    feedback.textContent = "NIM ini sudah terdaftar pada cabang tersebut.";
    feedback.classList.add("error");
    return;
  }

  list.push({ ...data, id: Date.now() });
  saveRegistrations(list);

  feedback.textContent = `Pendaftaran berhasil untuk ${data.nama} di cabang ${data.cabang}.`;
  feedback.classList.add("success");
  form.reset();
  
  window.filterBySport(data.cabang); 
}

/* ===== 3. RENDER TABEL & KARTU ===== */
function renderTable() {
  const list = getRegistrations();
  const tbody = document.getElementById("pesertaBody");
  if (!tbody) return;
  
  const filteredList = filterAktif === "Semua" 
    ? list 
    : list.filter(r => r.cabang === filterAktif);

  if (filteredList.length === 0) {
    tbody.innerHTML = `<tr><td colspan="6" style="text-align:center">Belum ada peserta untuk kategori ini.</td></tr>`;
    return;
  }
  
  tbody.innerHTML = filteredList.map((r, i) => `
      <tr>
        <td>${i + 1}</td>
        <td>${r.nama}</td>
        <td>${r.nim}</td>
        <td>${r.cabang}</td>
        <td>${r.kategori}</td>
        <td>${r.tim}</td>
      </tr>`
    ).join("");
}

function renderSportCards() {
  const grid = document.getElementById("sportCards");
  if (!grid) return;
  
  grid.innerHTML = SPORTS.map(s => `
    <article class="card" onclick="filterBySport('${s.name}')" style="cursor: pointer; transition: transform 0.2s;">
      <span class="badge">${s.hari}</span>
      <h3>${s.name}</h3>
      <p>📍 ${s.lokasi}</p>
      <p>👥 Kuota: ${s.kuota} tim</p>
      <p style="font-size: 0.8rem; color: #f39c12; margin-top: 10px;">Lihat peserta ➔</p>
    </article>`
  ).join("");
}

/* ===== 4. DASHBOARD ===== */
function showDashboard() {
  const session = window.getSession ? window.getSession() : null;
  if (!session) return;

  document.getElementById("welcomeUser").textContent = `Selamat datang, ${session.user.name}!`;

  const list = getRegistrations();
  const counts = {};
  SPORTS.forEach((s) => (counts[s.name] = 0));
  list.forEach((r) => { counts[r.cabang] = (counts[r.cabang] || 0) + 1; });

  document.getElementById("statsGrid").innerHTML = Object.entries(counts)
    .map(([cabang, jumlah]) => `
      <div class="stat-card">
        <div class="number">${jumlah}</div>
        <div>${cabang}</div>
      </div>`).join("");

  document.getElementById("myRegistration").innerHTML = list.length
    ? list.map((r) => `<p><strong>${r.tim}</strong> — ${r.cabang} (${r.kategori}), NIM ${r.nim}</p>`).join("")
    : "<p>Belum ada pendaftaran.</p>";

  pindahHalaman("dashboard");
}

/* ===== 5. INIT ===== */
document.addEventListener("DOMContentLoaded", () => {
  renderSportCards();
  renderTable();
  setupNavigation(); 

  // TOMBOL DAFTAR SEKARANG
  const btnDaftar = document.getElementById("btnDaftarHero");
  if (btnDaftar) {
    btnDaftar.addEventListener("click", (e) => {
      e.preventDefault();
      pindahHalaman("daftar");
    });
  }

  const regForm = document.getElementById("registrationForm");
  if (regForm) regForm.addEventListener("submit", handleRegistration);

  // Tampilan awal: Piala muncul, semua main tersembunyi
  document.querySelector(".hero").classList.remove("hidden");
  document.querySelectorAll("main > section").forEach(sec => sec.classList.add("hidden"));

  if (window.getSession && window.getSession()) {
    window.showDashboard();
  }
});

window.showDashboard = showDashboard;