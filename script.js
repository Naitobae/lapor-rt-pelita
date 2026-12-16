
/**************************************************
 * LAPOR RT - KELURAHAN PELITA V2
 * SISTEM LOGIN DAN PENGALIHAN DASHBOARD
 **************************************************/

const API_URL = "https://script.google.com/macros/s/AKfycbxgL6TnxtBnSAYVL25814rLpyaH6wlm4FjoswkKdJcqcBxK07UY_s8UTQOkFKSE5396/exec";

// ELEMEN LOGIN
const loginForm = document.getElementById("loginForm");
const loginButton = document.getElementById("loginButton");
const loginMessage = document.getElementById("loginMessage");

// PROSES LOGIN
if (loginForm) {

    loginForm.addEventListener("submit", async function(event) {

        event.preventDefault();

        const username = document.getElementById("username")
            .value.trim().toLowerCase();

        const password = document.getElementById("password")
            .value.trim();

        if (!username || !password) {
            tampilkanPesan("Username dan password wajib diisi.", "red");
            return;
        }

        loginButton.disabled = true;
        loginButton.textContent = "MEMERIKSA...";
        tampilkanPesan("Sedang menghubungkan ke server...", "#142D55");

        try {

            const response = await fetch(API_URL, {
                method: "POST",
                headers: {
                    "Content-Type": "text/plain;charset=utf-8"
                },
                body: JSON.stringify({
                    action: "login",
                    username: username,
                    password: password
                })
            });

            if (!response.ok) {
                throw new Error("Server memberikan respons " + response.status);
            }

            const result = await response.json();

            if (result.success) {

                // SIMPAN DATA SESSION
                sessionStorage.setItem("laporToken", result.token);
                sessionStorage.setItem("laporUsername", result.username);
                sessionStorage.setItem("laporRole", result.role);
                sessionStorage.setItem("laporIdRT", result.id_rt || "");

                tampilkanPesan("Login berhasil! Mengalihkan halaman...", "green");

                // ALIHKAN KE DASHBOARD
                setTimeout(() => {
                    window.location.href = "dashboard.html";
                }, 500);

            } else {

                tampilkanPesan(
                    result.message || "Username atau password salah.",
                    "red"
                );

                loginButton.disabled = false;
                loginButton.textContent = "MASUK";
            }

        } catch (error) {

            console.error("LOGIN ERROR:", error);

            tampilkanPesan(
                "Tidak dapat menghubungi server. Silakan coba kembali.",
                "red"
            );

            loginButton.disabled = false;
            loginButton.textContent = "MASUK";
        }

    });

}

// MENAMPILKAN PESAN LOGIN
function tampilkanPesan(pesan, warna) {

    if (!loginMessage) return;

    loginMessage.textContent = pesan;
    loginMessage.style.color = warna;
}

// CEK SESSION JIKA HALAMAN LOGIN DIBUKA KEMBALI
function cekSessionLogin() {

    const token = sessionStorage.getItem("laporToken");
    const username = sessionStorage.getItem("laporUsername");
    const role = sessionStorage.getItem("laporRole");

    if (token && username && role) {
        window.location.href = "dashboard.html";
    }
}

// JALANKAN PEMERIKSAAN SESSION
if (loginForm) {
    cekSessionLogin();
}
