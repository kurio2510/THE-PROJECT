const currentUser = JSON.parse(localStorage.getItem("currentUser"));

// =======================
// SHOW USER DROPDOWN
// =======================
function renderUserInfo() {
    const nameEls = document.querySelectorAll(".user-info strong");
    const emailEls = document.querySelectorAll(".user-info p");

    nameEls.forEach(el => {
        el.innerText = currentUser.firstName + " " + currentUser.lastName;
    });

    emailEls.forEach(el => {
        el.innerText = currentUser.email;
    });
}

// =======================
// LOGOUT
// =======================
function setupLogout() {
    const logoutBtn = document.querySelector(".logout");

    if (logoutBtn) {
        logoutBtn.addEventListener("click", (e) => {
            e.preventDefault();

            localStorage.removeItem("currentUser");

            window.location.href = "login.html";
        });
    }
}

// =======================
renderUserInfo();
setupLogout();