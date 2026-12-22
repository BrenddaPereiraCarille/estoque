const { valorTotalEstoque } = require("./dados.js");

const produtos = [
  { nome: "Camiseta", preco: 40, saldo: 3, ativo: true },
  { nome: "Calça", preco: 100, saldo: 2, ativo: true },
  { nome: "Meia", preco: 10, saldo: 50, ativo: false },
];

describe("valorTotalEstoque", () => {
  test("soma saldo × preço dos produtos ativos", () => {
    expect(valorTotalEstoque(produtos)).toBe(320);
  });

  test("ignora produtos desativados", () => {
    const soDesativado = [{ nome: "Meia", preco: 10, saldo: 50, ativo: false }];

    expect(valorTotalEstoque(soDesativado)).toBe(0);
  });

  test("lista vazia resulta em zero", () => {
    expect(valorTotalEstoque([])).toBe(0);
  });

  test("produto sem saldo não soma valor", () => {
    expect(
      valorTotalEstoque([{ nome: "Boné", preco: 10, saldo: 0, ativo: true }])
    ).toBe(0);
  });

  test("arredonda para duas casas decimais", () => {
    expect(
      valorTotalEstoque([{ nome: "Chiclete", preco: 0.1, saldo: 3, ativo: true }])
    ).toBe(0.3);
  });
});