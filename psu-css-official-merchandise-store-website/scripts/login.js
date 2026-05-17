const loginForm = document.getElementById("login-form")


loginForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const email = document.getElementById("email-input").value
    const password = document.getElementById("password-input").value

    if (email === "admin@gmail.com") {
        window.location.href = "/psu-css-official-merchandise-store-website/pages/admin_dashboard.html"
        return;
    }

    window.location.href = "/psu-css-official-merchandise-store-website/pages/user_dashboard.html"
})

