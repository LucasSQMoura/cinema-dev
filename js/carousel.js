document.addEventListener('DOMContentLoaded', () => {
  const filmes = Storage.allFilmes();
  const sessoes = Storage.allSessoes();
  const carousel = document.getElementById('carousel');
  const indicators = document.getElementById('indicators');

  if (!filmes.length) {
    carousel.innerHTML = '<p class="helper">Nenhum filme cadastrado ainda.</p>';
    return;
  }

  filmes.forEach((f, index) => {
    const sessao = sessoes.find(s => s.filmeId === f.id);
    const card = document.createElement('div');
    card.className = 'movie-card';
    card.innerHTML = `
      <img src="${f.imagem}" alt="${f.titulo}">
      <div style="padding:10px">
        <h3>${f.titulo}</h3>
        <p class="helper">${f.genero} • ${f.classificacao}</p>
        ${sessao 
          ? `<a href="venda-ingressos.html?sessaoId=${sessao.id}">
               <button class="success">Comprar Ingresso</button>
             </a>`
          : `<button class="secondary" disabled>Sem Sessão</button>`}
      </div>
    `;
    carousel.appendChild(card);

    const dot = document.createElement('div');
    dot.className = 'dot';
    dot.dataset.index = index;
    dot.addEventListener('click', () => goToSlide(index));
    indicators.appendChild(dot);
  });

  const slides = document.querySelectorAll('.movie-card');
  const dots = document.querySelectorAll('.dot');
  const prevBtn = document.querySelector('.prev');
  const nextBtn = document.querySelector('.next');
  let current = 0;
  let interval = null;

  function updateCarousel() {
    carousel.style.transform = `translateX(-${current * 100}%)`;
    dots.forEach((d, i) => d.classList.toggle('active', i === current));
  }

  function goToSlide(i) {
    current = i;
    updateCarousel();
    resetTimer();
  }

  function nextSlide() {
    current = (current + 1) % slides.length;
    updateCarousel();
  }

  function prevSlide() {
    current = (current - 1 + slides.length) % slides.length;
    updateCarousel();
  }

  function resetTimer() {
    clearInterval(interval);
    interval = setInterval(nextSlide, 5000);
  }

  prevBtn.addEventListener('click', () => { prevSlide(); resetTimer(); });
  nextBtn.addEventListener('click', () => { nextSlide(); resetTimer(); });

  updateCarousel();
  interval = setInterval(nextSlide, 5000);
});
