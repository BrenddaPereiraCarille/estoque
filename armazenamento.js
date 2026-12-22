const CHAVE_ESTADO = "estoque-v1";

function carregarEstado() {
  try {
    const texto = localStorage.getItem(CHAVE_ESTADO);
    return desserializarEstado(texto);
  } catch {
    return {
      estado: { produtos: [], movimentacoes: [] },
      erro: "Não foi possível acessar o armazenamento do navegador",
    };
  }
}

function salvarEstado(estado) {
  try {
    localStorage.setItem(CHAVE_ESTADO, serializarEstado(estado));
    return null;
  } catch {
    return "Não foi possível salvar os dados. O armazenamento pode estar cheio ou bloqueado.";
  }
}