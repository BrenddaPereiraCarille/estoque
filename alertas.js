const secaoAlertas = document.getElementById("alertas");
const listaAlertas = document.getElementById("lista-alertas");
const semAlertas = document.getElementById("sem-alertas");
const todasAsTelas = [
  document.getElementById("painel"),
  document.getElementById("estoque"),
  secaoAlertas,
];
const linksDoMenu = document.querySelectorAll(".menu-lateral nav a");

function criarItemAlerta(produto) {
  const item = document.createElement("li");

  const nome = document.createElement("strong");
  nome.textContent = produto.nome;

  const detalhes = document.createElement("span");
  detalhes.textContent = `Saldo ${produto.saldo} · mínimo ${produto.quantidadeMinima}`;

  item.append(nome, detalhes);
  return item;
}

function atualizarAlertas() {
  const ativos = estado.produtos.filter((produto) => produto.ativo);
  const emAlerta = produtosEmAlerta(ativos);

  listaAlertas.replaceChildren(...emAlerta.map(criarItemAlerta));
  semAlertas.hidden = emAlerta.length > 0;
}

function mostrarAlertas() {
  atualizarAlertas();

  for (const secao of todasAsTelas) {
    secao.hidden = secao !== secaoAlertas;
  }
}

function esconderAlertas() {
  secaoAlertas.hidden = true;
}

linksDoMenu.forEach((link) => {
  link.addEventListener("click", () => {
    if (link.dataset.tela === "alertas") {
      mostrarAlertas();
    } else {
      esconderAlertas();
    }
  });
});


document.getElementById("link-novo-produto").addEventListener("click", () => {
  fecharMovimentacao();
  fecharDetalhe();
  abrirFormulario(null);
});