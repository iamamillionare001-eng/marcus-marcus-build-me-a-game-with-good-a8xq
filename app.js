document.addEventListener("DOMContentLoaded", () => {
  const btn = document.getElementById("action-btn");
  const label = document.getElementById("score-label");
  let count = 0;
  if (btn && label) {
    btn.addEventListener("click", () => {
      count += 1;
      label.textContent = "Interactions: " + count;
      btn.style.transform = "scale(0.96)";
      setTimeout(() => { btn.style.transform = ""; }, 100);
    });
  }
  console.log("M.A.R.C.U.S. application initialized: marcus build me a game with good gra");
});