const { editarProduto, desativarProduto } = require("./dados.js");

const produto = {
  id: "p1",
  nome: "Camiseta branca M",
  codigo: "CAM-001",
  categoria: "Vestuário",
  preco: 39.9,
  quantidadeMinima: 5,
  saldo: 10,
  ativo: true,
};

describe("editarProduto", () => {
  test("atualiza nome, categoria, preço e quantidade mínima", () => {
    const editado = editarProduto(produto, {
      nome: "Camiseta preta M",
      categoria: "Roupas",
      preco: 44.9,
      quantidadeMinima: 3,
    });

    expect(editado).toMatchObject({
      nome: "Camiseta preta M",
      categoria: "Roupas",
      preco: 44.9,
      quantidadeMinima: 3,
    });
  });

  test("mantém id, código e saldo", () => {
    const editado = editarProduto(produto, { nome: "Outro nome" });

    expect(editado).toMatchObject({ id: "p1", codigo: "CAM-001", saldo: 10 });
  });

  test("não permite alterar o saldo diretamente", () => {
    expect(() => editarProduto(produto, { saldo: 99 })).toThrow(
      "Saldo só pode ser alterado por entradas e saídas"
    );
  });

  test("valida o preço", () => {
    expect(() => editarProduto(produto, { preco: -1 })).toThrow(
      "Preço deve ser maior que zero"
    );
  });

  test("valida o nome", () => {
    expect(() => editarProduto(produto, { nome: "   " })).toThrow(
      "Nome é obrigatório"
    );
  });

  test("não altera o produto original", () => {
    editarProduto(produto, { nome: "Outro nome" });

    expect(produto.nome).toBe("Camiseta branca M");
  });
});

describe("desativarProduto", () => {
  test("marca o produto como inativo sem apagar seus dados", () => {
    const desativado = desativarProduto(produto);

    expect(desativado).toMatchObject({
      id: "p1",
      nome: "Camiseta branca M",
      saldo: 10,
      ativo: false,
    });
  });

  test("não altera o produto original", () => {
    desativarProduto(produto);

    expect(produto.ativo).toBe(true);
  });
});