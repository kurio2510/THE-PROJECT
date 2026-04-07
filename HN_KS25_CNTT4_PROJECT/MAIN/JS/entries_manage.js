const tableBody = document.querySelector("tbody");
const addBtn = document.querySelector(".add-btn");
const input = document.getElementById("category-name");
const searchInput = document.querySelector(".search-bar input");

let categories = JSON.parse(localStorage.getItem("categories")) || [];
let filtered = [...categories];

//  save id while editing
let editingId = null;

// =======================
// RENDER
// =======================
function render() {
    tableBody.innerHTML = "";

    filtered.forEach((cat, index) => {
        let tr = document.createElement("tr");

        tr.innerHTML = `
            <td>${index + 1}</td>
            <td>${cat.name}</td>
            <td class="actions">
                <button class="edit-btn" onclick="startEdit(${cat.id})">Edit</button>
                <button class="delete-btn" onclick="deleteCategory(${cat.id})">Delete</button>
            </td>
        `;

        tableBody.appendChild(tr);
    });
}

// =======================
// ADD / UPDATE
// =======================
addBtn.addEventListener("click", () => {
    let name = input.value.trim();

    if (!name) {
        Swal.fire({
            icon: "warning",
            title: "Oops...",
            text: "Can't be empty"
        });
        return;
    }

    //  if editing → UPDATE
    if (editingId !== null) {
        categories = categories.map(c => {
            if (c.id === editingId) {
                c.name = name;
            }
            return c;
        });

        editingId = null;
        addBtn.innerText = "Add Category";
    } 
    //  if not → ADD
    else {
        let newCat = {
            id: Date.now(),
            name
        };

        categories.push(newCat);
    }

    localStorage.setItem("categories", JSON.stringify(categories));

    input.value = "";
    filtered = [...categories];
    render();
});

// =======================
// CLICK EDIT
// =======================
function startEdit(id) {
    let cat = categories.find(c => c.id === id);

    input.value = cat.name;         //  Save input
    editingId = id;                //  Save id being fix
    addBtn.innerText = "Update";   //  Change button

    input.focus();
}

// =======================
// DELETE
// =======================
function deleteCategory(id) {
    Swal.fire({
        title: "Are you sure?",
        text: "There no coming back!!",
        icon: "warning",
        showCancelButton: true,
        confirmButtonText: "Confirm",
        cancelButtonText: "Cancel",
    }).then((result) => {
        if (result.isConfirmed) {
            categories = categories.filter(c => c.id !== id);
            localStorage.setItem("categories", JSON.stringify(categories));

            filtered = [...categories];
            render();

            Swal.fire({
                icon: "success",
                title: "Deleted",
                text: "Category has been delete"
            });
        }
    });
}

// =======================
// SEARCH
// =======================
searchInput.addEventListener("input", function () {
    let keyword = this.value.toLowerCase();

    filtered = categories.filter(c =>
        c.name.toLowerCase().includes(keyword)
    );

    render();
});

// =======================
render();