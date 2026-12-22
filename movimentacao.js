const secaoMovimentacao = document.getElementById("formulario-movimentacao");
const tituloMovimentacao = document.getElementById("titulo-movimentacao");
const formMovimentacao = document.getElementById("form-movimentacao");
const campoQuantidade = document.getElementById("campo-quantidade");
const campoObservacao = document.getElementById("campo-observacao");
const erroMovimentacao = document.getElementById("erro-movimentacao");
const cancelarMovimentacao = document.getElementById("cancelar-movimentacao");

let movimentacaoEmAndamento = null;

function abrirMovimentacao(produto, tipo) {
  fecharFormulario();

  movimentacaoEmAndamento = { produto, tipo };
  tituloMovimentacao.textContent = `${tipo === "entrada" ? "Entrada" : "Saída"}: ${produto.nome}`;
  campoQuantidade.value = "";
  campoObservacao.value = "";
  erroMovimentacao.textContent = "";
  secaoMovimentacao.hidden = false;
  secaoMovimentacao.scrollIntoView({ behavior: "smooth", block: "center" });
  campoQuantidade.focus();
}

function fecharMovimentacao() {
  movimentacaoEmAndamento = null;
  secaoMovimentacao.hidden = true;
}

function salvarMovimentacao(evento) {
  evento.preventDefault();

  if (!movimentacaoEmAndamento) {
    return;
  }

  try {
    estado = aplicarMovimentacao(estado, movimentacaoEmAndamento.produto.id, {
      tipo: movimentacaoEmAndamento.tipo,
      quantidade: Number(campoQuantidade.value),
      observacao: campoObservacao.value,
    });
  } catch (erro) {
    erroMovimentacao.textContent = erro.message;
    return;
  }

  mostrarAviso(salvarEstado(estado));
  fecharMovimentacao();
  atualizarPainel();
  render();
}

formMovimentacao.addEventListener("submit", salvarMovimentacao);
cancelarMovimentacao.addEventListener("click", fecharMovimentacao);

document.getElementById("novo-produto").addEventListener("click", fecharMovimentacao);

document.getElementById("lista-produtos").addEventListener("click", (evento) => {
  const botao = evento.target.closest("button[data-acao]");

  if (!botao) {
    return;
  }

  const acao = botao.dataset.acao;

  if (acao === "editar") {
    fecharMovimentacao();
    return;
  }

  if (acao !== "entrada" && acao !== "saida") {
    return;
  }

  const produto = estado.produtos.find((item) => item.id === botao.dataset.produtoId);

  if (produto) {
    abrirMovimentacao(produto, acao);
  }
});