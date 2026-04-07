const userMenu = document.getElementById("user-menu");
const authButtons = document.getElementById("auth-buttons"); //sign in/up
const userName = document.getElementById("userName");
const userEmail = document.getElementById("userEmail");
const logoutBtn = document.getElementById("logoutBtn");

// Get current user
let currentUser = JSON.parse(localStorage.getItem("currentUser"));

if (currentUser) {
    userMenu.style.display = "block";
    authButtons.style.display = "none";

    userName.innerText = currentUser.firstName + " " + currentUser.lastName;
    userEmail.innerText = currentUser.email;
} else {
    userMenu.style.display = "none";
    authButtons.style.display = "block";
}

logoutBtn.addEventListener("click", () => {
    Swal.fire({
        title: "Are you sure?",
        text: "Do you want to log out?",
        icon: "warning",
        showCancelButton: true,
        confirmButtonText: "Confirm",
        confirmButtonColor: "#1976d2",
        cancelButtonText: "Cancel",
        cancelButtonColor: "#e53935"
    }).then((result) => {
        if (result.isConfirmed) {
            // remove current login
            localStorage.removeItem("currentUser"); 
            // reload page
            window.location.reload();
        }
    });
});