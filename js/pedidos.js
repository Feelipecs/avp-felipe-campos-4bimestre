const formulario = document.querySelector("#formulario");
const inputADM = document.querySelector("#ADM");
const resultadoADM = document.querySelector("#resultadoADM");
const painelADM = document.querySelector("#painelADM");
const listaPedidos = document.querySelector("#listaPedidos");
const modelo = document.querySelector("#modelo");
const filtro = document.querySelector("#filtro");
const sair = document.querySelector("#sair");
const aviso = document.querySelector("#aviso");

let administrador = false;

let pedidos = JSON.parse(localStorage.getItem("pedidos")) || [];

formulario.addEventListener("submit", function (event) {
  event.preventDefault();

  if (inputADM.value === "Admin") {
    administrador = true;

    painelADM.classList.remove("d-none");

    resultadoADM.textContent = "Acesso aprovado!";
    resultadoADM.className = "alert alert-success mt-3";

    mostrarPedidos();

  } else {
    encerrarAcesso();
  }

  inputADM.value = "";
});

function encerrarAcesso() {
  administrador = false;

  painelADM.classList.add("d-none");
  listaPedidos.innerHTML = "";

  resultadoADM.textContent = "Volte sempre!";
  resultadoADM.className = "alert alert-info mt-3";
}

sair.addEventListener("click", encerrarAcesso);

function atualizarResumo() {
  let aguardando = 0;
  let confirmados = 0;
  let andamento = 0;
  let concluidos = 0;

  for (let i = 0; i < pedidos.length; i++) {
    if (pedidos[i].status === "Aguardando aprovação") {
      aguardando++;

    } else if (pedidos[i].status === "Serviço confirmado") {
      confirmados++;

    } else if (pedidos[i].status === "Em andamento") {
      andamento++;

    } else if (pedidos[i].status === "Concluído") {
      concluidos++;
    }
  }

  document.querySelector("#total0").textContent = aguardando;
  document.querySelector("#total1").textContent = confirmados;
  document.querySelector("#total2").textContent = andamento;
  document.querySelector("#total3").textContent = concluidos;
}

function mostrarPedidos() {
  if (administrador === false) {
    return;
  }

  listaPedidos.innerHTML = "";

  for (let i = 0; i < pedidos.length; i++) {
    const pedido = pedidos[i];

    if (filtro.value !== "" && filtro.value !== pedido.status) {
      continue;
    }

    const card = modelo.content.cloneNode(true);

    card.querySelector("h3").textContent = pedido.servico;

    card.querySelector("p").textContent =
      "Endereço: " + pedido.endereco +
      " | Data: " + pedido.data;

    if (pedido.preco !== undefined) {
      card.querySelector("p").textContent +=
        " | R$ " + pedido.preco.toFixed(2).replace(".", ",");
    }

    const select = card.querySelector("select");

    select.value = pedido.status;

    select.addEventListener("change", function () {
      atualizarStatus(i, select.value);
    });

    card.querySelector("button").addEventListener("click", function () {
      excluirPedido(i);
    });

    listaPedidos.appendChild(card);
  }

  if (listaPedidos.children.length === 0) {
    listaPedidos.textContent = "Nenhum pedido encontrado.";
  }

  atualizarResumo();
}

function atualizarStatus(i, novoStatus) {
  if (administrador === false) {
    return;
  }

  const anterior = pedidos[i].status;
  pedidos[i].status = novoStatus;

  try {
    localStorage.setItem("pedidos", JSON.stringify(pedidos));
  } catch (erro) {
    pedidos[i].status = anterior;
    mostrarPedidos();
    aviso.textContent = "Erro ao salvar.";
    aviso.className = "alert alert-danger";
    return;
  }

  mostrarPedidos();

  aviso.textContent = "Status atualizado com sucesso!";
  aviso.className = "alert alert-success";
}

function excluirPedido(i) {
  if (administrador === false) {
    return;
  }

  if (confirm("Deseja excluir este pedido?")) {
    const removido = pedidos.splice(i, 1)[0];

    try {
      localStorage.setItem("pedidos", JSON.stringify(pedidos));
    } catch (erro) {
      pedidos.splice(i, 0, removido);
      aviso.textContent = "Erro ao excluir.";
      aviso.className = "alert alert-danger";
      return;
    }

    mostrarPedidos();

    aviso.textContent = "Pedido excluído com sucesso!";
    aviso.className = "alert alert-success";
  }
}

filtro.addEventListener("change", mostrarPedidos);