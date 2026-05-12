window.onload = () => {

    // LOAD SAVED THEME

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
};





function login() {

    const username =
        document.getElementById("username")
        .value
        .trim();



    const password =
        document.getElementById("password")
        .value
        .trim();



    if (
        username === "admin" &&
        password === "admin123"
    ) {

        localStorage.setItem(
            "isLoggedIn",
            "true"
        );



        window.location.href =
            "dashboard.html";
    }



    else {

        document.getElementById(
            "errorMessage"
        ).textContent =

        "Invalid username or password!";
    }
}





// ENTER KEY SUPPORT

document.addEventListener(
    "keypress",
    function(event) {

        if (event.key === "Enter") {

            login();
        }
    }
);





// THEME TOGGLE

function toggleTheme() {

    document.body.classList.toggle(
        "dark-mode"
    );



    const themeButton =
        document.getElementById(
            "themeButton"
        );



    // DARK MODE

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



    // LIGHT MODE

    else {

        localStorage.setItem(
            "theme",
            "light"
        );



        themeButton.innerHTML =
            '<i class="fa-solid fa-moon"></i>';
    }
}