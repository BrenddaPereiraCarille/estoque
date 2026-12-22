const { resumoPainel, saldoPorProduto, valorPorCategoria } = require("./dados.js");

const agora = new Date("2026-12-22T12:00:00Z");

const produtos = [
  { nome: "Camiseta", codigo: "CAM-001", categoria: "Vestuário", preco: 40, saldo: 3, quantidadeMinima: 5, ativo: true },
  { nome: "Calça", codigo: "CAL-002", categoria: "Vestuário", preco: 100, saldo: 10, quantidadeMinima: 4, ativo: true },
  { nome: "Chinelo", codigo: "CHI-003", categoria: "Calçados", preco: 30, saldo: 8, quantidadeMinima: 2, ativo: true },
  { nome: "Meia", codigo: "MEI-004", categoria: "", preco: 10, saldo: 50, quantidadeMinima: 5, ativo: false },
];

const movimentacoes = [
  { produtoId: "p1", tipo: "entrada", quantidade: 5, data: "2026-12-20T10:00:00Z" },
  { produtoId: "p1", tipo: "saida", quantidade: 2, data: "2026-12-21T10:00:00Z" },
  { produtoId: "p2", tipo: "saida", quantidade: 1, data: "2026-12-01T10:00:00Z" },
];

describe("resumoPainel", () => {
  test("calcula valor total, produtos ativos e em alerta", () => {
    const resumo = resumoPainel(produtos, movimentacoes, agora);

    expect(resumo.valorTotal).toBe(1360);
    expect(resumo.produtosAtivos).toBe(3);
    expect(resumo.emAlerta).toBe(1);
  });

  test("conta só as movimentações dos últimos 7 dias", () => {
    const resumo = resumoPainel(produtos, movimentacoes, agora);

    expect(resumo.movimentacoesUltimos7Dias).toBe(2);
  });

  test("sem produtos devolve zeros", () => {
    expect(resumoPainel([], [], agora)).toEqual({
      valorTotal: 0,
      produtosAtivos: 0,
      emAlerta: 0,
      movimentacoesUltimos7Dias: 0,
    });
  });
});

describe("saldoPorProduto", () => {
  test("lista só produtos ativos, do maior saldo para o menor", () => {
    const nomes = saldoPorProduto(produtos).map((p) => p.nome);

    expect(nomes).toEqual(["Calça", "Chinelo", "Camiseta"]);
  });

  test("cada item traz nome, saldo e quantidade mínima", () => {
    expect(saldoPorProduto(produtos)[0]).toEqual({
      nome: "Calça",
      saldo: 10,
      quantidadeMinima: 4,
    });
  });
});

describe("valorPorCategoria", () => {
  test("soma o valor em estoque de cada categoria, do maior para o menor", () => {
    expect(valorPorCategoria(produtos)).toEqual([
      { categoria: "Vestuário", valor: 1120 },
      { categoria: "Calçados", valor: 240 },
    ]);
  });

  test("produto sem categoria cai em 'Sem categoria'", () => {
    const semCategoria = [
      { nome: "Boné", categoria: "", preco: 10, saldo: 2, ativo: true },
    ];

    expect(valorPorCategoria(semCategoria)).toEqual([
      { categoria: "Sem categoria", valor: 20 },
    ]);
  });

  test("lista vazia devolve lista vazia", () => {
    expect(valorPorCategoria([])).toEqual([]);
  });
});