const { criarProduto, aplicarMovimentacao, desativarNoEstado } = require("./dados");

function estadoComMovimentacao() {
  const produto = criarProduto(
    { nome: "Boné", codigo: "B1", categoria: "Acessórios", preco: 30, quantidadeMinima: 0 },
    []
  );
  const estado = { produtos: [produto], movimentacoes: [] };
  return aplicarMovimentacao(estado, produto.id, { tipo: "entrada", quantidade: 5 });
}

describe("desativarNoEstado", () => {
  test("marca o produto como inativo", () => {
    const estado = estadoComMovimentacao();
    const novo = desativarNoEstado(estado, estado.produtos[0].id);
    expect(novo.produtos[0].ativo).toBe(false);
  });

  test("mantém o histórico de movimentações", () => {
    const estado = estadoComMovimentacao();
    const novo = desativarNoEstado(estado, estado.produtos[0].id);
    expect(novo.movimentacoes).toHaveLength(1);
  });

  test("não altera o estado original", () => {
    const estado = estadoComMovimentacao();
    desativarNoEstado(estado, estado.produtos[0].id);
    expect(estado.produtos[0].ativo).toBe(true);
  });

  test("produto inexistente lança erro", () => {
    const estado = estadoComMovimentacao();
    expect(() => desativarNoEstado(estado, "nao-existe")).toThrow("Produto não encontrado");
  });
});