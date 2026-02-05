const envelope = document.getElementById("envelope");
const letter = document.getElementById("letter");
const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const response = document.getElementById("response");

// Abrir carta
envelope.addEventListener("click", () => {
  envelope.style.display = "none";
  letter.classList.remove("hidden");
  createHearts();
});

// Botón sí
yesBtn.addEventListener("click", () => {
  response.innerHTML = "💖 Sabía que dirías que sí 💖<br>Te amo mucho 😘";
  createHearts();
});

// Botón no (se mueve)
noBtn.addEventListener("mouseover", () => {
  const x = Math.random() * 200 - 100;
  const y = Math.random() * 200 - 100;
  noBtn.style.transform = `translate(${x}px, ${y}px)`;
});

// Corazones flotando
function createHearts() {
  for (let i = 0; i < 15; i++) {
    const heart = document.createElement("div");
    heart.innerHTML = "💖";
    heart.style.position = "fixed";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.top = "100vh";
    heart.style.fontSize = "20px";
    heart.style.animation = "floatUp 3s linear";
    document.body.appendChild(heart);

    setTimeout(() => heart.remove(), 3000);
  }
}

// Animación corazones
const style = document.createElement("style");
style.innerHTML = `
@keyframes floatUp {
  from { transform: translateY(0); opacity: 1; }
  to { transform: translateY(-100vh); opacity: 0; }
}
`;
document.head.appendChild(style);
