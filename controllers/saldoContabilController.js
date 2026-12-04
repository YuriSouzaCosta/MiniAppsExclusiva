const path = require('path');
const db = require('../config/db/oracle');

function filtros(query) {
  const binds = {};
  const where = [
    "F.PROVISAO = 'N'",
    'F.CODEMP BETWEEN 1 AND 7'
  ];
  const tipo = query.tipo || 'notas';
  if (!['notas', 'orcamentos', 'total'].includes(tipo)) throw new Error('Tipo de lançamento inválido.');
  // CASE inclui TOP nula no complemento, garantindo Total = Notas + Orçamentos.
  if (tipo !== 'total') where.push(`(CASE
    WHEN (F.RECDESP = 1 AND F.CODTIPOPER IN (3106,3199))
      OR (F.RECDESP = -1 AND F.CODTIPOPER = 6) THEN 1
    ELSE 0 END) = ${tipo === 'notas' ? 1 : 0}`);
  for (const [prefix, column] of [['neg', 'DTNEG'], ['venc', 'DTVENC']]) {
    for (const suffix of ['Inicio', 'Fim']) {
      const key = prefix + suffix;
      const value = query[key];
      if (!value) continue;
      if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value) ||
          !Number.isFinite(Date.parse(value)) || new Date(value).toISOString().slice(0, 10) !== value) {
        throw new Error('Informe uma data válida.');
      }
      binds[key] = value;
      where.push(`F.${column} ${suffix === 'Inicio' ? '>=' : '<'} TO_DATE(:${key}, 'YYYY-MM-DD')${suffix === 'Fim' ? ' + 1' : ''}`);
    }
    if (binds[prefix + 'Inicio'] && binds[prefix + 'Fim'] && binds[prefix + 'Inicio'] > binds[prefix + 'Fim']) {
      throw new Error('A data inicial não pode ser posterior à final.');
    }
  }
  const situacao = query.situacao || 'pendente';
  if (!['pendente', 'baixado', 'todos'].includes(situacao)) throw new Error('Situação inválida.');
  if (situacao !== 'todos') where.push(`F.DHBAIXA IS ${situacao === 'pendente' ? '' : 'NOT '}NULL`);
  return { binds, where: where.join(' AND ') };
}

async function resumo(req, res) {
  let filter;
  try { filter = filtros(req.query); }
  catch (error) { return res.status(400).json({ ok: false, erro: error.message }); }
  try {
    const result = await db.simpleExecute(`WITH TITULOS AS (
      SELECT F.CODEMP, F.VLRDESDOB,
        CASE WHEN F.RECDESP = -1 AND F.CODNAT IN (2010000,3031500) THEN 'fornecedor'
          WHEN F.RECDESP = 1 AND F.CODTIPTIT = 6 THEN 'deposito'
          WHEN F.RECDESP = 1 AND (F.CODTIPTIT = 4 OR UPPER(T.DESCRTIPTIT) LIKE '%BOLETO%') THEN 'boleto'
          WHEN F.RECDESP = 1 AND (T.SUBTIPOVENDA IN ('7','8') OR UPPER(T.DESCRTIPTIT) LIKE '%CARTAO%') THEN 'cartao'
        END GRUPO,
        CASE WHEN F.RECDESP = -1 THEN N.DESCRNAT ELSE T.DESCRTIPTIT END DESCRICAO
      FROM TGFFIN F
      LEFT JOIN TGFTIT T ON T.CODTIPTIT = F.CODTIPTIT
      LEFT JOIN TGFNAT N ON N.CODNAT = F.CODNAT
      WHERE ${filter.where}
    ), AGRUPADO AS (
      SELECT CODEMP, GRUPO, DESCRICAO, SUM(VLRDESDOB) VALOR, COUNT(*) QUANTIDADE
      FROM TITULOS WHERE GRUPO IS NOT NULL GROUP BY CODEMP, GRUPO, DESCRICAO
    ) SELECT E.CODEMP, E.NOMEFANTASIA NOME, A.GRUPO, A.DESCRICAO, A.VALOR, A.QUANTIDADE
      FROM TSIEMP E LEFT JOIN AGRUPADO A ON A.CODEMP = E.CODEMP
      WHERE E.CODEMP BETWEEN 1 AND 7 ORDER BY E.CODEMP, A.GRUPO, A.DESCRICAO`, filter.binds);
    const empresas = new Map();
    const total = { fornecedor: 0, boleto: 0, cartao: 0, deposito: 0 };
    for (const row of result.rows) {
      if (!empresas.has(row.CODEMP)) empresas.set(row.CODEMP, {
        codigo: row.CODEMP, nome: row.NOME, valores: { fornecedor: 0, boleto: 0, cartao: 0, deposito: 0 }, descritivos: []
      });
      if (!row.GRUPO) continue;
      const empresa = empresas.get(row.CODEMP);
      const valor = Number(row.VALOR || 0);
      empresa.valores[row.GRUPO] += valor;
      total[row.GRUPO] += valor;
      empresa.descritivos.push({ grupo: row.GRUPO, descricao: row.DESCRICAO, valor, quantidade: Number(row.QUANTIDADE) });
    }
    res.json({ ok: true, empresas: [...empresas.values()], total, atualizadoEm: new Date().toISOString() });
  } catch (error) {
    console.error('Saldo contábil:', error);
    res.status(500).json({ ok: false, erro: 'Não foi possível consultar o financeiro. Tente novamente.' });
  }
}

module.exports = { filtros, resumo, pagina: (req, res) => res.sendFile(path.join(__dirname, '../views/saldoContabil/index.html')) };
