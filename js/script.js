const formulario = document.querySelector("#formulario");
const inputNome = document.querySelector("#nome");
const inputIdade = document.querySelector("#idade");
const resultado = document.querySelector("#resultado");

formulario.addEventListener("submit", function (event) {
  event.preventDefault();

  const nome = inputNome.value.trim();
  const idade = Number(inputIdade.value);

  if (nome === "") {
    resultado.textContent = "Informe seu nome.";
    resultado.className = "alert alert-warning mt-3";

  } else if (idade >= 18) {
    resultado.textContent = "Olá, " + nome + "! Você é maior de idade.";
    resultado.className = "alert alert-success mt-3";

  } else {
    resultado.textContent = "Olá, " + nome + "! Você é menor de idade.";
    resultado.className = "alert alert-danger mt-3";
  }
});