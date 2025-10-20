document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('formSessao');
  const selFilme = document.getElementById('filme');
  const selSala  = document.getElementById('sala');
  const tbody = document.getElementById('tabela-sessoes');

  function loadOptions() {
    // Filmes
    selFilme.innerHTML = `<option value="">Selecione...</option>`;
    Storage.allFilmes().forEach(f => {
      const opt = document.createElement('option');
      opt.value = f.id; opt.textContent = f.titulo;
      selFilme.appendChild(opt);
    });
    // Salas
    selSala.innerHTML = `<option value="">Selecione...</option>`;
    Storage.allSalas().forEach(s => {
      const opt = document.createElement('option');
      opt.value = s.id; opt.textContent = `${s.nome} (${s.tipo})`;
      selSala.appendChild(opt);
    });
  }

  const render = () => {
    const sessoes = Storage.allSessoes();
    const filmes = Storage.allFilmes();
    const salas  = Storage.allSalas();
    tbody.innerHTML = '';
    sessoes.forEach(s => {
      const f = filmes.find(x => x.id === s.filmeId);
      const sl = salas.find(x => x.id === s.salaId);
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td>${f?.titulo || '-'}</td>
        <td>${sl?.nome || '-'}</td>
        <td>${formatDateTime(s.datahora)}</td>
        <td>R$ ${Number(s.preco).toFixed(2)}</td>
        <td><span class="badge">${s.idioma}</span></td>
        <td><span class="badge">${s.formato}</span></td>
      `;
      tbody.appendChild(tr);
    });
  };

  form.addEventListener('submit', e => {
    e.preventDefault();
    const sessao = {
      id: genId('sessao'),
      filmeId: selFilme.value,
      salaId: selSala.value,
      datahora: document.getElementById('datahora').value,
      preco: Number(document.getElementById('preco').value),
      idioma: document.getElementById('idioma').value,
      formato: document.getElementById('formato').value
    };
    if (!sessao.filmeId || !sessao.salaId) return alert('Selecione filme e sala.');
    Storage.saveSessao(sessao);
    form.reset();
    render();
    alert('Sessão salva!');
  });

  loadOptions();
  render();
});
