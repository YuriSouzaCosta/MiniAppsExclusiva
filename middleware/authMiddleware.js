// middleware/authMiddleware.js
const jwt = require('jsonwebtoken');
const db = require('../config/db/oracle');
require('dotenv').config({ override: true });

const JWT_SECRET = process.env.JWT_SECRET;
const COOKIE_NAME = process.env.COOKIE_NAME || 'auth_token';

// Função que autentica usuário com sua tabela TSIUSU
async function authenticate(username, password) {
  if (!username) {
    console.log('authenticate(): username vazio ou indefinido');
    return null;
  }
  const usuario_uc = username.toUpperCase();

  try {
    console.log('authenticate(): solicitando usuário', usuario_uc);

    const result = await db.simpleExecute(
      `SELECT NOMEUSU as nomeusu, AD_SENHA as ad_senha, AD_ROLE as ad_role
           FROM TSIUSU
          WHERE UPPER(NOMEUSU) =:usuario_uc`,
      { usuario_uc }  // bind tem que exatamente esse nome
    );

    if (!result.rows || result.rows.length === 0) {
      console.log('authenticate(): usuário não encontrado:', usuario_uc);
      return null;
    }



    const row = result.rows[0];
    const nomeusu = row.NOMEUSU;
    const senhaBanco = row.AD_SENHA;
    const ad_role = row.AD_ROLE;



    if (!password) {
      console.log('authenticate(): senha vazia');
      return null;
    }
    if (password !== senhaBanco) {
      console.log('authenticate(): senha inválida');
      return null;
    }

    const roleRes = await db.simpleExecute(
      `SELECT OPCAO
           FROM TDDOPC
          WHERE NUCAMPO = 9999990154
            AND VALOR = :role`,
      { role: ad_role }
    );

    const roleName = (roleRes.rows && roleRes.rows.length > 0)
      ? roleRes.rows[0].OPCAO
      : ad_role;

    console.log('authenticate(): papel retornado:', ad_role, 'nome da role:', roleName);

    return {
      username: nomeusu,
      role: ad_role,
      roleName
    };

  } catch (err) {
    console.error('authenticate(): erro no banco:', err);
    throw err;
  }
}


// Função que autentica usuário para o PDV usando a view VW_LISTFUNCIONARIOS_VENDAS_YSC
async function authenticatePdv(username, password) {
  if (!username) {
    console.log('authenticatePdv(): username vazio ou indefinido');
    return null;
  }
  const usuario_uc = username.toUpperCase();

  try {
    console.log('authenticatePdv(): solicitando usuário', usuario_uc);

    const result = await db.simpleExecute(
      `SELECT APELIDO, AD_SENHA, TIPVEND, CODVEND, CODEMP
           FROM VW_LISTFUNCIONARIOS_VENDAS_YSC
          WHERE UPPER(APELIDO) = :usuario_uc`,
      { usuario_uc }
    );

    if (!result.rows || result.rows.length === 0) {
      console.log('authenticatePdv(): usuário não encontrado:', usuario_uc);
      return null;
    }

    const row = result.rows[0];
    const apelido = row.APELIDO;
    const senhaBanco = row.AD_SENHA;
    const tipvend = row.TIPVEND; // V, G, C
    const codvend = row.CODVEND;
    const codemp = row.CODEMP;
    const nomevend = row.APELIDO;

    if (!password) {
      console.log('authenticatePdv(): senha vazia');
      return null;
    }

    if (password !== senhaBanco) {
      console.log('authenticatePdv(): senha inválida');
      return null;
    }

    // Mapear TIPVEND para roles
    let role;
    let roleName;
    if (tipvend === 'V') {
      role = 'VENDEDOR';
      roleName = 'Vendedor';
    } else if (tipvend === 'G') {
      role = 'GERENTE';
      roleName = 'Gerente';
    } else if (tipvend === 'C') {
      role = 'ADMIN';
      roleName = 'Administrador';
    } else {
      role = 'USER';
      roleName = 'Usuário';
    }

    return {
      authSource: 'pdv',
      username: apelido,
      role: role,
      roleName: roleName,
      codvend: codvend,
      codemp: codemp,
      nome: nomevend
    };

  } catch (err) {
    console.error('authenticatePdv(): erro no banco:', err);
    throw err;
  }
}

function generateToken(payload) {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES || '7d' });
}

// Middleware que verifica o cookie e popula req.user
async function ensureAuth(req, res, next) {
  // Várias rotas repetem este middleware; valide uma vez por requisição.
  if (req.authVerified) return next();
  const pdvPath = /^\/pdv(?:\/|$)/i.test(req.originalUrl.split('?')[0]);
  const login = pdvPath ? '/pdv/login' : '/login';
  const reject = () => res.redirect(login + '?next=' + encodeURIComponent(req.originalUrl));
  const token = req.cookies && req.cookies[COOKIE_NAME];
  if (!token) return reject();
  let payload;
  try { payload = jwt.verify(token, JWT_SECRET); }
  catch { return reject(); }
  // Tokens antigos do PDV já possuem codvend. Seu ADMIN não é ADMIN da Central.
  const source = payload.authSource || (payload.codvend != null ? 'pdv' : 'central');
  if (source === 'pdv' && !pdvPath) return reject();
  try {
    let user;
    if (source === 'pdv') {
      const result = await db.simpleExecute(`SELECT APELIDO, TIPVEND, CODVEND, CODEMP
        FROM VW_LISTFUNCIONARIOS_VENDAS_YSC WHERE CODVEND = :codvend
        AND UPPER(APELIDO) = :username`,
        { codvend: payload.codvend, username: String(payload.username || '').toUpperCase() });
      if (result.rows.length !== 1) return reject();
      const row = result.rows[0];
      const roles = { V: 'VENDEDOR', G: 'GERENTE', C: 'ADMIN' };
      user = { username: row.APELIDO, nome: row.APELIDO, codvend: row.CODVEND,
        codemp: row.CODEMP, role: roles[String(row.TIPVEND).trim()] || 'USER' };
    } else if (source === 'central') {
      const result = await db.simpleExecute(`SELECT NOMEUSU, AD_ROLE FROM TSIUSU
        WHERE UPPER(NOMEUSU) = :username`, { username: String(payload.username || '').toUpperCase() });
      if (result.rows.length !== 1 || !String(result.rows[0].AD_ROLE || '').trim()) return reject();
      user = { username: result.rows[0].NOMEUSU, role: String(result.rows[0].AD_ROLE).trim().toUpperCase() };
    } else return reject();
    req.user = { ...user, authSource: source };
    req.authVerified = true;
    res.set('Cache-Control', 'no-store');
  } catch (error) {
    console.error('Falha ao validar perfil atual:', error.message);
    return res.status(503).send('Não foi possível verificar suas permissões. Tente novamente.');
  }
  return next();
}

// Middleware para checar role
function requireRole(...allowedRoles) {
  return (req, res, next) => {
    if (!req.user) {
      console.log('requireRole(): usuário não autenticado');
      return res.status(401).send('Not authenticated');
    }
    if (!allowedRoles.includes(req.user.role)) {
      console.log('requireRole(): usuário', req.user.username, 'com role', req.user.role, 'tenta acessar role permitida', allowedRoles);
      return res.status(403).send('Access denied');
    }
    next();
  };
}

module.exports = {
  authenticate,
  authenticatePdv,
  generateToken,
  ensureAuth,
  requireRole,
  COOKIE_NAME
};
