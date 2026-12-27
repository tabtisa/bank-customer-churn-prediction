const express = require('express');
const riscoController = require('../controllers/riscoController');

const router = express.Router();

/**
 * @swagger
 * /api/riscos/resumo:
 *   get:
 *     summary: Apresenta a segmentação de risco dos clientes
 *     tags: [Riscos]
 *     responses:
 *       200:
 *         description: Segmentação obtida com sucesso
 *       500:
 *         description: Erro interno do servidor
 */
router.get('/resumo', riscoController.resumir);

/**
 * @swagger
 * /api/riscos/ranking:
 *   get:
 *     summary: Apresenta o ranking de prioridade comercial
 *     tags: [Riscos]
 *     parameters:
 *       - in: query
 *         name: limite
 *         schema:
 *           type: integer
 *           minimum: 1
 *           maximum: 100
 *           default: 20
 *         description: Quantidade de clientes no ranking
 *     responses:
 *       200:
 *         description: Ranking obtido com sucesso
 *       400:
 *         description: Limite inválido
 *       500:
 *         description: Erro interno do servidor
 */
router.get('/ranking', riscoController.ranking);

/**
 * @swagger
 * /api/riscos/clientes:
 *   get:
 *     summary: Lista os clientes por nível de risco
 *     tags: [Riscos]
 *     parameters:
 *       - in: query
 *         name: risco
 *         required: true
 *         schema:
 *           type: string
 *           enum: [Baixo, Moderado, Alto, Crítico]
 *         description: Nível de risco dos clientes
 *       - in: query
 *         name: pagina
 *         schema:
 *           type: integer
 *           minimum: 1
 *           maximum: 1000000
 *           default: 1
 *       - in: query
 *         name: limite
 *         schema:
 *           type: integer
 *           minimum: 1
 *           maximum: 100
 *           default: 20
 *     responses:
 *       200:
 *         description: Clientes listados com sucesso
 *       400:
 *         description: Risco ou paginação inválida
 *       500:
 *         description: Erro interno do servidor
 */
router.get('/clientes', riscoController.listarClientes);

module.exports = router;