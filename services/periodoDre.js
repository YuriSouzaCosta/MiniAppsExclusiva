function dataValida(value) {
  return typeof value === 'string' && /^[1-9]\d{3}-\d{2}-\d{2}$/.test(value) &&
    Number.isFinite(Date.parse(value)) && new Date(value).toISOString().slice(0, 10) === value;
}

function periodoDre(query) {
  const modoData = query.modoData || 'competencia';
  if (modoData === 'competencia') {
    const competencia = query.competencia;
    if (typeof competencia !== 'string' || !/^[1-9]\d{3}-(0[1-9]|1[0-2])$/.test(competencia)) {
      throw new Error('Competência inválida.');
    }
    const [ano, mes] = competencia.split('-').map(Number);
    const ultimoDia = new Date(Date.UTC(ano, mes, 0)).getUTCDate();
    return { modoData, competencia, dataInicio: `${competencia}-01`, dataFim: `${competencia}-${ultimoDia}` };
  }
  if (modoData !== 'periodo') throw new Error('Modo de filtro inválido.');
  const { dataInicio, dataFim } = query;
  if (!dataValida(dataInicio) || !dataValida(dataFim)) throw new Error('Informe datas inicial e final válidas.');
  if (dataInicio > dataFim) throw new Error('A data inicial não pode ser posterior à final.');
  return { modoData, dataInicio, dataFim };
}

module.exports = { periodoDre };
