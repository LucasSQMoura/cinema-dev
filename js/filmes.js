document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('formFilme');
  const tbody = document.getElementById('tabela-filmes');

  const render = () => {
    const filmes = Storage.allFilmes();
    tbody.innerHTML = '';
    filmes.forEach(f => {
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td><img src="${f.imagem}" width="60" style="border-radius:6px"></td>
        <td>${f.titulo}</td>
        <td>${f.genero}</td>
        <td>${f.classificacao}</td>
        <td>${f.duracao} min</td>
        <td>${f.estreia}</td>
      `;
      tbody.appendChild(tr);
    });
  };

  form.addEventListener('submit', async e => {
    e.preventDefault();

    const file = document.getElementById('imagem').files[0];
    if (!file) return alert('Selecione uma imagem.');

    const base64 = await toBase64(file);
    const filme = {
      id: genId('filme'),
      titulo: document.getElementById('titulo').value.trim(),
      descricao: document.getElementById('descricao').value.trim(),
      genero: document.getElementById('genero').value,
      classificacao: document.getElementById('classificacao').value,
      duracao: Number(document.getElementById('duracao').value),
      estreia: document.getElementById('estreia').value,
      imagem: base64
    };

    Storage.saveFilme(filme);
    form.reset();
    render();
    alert('Filme salvo com sucesso!');
  });

  render();
});

function toBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}
