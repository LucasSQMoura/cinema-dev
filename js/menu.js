// js/menu.js
document.addEventListener('DOMContentLoaded', () => {

  // ===== CABEÇALHO =====
  const header = document.createElement('header');
  header.innerHTML = `
    <div style="display:flex;align-items:center;gap:10px;justify-content:center;">
      <img src="img/logo2.png" class="logo" alt="DevCine Logo">
    </div>
  `;

  // ===== MENU PRINCIPAL =====
  const nav = document.createElement('nav');
  nav.className = 'main-menu';
  nav.innerHTML = `
    <a href="index.html">🏠 Início</a>
    <a href="cadastro-filmes.html">🎬 Cadastrar Filmes</a>
    <a href="cadastro-salas.html">🏟️ Cadastrar Salas</a>
    <a href="cadastro-sessoes.html">🗓️ Cadastrar Sessões</a>
    <a href="sessoes.html">📋 Sessões Disponíveis</a>
    <a href="venda-ingressos.html">🎟️ Vender Ingressos</a>
  `;

  // Insere o cabeçalho e o menu logo no início do body
  document.body.insertBefore(nav, document.body.firstChild);
  document.body.insertBefore(header, document.body.firstChild);

  // ===== DESTAQUE DO LINK ATIVO =====
  const links = nav.querySelectorAll('a');
  const currentPage = window.location.pathname.split('/').pop();
  links.forEach(link => {
    if (link.getAttribute('href') === currentPage) {
      link.style.background = 'var(--accent)';
      link.style.color = '#000';
      link.style.fontWeight = 'bold';
    }
  });
});
