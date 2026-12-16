
/**************************************************
 * LAPOR RT - KELURAHAN PELITA V2
 * DASHBOARD ADMIN DAN RT
 **************************************************/

const DASHBOARD_API_URL = "https://script.google.com/macros/s/AKfycbxgL6TnxtBnSAYVL25814rLpyaH6wlm4FjoswkKdJcqcBxK07UY_s8UTQOkFKSE5396/exec";

const token = sessionStorage.getItem("laporToken");
const username = sessionStorage.getItem("laporUsername");
const role = sessionStorage.getItem("laporRole");
const idRT = sessionStorage.getItem("laporIdRT");

const sidebarMenu = document.getElementById("sidebarMenu");
const statsGrid = document.getElementById("statsGrid");
const dashboardContent = document.getElementById("dashboardContent");

const bulanIndonesia = [
    "Januari", "Februari", "Maret", "April",
    "Mei", "Juni", "Juli", "Agustus",
    "September", "Oktober", "November", "Desember"
];

const sekarang = new Date();
let periodeAktif = "bulan";
let bulanAktif = sekarang.getMonth() + 1;
let tahunAktif = sekarang.getFullYear();
let triwulanAktif = Math.ceil(bulanAktif / 3);
let semesterAktif = bulanAktif <= 6 ? 1 : 2;

/* ==============================================
   PEMERIKSAAN LOGIN
============================================== */

if (!token || !username || !role) {
    window.location.href = "index.html";
}

/* ==============================================
   FUNGSI BANTUAN
============================================== */

function formatAngka(nilai) {
    return Number(nilai || 0).toLocaleString("id-ID");
}

function ambilNilai(objek, daftarNama) {
    for (const nama of daftarNama) {
        if (objek && objek[nama] !== undefined && objek[nama] !== null) {
            return objek[nama];
        }
    }
    return 0;
}

function buatKartu(icon, angka, keterangan) {
    return `
        <div class="stat-card">
            <div class="stat-icon">${icon}</div>
            <h3>${formatAngka(angka)}</h3>
            <p>${keterangan}</p>
        </div>
    `;
}

function tampilkanPesan(pesan) {
    dashboardContent.innerHTML = `
        <div class="info-card">${pesan}</div>
    `;
}

/* ==============================================
   IDENTITAS PENGGUNA
============================================== */

function aturIdentitas() {
    const userName = document.getElementById("userName");
    const userRole = document.getElementById("userRole");
    const welcomeTitle = document.getElementById("welcomeTitle");
    const welcomeDescription = document.getElementById("welcomeDescription");
    const pageTitle = document.getElementById("pageTitle");
    const avatar = document.querySelector(".user-avatar");

    const admin = role.toLowerCase() === "admin";

    const namaTampilan = admin
        ? "Administrator"
        : "Pengurus RT " + username.replace(/^rt/i, "");

    if (userName) userName.textContent = namaTampilan;
    if (userRole) userRole.textContent = admin ? "Administrator" : "Ketua RT";
    if (welcomeTitle) welcomeTitle.textContent = admin
        ? "Dashboard Administrator"
        : "Dashboard " + namaTampilan;

    if (welcomeDescription) welcomeDescription.textContent = admin
        ? "Pantau laporan dan perkembangan seluruh RT Kelurahan Pelita."
        : "Selamat datang di Sistem Informasi Laporan RT Kelurahan Pelita.";

    if (pageTitle) pageTitle.textContent = "Dashboard";
    if (avatar) avatar.textContent = admin ? "A" : username.slice(-2);
}

/* ==============================================
   MENU SIDEBAR
============================================== */

function buatMenu() {
    const admin = role.toLowerCase() === "admin";

    const menu = admin
        ? [
            ["🏠", "Dashboard", "dashboard"],
            ["📊", "Rekap Laporan", "rekap"],
            ["👥", "Data RT", "rt"],
            ["📁", "Dokumentasi", "dokumentasi"]
        ]
        : [
            ["🏠", "Dashboard", "dashboard"],
            ["📝", "Buat Laporan", "laporan"],
            ["📋", "Riwayat Laporan", "riwayat"],
            ["👤", "Profil RT", "profil"]
        ];

    sidebarMenu.innerHTML = menu.map((item, index) => `
        <div class="menu-item ${index === 0 ? "active" : ""}"
             data-menu="${item[2]}">
            <span class="menu-icon">${item[0]}</span>
            <span>${item[1]}</span>
        </div>
    `).join("");

    sidebarMenu.querySelectorAll(".menu-item").forEach(item => {
        item.addEventListener("click", () => {
            sidebarMenu.querySelectorAll(".menu-item")
                .forEach(menu => menu.classList.remove("active"));

            item.classList.add("active");

            if (item.dataset.menu === "dashboard") {
                if (admin) tampilkanDashboardAdmin();
                else tampilkanDashboardRT();
            } else {
                tampilkanPesan(
                    "Menu <b>" +
                    item.textContent.trim() +
                    "</b> akan kita aktifkan pada tahap berikutnya."
                );
            }
        });
    });
}

/* ==============================================
   PANGGIL BACKEND
============================================== */

async function panggilBackend(data) {
    const response = await fetch(DASHBOARD_API_URL, {
        method: "POST",
        headers: {
            "Content-Type": "text/plain;charset=utf-8"
        },
        body: JSON.stringify({
            ...data,
            token: token
        })
    });

    if (!response.ok) {
        throw new Error("Server memberikan respons " + response.status);
    }

    const hasil = await response.json();

    if (!hasil.success) {
        throw new Error(hasil.message || "Permintaan gagal diproses.");
    }

    return hasil.data || hasil.rekap || hasil;
}

/* ==============================================
   DASHBOARD ADMIN
============================================== */

function tampilkanDashboardAdmin() {
    const judul = document.getElementById("sectionTitle");
    const deskripsi = document.getElementById("sectionDescription");

    if (judul) judul.textContent = "Rekapitulasi Laporan RT";
    if (deskripsi) deskripsi.textContent =
        "Pilih periode untuk melihat rekap laporan Kelurahan Pelita.";

    dashboardContent.innerHTML = `
        <div class="info-card">
            <b>Periode Laporan</b>

            <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:12px;">
                <select id="pilihPeriode" style="padding:11px;border:1px solid #ddd;border-radius:7px;">
                    <option value="bulan">Bulanan</option>
                    <option value="triwulan">Triwulan</option>
                    <option value="semester">Semester</option>
                    <option value="tahun">Tahunan</option>
                </select>

                <select id="pilihBulan" style="padding:11px;border:1px solid #ddd;border-radius:7px;">
                    ${bulanIndonesia.map((b, i) =>
                        `<option value="${i + 1}" ${i + 1 === bulanAktif ? "selected" : ""}>${b}</option>`
                    ).join("")}
                </select>

                <select id="pilihBagian" style="padding:11px;border:1px solid #ddd;border-radius:7px;"></select>

                <input id="pilihTahun" type="number"
                    value="${tahunAktif}"
                    min="2020" max="2100"
                    style="width:100px;padding:11px;border:1px solid #ddd;border-radius:7px;">

                <button id="tombolTampilkan"
                    style="background:#142D55;color:white;border:0;padding:11px 18px;border-radius:7px;cursor:pointer;">
                    Tampilkan
                </button>
            </div>
        </div>

        <div id="hasilRekap" style="margin-top:20px;">
            <div class="info-card">Memuat rekap laporan...</div>
        </div>
    `;

    const pilihPeriode = document.getElementById("pilihPeriode");
    const pilihBulan = document.getElementById("pilihBulan");
    const pilihBagian = document.getElementById("pilihBagian");

    function aturPilihanPeriode() {
        periodeAktif = pilihPeriode.value;

        pilihBulan.style.display =
            periodeAktif === "bulan" ? "block" : "none";

        pilihBagian.style.display =
            ["triwulan", "semester"].includes(periodeAktif)
                ? "block" : "none";

        if (periodeAktif === "triwulan") {
            pilihBagian.innerHTML = `
                <option value="1">Triwulan I (Jan–Mar)</option>
                <option value="2">Triwulan II (Apr–Jun)</option>
                <option value="3">Triwulan III (Jul–Sep)</option>
                <option value="4">Triwulan IV (Okt–Des)</option>
            `;
            pilihBagian.value = triwulanAktif;
        }

        if (periodeAktif === "semester") {
            pilihBagian.innerHTML = `
                <option value="1">Semester I (Jan–Jun)</option>
                <option value="2">Semester II (Jul–Des)</option>
            `;
            pilihBagian.value = semesterAktif;
        }
    }

    pilihPeriode.addEventListener("change", aturPilihanPeriode);
    aturPilihanPeriode();

    document.getElementById("tombolTampilkan")
        .addEventListener("click", async () => {
            bulanAktif = Number(pilihBulan.value);
            tahunAktif = Number(document.getElementById("pilihTahun").value);

            if (!tahunAktif || tahunAktif < 2020 || tahunAktif > 2100) {
                alert("Tahun laporan tidak valid.");
                return;
            }

            if (periodeAktif === "triwulan") {
                triwulanAktif = Number(pilihBagian.value);
            }

            if (periodeAktif === "semester") {
                semesterAktif = Number(pilihBagian.value);
            }

            await muatRekapAdmin();
        });

    muatRekapAdmin();
}

/* ==============================================
   MEMUAT REKAP ADMIN
============================================== */

async function muatRekapAdmin() {
    const hasilRekap = document.getElementById("hasilRekap");

    if (!hasilRekap) return;

    hasilRekap.innerHTML =
        `<div class="info-card">Sedang mengambil data dari Spreadsheet...</div>`;

    try {
        const data = {
            action: "rekapDashboard",
            jenis: periodeAktif,
            bulan: bulanAktif,
            tahun: tahunAktif,
            triwulan: triwulanAktif,
            semester: semesterAktif
        };

        const hasil = await panggilBackend(data);

        tampilkanHasilRekap(hasil);

    } catch (error) {
        console.error("REKAP ERROR:", error);

        hasilRekap.innerHTML = `
            <div class="info-card" style="color:#B42318;">
                <b>Gagal mengambil data.</b><br>
                ${error.message}<br><br>
                Periksa koneksi backend dan konfigurasi Apps Script.
            </div>
        `;
    }
}

/* ==============================================
   MENAMPILKAN HASIL REKAP
============================================== */

function tampilkanHasilRekap(data) {
    const hasilRekap = document.getElementById("hasilRekap");

    const jumlahRT = ambilNilai(data, [
        "jumlahRT", "totalRT", "jumlah_rt"
    ]);

    const laporanMasuk = ambilNilai(data, [
        "laporanMasuk", "totalLaporan", "jumlahLaporan", "laporan_masuk"
    ]);

    const belumMelapor = ambilNilai(data, [
        "belumMelapor", "jumlahBelumMelapor", "belum_melapor"
    ]);

    const persentase = ambilNilai(data, [
        "persentase", "persentaseLaporan", "persentase_laporan"
    ]);

    const totalKK = ambilNilai(data, [
        "totalKK", "total_kk", "total_kk_bulan_ini"
    ]);

    const totalJiwa = ambilNilai(data, [
        "totalJiwa", "total_jiwa", "total_jiwa_bulan_ini"
    ]);

    statsGrid.innerHTML =
        buatKartu("👥", jumlahRT, "Jumlah RT") +
        buatKartu("📄", laporanMasuk, "Laporan Masuk") +
        buatKartu("⏳", belumMelapor, "Belum Melapor") +
        buatKartu("📈", persentase + "%", "Persentase Laporan");

    hasilRekap.innerHTML = `
        <div class="info-card">
            <b>Ringkasan Kependudukan</b>
            <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:15px;margin-top:15px;">
                <div>
                    <span style="color:#7C8798;font-size:12px;">Total Kepala Keluarga</span>
                    <h2 style="color:#142D55;margin-top:5px;">${formatAngka(totalKK)}</h2>
                </div>
                <div>
                    <span style="color:#7C8798;font-size:12px;">Total Jiwa</span>
                    <h2 style="color:#142D55;margin-top:5px;">${formatAngka(totalJiwa)}</h2>
                </div>
            </div>
        </div>

        <div class="info-card" style="margin-top:15px;">
            <b>Informasi Periode</b><br>
            Jenis periode: ${periodeAktif}<br>
            Tahun: ${tahunAktif}<br>
            Data ditampilkan berdasarkan laporan yang tersimpan di sistem.
        </div>
    `;

    console.log("DATA REKAP:", data);
}

/* ==============================================
   DASHBOARD RT
============================================== */

function tampilkanDashboardRT() {
    const judul = document.getElementById("sectionTitle");
    const deskripsi = document.getElementById("sectionDescription");

    if (judul) judul.textContent = "Informasi RT";
    if (deskripsi) deskripsi.textContent =
        "Ringkasan akun dan laporan RT.";

    statsGrid.innerHTML =
        buatKartu("📝", 0, "Laporan Terkirim") +
        buatKartu("📅", "-", "Laporan Bulan Ini") +
        buatKartu("👥", "-", "Jumlah Penduduk") +
        buatKartu("🏠", "-", "Jumlah Kepala Keluarga");

    dashboardContent.innerHTML = `
        <div class="info-card">
            <b>Selamat datang, ${username.toUpperCase()}.</b><br>
            Dashboard RT sudah aktif. Fitur pengiriman laporan,
            riwayat laporan, dan data kependudukan akan kita
            hubungkan pada tahap berikutnya.
        </div>
    `;
}

/* ==============================================
   LOGOUT
============================================== */

const logoutButton = document.getElementById("logoutButton");

if (logoutButton) {
    logoutButton.addEventListener("click", async () => {
        try {
            await panggilBackend({ action: "logout" });
        } catch (error) {
            console.warn("Logout server:", error.message);
        }

        sessionStorage.removeItem("laporToken");
        sessionStorage.removeItem("laporUsername");
        sessionStorage.removeItem("laporRole");
        sessionStorage.removeItem("laporIdRT");

        window.location.href = "index.html";
    });
}

/* ==============================================
   MULAI DASHBOARD
============================================== */

aturIdentitas();
buatMenu();

if (role.toLowerCase() === "admin") {
    tampilkanDashboardAdmin();
} else {
    tampilkanDashboardRT();
}
