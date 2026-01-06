// Page navigation
let currentPage = 0;
const pages = document.querySelectorAll(".page");

function nextPage() {
    pages[currentPage].classList.remove("active");
    currentPage++;
    if (currentPage < pages.length) {
        pages[currentPage].classList.add("active");
    }
}

// Flower sprinkle effect
const sprinkles = document.getElementById("sprinkles");
const items = ["🌸", "🌹", "🌺", "💮", "🌷"];

setInterval(() => {
    const s = document.createElement("span");
    s.innerHTML = items[Math.floor(Math.random() * items.length)];
    s.style.left = Math.random() * 100 + "vw";
    s.style.animationDuration = (4 + Math.random() * 4) + "s";
    sprinkles.appendChild(s);

    setTimeout(() => s.remove(), 8000);
}, 280);
