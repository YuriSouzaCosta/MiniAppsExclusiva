const assert = require('node:assert/strict');
const { test } = require('node:test');
const fs = require('node:fs');
const vm = require('node:vm');
const { calcularDre } = require('../public/js/dre-resumo');

test('soma todas as categorias e desconta financeiras e pro-labore uma vez', () => {
  const data = { receitaLiquida: 10000, custosVariaveis: 2000,
    pessoal: 1000, utilidades: 200, aluguel: 300, taxas: 40,
    marketing: 50, administrativas: 60, terceiros: 70, financeiras: 80, proLabore: 90 };
  assert.deepEqual(calcularDre(data), { despesasOperacionais: 1720,
    margemBruta: 8000, lucroBruto: 6280, lucroLiquido: 6110, deducoes: 0 });
  assert.equal(calcularDre({ pessoal: 0.1, terceiros: 0.2 }).despesasOperacionais, 0.3);
  assert.equal(calcularDre({}).lucroLiquido, 0);
});

test('uma consulta atualiza as linhas e indicadores juntos', async () => {
  const labels = ['Receita Bruta', 'Despesas Operacionais', 'Lucro Bruto', 'Lucro Líquido', 'Gastos com Pessoal', 'Serviços de Terceiros'];
  const rows = labels.map(textContent => ({ textContent, money: {}, percent: {},
    querySelector(s) { return s === '.money' ? this.money : this.percent; } }));
  const cards = [{}, {}, {}, {}], status = {};
  let calls = 0;
  const context = { URLSearchParams, Date, Intl, gerar: {}, escopo: { value: '1' },
    brl: new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }),
    pct: new Intl.NumberFormat('pt-BR'),
    document: { getElementById: id => id === 'dataStatus' ? status : { value: '2026-09' },
      querySelectorAll: s => s === '.statement .row' ? rows : cards },
    fetch: async () => { calls++; return { ok: true, json: async () => ({ ok: true,
      receitaBruta: 1000, receitaLiquida: 1000, pessoal: 100, terceiros: 200, notas: 1 }) }; }
  };
  vm.createContext(context);
  vm.runInContext(fs.readFileSync('public/js/dre-resumo.js', 'utf8'), context);
  await context.carregarDre();
  assert.equal(calls, 1);
  assert.equal(rows[1].money.textContent, context.brl.format(300));
  assert.equal(rows[2].money.textContent, context.brl.format(700));
  assert.equal(cards[2].textContent, context.brl.format(700));
  assert.equal(context.gerar.disabled, false);
  context.fetch = async () => { throw new Error('Consulta indisponível'); };
  await context.carregarDre();
  assert.equal(status.textContent, 'Consulta indisponível');
  assert.equal(context.gerar.disabled, false);
});

test('HTML mantém somente um acionamento de resumo', () => {
  const html = fs.readFileSync('views/dre/index.html', 'utf8');
  assert.equal((html.match(/gerar.addEventListener\('click'/g) || []).length, 1);
  assert.equal((html.match(/fetch\('\/dre\/api\/resumo/g) || []).length, 0);
  for (const match of html.matchAll(/<script>([\s\S]*?)<\/script>/g)) new vm.Script(match[1]);
});
