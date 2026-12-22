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

function resumoPainel(produtos, movimentacoes, agora = new Date()) {
  const ativos = produtos.filter((produto) => produto.ativo);
  const fimDoPeriodo = agora.getTime();
  const inicioDoPeriodo = fimDoPeriodo - 7 * 24 * 60 * 60 * 1000;

  const recentes = movimentacoes.filter((movimentacao) => {
    const momento = new Date(movimentacao.data).getTime();
    return momento >= inicioDoPeriodo && momento <= fimDoPeriodo;
  });

  return {
    valorTotal: valorTotalEstoque(produtos),
    produtosAtivos: ativos.length,
    emAlerta: ativos.filter((produto) => produto.saldo < produto.quantidadeMinima)
      .length,
    movimentacoesUltimos7Dias: recentes.length,
  };
}

function saldoPorProduto(produtos) {
  return produtos
    .filter((produto) => produto.ativo)
    .map((produto) => ({
      nome: produto.nome,
      saldo: produto.saldo,
      quantidadeMinima: produto.quantidadeMinima,
    }))
    .sort((a, b) => b.saldo - a.saldo);
}

function valorPorCategoria(produtos) {
  const totais = {};

  for (const produto of produtos.filter((item) => item.ativo)) {
    const categoria = produto.categoria || "Sem categoria";
    totais[categoria] = (totais[categoria] ?? 0) + produto.preco * produto.saldo;
  }

  return Object.entries(totais)
    .map(([categoria, valor]) => ({
      categoria,
      valor: Math.round(valor * 100) / 100,
    }))
    .sort((a, b) => b.valor - a.valor);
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
    resumoPainel,
    saldoPorProduto,
    valorPorCategoria,
  };
}


function aplicarMovimentacao(estado, produtoId, dados) {
  const produto = estado.produtos.find((item) => item.id === produtoId);

  if (!produto) {
    throw new Error("Produto não encontrado");
  }

  const { produto: atualizado, movimentacao } = registrarMovimentacao(produto, dados);

  return {
    ...estado,
    produtos: estado.produtos.map((item) => (item.id === produtoId ? atualizado : item)),
    movimentacoes: [...estado.movimentacoes, movimentacao],
  };
}

if (typeof module !== "undefined") {
  module.exports.aplicarMovimentacao = aplicarMovimentacao;
}


function desativarNoEstado(estado, produtoId) {
  const produto = estado.produtos.find((item) => item.id === produtoId);

  if (!produto) {
    throw new Error("Produto não encontrado");
  }

  const atualizado = desativarProduto(produto);

  return {
    ...estado,
    produtos: estado.produtos.map((item) => (item.id === produtoId ? atualizado : item)),
  };
}

if (typeof module !== "undefined") {
  module.exports.desativarNoEstado = desativarNoEstado;
}
