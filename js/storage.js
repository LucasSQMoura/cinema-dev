const LS_KEYS = {
  FILMES: 'filmes',
  SALAS: 'salas',
  SESSOES: 'sessoes',
  INGRESSOS: 'ingressos',
};

const Storage = {
  _read(key) {
    try { return JSON.parse(localStorage.getItem(key)) || []; }
    catch { return []; }
  },
  _write(key, arr) {
    localStorage.setItem(key, JSON.stringify(arr));
  },
  allFilmes()  { return this._read(LS_KEYS.FILMES);  },
  allSalas()   { return this._read(LS_KEYS.SALAS);   },
  allSessoes() { return this._read(LS_KEYS.SESSOES); },
  allIngressos(){return this._read(LS_KEYS.INGRESSOS);},

  saveFilme(f)   { const a=this.allFilmes(); a.push(f); this._write(LS_KEYS.FILMES,a); },
  saveSala(s)    { const a=this.allSalas(); a.push(s); this._write(LS_KEYS.SALAS,a); },
  saveSessao(s)  { const a=this.allSessoes(); a.push(s); this._write(LS_KEYS.SESSOES,a); },
  saveIngresso(i){ const a=this.allIngressos(); a.push(i); this._write(LS_KEYS.INGRESSOS,a); },
};

function genId(prefix='id') {
  return `${prefix}_${Math.random().toString(36).slice(2,8)}_${Date.now().toString(36)}`;
}

function formatDateTime(dtStr){
  const dt = new Date(dtStr);
  if (isNaN(dt)) return dtStr;
  const pad = n => String(n).padStart(2,'0');
  const d = `${pad(dt.getDate())}/${pad(dt.getMonth()+1)}/${dt.getFullYear()}`;
  const h = `${pad(dt.getHours())}:${pad(dt.getMinutes())}`;
  return `${d} ${h}`;
}
