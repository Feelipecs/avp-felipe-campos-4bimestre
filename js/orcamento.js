const formulario = document.querySelector("#formulario");
const endereco = document.querySelector("#endereco");
const servico = document.querySelector("#servico");
const data = document.querySelector("#data");
const resultado = document.querySelector("#resultado");
const total = document.querySelector("#total");

const formCadastro = document.querySelector("#formCadastro");
const novoNome = document.querySelector("#novoNome");
const novoPreco = document.querySelector("#novoPreco");
const avisoCadastro = document.querySelector("#avisoCadastro");

const servicos = [
  { nome: "Encanamento", preco: 150 },
  { nome: "Afiação", preco: 40 },
  { nome: "Reparos simples", preco: 80 },
  { nome: "Reparos complexos", preco: 300 }
];

let extras = JSON.parse(localStorage.getItem("servicosExtras")) || [];
let pedidos = JSON.parse(localStorage.getItem("pedidos")) || [];

const hoje = new Date();

const ano = hoje.getFullYear();
const mes = String(hoje.getMonth() + 1).padStart(2, "0");
const dia = String(hoje.getDate()).padStart(2, "0");

data.min = `${ano}-${mes}-${dia}`;

function adicionarOpcao(nome, preco) {
  const opcao = document.createElement("option");

  opcao.value = servicos.length - 1;
  opcao.textContent = nome + " - R$ " + preco.toFixed(2);

  servico.appendChild(opcao);
}

for (let i = 0; i < extras.length; i++) {
  servicos.push(extras[i]);
  adicionarOpcao(extras[i].nome, extras[i].preco);
}

servico.addEventListener("change", function () {
  if (servico.value === "") {
    total.textContent = "R$ 0,00";
  } else {
    const escolhido = servicos[Number(servico.value)];

    total.textContent = "R$ " + escolhido.preco.toFixed(2).replace(".", ",");
  }
});

formulario.addEventListener("submit", function (event) {
  event.preventDefault();

  if (endereco.value.trim() === "" || servico.value === "" ||
      data.value === "" || data.value < data.min) {

    resultado.textContent = "Preencha todos os campos corretamente.";
    resultado.className = "alert alert-warning mt-3";
    return;
  }

  const escolhido = servicos[Number(servico.value)];

  const pedido = {
    id: Date.now(),
    servico: escolhido.nome,
    endereco: endereco.value.trim(),
    preco: escolhido.preco,
    data: data.value.split("-").reverse().join("/"),
    status: "Aguardando aprovação"
  };

  pedidos.push(pedido);

  try {
    localStorage.setItem("pedidos", JSON.stringify(pedidos));
  } catch (erro) {
    pedidos.pop();
    resultado.textContent = "Não foi possível salvar o pedido.";
    resultado.className = "alert alert-danger mt-3";
    return;
  }

  resultado.textContent = "Pedido solicitado com sucesso! Total: R$ "
    + escolhido.preco.toFixed(2).replace(".", ",");

  resultado.className = "alert alert-success mt-3";

  formulario.reset();
  total.textContent = "R$ 0,00";
});

formCadastro.addEventListener("submit", function (event) {
  event.preventDefault();

  const nome = novoNome.value.trim();
  const preco = Number(novoPreco.value);

  if (nome === "" || preco <= 0) {
    avisoCadastro.textContent = "Informe nome e preço válidos.";
    avisoCadastro.className = "alert alert-warning mt-3";
    return;
  }

  const novoServico = {
    nome: nome,
    preco: preco
  };

  extras.push(novoServico);

  try {
    localStorage.setItem("servicosExtras", JSON.stringify(extras));
  } catch (erro) {
    extras.pop();
    avisoCadastro.textContent = "Erro ao salvar o serviço.";
    avisoCadastro.className = "alert alert-danger mt-3";
    return;
  }

  servicos.push(novoServico);
  adicionarOpcao(nome, preco);

  avisoCadastro.textContent = "Serviço cadastrado com sucesso!";
  avisoCadastro.className = "alert alert-success mt-3";

  formCadastro.reset();
});