const { produtosEmAlerta } = require("./dados.js");

const produtos = [
  { nome: "Camiseta", saldo: 2, quantidadeMinima: 5, ativo: true },
  { nome: "Calça", saldo: 5, quantidadeMinima: 5, ativo: true },
  { nome: "Meia", saldo: 0, quantidadeMinima: 3, ativo: false },
  { nome: "Boné", saldo: 1, quantidadeMinima: 4, ativo: true },
];

describe("produtosEmAlerta", () => {
  test("retorna só produtos ativos com saldo abaixo do mínimo", () => {
    const resultado = produtosEmAlerta(produtos);

    expect(resultado.map((p) => p.nome)).toEqual(["Camiseta", "Boné"]);
  });

  test("saldo igual ao mínimo não entra em alerta", () => {
    const resultado = produtosEmAlerta([
      { nome: "Calça", saldo: 5, quantidadeMinima: 5, ativo: true },
    ]);

    expect(resultado).toEqual([]);
  });

  test("retorna lista vazia quando nenhum produto está em alerta", () => {
    const resultado = produtosEmAlerta([
      { nome: "Tênis", saldo: 10, quantidadeMinima: 2, ativo: true },
    ]);

    expect(resultado).toEqual([]);
  });

  test("não altera a lista original", () => {
    produtosEmAlerta(produtos);

    expect(produtos).toHaveLength(4);
  });
});