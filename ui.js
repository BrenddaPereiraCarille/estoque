const elementos = {
  busca: document.getElementById("busca"),
  lista: document.getElementById("lista-produtos"),
  aviso: document.getElementById("aviso"),
  semResultados: document.getElementById("sem-resultados"),
  novoProduto: document.getElementById("novo-produto"),
  formulario: document.getElementById("formulario-produto"),
  tituloFormulario: document.getElementById("titulo-formulario"),
  form: document.getElementById("form-produto"),
  campoNome: document.getElementById("campo-nome"),
  campoCodigo: document.getElementById("campo-codigo"),
  campoCategoria: document.getElementById("campo-categoria"),
  campoPreco: document.getElementById("campo-preco"),
  campoMinimo: document.getElementById("campo-minimo"),
  erroFormulario: document.getElementById("erro-formulario"),
  cancelarFormulario: document.getElementById("cancelar-formulario"),
};

const BOTOES = [
  { rotulo: "Entrada", acao: "entrada" },
  { rotulo: "Saída", acao: "saida" },
  { rotulo: "Editar", acao: "editar" },
  { rotulo: "Detalhe", acao: "detalhe" },
];

const CORES = ["#3b82f6", "#f97316", "#10b981", "#a855f7", "#ef4444", "#eab308"];

const botaoMenu = document.getElementById("alternar-menu");
const layout = document.querySelector(".layout");

let estado = { produtos: [], movimentacoes: [] };
let produtoEmEdicao = null;

function mostrarAviso(texto) {
  elementos.aviso.textContent = texto ?? "";
}

function estaEmAlerta(produto) {
  return produto.saldo < produto.quantidadeMinima;
}

function formatarMoeda(valor) {
  return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

function criarStatus(produto) {
  const linha = document.createElement("div");
  linha.className = "linha-status";

  const saldo = document.createElement("span");
  saldo.className = "saldo";
  saldo.textContent = `Saldo: ${produto.saldo}`;

  const etiqueta = document.createElement("span");
  etiqueta.className = estaEmAlerta(produto) ? "etiqueta alerta" : "etiqueta ok";
  etiqueta.textContent = estaEmAlerta(produto) ? "Abaixo do mínimo" : "Estoque ok";

  linha.append(saldo, etiqueta);
  return linha;
}

function criarItem(produto) {
  const item = document.createElement("li");

  if (estaEmAlerta(produto)) {
    item.classList.add("em-alerta");
  }

  const nome = document.createElement("strong");
  nome.textContent = produto.nome;

  const detalhes = document.createElement("span");
  detalhes.textContent = `${produto.codigo} · ${produto.categoria || "Sem categoria"}`;

  const acoes = document.createElement("div");

  for (const { rotulo, acao } of BOTOES) {
    const botao = document.createElement("button");
    botao.type = "button";
    botao.textContent = rotulo;
    botao.dataset.acao = acao;
    botao.dataset.produtoId = produto.id;
    acoes.append(botao);
  }

  item.append(nome, detalhes, criarStatus(produto), acoes);
  return item;
}

function render() {
  const ativos = estado.produtos.filter((produto) => produto.ativo);
  const encontrados = buscarProdutos(ativos, elementos.busca.value);

  elementos.lista.replaceChildren(...encontrados.map(criarItem));

  if (encontrados.length > 0) {
    elementos.semResultados.hidden = true;
    return;
  }

  elementos.semResultados.hidden = false;
  elementos.semResultados.textContent =
    ativos.length === 0
      ? "Nenhum produto cadastrado ainda. Use o botão + Novo produto para começar."
      : "Nenhum produto encontrado com essa busca.";
}

function abrirFormulario(produto = null) {
  produtoEmEdicao = produto;

  elementos.erroFormulario.textContent = "";
  elementos.tituloFormulario.textContent = produto ? "Editar produto" : "Novo produto";
  elementos.campoNome.value = produto?.nome ?? "";
  elementos.campoCodigo.value = produto?.codigo ?? "";
  elementos.campoCodigo.disabled = produto !== null;
  elementos.campoCategoria.value = produto?.categoria ?? "";
  elementos.campoPreco.value = produto?.preco ?? "";
  elementos.campoMinimo.value = produto?.quantidadeMinima ?? 0;
  elementos.formulario.hidden = false;
  elementos.campoNome.focus();
}

function fecharFormulario() {
  produtoEmEdicao = null;
  elementos.campoCodigo.disabled = false;
  elementos.formulario.hidden = true;
}

function lerFormulario() {
  return {
    nome: elementos.campoNome.value,
    codigo: elementos.campoCodigo.value,
    categoria: elementos.campoCategoria.value,
    preco: Number(elementos.campoPreco.value),
    quantidadeMinima: Number(elementos.campoMinimo.value || 0),
  };
}

function salvarFormulario(evento) {
  evento.preventDefault();
  const dados = lerFormulario();

  try {
    if (produtoEmEdicao) {
      const { nome, categoria, preco, quantidadeMinima } = dados;
      const atualizado = editarProduto(produtoEmEdicao, {
        nome,
        categoria,
        preco,
        quantidadeMinima,
      });

      estado.produtos = estado.produtos.map((produto) =>
        produto.id === atualizado.id ? atualizado : produto
      );
    } else {
      const novo = criarProduto(dados, estado.produtos);
      estado.produtos = [...estado.produtos, novo];
    }
  } catch (erro) {
    elementos.erroFormulario.textContent = erro.message;
    return;
  }

  mostrarAviso(salvarEstado(estado));
  fecharFormulario();
  atualizarPainel();
  render();
}

function atualizarResumo() {
  const resumo = resumoPainel(estado.produtos, estado.movimentacoes);

  document.getElementById("resumo-valor").textContent = formatarMoeda(resumo.valorTotal);
  document.getElementById("resumo-ativos").textContent = resumo.produtosAtivos;
  document.getElementById("resumo-alerta").textContent = resumo.emAlerta;
  document.getElementById("resumo-movimentacoes").textContent = resumo.movimentacoesUltimos7Dias;
}

function criarBarra(item, maximo) {
  const linha = document.createElement("div");
  linha.className = "barra-linha";

  const rotulo = document.createElement("span");
  rotulo.className = "barra-rotulo";
  rotulo.textContent = item.nome;

  const trilho = document.createElement("div");
  trilho.className = "barra-trilho";

  const preenchimento = document.createElement("div");
  preenchimento.className = item.saldo < item.quantidadeMinima
    ? "barra-preenchimento alerta"
    : "barra-preenchimento";
  preenchimento.style.width = `${(item.saldo / maximo) * 100}%`;

  const marca = document.createElement("div");
  marca.className = "barra-marca";
  marca.style.left = `${(item.quantidadeMinima / maximo) * 100}%`;
  marca.title = `Mínimo: ${item.quantidadeMinima}`;

  trilho.append(preenchimento, marca);

  const valor = document.createElement("span");
  valor.className = "barra-valor";
  valor.textContent = item.saldo;

  linha.append(rotulo, trilho, valor);
  return linha;
}

function atualizarGraficoSaldo() {
  const container = document.getElementById("grafico-saldo");
  const dados = saldoPorProduto(estado.produtos);

  if (dados.length === 0) {
    container.textContent = "Nenhum produto ativo para exibir.";
    return;
  }

  const maximo = Math.max(
    ...dados.map((item) => Math.max(item.saldo, item.quantidadeMinima)),
    1
  );

  container.replaceChildren(...dados.map((item) => criarBarra(item, maximo)));
}

function atualizarRosca() {
  const rosca = document.getElementById("rosca");
  const legenda = document.getElementById("legenda");
  const dados = valorPorCategoria(estado.produtos);
  const total = dados.reduce((soma, item) => soma + item.valor, 0);

  legenda.replaceChildren();

  if (total === 0) {
    rosca.style.background = "#e2e8f0";

    const vazio = document.createElement("li");
    vazio.textContent = "Sem valor em estoque.";
    legenda.append(vazio);
    return;
  }

  let inicio = 0;
  const trechos = dados.map((item, indice) => {
    const cor = CORES[indice % CORES.length];
    const fim = inicio + (item.valor / total) * 100;
    const trecho = `${cor} ${inicio}% ${fim}%`;
    inicio = fim;
    return trecho;
  });

  rosca.style.background = `conic-gradient(${trechos.join(", ")})`;

  dados.forEach((item, indice) => {
    const linha = document.createElement("li");

    const cor = document.createElement("span");
    cor.className = "swatch";
    cor.style.background = CORES[indice % CORES.length];

    linha.append(cor, `${item.categoria}: ${formatarMoeda(item.valor)}`);
    legenda.append(linha);
  });
}

function atualizarPainel() {
  atualizarResumo();
  atualizarGraficoSaldo();
  atualizarRosca();
}

function iniciar() {
  const { estado: carregado, erro } = carregarEstado();

  estado = carregado;
  mostrarAviso(erro);

  elementos.busca.addEventListener("input", render);
  elementos.novoProduto.addEventListener("click", () => abrirFormulario(null));
  elementos.form.addEventListener("submit", salvarFormulario);
  elementos.cancelarFormulario.addEventListener("click", fecharFormulario);

  elementos.lista.addEventListener("click", (evento) => {
    const botao = evento.target.closest("button[data-acao]");

    if (!botao) {
      return;
    }

    const produto = estado.produtos.find((item) => item.id === botao.dataset.produtoId);

    if (botao.dataset.acao === "editar" && produto) {
      abrirFormulario(produto);
    }
  });

  botaoMenu.addEventListener("click", () => {
    const recolhido = layout.classList.toggle("menu-recolhido");
    botaoMenu.setAttribute("aria-expanded", String(!recolhido));
  });

  atualizarPainel();
  render();
}

iniciar();

const telas = {
  painel: document.getElementById("painel"),
  estoque: document.getElementById("estoque"),
};

const linksMenu = document.querySelectorAll(".menu-lateral nav a");

function mostrarTela(nome) {
  for (const [chave, secao] of Object.entries(telas)) {
    secao.hidden = chave !== nome;
  }

  for (const link of linksMenu) {
    const ativo = link.dataset.tela === nome;
    link.classList.toggle("ativo", ativo);

    if (ativo) {
      link.setAttribute("aria-current", "page");
    } else {
      link.removeAttribute("aria-current");
    }
  }
}

linksMenu.forEach((link) => {
  link.addEventListener("click", (evento) => {
    evento.preventDefault();
    mostrarTela(link.dataset.tela);
  });
});

mostrarTela("painel");