
const menuBtn = document.getElementById("menuBtn");
const navbar = document.getElementById("navbar");
const themeBtn = document.getElementById("themeBtn");

// MOBILE MENU
menuBtn.addEventListener("click", () => {
    navbar.classList.toggle("show");

    menuBtn.textContent =
        navbar.classList.contains("show") ? "✕" : "☰";
});

// CLOSE MENU AFTER CLICK
document.querySelectorAll("#navbar a").forEach(link => {
    link.addEventListener("click", () => {
        navbar.classList.remove("show");
        menuBtn.textContent = "☰";
    });
});

// DARK / LIGHT MODE
themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark");

    themeBtn.textContent =
        document.body.classList.contains("dark") ? "☀" : "☾";
});

// SCROLL REVEAL ANIMATION
const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.15
});

document.querySelectorAll(".reveal").forEach(element => {
    observer.observe(element);
});
