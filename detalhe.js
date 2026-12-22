const secaoDetalhe = document.getElementById("detalhe-produto");
const tituloDetalhe = document.getElementById("titulo-detalhe");
const dadosDetalhe = document.getElementById("dados-detalhe");
const historicoDetalhe = document.getElementById("historico-detalhe");
const semHistorico = document.getElementById("sem-historico");
const botaoDesativar = document.getElementById("desativar-produto");
const botaoFecharDetalhe = document.getElementById("fechar-detalhe");

let produtoDetalhado = null;

function linhaDado(rotulo, valor) {
  const termo = document.createElement("dt");
  termo.textContent = rotulo;

  const definicao = document.createElement("dd");
  definicao.textContent = valor;

  return [termo, definicao];
}

function criarLinhaMovimentacao(movimentacao) {
  const item = document.createElement("li");
  const tipo = movimentacao.tipo === "entrada" ? "Entrada" : "Saída";
  const sinal = movimentacao.tipo === "entrada" ? "+" : "-";
  const data = new Date(movimentacao.data).toLocaleString("pt-BR");
  const observacao = movimentacao.observacao ? ` · ${movimentacao.observacao}` : "";

  item.textContent = `${data} · ${tipo} ${sinal}${movimentacao.quantidade} · saldo ${movimentacao.saldoApos}${observacao}`;
  return item;
}

function abrirDetalhe(produto) {
  fecharFormulario();
  fecharMovimentacao();

  produtoDetalhado = produto;
  tituloDetalhe.textContent = produto.nome;

  dadosDetalhe.replaceChildren(
    ...linhaDado("Código", produto.codigo),
    ...linhaDado("Categoria", produto.categoria || "Sem categoria"),
    ...linhaDado("Preço", formatarMoeda(produto.preco)),
    ...linhaDado("Quantidade mínima", String(produto.quantidadeMinima)),
    ...linhaDado("Saldo atual", String(produto.saldo))
  );

  const historico = historicoDoProduto(estado.movimentacoes, produto.id);
  historicoDetalhe.replaceChildren(...historico.map(criarLinhaMovimentacao));
  semHistorico.hidden = historico.length > 0;

  secaoDetalhe.hidden = false;
  secaoDetalhe.scrollIntoView({ behavior: "smooth", block: "center" });
}

function fecharDetalhe() {
  produtoDetalhado = null;
  secaoDetalhe.hidden = true;
}

function desativarAtual() {
  if (!produtoDetalhado) {
    return;
  }

  const confirmado = confirm(
    `Desativar "${produtoDetalhado.nome}"? O histórico será mantido.`
  );

  if (!confirmado) {
    return;
  }

  estado = desativarNoEstado(estado, produtoDetalhado.id);
  mostrarAviso(salvarEstado(estado));
  fecharDetalhe();
  atualizarPainel();
  render();
}

botaoDesativar.addEventListener("click", desativarAtual);
botaoFecharDetalhe.addEventListener("click", fecharDetalhe);
document.getElementById("novo-produto").addEventListener("click", fecharDetalhe);

document.getElementById("lista-produtos").addEventListener("click", (evento) => {
  const botao = evento.target.closest("button[data-acao]");

  if (!botao) {
    return;
  }

  const acao = botao.dataset.acao;

  if (acao === "detalhe") {
    const produto = estado.produtos.find((item) => item.id === botao.dataset.produtoId);

    if (produto) {
      abrirDetalhe(produto);
    }
    return;
  }

  if (acao === "entrada" || acao === "saida" || acao === "editar") {
    fecharDetalhe();
  }
});