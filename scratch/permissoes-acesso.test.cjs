const assert = require('node:assert/strict');
const { test } = require('node:test');
const jwt = require('jsonwebtoken');
const db = require('../config/db/oracle');
const { ensureAuth, COOKIE_NAME } = require('../middleware/authMiddleware');
const { enforceScreenAccess, screenForPath } = require('../config/screenPermissions');
const { loadMenu } = require('../config/menuCatalog');

function response() {
  return { code: 200, headers: {}, status(code) { this.code = code; return this; },
    send(body) { this.body = body; return this; }, set(key, value) { this.headers[key] = value; },
    redirect(url) { this.code = 302; this.url = url; } };
}
function request(payload, path = '/dre/api/resumo') {
  return { path, originalUrl: path, cookies: { [COOKIE_NAME]: jwt.sign(payload, process.env.JWT_SECRET) } };
}

test('perfis atuais, isolamento PDV, permissões de tela e menu', async () => {
  const original = db.simpleExecute;
  try {
    let calls = 0;
    db.simpleExecute = async () => { calls++; return { rows: [{ NOMEUSU: 'TESTE', AD_ROLE: 'VENDEDOR' }] }; };
    const req = request({ username: 'TESTE', role: 'ADMIN' });
    let next = 0;
    const res = response();
    await ensureAuth(req, res, () => next++);
    assert.equal(req.user.role, 'VENDEDOR', 'token ADMIN antigo não mantém privilégios');
    await ensureAuth(req, res, () => next++);
    assert.equal(calls, 1, 'middleware duplicado não consulta nem sobrescreve o perfil');
    assert.equal(next, 2);

    db.simpleExecute = async () => ({ rows: [{ NOMEUSU: 'TESTE', AD_ROLE: null }] });
    const removed = response();
    await ensureAuth(request({ username: 'TESTE', role: 'ADMIN' }), removed, () => assert.fail('perfil removido'));
    assert.equal(removed.code, 302);

    db.simpleExecute = async () => { throw new Error('banco indisponível'); };
    const outage = response();
    await ensureAuth(request({ username: 'TESTE', role: 'ADMIN' }), outage, () => assert.fail('falha deve negar'));
    assert.equal(outage.code, 503);

    const pdv = response();
    await ensureAuth(request({ username: 'TESTE', role: 'ADMIN', codvend: 123 }), pdv, () => assert.fail('PDV não administra Central'));
    assert.equal(pdv.code, 302);
    assert.ok(pdv.url.startsWith('/login?'));
    db.simpleExecute = async () => ({ rows: [{ APELIDO: 'TESTE', CODVEND: 123, CODEMP: 1, TIPVEND: 'V' }] });
    const seller = request({ username: 'TESTE', role: 'ADMIN', codvend: 123 }, '/pdv/sales');
    await ensureAuth(seller, response(), () => {});
    assert.equal(seller.user.role, 'VENDEDOR');

    for (const path of ['/dre', '/DRE/api/resumo', '/Dre/', '/saldo-contabil/api/resumo']) {
      db.simpleExecute = async () => ({ rows: [] });
      const denied = response();
      await enforceScreenAccess({ path, user: { role: 'VENDEDOR' } }, denied, () => assert.fail(path));
      assert.equal(denied.code, 403);
    }
    for (const path of ['/listaPedidos', '/CRIARPEDIDO', '/salvarItensSankhya/', '/reprocessar-pedido/123', '/api/painel-dados']) {
      assert.equal(screenForPath(path).key, 'pedidos-compras');
      const denied = response();
      await enforceScreenAccess({ path, user: { role: 'VENDEDOR' } }, denied, () => assert.fail(path));
      assert.equal(denied.code, 403);
    }
    db.simpleExecute = async () => ({ rows: [{ TELA: 'dre', CODROLE: 'FINANCEIRO' }] });
    let allowed = false;
    await enforceScreenAccess({ path: '/DRE/api/resumo', user: { role: 'FINANCEIRO' } }, response(), () => { allowed = true; });
    assert.ok(allowed, 'permissão explícita continua funcionando');
    db.simpleExecute = async () => ({ rows: [{ TELA: 'consulta-produtos-vendedor', CODROLE: '__NONE__' }] });
    const none = response();
    await enforceScreenAccess({ path: '/consulta-produtos/vendedor/api/produtos', user: { role: 'VENDEDOR' } }, none, () => assert.fail('nenhuma role'));
    assert.equal(none.code, 403);
    assert.equal(screenForPath('/CONSULTA-PRODUTOS/VENDEDOR/api/produtos').key, 'consulta-produtos-vendedor');
    assert.equal(screenForPath('/consulta-produtos/api/produtos').key, 'consulta-produtos');

    db.simpleExecute = async sql => {
      if (sql.includes('AD_MENU_')) throw Object.assign(new Error('não instalada'), { errorNum: 942 });
      return { rows: [{ TELA: 'dre', CODROLE: 'ADMIN' }] };
    };
    const menu = await loadMenu('VENDEDOR');
    const keys = menu.categories.flatMap(c => c.apps.map(a => a.key));
    assert.ok(!keys.includes('dre') && !keys.includes('saldo-contabil') && !keys.includes('pedido-compra'));
    assert.ok(keys.includes('consulta-vend'));
  } finally { db.simpleExecute = original; }
});

test('API vendedor não expõe custos mesmo que o banco devolva esses campos', async () => {
  const original = db.getConnection;
  const controller = require('../controllers/consultaProdutosController');
  try {
    db.getConnection = async () => ({ execute: async sql => {
      assert.ok(sql.includes('NULL AS CUSTO'));
      return { rows: [{ CODPROD: 1, PRECO: 10, CUSTO: 5, ULT_COMPRA: '01/01/2026' }] };
    }, close: async () => {} });
    let products;
    await controller.searchProducts({ query: {}, consultaSemCusto: true }, { json(data) { products = data; } });
    assert.equal(products.length, 1);
    assert.ok(!('CUSTO' in products[0]) && !('ULT_COMPRA' in products[0]));
  } finally { db.getConnection = original; }
});
