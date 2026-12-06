const checkBtn = document.getElementById("checkBtn");
const answerInput = document.getElementById("answer");
const resultEl = document.getElementById("result");

checkBtn.addEventListener("click", () => {
  const userAnswer = Number(answerInput.value);
  resultEl.textContent = userAnswer === 15 ? "נכון מאוד!" : "נסה שוב";
});
