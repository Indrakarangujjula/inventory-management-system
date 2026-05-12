window.onload = () => {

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



    loadDashboard();
};





function loadDashboard() {

    fetch("http://localhost:8080/InventoryWeb/view")

    .then(response => response.text())

    .then(data => {

        processDashboardData(data);

    });
}





function processDashboardData(data) {

    const parser = new DOMParser();

    const htmlDoc =
        parser.parseFromString(data, "text/html");



    const rows =
        htmlDoc.querySelectorAll("table tr");



    let totalProducts = 0;

    let totalStock = 0;

    let totalValue = 0;



    let inStockCount = 0;

    let lowStockCount = 0;

    let outOfStockCount = 0;



    const tableBody =
        document.getElementById(
            "lowStockTableBody"
        );



    tableBody.innerHTML = "";



    rows.forEach((row, index) => {

        if (index === 0) return;



        const cols =
            row.querySelectorAll("td");



        if (cols.length < 4) return;



        const id =
            cols[0].textContent.trim();



        const name =
            cols[1].textContent.trim();



        const quantity =
            parseInt(
                cols[2].textContent.trim()
            );



        const price =
            parseFloat(
                cols[3].textContent.trim()
            );



        totalProducts++;

        totalStock += quantity;

        totalValue += quantity * price;



        if (quantity === 0) {

            outOfStockCount++;



            const tr =
                document.createElement("tr");



            tr.innerHTML = `

                <td>${id}</td>

                <td>${name}</td>

                <td>${quantity}</td>

                <td class="low-stock">

                    Out Of Stock

                </td>
            `;



            tableBody.appendChild(tr);
        }



        else if (
            quantity > 0 &&
            quantity < 10
        ) {

            lowStockCount++;



            const tr =
                document.createElement("tr");



            tr.innerHTML = `

                <td>${id}</td>

                <td>${name}</td>

                <td>${quantity}</td>

                <td class="low-stock">

                    Low Stock

                </td>
            `;



            tableBody.appendChild(tr);
        }



        else {

            inStockCount++;
        }
    });



    document.getElementById(
        "totalProducts"
    ).textContent = totalProducts;



    document.getElementById(
        "totalStock"
    ).textContent = totalStock;



    document.getElementById(
        "totalValue"
    ).textContent =
        totalValue.toLocaleString("en-IN");



    document.getElementById(
        "inStockCount"
    ).textContent = inStockCount;



    document.getElementById(
        "lowStockAnalytics"
    ).textContent = lowStockCount;



    document.getElementById(
        "outOfStockCount"
    ).textContent = outOfStockCount;
}





function openQuickAdd() {

    window.location.href =
        "products.html?openAdd=true";
}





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