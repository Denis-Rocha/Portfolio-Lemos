// Alterna a seção visível sem recarregar a página
function mostrarSecao(id) {
  // Esconde todas as seções
  document.querySelectorAll('section').forEach(sec => {
    sec.classList.remove('ativo');
  });

  // Mostra só a seção pedida
  const alvo = document.getElementById(id);
  if (alvo) alvo.classList.add('ativo');

  // Opcional: rola pro topo (já que o header é fixo)
  window.scrollTo({ top: 0, behavior: 'smooth' });
}
