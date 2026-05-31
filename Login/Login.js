document.addEventListener("DOMContentLoaded", function () {

    // ALREADY LOGGED IN → go straight to Home 
    if (sessionStorage.getItem("adminLoggedIn") === "true") {
        window.location.href = "../Home/Home.html";
        return;
    }

    // TOGGLE PASSWORD
    const togglePass  = document.getElementById("togglePass");
    const passwordInput = document.getElementById("password");
    const eyeIcon     = document.getElementById("eyeIcon");

    togglePass.addEventListener("click", () => {
        if (passwordInput.type === "password") {
            passwordInput.type = "text";
            eyeIcon.classList.replace("fa-eye", "fa-eye-slash");
        } else {
            passwordInput.type = "password";
            eyeIcon.classList.replace("fa-eye-slash", "fa-eye");
        }
    });

    // CREDENTIALS (change as needed)
    const ADMIN_USERNAME = "admin";
    const ADMIN_PASSWORD = "dhsgsu@2026";

    const loginBtn  = document.getElementById("loginBtn");
    const btnText   = document.getElementById("btnText");
    const btnLoader = document.getElementById("btnLoader");
    const errorMsg  = document.getElementById("errorMsg");

    function doLogin() {
        const username = document.getElementById("username").value.trim();
        const password = document.getElementById("password").value.trim();

        errorMsg.style.display = "none";

        if (!username || !password) {
            showError("Please enter both username and password.");
            return;
        }

        btnText.style.display   = "none";
        btnLoader.style.display = "inline";
        loginBtn.disabled       = true;

        setTimeout(() => {
            btnText.style.display   = "inline";
            btnLoader.style.display = "none";
            loginBtn.disabled       = false;

            if (username === ADMIN_USERNAME && password === ADMIN_PASSWORD) {
                // Save session
                sessionStorage.setItem("adminLoggedIn", "true");
                sessionStorage.setItem("adminUser", username);

                // Remember me
                if (document.getElementById("rememberMe").checked) {
                    localStorage.setItem("rememberedAdmin", username);
                }

                //  Redirect to Home
                window.location.href = "../Home/Home.html";
            } else {
                showError("Invalid username or password.");
            }
        }, 1200);
    }

    loginBtn.addEventListener("click", doLogin);
    document.addEventListener("keydown", (e) => { if (e.key === "Enter") doLogin(); });

    function showError(msg) {
        errorMsg.innerHTML = `<i class="fa-solid fa-circle-exclamation"></i> ${msg}`;
        errorMsg.style.display = "block";
    }

    // REMEMBER ME — pre-fill 
    const savedUser = localStorage.getItem("rememberedAdmin");
    if (savedUser) {
        document.getElementById("username").value = savedUser;
        document.getElementById("rememberMe").checked = true;
    }

});