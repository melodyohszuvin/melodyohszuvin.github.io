const toggleButton = document.getElementById("menu-toggle");

const menu = document.getElementById("mobile-menu");

toggleButton.addEventListener("click", () => {
    menu.classList.toggle("active");
    // Change icon
    if (menu.classList.contains("active")) {
        toggleButton.innerHTML = "&times;"; // × (cross)
        toggleButton.style.color = "var(--nav-light)"
    } else {
        toggleButton.innerHTML = "&#9776;"; // ☰ (hamburger)
        toggleButton.style.color = "var(--nav-dark)"
    }
});
