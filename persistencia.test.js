const { serializarEstado, desserializarEstado } = require("./dados.js");

describe("serializarEstado", () => {
  test("converte o estado em texto JSON", () => {
    const estado = {
      produtos: [{ id: "p1", nome: "Camiseta" }],
      movimentacoes: [],
    };

    expect(JSON.parse(serializarEstado(estado))).toEqual(estado);
  });
});

describe("desserializarEstado", () => {
  test("recupera o estado salvo", () => {
    const texto = serializarEstado({
      produtos: [{ id: "p1", nome: "Camiseta" }],
      movimentacoes: [{ id: "m1" }],
    });

    const { estado, erro } = desserializarEstado(texto);

    expect(erro).toBeNull();
    expect(estado.produtos[0].nome).toBe("Camiseta");
    expect(estado.movimentacoes).toHaveLength(1);
  });

  test("sem dados salvos devolve estado vazio, sem erro", () => {
    const { estado, erro } = desserializarEstado(null);

    expect(estado).toEqual({ produtos: [], movimentacoes: [] });
    expect(erro).toBeNull();
  });

  test("texto inválido devolve estado vazio e um aviso", () => {
    const { estado, erro } = desserializarEstado("{isto não é json");

    expect(estado).toEqual({ produtos: [], movimentacoes: [] });
    expect(erro).toBe("Não foi possível ler os dados salvos");
  });

  test("completa listas que estiverem faltando", () => {
    const { estado } = desserializarEstado(
      JSON.stringify({ produtos: [{ id: "p1" }] })
    );

    expect(estado.movimentacoes).toEqual([]);
  });
});