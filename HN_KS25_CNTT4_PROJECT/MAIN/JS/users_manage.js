const tableBody = document.querySelector("tbody");
const searchInput = document.querySelector(".search-box");
const sortBtn = document.querySelector(".sort");
const userCount = document.querySelector(".user-count");

// pagination
let currentPage = 1;
const perPage = 5;

// data
let users = JSON.parse(localStorage.getItem("users")) || [];
let filteredUsers = [...users];

// =======================
// SHOW USERS
// =======================
function renderUsers() {
    tableBody.innerHTML = "";

    let start = (currentPage - 1) * perPage;
    let end = start + perPage;
    let pageUsers = filteredUsers.slice(start, end);

    pageUsers.forEach(user => {
        let tr = document.createElement("tr");

        tr.innerHTML = `
            <td>
                <div class="user-info">
                    <img src="../PICTURE/avatar.jpg" class="avatar"/>
                    <div>
                        <div class="name">${user.firstName} ${user.lastName}</div>
                        <div class="username">@${user.firstName.toLowerCase()}</div>
                    </div>
                </div>
            </td>
            <td><span class="status">${user.status || "Active"}</span></td>
            <td><a href="#" class="email">${user.email}</a></td>
            <td class="actions">
                <button class="btn btn-block" onclick="blockUser(${user.id})">block</button>
                <button class="btn btn-unblock" onclick="unblockUser(${user.id})">unblock</button>
            </td>
        `;

        tableBody.appendChild(tr);
    });

    userCount.innerText = `${filteredUsers.length} users`;
    renderPagination();
}

// =======================
// SEARCH
// =======================
searchInput.addEventListener("input", function () {
    let keyword = this.value.toLowerCase();

    filteredUsers = users.filter(user =>
        (user.firstName + " " + user.lastName).toLowerCase().includes(keyword) ||
        user.email.toLowerCase().includes(keyword)
    );

    currentPage = 1;
    renderUsers();
});

// =======================
// SORT
// =======================
let asc = true;

sortBtn.addEventListener("click", function () {
    filteredUsers.sort((a, b) => {
        let nameA = (a.firstName + a.lastName).toLowerCase();
        let nameB = (b.firstName + b.lastName).toLowerCase();

        return asc ? nameA.localeCompare(nameB) : nameB.localeCompare(nameA);
    });

    asc = !asc;
    sortBtn.innerText = asc ? "Z↓A" : "A↓Z";

    renderUsers();
});

// =======================
// PAGINATION
// =======================
function renderPagination() {
    const menu = document.getElementById("menu");

    let totalPages = Math.ceil(filteredUsers.length / perPage);

    menu.innerHTML = `
        <button onclick="prevPage()">Previous</button>
        <p>${currentPage}/${totalPages || 1}</p>
        <button onclick="nextPage()">Next</button>
    `;
}

function prevPage() {
    if (currentPage > 1) {
        currentPage--;
        renderUsers();
    }
}

function nextPage() {
    let totalPages = Math.ceil(filteredUsers.length / perPage);

    if (currentPage < totalPages) {
        currentPage++;
        renderUsers();
    }
}

// =======================
// BLOCK / UNBLOCK
// =======================
function blockUser(id) {
    users = users.map(user => {
        if (user.id === id) user.status = "Blocked";
        return user;
    });

    localStorage.setItem("users", JSON.stringify(users));
    filteredUsers = [...users];
    renderUsers();
}

function unblockUser(id) {
    users = users.map(user => {
        if (user.id === id) user.status = "Active";
        return user;
    });

    localStorage.setItem("users", JSON.stringify(users));
    filteredUsers = [...users];
    renderUsers();
}

// =======================
// INIT
// =======================
renderUsers();