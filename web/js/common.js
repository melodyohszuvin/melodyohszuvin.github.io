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
        toggleButton.style.color = ""
    }
});

//for dropdown questions

const questions = document.querySelectorAll(".faq-question, .before-question");

questions.forEach((question) => {
    question.addEventListener("click", () => {

        const item = question.parentElement;
        item.classList.toggle("open");

        const icon = question.querySelector(".faq-icon, .before-icon");
        if (item.classList.contains("open")) {
            icon.innerHTML = "&minus;";
        } else {
            icon.innerHTML = "+";
        }
    });
});

//footer
gsap.registerPlugin(SplitText, ScrollTrigger);
const footerSplit = new SplitText('.footer-bg-text', {
});

gsap.from(footerSplit.chars, {
    scrollTrigger: ".footer-bg-text",
    yPercent: 100,
    opacity: 0,
    duration: 1.9,
    stagger: 0.1
});
