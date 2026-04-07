// get data from localStorage
let articles = JSON.parse(localStorage.getItem("articles")) || [];
let categories = JSON.parse(localStorage.getItem("categories")) || [];

// currentUser
let currentUser = JSON.parse(localStorage.getItem("currentUser"));

// DOM
const tableBody = document.querySelector("tbody");
const addBtn = document.querySelector(".btn-add");

// Page
let currentPage = 1;
const perPage = 5;

// ================== RENDER ==================
function renderArticles() {
    tableBody.innerHTML = "";

    let userArticles = articles;

    let start = (currentPage - 1) * perPage;
    let end = start + perPage;
    let pageArticles = userArticles.slice(start, end);

    if (pageArticles.length === 0) {
        tableBody.innerHTML = `
            <tr><td colspan="7">No articles found</td></tr>
        `;
        return;
    }

    pageArticles.forEach(article => {
        let tr = document.createElement("tr");

        tr.innerHTML = `
            <td><img src="${article.image}" class="row-thumb"/></td>
            <td class="bold text-limit">${article.title}</td>
            <td class="text-limit">${article.category}</td>
            <td class="text-muted text-limit">${article.content}</td>
            <td><span class="status-tag ${article.status}">${article.status}</span></td>
            <td>
                <select onchange="changeStatus(${article.id}, this.value)">
                    <option ${article.status === "public" ? "selected" : ""}>public</option>
                    <option ${article.status === "private" ? "selected" : ""}>private</option>
                </select>
            </td>
            <td>
                <div class="action-buttons">
                    <button class="btn-edit" onclick="editArticle(${article.id})">Edit</button>
                    <button class="btn-delete" onclick="deleteArticle(${article.id})">Delete</button>
                </div>
            </td>
        `;

        tableBody.appendChild(tr);
    });

    renderPagination();
}
// ================== ADD ==================
addBtn.addEventListener("click", () => {
    window.location.href = "newarticle.html";
});
// ================== DELETE ==================
function deleteArticle(id) {
    Swal.fire({
        title: "Are you sure?",
        text: "This action cannot be undone!",
        icon: "warning",
        showCancelButton: true,
        confirmButtonText: "Delete",
        cancelButtonText: "Cancel"
    }).then((result) => {
        if (result.isConfirmed) {
            articles = articles.filter(a => a.id !== id);
            localStorage.setItem("articles", JSON.stringify(articles));

            Swal.fire("Deleted!", "The article has been deleted.", "success");
            renderArticles();
        }
    });
}

// ================== EDIT ==================
function editArticle(id) {
    let article = articles.find(a => a.id === id);

    let categoryOptions = categories.map(cat => `
        <option value="${cat.name}" ${cat.name === article.category ? "selected" : ""}>
            ${cat.name}
        </option>
    `).join("");

    Swal.fire({
        title: "Edit Article",
        html: `
            <div class="swal-form" style="text-align: left;">
                <p>Title</p>
                <input id="swal-title" class="swal2-input" value="${article.title}">

                <p>Image URL</p>
                <input id="swal-image" class="swal2-input" placeholder="Image link" value="${article.image}">

                <p>Category</p>
                <select id="swal-theme" class="swal2-select">
                    ${categoryOptions}
                </select>

                <p>Content</p>
                <textarea id="swal-content" class="swal2-textarea" cols="28.5">${article.content}</textarea>
            </div>
        `,
        preConfirm: () => {
            return {
                title: document.getElementById("swal-title").value.trim(),
                image: document.getElementById("swal-image").value.trim(),
                theme: document.getElementById("swal-theme").value.trim(),
                content: document.getElementById("swal-content").value.trim()
            };
        }
    }).then((result) => {
        if (result.isConfirmed) {
            let data = result.value;
            // update data
            article.title = data.title;
            article.image = data.image;
            article.category = data.theme;
            article.content = data.content;

            localStorage.setItem("articles", JSON.stringify(articles));
            Swal.fire("Success!", "Article updated successfully.", "success");
            renderArticles();
        }
    });
}

// ================== CHANGE STATUS ==================
function changeStatus(id, value) {
    let article = articles.find(a => a.id === id);
    article.status = value;

    localStorage.setItem("articles", JSON.stringify(articles));

    Swal.fire({
        toast: true,
        position: "top-end",
        icon: "success",
        title: "Status updated",
        showConfirmButton: false,
        timer: 1500
    });

    renderArticles();
}

// Page

function renderPagination() {
    const menu = document.getElementById("menu");

    let userArticles = articles;
    let totalPages = Math.ceil(userArticles.length / perPage);

    menu.innerHTML = `
        <button onclick="prevPage()">Previous</button>
        <p>${currentPage}/${totalPages || 1}</p>
        <button onclick="nextPage()">Next</button>
    `;
}

function prevPage() {
    if (currentPage > 1) {
        currentPage--;
        renderArticles();
    }
}

function nextPage() {
    let userArticles = articles;
    let totalPages = Math.ceil(userArticles.length / perPage);

    if (currentPage < totalPages) {
        currentPage++;
        renderArticles();
    }
}
renderPagination();

// DROPDOWN FIX
document.addEventListener("DOMContentLoaded", () => {
    const currentUser = JSON.parse(localStorage.getItem("currentUser"));
    if (!currentUser) return;

    // only target header
    const dropdownUser = document.querySelector(".header-right .dropdown .user-info");

    if (!dropdownUser) return;

    const nameEl = dropdownUser.querySelector("strong");
    const emailEl = dropdownUser.querySelector("p");

    if (nameEl && emailEl) {
        nameEl.innerText = currentUser.firstName + " " + currentUser.lastName;
        emailEl.innerText = currentUser.email;
    }
});
// ================== INIT ==================
renderArticles();