const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");

/* NO BUTTON RUNS AWAY */
noBtn.addEventListener("mouseover", () => {
  const x = Math.random() * (window.innerWidth - 150);
  const y = Math.random() * (window.innerHeight - 150);

  noBtn.style.left = `${x}px`;
  noBtn.style.top = `${y}px`;
});

/* YES BUTTON FINAL PAGE + 💋 */
yesBtn.addEventListener("click", () => {
  document.body.innerHTML = `
    <div class="final-page">
      <h1>YAYYYYY 💘</h1>
      <h2>Kavish said YES 🥹🌹</h2>
      <p>Now note this...</p>
      <h3>You're stuck with me forever 😌💍</h3>
      <p class="small-text">
        No refunds. No returns. Only cuddles and chaos 💖
      </p>
    </div>
  `;

  for (let i = 0; i < 30; i++) {
    createKiss();
  }
});

/* CREATE KISSES */
function createKiss() {
  const kiss = document.createElement("div");
  kiss.innerHTML = "💋";
  kiss.classList.add("kiss");

  kiss.style.left = Math.random() * window.innerWidth + "px";
  kiss.style.top = "-20px";
  kiss.style.fontSize = Math.random() * 30 + 20 + "px";

  document.body.appendChild(kiss);

  setTimeout(() => {
    kiss.remove();
  }, 4000);
}
