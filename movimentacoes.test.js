const { registrarMovimentacao } = require("./dados.js");

const produtoBase = {
  id: "p1",
  nome: "Camiseta branca M",
  codigo: "CAM-001",
  preco: 39.9,
  quantidadeMinima: 5,
  saldo: 10,
  ativo: true,
};

describe("registrarMovimentacao", () => {
  test("entrada soma ao saldo", () => {
    const { produto, movimentacao } = registrarMovimentacao(produtoBase, {
      tipo: "entrada",
      quantidade: 4,
    });

    expect(produto.saldo).toBe(14);
    expect(movimentacao).toMatchObject({
      produtoId: "p1",
      tipo: "entrada",
      quantidade: 4,
      saldoApos: 14,
    });
  });

  test("saída subtrai do saldo", () => {
    const { produto } = registrarMovimentacao(produtoBase, {
      tipo: "saida",
      quantidade: 3,
    });

    expect(produto.saldo).toBe(7);
  });

  test("não altera o produto original", () => {
    registrarMovimentacao(produtoBase, { tipo: "saida", quantidade: 3 });

    expect(produtoBase.saldo).toBe(10);
  });

  test("saída maior que o saldo é bloqueada", () => {
    expect(() =>
      registrarMovimentacao(produtoBase, { tipo: "saida", quantidade: 11 })
    ).toThrow("Saldo insuficiente para esta saída");
  });

  test("saída igual ao saldo zera o estoque", () => {
    const { produto } = registrarMovimentacao(produtoBase, {
      tipo: "saida",
      quantidade: 10,
    });

    expect(produto.saldo).toBe(0);
  });

  test("quantidade deve ser maior que zero", () => {
    expect(() =>
      registrarMovimentacao(produtoBase, { tipo: "entrada", quantidade: 0 })
    ).toThrow("Quantidade deve ser maior que zero");
  });

  test("quantidade deve ser inteira", () => {
    expect(() =>
      registrarMovimentacao(produtoBase, { tipo: "entrada", quantidade: 2.5 })
    ).toThrow("Quantidade deve ser um número inteiro");
  });

  test("tipo inválido é recusado", () => {
    expect(() =>
      registrarMovimentacao(produtoBase, { tipo: "ajuste", quantidade: 1 })
    ).toThrow("Tipo de movimentação inválido");
  });

  test("guarda a observação quando informada", () => {
    const { movimentacao } = registrarMovimentacao(produtoBase, {
      tipo: "entrada",
      quantidade: 1,
      observacao: "Compra fornecedor X",
    });

    expect(movimentacao.observacao).toBe("Compra fornecedor X");
  });
});