const express = require('express');
const router = express.Router();
const MusicaController = require('../controllers/musicaController');

router.get('/', MusicaController.listarTodos);
router.get('/nome/:nome', MusicaController.buscarPorNome);
router.get('/:id', MusicaController.buscarPorId);
router.post('/', MusicaController.criar);
router.put('/:id', MusicaController.atualizar);
router.delete('/:id', MusicaController.deleta);


module.exports = router;