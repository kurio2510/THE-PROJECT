// ================= LOAD DATA =================
let categories = JSON.parse(localStorage.getItem("categories")) || [];
let articles = JSON.parse(localStorage.getItem("articles")) || [];
let currentUser = JSON.parse(localStorage.getItem("currentUser"));
const backBtn = document.getElementById("return");
const imageInput = document.getElementById("imageInput");
const previewImg = document.getElementById("previewImg");
// DOM
const categoryList = document.getElementById("categoryInput");
const addBtn = document.querySelector("button");

// ================= RETURN ===================
backBtn.addEventListener("click", (e) => {
    e.preventDefault();

    if (currentUser?.role === "admin") {
        window.location.href = "users_manage.html";
    } else {
        window.location.href = "landing.html";
    }
});
// ================= RENDER CATEGORY =================
function renderCategories() {
    categoryList.innerHTML = `<option value="">-- Select Category --</option>`;

    categories.forEach(cat => {
        let option = document.createElement("option");
        option.value = cat.name;
        option.textContent = cat.name;
        categoryList.appendChild(option);
    });
}
renderCategories();

// ================= IMAGE UPLOAD =================
imageInput.addEventListener("input", function () {
    const url = this.value.trim();
    if (url) {
        previewImg.src = url;
        previewImg.style.display = "block";
    } else {
        previewImg.style.display = "none";
    }
});

// ================= ADD ARTICLE =================
addBtn.addEventListener("click", () => {
    let title = document.getElementById("input_1").value.trim();
    let category = document.getElementById("categoryInput").value.trim();
    let mood = document.getElementById("moodInput").value.trim();
    let content = document.getElementById("input_3").value.trim();
    let imageUrl = document.getElementById("imageInput").value.trim(); // Lấy link ảnh tại đây

    let statusInput = document.querySelectorAll(".input_4");
    let selectedStatus = Array.from(statusInput).find(input => input.checked);
    let status = selectedStatus ? selectedStatus.value : "public";

    // VALIDATE
    if (!title || !category || !content || !mood || !imageUrl) {
        alert("Please fill in all fields and provide an image link!");
        return;
    }

    // CREATE
    let newArticle = {
        id: Date.now(),
        title,
        category,
        mood,
        content,
        status,
        image: imageUrl, // Lưu trực tiếp link URL
        authorName: currentUser.firstName + " " + currentUser.lastName,
        authorEmail: currentUser.email,
        createdAt: new Date().toLocaleString()
    };

    articles.push(newArticle);
    localStorage.setItem("articles", JSON.stringify(articles));

    Swal.fire({
        icon: "success",
        title: "Success",
        text: "Article created successfully!"
    }).then(() => {
        window.location.href = (currentUser?.role === "admin") ? "article_manage.html" : "landing.html";
    });
});