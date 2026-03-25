const canvas = document.getElementById("heartsCanvas");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let hearts = [];

class Heart {
  constructor() {
    this.x = Math.random() * canvas.width;
    this.y = canvas.height + 50;
    this.size = Math.random() * 20 + 10;
    this.speed = Math.random() * 1.5 + 0.5;
    this.opacity = Math.random();
  }

  draw() {
    ctx.globalAlpha = this.opacity;
    ctx.fillStyle = "#ff4d6d";

    ctx.beginPath();
    let x = this.x;
    let y = this.y;
    let s = this.size;

    ctx.moveTo(x, y);
    ctx.bezierCurveTo(x, y - s, x - s, y - s, x - s, y);
    ctx.bezierCurveTo(x - s, y + s, x, y + s * 1.5, x, y + s * 2);
    ctx.bezierCurveTo(x, y + s * 1.5, x + s, y + s, x + s, y);
    ctx.bezierCurveTo(x + s, y - s, x, y - s, x, y);

    ctx.fill();

    // Texto dentro (L + S)
    ctx.globalAlpha = 1;
    ctx.fillStyle = "white";
    ctx.font = `${s}px Arial`;
    ctx.textAlign = "center";
    ctx.fillText("L+S", x, y + s / 2);
  }

  update() {
    this.y -= this.speed;
    if (this.y < -50) {
      this.y = canvas.height + 50;
      this.x = Math.random() * canvas.width;
    }
    this.draw();
  }
}

function initHearts() {
  for (let i = 0; i < 40; i++) {
    hearts.push(new Heart());
  }
}

function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  hearts.forEach(heart => heart.update());

  requestAnimationFrame(animate);
}

initHearts();
animate();

window.addEventListener("resize", () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
});