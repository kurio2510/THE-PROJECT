const form = document.getElementById("loginForm");

form.addEventListener("submit", function (e) {
    e.preventDefault();

    let email = document.getElementById("email").value.trim();
    let password = document.getElementById("password").value;

    let users = JSON.parse(localStorage.getItem("users")) || [];

    let user = users.find(u => u.email === email && u.password === password);

    if (!user) {
        Swal.fire({
            icon: "error",
            title: "Error",
            text: "Incorrect email or password!"
        });
        return;
    }

    localStorage.setItem("currentUser", JSON.stringify(user));

    Swal.fire({
        icon: "success",
        title: "Success",
        text: "Login successful!"
    }).then(() => {
        if (user.role === "admin") {
            window.location.href = "users_manage.html";
        } else {
            window.location.href = "landing.html";
        }
    });
});