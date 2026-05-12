let selectionMode = false;

let productsData = [];

window.onload = () => {

    // LOGIN CHECK

    const isLoggedIn =
        localStorage.getItem("isLoggedIn");



    if (isLoggedIn !== "true") {

        window.location.href =
            "login.html";

        return;
    }



    // THEME

    const savedTheme =
        localStorage.getItem("theme");



    const themeButton =
        document.getElementById(
            "themeButton"
        );



    if (savedTheme === "dark") {

        document.body.classList.add(
            "dark-mode"
        );



        themeButton.innerHTML =
            '<i class="fa-solid fa-sun"></i>';
    }



    else {

        themeButton.innerHTML =
            '<i class="fa-solid fa-moon"></i>';
    }



    loadProducts();



    // QUICK ADD

    const params =
        new URLSearchParams(window.location.search);



    if (
        params.get("openAdd") === "true"
    ) {

        openAddModal();
    }
};





function loadProducts() {

    fetch("http://localhost:8080/InventoryWeb/view")

    .then(response => response.text())

    .then(data => {

        processProducts(data);

    });
}





function processProducts(data) {

    const parser =
        new DOMParser();



    const htmlDoc =
        parser.parseFromString(
            data,
            "text/html"
        );



    const rows =
        htmlDoc.querySelectorAll("table tr");



    productsData = [];



    rows.forEach((row, index) => {

        if (index === 0) return;



        const cols =
            row.querySelectorAll("td");



        if (cols.length < 4) return;



        productsData.push({

            id:
                cols[0].textContent.trim(),

            name:
                cols[1].textContent.trim(),

            quantity:
                parseInt(
                    cols[2].textContent.trim()
                ),

            price:
                parseFloat(
                    cols[3].textContent.trim()
                )
        });
    });



    renderProducts(productsData);
}





function renderProducts(products) {

    const tableBody =
        document.getElementById(
            "productTableBody"
        );



    tableBody.innerHTML = "";



    products.forEach(product => {

        const formattedPrice =
            product.price.toLocaleString(
                "en-IN"
            );



        let rowClass = "";



        // OUT OF STOCK

        if (product.quantity === 0) {

            rowClass = "out-stock-row";
        }



        // LOW STOCK

        else if (product.quantity < 10) {

            rowClass = "low-stock-row";
        }



        const tr =
            document.createElement("tr");



        tr.className = rowClass;



        tr.innerHTML = `

            <td
                class="checkbox-column"
                style="display:none;">

                <input
                    type="checkbox"
                    class="select-checkbox"
                    value="${product.id}">
            </td>

            <td>${product.id}</td>

            <td>${product.name}</td>

            <td>${product.quantity}</td>

            <td>${formattedPrice}</td>

            <td>

                <button
                    class="btn btn-orange"
                    onclick="openEditModal(
                        '${product.id}',
                        '${product.name}',
                        '${product.quantity}',
                        '${product.price}'
                    )">

                    Edit

                </button>

            </td>
        `;



        tableBody.appendChild(tr);
    });
}





// SEARCH

function searchProducts() {

    const input =
        document.getElementById(
            "searchInput"
        )
        .value
        .toLowerCase();



    const filtered =
        productsData.filter(product =>

            product.name
            .toLowerCase()
            .includes(input)
        );



    renderProducts(filtered);
}





// SORTING

function sortProducts() {

    const sortValue =
        document.getElementById(
            "sortSelect"
        ).value;



    let sorted =
        [...productsData];



    // NAME

    if (sortValue === "name") {

        sorted.sort((a, b) =>

            a.name.localeCompare(b.name)
        );
    }



    // QUANTITY

    else if (
        sortValue === "quantity"
    ) {

        sorted.sort((a, b) =>

            a.quantity - b.quantity
        );
    }



    // PRICE

    else if (
        sortValue === "price"
    ) {

        sorted.sort((a, b) =>

            a.price - b.price
        );
    }



    renderProducts(sorted);
}





// SELECTION MODE

function enableSelectionMode() {

    selectionMode = true;



    document.getElementById(
        "selectionToolbar"
    ).style.display = "block";



    document.getElementById(
        "selectHeader"
    ).style.display = "table-cell";



    document
        .querySelectorAll(".checkbox-column")
        .forEach(col => {

            col.style.display =
                "table-cell";
        });
}





function disableSelectionMode() {

    selectionMode = false;



    document.getElementById(
        "selectionToolbar"
    ).style.display = "none";



    document.getElementById(
        "selectHeader"
    ).style.display = "none";



    document
        .querySelectorAll(".checkbox-column")
        .forEach(col => {

            col.style.display =
                "none";
        });
}





function selectAllProducts() {

    document
        .querySelectorAll(
            ".select-checkbox"
        )
        .forEach(cb => {

            cb.checked = true;
        });
}





function deselectAllProducts() {

    document
        .querySelectorAll(
            ".select-checkbox"
        )
        .forEach(cb => {

            cb.checked = false;
        });
}





// DELETE

function deleteSelectedProducts() {

    const selected =
        document.querySelectorAll(
            ".select-checkbox:checked"
        );



    if (selected.length === 0) {

        alert(
            "No products selected!"
        );

        return;
    }



    const confirmDelete =
        confirm(
            "Delete selected products?"
        );



    if (!confirmDelete) return;



    let completed = 0;



    selected.forEach(cb => {

        fetch(
            "http://localhost:8080/InventoryWeb/delete",
            {

                method: "POST",

                headers: {

                    "Content-Type":
                    "application/x-www-form-urlencoded"
                },

                body:
                    "id=" + cb.value
            }
        )

        .then(() => {

            completed++;



            if (
                completed ===
                selected.length
            ) {

                loadProducts();

                disableSelectionMode();

                alert(
                    "Products deleted successfully!"
                );
            }
        });
    });
}





// MODALS

function openAddModal() {

    document.getElementById(
        "addModal"
    ).style.display = "block";
}





function closeAddModal() {

    document.getElementById(
        "addModal"
    ).style.display = "none";
}





function openEditModal(
    id,
    name,
    quantity,
    price
) {

    document.getElementById(
        "editModal"
    ).style.display = "block";



    document.getElementById(
        "editProductId"
    ).value = id;



    document.getElementById(
        "editProductName"
    ).value = name;



    document.getElementById(
        "editProductQuantity"
    ).value = quantity;



    document.getElementById(
        "editProductPrice"
    ).value = price;
}





function closeEditModal() {

    document.getElementById(
        "editModal"
    ).style.display = "none";
}





// ADD PRODUCT

function addProduct() {

    const name =
        document.getElementById(
            "productName"
        ).value.trim();



    const quantity =
        parseInt(
            document.getElementById(
                "productQuantity"
            ).value
        );



    const price =
        parseFloat(
            document.getElementById(
                "productPrice"
            ).value
        );



    // VALIDATION

    if (name === "") {

        alert(
            "Product name is required!"
        );

        return;
    }



    if (
        isNaN(quantity) ||
        quantity < 0
    ) {

        alert(
            "Quantity cannot be negative!"
        );

        return;
    }



    if (
        isNaN(price) ||
        price <= 0
    ) {

        alert(
            "Price must be greater than 0!"
        );

        return;
    }



    // DUPLICATE CHECK

    const duplicate =
        productsData.find(product =>

            product.name
            .toLowerCase() ===
            name.toLowerCase()
        );



    if (duplicate) {

        alert(
            "Product already exists!"
        );

        return;
    }



    fetch(
        "http://localhost:8080/InventoryWeb/add",
        {

            method: "POST",

            headers: {

                "Content-Type":
                "application/x-www-form-urlencoded"
            },

            body:
                "name=" +
                encodeURIComponent(name) +

                "&quantity=" +
                encodeURIComponent(quantity) +

                "&price=" +
                encodeURIComponent(price)
        }
    )

    .then(response => response.text())

    .then(() => {

        alert(
            "Product Added Successfully!"
        );



        closeAddModal();

        loadProducts();



        document.getElementById(
            "productName"
        ).value = "";



        document.getElementById(
            "productQuantity"
        ).value = "";



        document.getElementById(
            "productPrice"
        ).value = "";
    });
}





// UPDATE PRODUCT

function updateProduct() {

    const id =
        document.getElementById(
            "editProductId"
        ).value;



    const name =
        document.getElementById(
            "editProductName"
        ).value.trim();



    const quantity =
        parseInt(
            document.getElementById(
                "editProductQuantity"
            ).value
        );



    const price =
        parseFloat(
            document.getElementById(
                "editProductPrice"
            ).value
        );



    // VALIDATION

    if (name === "") {

        alert(
            "Product name is required!"
        );

        return;
    }



    if (
        isNaN(quantity) ||
        quantity < 0
    ) {

        alert(
            "Quantity cannot be negative!"
        );

        return;
    }



    if (
        isNaN(price) ||
        price <= 0
    ) {

        alert(
            "Price must be greater than 0!"
        );

        return;
    }



    fetch(
        "http://localhost:8080/InventoryWeb/update",
        {

            method: "POST",

            headers: {

                "Content-Type":
                "application/x-www-form-urlencoded"
            },

            body:
                "id=" +
                encodeURIComponent(id) +

                "&name=" +
                encodeURIComponent(name) +

                "&quantity=" +
                encodeURIComponent(quantity) +

                "&price=" +
                encodeURIComponent(price)
        }
    )

    .then(response => response.text())

    .then(data => {

        if (
            data.trim() === "success"
        ) {

            alert(
                "Product Updated Successfully!"
            );



            closeEditModal();

            loadProducts();
        }



        else {

            alert(
                "Failed to update product!"
            );
        }
    });
}





// THEME

function toggleTheme() {

    document.body.classList.toggle(
        "dark-mode"
    );



    const themeButton =
        document.getElementById(
            "themeButton"
        );



    if (
        document.body.classList.contains(
            "dark-mode"
        )
    ) {

        localStorage.setItem(
            "theme",
            "dark"
        );



        themeButton.innerHTML =
            '<i class="fa-solid fa-sun"></i>';
    }



    else {

        localStorage.setItem(
            "theme",
            "light"
        );



        themeButton.innerHTML =
            '<i class="fa-solid fa-moon"></i>';
    }
}





// LOGOUT

function logout() {

    const confirmLogout =
        confirm(
            "Are you sure you want to logout?"
        );



    if (confirmLogout) {

        localStorage.removeItem(
            "isLoggedIn"
        );



        window.location.href =
            "login.html";
    }
}