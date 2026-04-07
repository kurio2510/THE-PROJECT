let articles = JSON.parse(localStorage.getItem("articles")) || [];
const userMenu = document.getElementById("user-menu");
const authButtons = document.getElementById("auth-buttons"); //sign in/up
const userName = document.getElementById("userName");
const userEmail = document.getElementById("userEmail");
const logoutBtn = document.getElementById("logoutBtn");
let currentUser = JSON.parse(localStorage.getItem("currentUser"));
// Filter public
let publicArticles = articles.filter(a => a.status === "public");

// Get newest post by rising id
publicArticles.sort((a, b) => b.id - a.id);

// Get 3 newest post
let recentArticles = publicArticles.slice(0, 3);

//Filter CAT 
let currentCategory = "All";
// Page per
let currentPage = 1;
const perPage = 5;

// Dropdown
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

// RENDER NEWEST
const recentContainer = document.getElementById("recentPosts");
recentContainer.innerHTML = "";

if (recentArticles.length > 0) {
    const [first, second, third] = recentArticles;

    let html = `
        <div class="section-blog">
            <div class="section-blog-card">
              <div class="imager-section-blog">
                <img src="${first.image}" />
              </div>
              <div class="card-body">
                <p class="text-date">${first.createdAt}</p>
                <div class="heading">
                  <h3>${first.title}</h3>
                </div>
                <p class="text-content text-limit-3">${first.content}</p>
                <div class="categories">
                  <span class="badge badge-primary">${first.category}</span>
                </div>
              </div>
            </div>
        </div>

        <div class="section-colum">
            ${second ? `
            <div class="section-colum-card">
              <div class="imager-section-colum">
                <img src="${second.image}" />
              </div>
              <div class="card-body">
                <p class="text-date">${second.createdAt}</p>
                <div class="heading">
                  <h3>${second.title}</h3>
                </div>
                <p class="text-content text-limit-3">${second.content}</p>
                <div class="categories">
                  <span class="badge badge-secondary">${second.category}</span>
                </div>
              </div>
            </div>` : ''}

            ${third ? `
            <div class="section-colum-card">
              <div class="imager-section-colum">
                <img src="${third.image}" />
              </div>
              <div class="card-body">
                <p class="text-date">${third.createdAt}</p>
                <div class="heading">
                  <h3>${third.title}</h3>
                </div>
                <p class="text-content text-limit-3">${third.content}</p>
                <div class="categories">
                  <span class="badge badge-success">${third.category}</span>
                </div>
              </div>
            </div>` : ''}
        </div>
    `;
    recentContainer.innerHTML = html;
}
// RENDER PAGINATION
function renderPagination(total) {
    let totalPages = Math.ceil(total / perPage);

    document.querySelector(".pagination p").innerHTML =
        `Page <strong>${currentPage}</strong> / ${totalPages}`;
}
// RENDER BY CAT
const filterContainer = document.getElementById("filterTopics");

// Get single CAT
let categories = [...new Set(articles.map(a => a.category))];

// ALL CAT
categories.unshift("All");

function renderCategories() {
    filterContainer.innerHTML = "";

    categories.forEach(cat => {
        filterContainer.innerHTML += `
            <button onclick="filterByCategory('${cat}')">
                ${cat}
            </button>
        `;
    });
}

renderCategories();
// RENDER ALL POST
function renderList() {
    let publicArticles = articles.filter(a => {
    return a.status === "public" &&
        (currentCategory === "All" || a.category === currentCategory);
    });

    let start = (currentPage - 1) * perPage;
    let end = start + perPage;

    let pageArticles = publicArticles.slice(start, end);

    const container = document.getElementById("articleRow");
    container.innerHTML = "";

   pageArticles.forEach(article => {
        container.innerHTML += `
            <div class="card" onclick="goToDetail(${article.id})">
                <div class="imager">
                    <img src="${article.image}" />
                </div>
                <div class="card-body">
                    <p class="text-date">${article.createdAt}</p>
                    <h3>${article.title}</h3>
                    <p class="text-limit-3">${article.content}</p>
                    <span class="badge badge-success">${article.category}</span>
                </div>
            </div>
        `;
    });

    renderPagination(publicArticles.length);
}

renderList();
// Go to fulldetail
function goToDetail(id) {
    let articles = JSON.parse(localStorage.getItem("articles")) || [];

    let selectedArticle = articles.find(a => a.id === id);

    // Article selected
    localStorage.setItem("selectedArticle", JSON.stringify(selectedArticle));
    
    window.location.href = "FullDetail.html";
}

// Filter by CAT
function filterByCategory(cat) {
    currentCategory = cat;
    currentPage = 1;
    renderCategories();
    renderList();
}

// PAGE NAVIGATE

document.getElementById("next").onclick = function () {
    let publicArticles = articles.filter(a => a.status === "public");
    let totalPages = Math.ceil(publicArticles.length / perPage);

    if (currentPage < totalPages) {
        currentPage++;
        renderList();
    }
};

document.getElementById("previous").onclick = function () {
    if (currentPage > 1) {
        currentPage--;
        renderList();
    }
};