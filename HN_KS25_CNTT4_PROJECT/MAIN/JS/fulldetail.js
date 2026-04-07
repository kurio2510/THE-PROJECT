let currentUser = JSON.parse(localStorage.getItem("currentUser"));
const userMenu = document.getElementById("user-menu");
const userName = document.getElementById("userName");
const userEmail = document.getElementById("userEmail");
const logoutBtn = document.getElementById("logoutBtn");

if (currentUser) {
    userMenu.style.display = "block";

    userName.innerText = currentUser.firstName + " " + currentUser.lastName;
    userEmail.innerText = currentUser.email;
} else {
    userMenu.style.display = "none";
}

// logout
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
// Get selected article
let article = JSON.parse(localStorage.getItem("selectedArticle"));

if (article) {
    document.querySelector(".username").innerText = article.authorName || "Unknown";
    document.querySelector(".time").innerText = article.createdAt;

    // add title
    let titleEl = document.querySelector(".post-title");
    if (titleEl) titleEl.innerText = article.title;

    document.querySelector(".post-content").innerText = article.content;
    document.querySelector(".post-image img").src = article.image;
}

// ================= COMMENT =================

// Get comment section
function getComments() {
    let comments = JSON.parse(localStorage.getItem("comments")) || {};

    // each post have it own
    return comments[article.id] || [];
}

// save comment
function saveComments(list) {
    let comments = JSON.parse(localStorage.getItem("comments")) || {};

    comments[article.id] = list;

    localStorage.setItem("comments", JSON.stringify(comments));
}

// Render comment
function renderComments() {
    let list = getComments();
    let container = document.getElementById("commentSection");

    container.innerHTML = "";

    list.forEach((cmt, index) => {
        container.innerHTML += `
            <div class="comment">
                <div class="avatars"></div>
                <div class="bubble">
                    <div class="name">${cmt.user}</div>
                    <div class="text">${cmt.content}</div>
                    <div class="meta">reply</div>
                </div>
                ${currentUser ? `
                <div class="delete-btn" onclick="deleteComment(${index})">
                    <i class="fa-regular fa-trash-can"></i>
                </div>` : ""}
            </div>
        `;
    });
}

// add comment
function addComment() {
    if (!currentUser) {
        alert("Bạn cần đăng nhập để comment!");
        return;
    }

    let input = document.getElementById("inputComment");
    let value = input.value.trim();

    if (value === "") return;

    let list = getComments();

    list.push({
        user: currentUser.name || "User",
        content: value
    });

    saveComments(list);

    input.value = "";
    renderComments();
}

// delete comment
function deleteComment(index) {
    let list = getComments();

    list.splice(index, 1);

    saveComments(list);
    renderComments();
}

renderComments();
// must be login to comment
let commentInputBox = document.querySelector(".comment-input");

if (!currentUser) {
    commentInputBox.innerHTML = `<p>you need to log in to use comment</p>`;
}