const { criarProduto } = require("./dados.js");

const dadosValidos = {
  nome: "Camiseta branca M",
  codigo: "CAM-001",
  categoria: "Vestuário",
  preco: 39.9,
  quantidadeMinima: 5,
};

describe("criarProduto", () => {
  test("cria produto com saldo zero e ativo", () => {
    const produto = criarProduto(dadosValidos, []);

    expect(produto).toMatchObject({
      nome: "Camiseta branca M",
      codigo: "CAM-001",
      categoria: "Vestuário",
      preco: 39.9,
      quantidadeMinima: 5,
      saldo: 0,
      ativo: true,
    });
    expect(produto.id).toBeDefined();
  });

  test("exige nome", () => {
    expect(() => criarProduto({ ...dadosValidos, nome: "   " }, [])).toThrow(
      "Nome é obrigatório"
    );
  });

  test("exige código", () => {
    expect(() => criarProduto({ ...dadosValidos, codigo: "" }, [])).toThrow(
      "Código é obrigatório"
    );
  });

  test("exige preço maior que zero", () => {
    expect(() => criarProduto({ ...dadosValidos, preco: 0 }, [])).toThrow(
      "Preço deve ser maior que zero"
    );
  });

  test("não aceita quantidade mínima negativa", () => {
    expect(() =>
      criarProduto({ ...dadosValidos, quantidadeMinima: -1 }, [])
    ).toThrow("Quantidade mínima não pode ser negativa");
  });

  test("não aceita código já existente, ignorando maiúsculas", () => {
    const existentes = [{ codigo: "cam-001" }];

    expect(() => criarProduto(dadosValidos, existentes)).toThrow(
      "Já existe produto com este código"
    );
  });
});