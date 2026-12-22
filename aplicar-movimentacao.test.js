const { criarProduto, aplicarMovimentacao } = require("./dados");

function estadoComProduto() {
  const produto = criarProduto(
    { nome: "Parafuso", codigo: "P1", categoria: "Fixação", preco: 1, quantidadeMinima: 0 },
    []
  );
  return { estado: { produtos: [produto], movimentacoes: [] }, produto };
}

describe("aplicarMovimentacao", () => {
  test("entrada aumenta o saldo do produto", () => {
    const { estado, produto } = estadoComProduto();
    const novo = aplicarMovimentacao(estado, produto.id, { tipo: "entrada", quantidade: 10 });
    expect(novo.produtos[0].saldo).toBe(10);
  });

  test("saída diminui o saldo do produto", () => {
    const { estado, produto } = estadoComProduto();
    const comEntrada = aplicarMovimentacao(estado, produto.id, { tipo: "entrada", quantidade: 10 });
    const novo = aplicarMovimentacao(comEntrada, produto.id, { tipo: "saida", quantidade: 4 });
    expect(novo.produtos[0].saldo).toBe(6);
  });

  test("registra a movimentação na lista do estado", () => {
    const { estado, produto } = estadoComProduto();
    const novo = aplicarMovimentacao(estado, produto.id, { tipo: "entrada", quantidade: 10 });
    expect(novo.movimentacoes).toHaveLength(1);
    expect(novo.movimentacoes[0].produtoId).toBe(produto.id);
    expect(novo.movimentacoes[0].saldoApos).toBe(10);
  });

  test("não altera o estado original", () => {
    const { estado, produto } = estadoComProduto();
    aplicarMovimentacao(estado, produto.id, { tipo: "entrada", quantidade: 10 });
    expect(estado.produtos[0].saldo).toBe(0);
    expect(estado.movimentacoes).toHaveLength(0);
  });

  test("bloqueia saída maior que o saldo", () => {
    const { estado, produto } = estadoComProduto();
    expect(() =>
      aplicarMovimentacao(estado, produto.id, { tipo: "saida", quantidade: 1 })
    ).toThrow();
  });

  test("produto inexistente lança erro", () => {
    const { estado } = estadoComProduto();
    expect(() =>
      aplicarMovimentacao(estado, "id-que-nao-existe", { tipo: "entrada", quantidade: 1 })
    ).toThrow("Produto não encontrado");
  });
});