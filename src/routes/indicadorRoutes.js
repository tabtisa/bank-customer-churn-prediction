const express = require('express');
const indicadorController = require('../controllers/indicadorController');

const router = express.Router();

/**
 * @swagger
 * /api/indicadores/resumo:
 *   get:
 *     summary: Apresenta os indicadores comerciais da carteira
 *     description: Retorna os indicadores da carteira referente ao lote mais recente de previsões do modelo mais recente.
 *     tags: [Indicadores]
 *     responses:
 *       200:
 *         description: Indicadores obtidos com sucesso
 *       500:
 *         description: Erro interno do servidor
 */
router.get('/resumo', indicadorController.resumir);

/**
 * @swagger
 * /api/indicadores/exposicao:
 *   get:
 *     summary: Apresenta a exposição financeira por nível de risco
 *     description: Retorna a quantidade de clientes, o saldo total e o saldo médio de cada segmento de risco.
 *     tags: [Indicadores]
 *     responses:
 *       200:
 *         description: Exposição financeira obtida com sucesso
 *       500:
 *         description: Erro interno do servidor
 */
router.get('/exposicao', indicadorController.exposicao);

module.exports = router;