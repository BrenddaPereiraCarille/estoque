function criarProduto(dados, produtosExistentes) {
  const nome = (dados.nome ?? "").trim();
  const codigo = (dados.codigo ?? "").trim();

  if (nome === "") {
    throw new Error("Nome é obrigatório");
  }

  if (codigo === "") {
    throw new Error("Código é obrigatório");
  }

  if (!(dados.preco > 0)) {
    throw new Error("Preço deve ser maior que zero");
  }

  if ((dados.quantidadeMinima ?? 0) < 0) {
    throw new Error("Quantidade mínima não pode ser negativa");
  }

  const codigoEmUso = produtosExistentes.some(
    (produto) => produto.codigo.toLowerCase() === codigo.toLowerCase()
  );

  if (codigoEmUso) {
    throw new Error("Já existe produto com este código");
  }

  return {
    id: Date.now().toString(36) + Math.random().toString(36).slice(2, 7),
    nome,
    codigo,
    categoria: dados.categoria ?? "",
    preco: dados.preco,
    quantidadeMinima: dados.quantidadeMinima ?? 0,
    saldo: 0,
    ativo: true,
    criadoEm: new Date().toISOString(),
  };
}

function registrarMovimentacao(produto, { tipo, quantidade, observacao = "" }) {
  if (tipo !== "entrada" && tipo !== "saida") {
    throw new Error("Tipo de movimentação inválido");
  }

  if (!(quantidade > 0)) {
    throw new Error("Quantidade deve ser maior que zero");
  }

  if (!Number.isInteger(quantidade)) {
    throw new Error("Quantidade deve ser um número inteiro");
  }

  if (tipo === "saida" && quantidade > produto.saldo) {
    throw new Error("Saldo insuficiente para esta saída");
  }

  const saldoApos =
    tipo === "entrada" ? produto.saldo + quantidade : produto.saldo - quantidade;

  return {
    produto: { ...produto, saldo: saldoApos },
    movimentacao: {
      id: Date.now().toString(36) + Math.random().toString(36).slice(2, 7),
      produtoId: produto.id,
      tipo,
      quantidade,
      saldoApos,
      observacao,
      data: new Date().toISOString(),
    },
  };
}

function produtosEmAlerta(produtos) {
  return produtos.filter(
    (produto) => produto.ativo && produto.saldo < produto.quantidadeMinima
  );
}

function normalizarTexto(texto) {
  return texto
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

function buscarProdutos(produtos, termo) {
  const busca = normalizarTexto(termo);

  if (busca === "") {
    return produtos;
  }

  return produtos.filter(
    (produto) =>
      normalizarTexto(produto.nome).includes(busca) ||
      normalizarTexto(produto.codigo).includes(busca)
  );
}

function historicoDoProduto(movimentacoes, produtoId) {
  return movimentacoes
    .filter((movimentacao) => movimentacao.produtoId === produtoId)
    .sort((a, b) => new Date(b.data) - new Date(a.data));
}

function editarProduto(produto, alteracoes) {
  if ("saldo" in alteracoes) {
    throw new Error("Saldo só pode ser alterado por entradas e saídas");
  }

  const campos = {};

  if (alteracoes.nome !== undefined) {
    const nome = alteracoes.nome.trim();

    if (nome === "") {
      throw new Error("Nome é obrigatório");
    }

    campos.nome = nome;
  }

  if (alteracoes.categoria !== undefined) {
    campos.categoria = alteracoes.categoria;
  }

  if (alteracoes.preco !== undefined) {
    if (!(alteracoes.preco > 0)) {
      throw new Error("Preço deve ser maior que zero");
    }

    campos.preco = alteracoes.preco;
  }

  if (alteracoes.quantidadeMinima !== undefined) {
    if (alteracoes.quantidadeMinima < 0) {
      throw new Error("Quantidade mínima não pode ser negativa");
    }

    campos.quantidadeMinima = alteracoes.quantidadeMinima;
  }

  return { ...produto, ...campos };
}

function desativarProduto(produto) {
  return { ...produto, ativo: false };
}

function valorTotalEstoque(produtos) {
  const total = produtos
    .filter((produto) => produto.ativo)
    .reduce((soma, produto) => soma + produto.preco * produto.saldo, 0);

  return Math.round(total * 100) / 100;
}

function serializarEstado(estado) {
  return JSON.stringify(estado);
}

function desserializarEstado(texto) {
  const vazio = { produtos: [], movimentacoes: [] };

  if (texto === null || texto === undefined) {
    return { estado: vazio, erro: null };
  }

  try {
    const dados = JSON.parse(texto);

    return {
      estado: {
        produtos: dados.produtos ?? [],
        movimentacoes: dados.movimentacoes ?? [],
      },
      erro: null,
    };
  } catch {
    return { estado: vazio, erro: "Não foi possível ler os dados salvos" };
  }
}

if (typeof module !== "undefined") {
  module.exports = {
    criarProduto,
    registrarMovimentacao,
    produtosEmAlerta,
    buscarProdutos,
    historicoDoProduto,
    editarProduto,
    desativarProduto,
    valorTotalEstoque,
    serializarEstado,
    desserializarEstado,
  };
}