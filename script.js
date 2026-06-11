// Data do primeiro encontro de vocês: 19/12/2024
// Em JavaScript, dezembro é 11 porque os meses começam em 0.
const dataEspecial = new Date(2024, 11, 19);

function updateCounter() {
  const hoje = new Date();
  const diff = hoje - dataEspecial;
  const dias = Math.floor(diff / (1000 * 60 * 60 * 24));

  document.getElementById("daysCounter").textContent = dias + " dias";
}

function showSecret() {
  const secret = document.getElementById("secret");
  secret.style.display = "block";

  createBurst();
}

function quiz(text) {
  document.getElementById("quizResult").textContent = text;
}

function createHearts() {
  const container = document.getElementById("hearts");

  for (let i = 0; i < 28; i++) {
    const heart = document.createElement("div");

    heart.className = "heart";
    heart.textContent = ["💜", "💕", "✨", "💘"][Math.floor(Math.random() * 4)];
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.animationDelay = Math.random() * 7 + "s";
    heart.style.animationDuration = 5 + Math.random() * 6 + "s";

    container.appendChild(heart);
  }
}

function createBurst() {
  for (let i = 0; i < 12; i++) {
    setTimeout(() => {
      const h = document.createElement("div");

      h.className = "heart";
      h.textContent = "💖";
      h.style.left = 45 + Math.random() * 10 + "vw";
      h.style.animationDuration = "3s";

      document.getElementById("hearts").appendChild(h);

      setTimeout(() => h.remove(), 3500);
    }, i * 120);
  }
}

createHearts();
updateCounter();
