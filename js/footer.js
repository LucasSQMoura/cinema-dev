// js/footer.js
document.addEventListener('DOMContentLoaded', () => {
  const footer = document.createElement('footer');
  footer.innerHTML = `
    <div class="footer-content">
      <p>🎬 <strong>DevCine</strong> - Sistema de Controle de Cinema</p>
      <p>&copy; ${new Date().getFullYear()} Desenvolvido por <a href="https://github.com/LucasSQMoura" target="_blank">Lucas Moura</a></p>
      <p class="small">Projeto acadêmico | HTML • CSS • JavaScript • LocalStorage</p>
    </div>
  `;
  document.body.appendChild(footer);
});
