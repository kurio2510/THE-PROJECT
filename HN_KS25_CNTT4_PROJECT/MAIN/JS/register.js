const form = document.getElementById("registerForm");

form.addEventListener("submit", function (e) {
    e.preventDefault();

    let firstName = document.getElementById("First_name").value.trim();
    let lastName = document.getElementById("Last_name").value.trim();
    let email = document.getElementById("email").value.trim();
    let password = document.getElementById("password").value;
    let confirmPassword = document.getElementById("confirmPassword").value;

    // check confirm password
    if (password !== confirmPassword) {
        Swal.fire({
            icon: "error",
            title: "Error",
            text: "Passwords do not match!"
        });
        return;
    }

    // get old data
    let users = JSON.parse(localStorage.getItem("users")) || [];

    // check same email
    let isExist = users.some(user => user.email === email);
    if (isExist) {
        Swal.fire({
            icon: "error",
            title: "Error",
            text: "Email already exists!"
        });
        return;
    }

    // create new user
    let newUser = {
        id: Date.now(),
        firstName,
        lastName,
        email,
        password,
        role: email === "admin@gmail.com" ? "admin" : "user"
    };

    // add to array
    users.push(newUser);

    // save to localStorage
    localStorage.setItem("users", JSON.stringify(users));

    Swal.fire({
        icon: "success",
        title: "Success",
        text: "Registration successful!"
    }).then(() => {
        window.location.href = "login.html";
    });

    form.reset();
});