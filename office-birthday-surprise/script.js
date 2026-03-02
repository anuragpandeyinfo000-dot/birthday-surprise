function start() {
    let name = document.getElementById("nameInput").value;

    if (name === "") {
        alert("Please enter name");
        return;
    } document.getElementById("music").play();

    document.getElementById("startScreen").classList.add("hidden");
    document.getElementById("mainContent").classList.remove("hidden");

    document.getElementById("title").innerHTML =
        "🎉 Happy Birthday " + name + " 🎉";

    typeWriter("Wishing you success, happiness and great achievements ahead!");
}

function typeWriter(text) {
    let i = 0;
    let speed = 50;

    function typing() {
        if (i < text.length) {
            document.getElementById("message").innerHTML += text.charAt(i);
            i++;
            setTimeout(typing, speed);
        }
    }
    typing();
}

function cutCake() {
    document.querySelector(".flame").style.display = "none";
    startConfetti(); document.querySelector(".cake").classList.add("cut");

}

/* Confetti */
const canvas = document.getElementById("confetti");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let particles = [];

function startConfetti() {
    for (let i = 0; i < 150; i++) {
        particles.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            r: Math.random() * 5,
            d: Math.random() * 5
        });
    }
    animate();
}

function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = "white";
        ctx.fill();
        p.y += p.d;
        if (p.y > canvas.height) p.y = 0;
    });
    requestAnimationFrame(animate);
}
