function generateNumber() {
  const minInput = document.querySelector(".input-min").value;
  const maxInput = document.querySelector(".input-max").value;

  const min = parseInt(minInput);
  const max = parseInt(maxInput);

  if (isNaN(min) || isNaN(max)) {
    alert("Por favor, digite números válidos!");
    return;
  }

  if (min > max) {
    alert("O número mínimo não pode ser maior que o máximo!");
    return;
  }

  const randomNumber = Math.floor(Math.random() * (max - min + 1)) + min;

  showResult(randomNumber);
}

function showResult(number) {
  let resultDiv = document.createElement("div");
  resultDiv.classList.add("result-number");
  resultDiv.textContent = `🎉 Número sorteado: ${number} 🎉`;

  document.body.appendChild(resultDiv);

  resultDiv.style.opacity = 0;
  setTimeout(() => (resultDiv.style.opacity = 1), 50);

  setTimeout(() => {
    resultDiv.style.opacity = 0;
    setTimeout(() => resultDiv.remove(), 500);
  }, 3000);
}
