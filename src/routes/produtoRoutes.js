const { Router } = require('express');
const ctrl = require('../controllers/produtoController');
const { autenticar, apenasAdmin } = require('../middleware/auth');

const router = Router();

// Todos os usuários autenticados podem visualizar
router.get('/',     autenticar, ctrl.listar);
router.get('/:id',  autenticar, ctrl.buscarPorId);

// Apenas administradores podem criar, editar e excluir
router.post('/',      autenticar, apenasAdmin, ctrl.criar);
router.put('/:id',    autenticar, apenasAdmin, ctrl.atualizar);
router.delete('/:id', autenticar, apenasAdmin, ctrl.deletar);

module.exports = router;
