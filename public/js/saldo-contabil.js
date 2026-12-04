'use strict';
const form = document.getElementById('filtros');
const cards = document.getElementById('cards');
const status = document.getElementById('status');
const consultar = document.getElementById('consultar');
const money = value => new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);
const grupos = { fornecedor: 'Fornecedor', boleto: 'A receber · Boletos', cartao: 'A receber · Cartões', deposito: 'A receber · Depósito a prazo' };
function element(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}
function card(nome, valores, descritivos, total = false) {
  const article = element('article', 'card' + (total ? ' total' : ''));
  article.append(element('h2', '', nome));
  for (const [key, label] of Object.entries(grupos)) {
    const details = element('details', 'grupo ' + key);
    const summary = element('summary');
    summary.append(element('span', 'label', label), element('span', 'value', money(valores[key])), element('span', 'hint', key === 'deposito' ? 'Pagamento eletrônico · ver descritivo' : 'Ver descritivo +'));
    details.append(summary);
    const list = element('div', 'descritivo');
    const rows = descritivos.filter(item => item.grupo === key);
    for (const item of rows) {
      const row = element('div', 'linha');
      row.append(element('span', '', item.descricao), element('strong', '', money(item.valor)), element('span', '', `${item.quantidade} título(s)`));
      list.append(row);
    }
    if (!rows.length) list.append(element('span', '', 'Nenhum título para os filtros selecionados.'));
    details.append(list);
    article.append(details);
  }
  return article;
}
async function carregar(event) {
  if (event) event.preventDefault();
  consultar.disabled = true;
  document.getElementById('limpar').disabled = true;
  status.className = '';
  status.textContent = 'Consultando o financeiro…';
  cards.replaceChildren();
  document.getElementById('atualizacao').textContent = '—';
  const situacaoLabel = form.situacao.selectedOptions[0].textContent;
  const tipoLabel = form.tipo.selectedOptions[0].textContent;
  try {
    const response = await fetch('/saldo-contabil/api/resumo?' + new URLSearchParams(new FormData(form)), { headers: { Accept: 'application/json' } });
    if (response.redirected || !response.headers.get('content-type')?.includes('application/json')) throw new Error('Sessão expirada ou acesso não autorizado. Entre novamente no sistema.');
    const data = await response.json();
    if (!response.ok || !data.ok) throw new Error(data.erro || 'Não foi possível carregar o relatório.');
    const totalDetalhes = [];
    for (const empresa of data.empresas) {
      cards.append(card(empresa.nome, empresa.valores, empresa.descritivos));
      for (const [grupo, valor] of Object.entries(empresa.valores)) {
        totalDetalhes.push({ grupo, valor, descricao: empresa.nome, quantidade: empresa.descritivos.filter(d => d.grupo === grupo).reduce((sum, d) => sum + d.quantidade, 0) });
      }
    }
    cards.append(card('TOTAL GERAL', data.total, totalDetalhes, true));
    document.getElementById('atualizacao').textContent = new Date(data.atualizadoEm).toLocaleString('pt-BR');
    const quantidade = totalDetalhes.reduce((sum, row) => sum + row.quantidade, 0);
    status.textContent = `${quantidade.toLocaleString('pt-BR')} títulos · ${situacaoLabel} · ${tipoLabel} · Clique nos valores para abrir os descritivos.`;
  } catch (error) { status.className = 'error'; status.textContent = error.message; }
  finally { consultar.disabled = false; document.getElementById('limpar').disabled = false; }
}
form.addEventListener('submit', carregar);
document.getElementById('limpar').addEventListener('click', () => { form.reset(); carregar(); });
document.getElementById('imprimir').addEventListener('click', () => window.print());
carregar();
