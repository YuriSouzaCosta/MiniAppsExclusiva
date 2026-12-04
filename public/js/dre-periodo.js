function filtrosDataDre() {
  const modoData = document.getElementById('modoData').value;
  if (modoData === 'periodo') return {
    modoData,
    dataInicio: document.getElementById('dataInicio').value,
    dataFim: document.getElementById('dataFim').value
  };
  return { modoData, competencia: document.getElementById('competencia').value };
}

(() => {
  const modo = document.getElementById('modoData');
  const inicio = document.getElementById('dataInicio');
  const fim = document.getElementById('dataFim');
  const hoje = new Date();
  const mes = `${hoje.getFullYear()}-${String(hoje.getMonth() + 1).padStart(2, '0')}`;
  inicio.value = `${mes}-01`;
  fim.value = `${mes}-${new Date(hoje.getFullYear(), hoje.getMonth() + 1, 0).getDate()}`;
  function atualizar() {
    const periodo = modo.value === 'periodo';
    document.getElementById('campoCompetencia').hidden = periodo;
    document.getElementById('competencia').disabled = periodo;
    document.getElementById('campoInicio').hidden = !periodo;
    document.getElementById('campoFim').hidden = !periodo;
    inicio.disabled = fim.disabled = !periodo;
  }
  modo.addEventListener('change', atualizar);
  atualizar();
})();
