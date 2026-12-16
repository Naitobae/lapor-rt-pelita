
const API_URL = "https://script.google.com/macros/s/AKfycbxgL6TnxtBnSAYVL25814rLpyaH6wlm4FjoswkKdJcqcBxK07UY_s8UTQOkFKSE5396/exec";

const loginForm = document.getElementById("loginForm");
const loginButton = document.getElementById("loginButton");
const loginMessage = document.getElementById("loginMessage");

loginForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value.trim();

    loginButton.disabled = true;
    loginButton.textContent = "MEMERIKSA...";
    loginMessage.textContent = "Menghubungkan ke server...";
    loginMessage.style.color = "#142D55";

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

        const result = await response.json();

        if (result.success) {
            sessionStorage.setItem("laporToken", result.token);
            sessionStorage.setItem("laporUsername", result.username);
            sessionStorage.setItem("laporRole", result.role);
            sessionStorage.setItem("laporIdRT", result.id_rt || "");

            loginMessage.textContent = "Login berhasil!";
            loginMessage.style.color = "green";

            // Dashboard akan kita buat pada tahap berikutnya.
            loginButton.textContent = "BERHASIL";

        } else {
            loginMessage.textContent = result.message || "Login gagal.";
            loginMessage.style.color = "red";
        }

    } catch (error) {
        console.error(error);
        loginMessage.textContent =
            "Tidak dapat menghubungi server. Periksa koneksi atau deployment.";
        loginMessage.style.color = "red";

    } finally {
        loginButton.disabled = false;

        if (loginButton.textContent !== "BERHASIL") {
            loginButton.textContent = "MASUK";
        }
    }
});
