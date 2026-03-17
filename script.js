const colors = [
  { hex: "#780808", name: "dark red" },
  { hex: "#d60000", name: "red" },
  { hex: "#eb267e", name: "magenta" },
  { hex: "#ff9ed2", name: "baby pink" },
  { hex: "#ff69b4", name: "pink" },
  { hex: "#c36cf5", name: "lavender" },
  { hex: "#8900bf", name: "purple" },
  { hex: "#4a0080", name: "indigo" },
  { hex: "#829dff", name: "baby blue" },
  { hex: "#265eed", name: "blue" },
  { hex: "#0f1485", name: "dark blue" },
  { hex: "#02e6d3", name: "turquoise" },
  { hex: "#20e6e6", name: "cyan" },
  { hex: "#20B2AA", name: "teal" },
  { hex: "#88cf96", name: "pistachio" },
  { hex: "#8fff73", name: "lime" },
  { hex: "#096116", name: "green" },
  { hex: "#1d3d22", name: "dark green" },
  { hex: "#3b5c21", name: "olive" },
  { hex: "#ffe736", name: "yellow" },
  { hex: "#fffd94", name: "batter yellow" },
  { hex: "#ff9d00", name: "orange" },
  { hex: "#e06c24", name: "dark orange" },
  { hex: "#f5896c", name: "salmon" },
  { hex: "#3d2315", name: "chocolate" },
  { hex: "#4a2c1c", name: "brown" },
  { hex: "#593e2f", name: "light brown" },
  { hex: "#4f202c", name: "burgundy" },
  { hex: "#66361c", name: "warm brown" },
  { hex: "#453229", name: "cold brown" },
  { hex: "#dbb69c", name: "beige" },
  { hex: "#b38768", name: "dark beige" },
  { hex: "#ffffff", name: "white" },
  { hex: "#fff4e0", name: "warm white" },
  { hex: "#e4f1f5", name: "cold white" },
  { hex: "#c4c4c4", name: "light gray" },
  { hex: "#8f8f8f", name: "gray" },
  { hex: "#474747", name: "dark gray" },
  { hex: "#000000", name: "black" }
];

const box = document.getElementById("colorBox");
const text = document.getElementById("colorName");

box.addEventListener("click", () => {
  const random = colors[Math.floor(Math.random() * colors.length)];
  box.style.backgroundColor = random.hex;
  text.textContent = random.name + " (" + random.hex + ")";
});

function goToAllColors() {
  window.location.href = "colors.html";
  }
