document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('formSala');
  const tbody = document.getElementById('tabela-salas');

  const render = () => {
    const salas = Storage.allSalas();
    tbody.innerHTML = '';
    salas.forEach(s => {
      const tr = document.createElement('tr');
      tr.innerHTML = `<td>${s.nome}</td><td>${s.capacidade}</td><td>${s.tipo}</td>`;
      tbody.appendChild(tr);
    });
  };

  form.addEventListener('submit', e => {
    e.preventDefault();
    const sala = {
      id: genId('sala'),
      nome: document.getElementById('nome').value.trim(),
      capacidade: Number(document.getElementById('capacidade').value),
      tipo: document.getElementById('tipo').value
    };
    if (!sala.nome) return alert('Informe o nome da sala.');
    if (sala.capacidade <= 0) return alert('Capacidade inválida.');
    Storage.saveSala(sala);
    form.reset();
    render();
    alert('Sala salva!');
  });

  render();
});
