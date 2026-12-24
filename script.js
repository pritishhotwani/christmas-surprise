
const startButton = document.getElementById("start");
const intro = document.getElementById("intro");
const scene = document.getElementById("tree-scene");
const treeWorld = document.querySelector(".tree-world");
const message = document.getElementById("christmas-message");

// START BUTTON
startButton.addEventListener("click", () => {
    intro.classList.add("hide");

    setTimeout(() => {
        scene.classList.add("show");
    }, 700);

    setTimeout(() => {
        message.classList.add("show");
    }, 4000);
});

// SNOW GENERATOR
const snowfall = document.getElementById("snowfall");

for (let i = 0; i < 120; i++) {
    const snowflake = document.createElement("div");

    snowflake.classList.add("snowflake");

    const size = Math.random() * 4 + 1;

    snowflake.style.width = `${size}px`;
    snowflake.style.height = `${size}px`;

    snowflake.style.left = `${Math.random() * 100}%`;
    snowflake.style.opacity = Math.random() * 0.7 + 0.2;

    snowflake.style.animationDuration =
        `${Math.random() * 8 + 5}s`;

    snowflake.style.animationDelay =
        `${Math.random() * -15}s`;

    snowfall.appendChild(snowflake);
}

// MOUSE PARALLAX
let mouseX = 0;
let mouseY = 0;

window.addEventListener("mousemove", (event) => {
    mouseX = (event.clientX / window.innerWidth - 0.5) * 2;
    mouseY = (event.clientY / window.innerHeight - 0.5) * 2;

    treeWorld.style.transform = `
        translate(calc(-50% + ${mouseX * 15}px),
                  calc(-50% + ${mouseY * 10}px))
        rotateY(${mouseX * 5}deg)
        rotateX(${-mouseY * 3}deg)
    `;
});
