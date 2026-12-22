const { historicoDoProduto } = require("./dados.js");

const movimentacoes = [
  { id: "m1", produtoId: "p1", tipo: "entrada", quantidade: 10, saldoApos: 10, data: "2026-12-01T10:00:00Z" },
  { id: "m2", produtoId: "p2", tipo: "entrada", quantidade: 5, saldoApos: 5, data: "2026-12-02T10:00:00Z" },
  { id: "m3", produtoId: "p1", tipo: "saida", quantidade: 3, saldoApos: 7, data: "2026-12-03T10:00:00Z" },
  { id: "m4", produtoId: "p1", tipo: "entrada", quantidade: 1, saldoApos: 8, data: "2026-12-02T09:00:00Z" },
];

describe("historicoDoProduto", () => {
  test("devolve só as movimentações do produto pedido", () => {
    const resultado = historicoDoProduto(movimentacoes, "p1");

    expect(resultado.map((m) => m.id)).toEqual(["m3", "m4", "m1"]);
  });

  test("ordena da mais recente para a mais antiga", () => {
    const resultado = historicoDoProduto(movimentacoes, "p1");

    expect(resultado[0].data).toBe("2026-12-03T10:00:00Z");
    expect(resultado[2].data).toBe("2026-12-01T10:00:00Z");
  });

  test("devolve lista vazia para produto sem movimentações", () => {
    expect(historicoDoProduto(movimentacoes, "p9")).toEqual([]);
  });

  test("não altera a lista original", () => {
    historicoDoProduto(movimentacoes, "p1");

    expect(movimentacoes[0].id).toBe("m1");
  });
});