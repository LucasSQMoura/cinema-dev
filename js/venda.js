document.addEventListener('DOMContentLoaded', () => {
  const selSessao = document.getElementById('sessao');
  const form = document.getElementById('formVenda');
  const tbody = document.getElementById('tabela-ingressos');
  const lotInfo = document.getElementById('lotacao-info');

  const filmes = Storage.allFilmes();
  const salas = Storage.allSalas();

  function sessaoLabel(s) {
    const f = filmes.find(x => x.id === s.filmeId);
    const sl = salas.find(x => x.id === s.salaId);
    return `${f?.titulo || '?'} — ${sl?.nome || '?'} — ${formatDateTime(s.datahora)} — R$ ${Number(s.preco).toFixed(2)} — ${s.idioma}/${s.formato}`;
  }

  function loadSessoes() {
    selSessao.innerHTML = `<option value="">Selecione...</option>`;
    Storage.allSessoes().forEach(s => {
      const opt = document.createElement('option');
      opt.value = s.id; opt.textContent = sessaoLabel(s);
      selSessao.appendChild(opt);
    });

    // Pré-seleção via ?sessaoId=...
    const sid = qs('sessaoId');
    if (sid) {
      selSessao.value = sid;
      if (!selSessao.value) alert('Sessão enviada na URL não existe mais.');
    }
    renderIngressos();
  }

  function renderIngressos() {
    const sid = selSessao.value;
    const ingressos = Storage.allIngressos().filter(i => i.sessaoId === sid);
    tbody.innerHTML = '';
    ingressos.forEach(i => {
      const tr = document.createElement('tr');
      tr.innerHTML = `<td>${i.cliente}</td><td>${i.cpf}</td><td>${i.assento}</td><td>${i.pagamento}</td>`;
      tbody.appendChild(tr);
    });

    const s = Storage.allSessoes().find(x => x.id === sid);
    const sala = s ? Storage.allSalas().find(x => x.id === s.salaId) : null;
    if (s && sala) {
      lotInfo.textContent = `Assentos vendidos: ${ingressos.length}/${sala.capacidade} — Restantes: ${Math.max(sala.capacidade - ingressos.length, 0)}`;
    } else {
      lotInfo.textContent = '';
    }
  }

  selSessao.addEventListener('change', renderIngressos);

  form.addEventListener('submit', e => {
    e.preventDefault();
    const sessaoId = selSessao.value;
    if (!sessaoId) return alert('Selecione uma sessão.');

    const cliente = document.getElementById('cliente').value.trim();
    const cpf = document.getElementById('cpf').value.trim();
    const assento = document.getElementById('assento').value.trim().toUpperCase();
    const pagamento = document.getElementById('pagamento').value;

    if (!cliente || !cpf || !assento || !pagamento) return alert('Preencha todos os campos.');
    if (!/^[A-Z]\d{1,2}$/i.test(assento)) return alert('Assento inválido. Ex: A10');

    // Regras: assento único por sessão e capacidade
    const ingressosSessao = Storage.allIngressos().filter(i => i.sessaoId === sessaoId);
    const sessao = Storage.allSessoes().find(x => x.id === sessaoId);
    const sala = sessao ? Storage.allSalas().find(x => x.id === sessao.salaId) : null;
    if (!sessao || !sala) return alert('Sessão inválida.');

    if (ingressosSessao.some(i => i.assento === assento)) {
      return alert('Este assento já foi vendido para esta sessão.');
    }
    if (ingressosSessao.length >= sala.capacidade) {
      return alert('Capacidade da sala atingida.');
    }

    const ingresso = {
      id: genId('ingresso'),
      sessaoId, cliente, cpf, assento, pagamento,
      vendidoEm: new Date().toISOString()
    };
    Storage.saveIngresso(ingresso);
    form.reset();
    renderIngressos();
    alert('Venda confirmada!');
  });

  loadSessoes();
});
