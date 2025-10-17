const btn = document.getElementById("changeBtn");
const colorCode = document.getElementById("colorCode");

function randomColor() {
  const chars = "0123456789ABCDEF";
  let color = "#";
  for (let i = 0; i < 6; i++) {
    color += chars[Math.floor(Math.random() * 16)];
  }
  return color;
}

btn.addEventListener("click", () => {
  const color1 = randomColor();
  const color2 = randomColor();
  document.body.style.background = `linear-gradient(to right, ${color1}, ${color2})`;
  colorCode.textContent = `${color1} → ${color2}`;
});
