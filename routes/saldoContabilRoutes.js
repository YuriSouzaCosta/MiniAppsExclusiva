const router = require('express').Router();
const { ensureAuth } = require('../middleware/authMiddleware');
const controller = require('../controllers/saldoContabilController');
router.use(ensureAuth);
router.get('/', controller.pagina);
router.get('/api/resumo', controller.resumo);
module.exports = router;
