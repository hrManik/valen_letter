const container = document.getElementById("envelopeContainer");
let opened = false;

container.addEventListener("click", () => {
    if (!opened) {
        container.classList.add("open");
        createHearts();
        opened = true;
    }
});

function createHearts() {
    for (let i = 0; i < 25; i++) {
        const heart = document.createElement("div");
        heart.classList.add("heart");
        heart.innerHTML = "❤️";

        heart.style.left = Math.random() * window.innerWidth + "px";
        heart.style.top = window.innerHeight + "px";
        heart.style.animationDuration = (Math.random() * 3 + 2) + "s";

        document.body.appendChild(heart);

        setTimeout(() => {
            heart.remove();
        }, 4000);
    }
}

document.addEventListener("click", function () {
    music.play();
}, { once: true });


const music = document.getElementById("bgMusic");
const musicBtn = document.getElementById("musicBtn");

musicBtn.addEventListener("click", function () {

    if (music.paused) {
        music.play();
        musicBtn.innerHTML = "⏸";
    } else {
        music.pause();
        musicBtn.innerHTML = "▶";
    }

});
