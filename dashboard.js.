
document.addEventListener("DOMContentLoaded", function () {

    // CEK SESSION LOGIN
    const token = sessionStorage.getItem("laporToken");
    const username = sessionStorage.getItem("laporUsername");
    const role = sessionStorage.getItem("laporRole");
    const idRT = sessionStorage.getItem("laporIdRT");

    if (!token || !username || !role) {
        window.location.href = "index.html";
        return;
    }

    const userName = document.getElementById("userName");
    const userRole = document.getElementById("userRole");
    const welcomeTitle = document.getElementById("welcomeTitle");
    const welcomeDescription = document.getElementById("welcomeDescription");
    const pageTitle = document.getElementById("pageTitle");
    const sidebarMenu = document.getElementById("sidebarMenu");
    const statsGrid = document.getElementById("statsGrid");
    const sectionTitle = document.getElementById("sectionTitle");
    const sectionDescription = document.getElementById("sectionDescription");
    const dashboardContent = document.getElementById("dashboardContent");
    const userAvatar = document.querySelector(".user-avatar");

    const nomorRT = username.match(/^rt(\d{3})$/i);

    // IDENTITAS PENGGUNA
    if (role.toUpperCase() === "ADMIN") {

        userName.textContent = "Administrator";
        userRole.textContent = "ADMINISTRATOR";
        userAvatar.textContent = "A";

        pageTitle.textContent = "Dashboard Admin";
        welcomeTitle.textContent = "Selamat Datang, Admin!";
        welcomeDescription.textContent =
            "Kelola dan pantau seluruh laporan RT Kelurahan Pelita.";

        // MENU ADMIN
        sidebarMenu.innerHTML = `
            <div class="menu-item active">
                <span class="menu-icon">▦</span>
                <span>Dashboard</span>
            </div>

            <div class="menu-item">
                <span class="menu-icon">♙</span>
                <span>Data RT</span>
            </div>

            <div class="menu-item">
                <span class="menu-icon">▤</span>
                <span>Monitoring Laporan</span>
            </div>

            <div class="menu-item">
                <span class="menu-icon">▧</span>
                <span>Rekap Laporan</span>
            </div>

            <div class="menu-item">
                <span class="menu-icon">⚙</span>
                <span>Pengaturan</span>
            </div>
        `;

        // RINGKASAN ADMIN
        statsGrid.innerHTML = `
            <div class="stat-card">
                <div class="stat-icon">🏘️</div>
                <h3>46</h3>
                <p>Total RT</p>
            </div>

            <div class="stat-card">
                <div class="stat-icon">📄</div>
                <h3>0</h3>
                <p>Laporan Masuk</p>
            </div>

            <div class="stat-card">
                <div class="stat-icon">⏳</div>
                <h3>46</h3>
                <p>Belum Mengirim</p>
            </div>

            <div class="stat-card">
                <div class="stat-icon">📊</div>
                <h3>0%</h3>
                <p>Persentase Laporan</p>
            </div>
        `;

        sectionTitle.textContent = "Ringkasan Kelurahan";
        sectionDescription.textContent =
            "Informasi umum sistem pelaporan RT.";

        dashboardContent.innerHTML = `
            <div class="info-card">
                <strong>Dashboard Administrator LAPOR RT</strong>
                <p>
                    Selamat datang di halaman Admin Kelurahan Pelita.
                    Melalui halaman ini, Admin nantinya dapat memantau
                    laporan bulanan dari seluruh 46 RT.
                </p>
                <p>
                    Data statistik saat ini masih berupa tampilan awal
                    dan akan dihubungkan dengan database laporan.
                </p>
            </div>
        `;

    } else if (role.toUpperCase() === "RT" && nomorRT) {

        const namaRT = "RT " + nomorRT[1];

        userName.textContent = namaRT;
        userRole.textContent = "PENGURUS RT";
        userAvatar.textContent = nomorRT[1].slice(-1);

        pageTitle.textContent = "Dashboard " + namaRT;
        welcomeTitle.textContent = "Selamat Datang, " + namaRT + "!";
        welcomeDescription.textContent =
            "Kelola laporan bulanan dan informasi wilayah " + namaRT + ".";

        // MENU RT
        sidebarMenu.innerHTML = `
            <div class="menu-item active">
                <span class="menu-icon">▦</span>
                <span>Dashboard</span>
            </div>

            <div class="menu-item">
                <span class="menu-icon">📝</span>
                <span>Buat Laporan</span>
            </div>

            <div class="menu-item">
                <span class="menu-icon">▤</span>
                <span>Riwayat Laporan</span>
            </div>

            <div class="menu-item">
                <span class="menu-icon">👤</span>
                <span>Profil RT</span>
            </div>
        `;

        // RINGKASAN RT
        statsGrid.innerHTML = `
            <div class="stat-card">
                <div class="stat-icon">📝</div>
                <h3>0</h3>
                <p>Laporan Dibuat</p>
            </div>

            <div class="stat-card">
                <div class="stat-icon">📅</div>
                <h3>-</h3>
                <p>Laporan Bulan Ini</p>
            </div>

            <div class="stat-card">
                <div class="stat-icon">👥</div>
                <h3>-</h3>
                <p>Total Penduduk</p>
            </div>

            <div class="stat-card">
                <div class="stat-icon">🏠</div>
                <h3>-</h3>
                <p>Total Kepala Keluarga</p>
            </div>
        `;

        sectionTitle.textContent = "Informasi " + namaRT;
        sectionDescription.textContent =
            "Ringkasan aktivitas pelaporan wilayah Anda.";

        dashboardContent.innerHTML = `
            <div class="info-card">
                <strong>Selamat datang di Dashboard ${namaRT}</strong>
                <p>
                    Ini adalah halaman khusus ${namaRT}.
                    Anda dapat mengelola laporan bulanan dan melihat
                    riwayat laporan wilayah Anda.
                </p>
                <p>
                    Statistik akan terisi setelah fitur laporan
                    terhubung dengan database.
                </p>
            </div>
        `;

    } else {
        alert("Hak akses akun tidak valid.");
        sessionStorage.clear();
        window.location.href = "index.html";
        return;
    }

    // LOGOUT
    document.getElementById("logoutButton")
        .addEventListener("click", function () {

            const konfirmasi = confirm("Apakah Anda yakin ingin keluar?");

            if (konfirmasi) {
                sessionStorage.clear();
                window.location.href = "index.html";
            }
        });

});
