const express = require('express');
const estrategiaController = require('../controllers/estrategiaController');

const router = express.Router();

/**
 * @swagger
 * /api/estrategias/resumo:
 *   get:
 *     summary: Apresenta o resumo das estratégias de retenção
 *     description: Retorna a quantidade e o percentual de clientes por estratégia recomendada na carteira atual.
 *     tags: [Estratégias]
 *     responses:
 *       200:
 *         description: Resumo obtido com sucesso
 *       500:
 *         description: Erro interno do servidor
 */
router.get('/resumo', estrategiaController.resumir);

/**
 * @swagger
 * /api/estrategias/clientes:
 *   get:
 *     summary: Lista os clientes com estratégias recomendadas
 *     description: Apresenta os clientes em ordem de prioridade comercial com suas respectivas recomendações de retenção.
 *     tags: [Estratégias]
 *     parameters:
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
 *         description: Estratégias listadas com sucesso
 *       400:
 *         description: Paginação inválida
 *       500:
 *         description: Erro interno do servidor
 */
router.get('/clientes', estrategiaController.listarClientes);

module.exports = router;