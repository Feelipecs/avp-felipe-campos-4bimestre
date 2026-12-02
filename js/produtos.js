const formulario = document.querySelector("#formulario");
const nome = document.querySelector("#nome");
const preco = document.querySelector("#preco");
const foto = document.querySelector("#foto");
const previa = document.querySelector("#previa");
const mensagem = document.querySelector("#mensagem");
const lista = document.querySelector("#lista-produtos");
const modelo = document.querySelector("#modelo");
const busca = document.querySelector("#busca");

let produtos = JSON.parse(localStorage.getItem("produtos")) || [];
let imagem = "";

function mostrarMensagem(texto, tipo) {
  mensagem.textContent = texto;
  mensagem.className = "alert alert-" + tipo + " mt-3";
}

foto.addEventListener("change", function () {
  const arquivo = foto.files[0];

  imagem = "";
  previa.classList.add("d-none");

  if (!arquivo) {
    return;
  }

  const tipos = ["image/png", "image/jpeg", "image/webp"];

  if (arquivo.size > 500 * 1024 || !tipos.includes(arquivo.type)) {
    mostrarMensagem("Imagem inválida ou maior que 500 KB.", "danger");
    foto.value = "";
    return;
  }

  const leitor = new FileReader();

  leitor.onload = function () {
    if (foto.files[0] !== arquivo) {
      return;
    }

    imagem = leitor.result;
    previa.src = imagem;
    previa.classList.remove("d-none");
  };

  leitor.onerror = function () {
    mostrarMensagem("Erro ao carregar a imagem.", "danger");
  };

  leitor.readAsDataURL(arquivo);
});

formulario.addEventListener("submit", function (event) {
  event.preventDefault();

  if (nome.value.trim() === "" || Number(preco.value) <= 0 || imagem === "") {
    mostrarMensagem("Preencha todos os campos corretamente.", "warning");
    return;
  }

  const produto = {
    nome: nome.value.trim(),
    preco: Number(preco.value),
    foto: imagem
  };

  produtos.push(produto);

  try {
    localStorage.setItem("produtos", JSON.stringify(produtos));
  } catch (erro) {
    produtos.pop();
    mostrarMensagem("Não foi possível salvar o produto.", "danger");
    return;
  }

  formulario.reset();

  imagem = "";
  previa.classList.add("d-none");

  mostrarMensagem("Produto cadastrado com sucesso!", "success");

  mostrarProdutos();
});

function mostrarProdutos() {
  lista.innerHTML = "";

  for (let i = 0; i < produtos.length; i++) {
    const produto = produtos[i];

    if (!produto.nome.toLowerCase().includes(busca.value.toLowerCase())) {
      continue;
    }

    const card = modelo.content.cloneNode(true);

    card.querySelector("img").src = produto.foto;
    card.querySelector("img").alt = produto.nome;
    card.querySelector("h3").textContent = produto.nome;

    card.querySelector("p").textContent =
      "R$ " + produto.preco.toFixed(2).replace(".", ",");

    card.querySelector("button").addEventListener("click", function () {
      excluirProduto(i);
    });

    lista.appendChild(card);
  }

  if (lista.children.length === 0) {
    lista.textContent = "Nenhum produto encontrado.";
  }
}

function excluirProduto(i) {
  if (confirm("Deseja excluir este produto?")) {
    const removido = produtos.splice(i, 1)[0];

    try {
      localStorage.setItem("produtos", JSON.stringify(produtos));
    } catch (erro) {
      produtos.splice(i, 0, removido);
      mostrarMensagem("Erro ao excluir produto.", "danger");
      return;
    }

    mostrarProdutos();
    mostrarMensagem("Produto excluído!", "success");
  }
}

busca.addEventListener("input", mostrarProdutos);

mostrarProdutos();