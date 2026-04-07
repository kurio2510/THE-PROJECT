const editBtn = document.querySelector(".btn-edit-profile");
const inputs = document.querySelectorAll(".info-box input");

let isEditing = false;

document.addEventListener("DOMContentLoaded", function () {
    let currentUser = JSON.parse(localStorage.getItem("currentUser"));

    // check login
    if (!currentUser) {
        window.location.href = "login.html";
        return;
    }

    // set info
    document.querySelector("h3").innerText =
        currentUser.firstName + " " + currentUser.lastName;

    document.querySelectorAll(".info-box input")[0].value = currentUser.firstName;
    document.querySelectorAll(".info-box input")[1].value = currentUser.lastName;
    document.querySelectorAll(".info-box input")[2].value = currentUser.email;

    // logout
    const logoutBtn = document.querySelector(".btn-logout");
    logoutBtn.addEventListener("click", () => {
        localStorage.removeItem("currentUser");
        window.location.href = "login.html";
    });

    // upload avatar (preview)
    const uploadInput = document.getElementById("upload-photo");
    const profileImg = document.getElementById("profile-img");

    uploadInput.addEventListener("change", function () {
        const file = this.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = function (e) {
                profileImg.src = e.target.result;
            };
            reader.readAsDataURL(file);
        }
    });
});

// Edit
editBtn.addEventListener("click", () => {
    if (!isEditing) {
        // chuyển sang chế độ edit
        inputs.forEach(input => input.removeAttribute("readonly"));
        editBtn.innerHTML = '<i class="fa-solid fa-floppy-disk"></i> Save';
        isEditing = true;
    } else {
        // lưu dữ liệu
        let currentUser = JSON.parse(localStorage.getItem("currentUser"));
        let users = JSON.parse(localStorage.getItem("users")) || [];

        // cập nhật dữ liệu
        currentUser.firstName = inputs[0].value.trim();
        currentUser.lastName = inputs[1].value.trim();
        currentUser.email = inputs[2].value.trim();

        // cập nhật trong mảng users
        let index = users.findIndex(u => u.id === currentUser.id);
        if (index !== -1) {
            users[index] = currentUser;
        }

        // lưu lại
        localStorage.setItem("currentUser", JSON.stringify(currentUser));
        localStorage.setItem("users", JSON.stringify(users));

        // khóa lại
        inputs.forEach(input => input.setAttribute("readonly", true));
        editBtn.innerHTML = '<i class="fa-solid fa-user-gear"></i> Edit Profile';
        isEditing = false;
    }
});