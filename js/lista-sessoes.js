document.addEventListener('DOMContentLoaded', () => {
  const tbody = document.getElementById('tabela-sessoes');

  const sessoes = Storage.allSessoes();
  const filmes = Storage.allFilmes();
  const salas  = Storage.allSalas();
  const ingressos = Storage.allIngressos();

  tbody.innerHTML = '';

  // Ordena por data/hora próxima
  const sorted = [...sessoes].sort((a,b)=> new Date(a.datahora) - new Date(b.datahora));

  sorted.forEach(s => {
    const f = filmes.find(x => x.id === s.filmeId);
    const sl = salas.find(x => x.id === s.salaId);
    const vendidos = ingressos.filter(i => i.sessaoId === s.id).length;
    const capacidade = sl?.capacidade ?? 0;
    const vagas = Math.max(capacidade - vendidos, 0);

    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${f?.titulo || '-'}</td>
      <td>${sl?.nome || '-'}</td>
      <td>${formatDateTime(s.datahora)}</td>
      <td>R$ ${Number(s.preco).toFixed(2)}</td>
      <td>${s.idioma}/${s.formato}</td>
      <td>${vendidos}/${capacidade} <span class="helper">(livres: ${vagas})</span></td>
      <td>
        <a href="venda-ingressos.html?sessaoId=${encodeURIComponent(s.id)}">
          <button class="success">Comprar</button>
        </a>
      </td>
    `;
    tbody.appendChild(tr);
  });

  if (!sorted.length) {
    const tr = document.createElement('tr');
    tr.innerHTML = `<td colspan="7" class="helper">Nenhuma sessão cadastrada.</td>`;
    tbody.appendChild(tr);
  }
});
