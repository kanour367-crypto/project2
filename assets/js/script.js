// Live Clock
function updateClock() {
    const clock = document.getElementById("clock");
    const now = new Date();
    clock.textContent = now.toLocaleTimeString();
}
setInterval(updateClock, 1000);

// Expandable Card
document.querySelectorAll(".expandable").forEach(card => {
    card.addEventListener("click", () => {
        card.classList.toggle("active");
    });
});

// Random Color Generator
document.getElementById("colorBtn").addEventListener("click", () => {
    const randomColor = "#" + Math.floor(Math.random()*16777215).toString(16);
    document.getElementById("colorValue").textContent = randomColor;
    document.getElementById("colorCard").style.background = randomColor;
});

// Theme Toggle
document.getElementById("themeToggle").addEventListener("click", () => {
    document.body.classList.toggle("dark");
});