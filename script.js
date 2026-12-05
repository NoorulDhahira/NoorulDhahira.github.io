// 1. Your initials
const INITIALS = "ND";

// 2. Dark / light mode button
const themeBtn = document.getElementById("theme-btn");
themeBtn.addEventListener("click", function () {
  document.body.classList.toggle("dark");
  const isDark = document.body.classList.contains("dark");
  themeBtn.textContent = isDark ? "Light mode" : "Dark mode";
  drawMonogram();
});

// 3. Current year in the footer
document.getElementById("year").textContent = new Date().getFullYear();

// 4. Dot monogram (replaces a photo)
const canvas = document.getElementById("mono");
const ctx = canvas.getContext("2d");
const GRID = 24;
const SIZE = canvas.width;
const STEP = SIZE / GRID;
let letterDots = [];

function findLetterDots() {
  const hidden = document.createElement("canvas");
  hidden.width = GRID;
  hidden.height = GRID;
  const h = hidden.getContext("2d");
  h.fillStyle = "#000";
  h.font = "bold 15px Arial";
  h.textAlign = "center";
  h.textBaseline = "middle";
  h.fillText(INITIALS, GRID / 2, GRID / 2 + 1);
  const pixels = h.getImageData(0, 0, GRID, GRID).data;
  letterDots = [];
  for (let row = 0; row < GRID; row++) {
    for (let col = 0; col < GRID; col++) {
      const alpha = pixels[(row * GRID + col) * 4 + 3];
      letterDots.push(alpha > 100);
    }
  }
}

function drawMonogram() {
  const styles = getComputedStyle(document.body);
  const accent = styles.getPropertyValue("--accent");
  const tint = styles.getPropertyValue("--tint");
  ctx.clearRect(0, 0, SIZE, SIZE);
  for (let row = 0; row < GRID; row++) {
    for (let col = 0; col < GRID; col++) {
      const isLetter = letterDots[row * GRID + col];
      ctx.fillStyle = isLetter ? accent : tint;
      ctx.beginPath();
      ctx.arc(col * STEP + STEP / 2, row * STEP + STEP / 2, isLetter ? STEP * 0.4 : STEP * 0.12, 0, Math.PI * 2);
      ctx.fill();
    }
  }
}

findLetterDots();
drawMonogram();