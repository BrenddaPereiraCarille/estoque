const { buscarProdutos } = require("./dados.js");

const produtos = [
  { nome: "Camiseta branca M", codigo: "CAM-001" },
  { nome: "Calça jeans 42", codigo: "CAL-002" },
  { nome: "Chinelo", codigo: "CHI-003" },
  { nome: "Pão de forma", codigo: "PAO-004" },
];

const nomes = (lista) => lista.map((p) => p.nome);

describe("buscarProdutos", () => {
  test("encontra produto por parte do nome", () => {
    expect(nomes(buscarProdutos(produtos, "camiseta"))).toEqual([
      "Camiseta branca M",
    ]);
  });

  test("ignora diferença de maiúsculas e minúsculas", () => {
    expect(nomes(buscarProdutos(produtos, "CALÇA"))).toEqual([
      "Calça jeans 42",
    ]);
  });

  test("ignora acentos na busca", () => {
    expect(nomes(buscarProdutos(produtos, "calca"))).toEqual([
      "Calça jeans 42",
    ]);
    expect(nomes(buscarProdutos(produtos, "pao"))).toEqual([
      "Pão de forma",
    ]);
  });

  test("encontra produto pelo código", () => {
    expect(nomes(buscarProdutos(produtos, "chi-003"))).toEqual(["Chinelo"]);
  });

  test("ignora espaços nas bordas do termo", () => {
    expect(nomes(buscarProdutos(produtos, "  chinelo  "))).toEqual([
      "Chinelo",
    ]);
  });

  test("termo vazio devolve todos os produtos", () => {
    expect(buscarProdutos(produtos, "")).toHaveLength(4);
    expect(buscarProdutos(produtos, "   ")).toHaveLength(4);
  });

  test("devolve lista vazia quando nada corresponde", () => {
    expect(buscarProdutos(produtos, "xyz")).toEqual([]);
  });
});