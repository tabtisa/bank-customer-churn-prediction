const express = require('express');
const simulacaoController = require('../controllers/simulacaoController');

const router = express.Router();

/**
 * @swagger
 * /api/simulacoes/cenarios:
 *   get:
 *     summary: Apresenta os cenários de retenção financeira
 *     description: Simula o saldo potencialmente preservado considerando taxas hipotéticas de retenção de 5%, 10%, 20% e 30%.
 *     tags: [Simulações]
 *     responses:
 *       200:
 *         description: Cenários financeiros calculados com sucesso
 *       500:
 *         description: Erro interno do servidor
 */
router.get('/cenarios', simulacaoController.listarCenarios);

module.exports = router;