const express = require('express');
const previsaoController = require('../controllers/previsaoController');

const router = express.Router();

/**
 * @swagger
 * /api/previsoes:
 *   get:
 *     summary: Lista as previsões armazenadas
 *     tags: [Previsões]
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
 *         description: Previsões listadas com sucesso
 *       400:
 *         description: Paginação inválida
 *       500:
 *         description: Erro interno do servidor
 */
router.get('/', previsaoController.listar);

/**
 * @swagger
 * /api/previsoes/resumo:
 *   get:
 *     summary: Apresenta o resumo do histórico de previsões
 *     tags: [Previsões]
 *     responses:
 *       200:
 *         description: Resumo obtido com sucesso
 *       500:
 *         description: Erro interno do servidor
 */
router.get('/resumo', previsaoController.resumir);

/**
 * @swagger
 * /api/previsoes/{id}:
 *   get:
 *     summary: Busca uma previsão pelo ID
 *     tags: [Previsões]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *           minimum: 1
 *           maximum: 2147483647
 *     responses:
 *       200:
 *         description: Previsão encontrada
 *       400:
 *         description: ID inválido
 *       404:
 *         description: Previsão não encontrada
 *       500:
 *         description: Erro interno do servidor
 */
router.get('/:id', previsaoController.buscar);

/**
 * @swagger
 * /api/previsoes/predizer:
 *   post:
 *     summary: Realiza uma previsão de abandono
 *     description: Utiliza o modelo Random Forest para calcular o score de churn, classificar o risco e recomendar uma estratégia de retenção. Não salva a previsão no banco.
 *     tags: [Previsões]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - pontuacaoCredito
 *               - idade
 *               - tempoRelacionamento
 *               - saldo
 *               - quantidadeProdutos
 *               - possuiCartao
 *               - clienteAtivo
 *               - salarioEstimado
 *               - pais
 *               - genero
 *             properties:
 *               pontuacaoCredito:
 *                 type: integer
 *                 minimum: 300
 *                 maximum: 850
 *                 example: 580
 *               idade:
 *                 type: integer
 *                 minimum: 18
 *                 maximum: 100
 *                 example: 52
 *               tempoRelacionamento:
 *                 type: integer
 *                 minimum: 0
 *                 maximum: 10
 *                 example: 3
 *               saldo:
 *                 type: number
 *                 minimum: 0
 *                 example: 85000
 *               quantidadeProdutos:
 *                 type: integer
 *                 minimum: 1
 *                 maximum: 4
 *                 example: 1
 *               possuiCartao:
 *                 type: integer
 *                 enum: [0, 1]
 *                 example: 1
 *               clienteAtivo:
 *                 type: integer
 *                 enum: [0, 1]
 *                 example: 0
 *               salarioEstimado:
 *                 type: number
 *                 minimum: 0
 *                 example: 75000
 *               pais:
 *                 type: string
 *                 enum: [France, Germany, Spain]
 *                 example: Germany
 *               genero:
 *                 type: string
 *                 enum: [Male, Female]
 *                 example: Male
 *     responses:
 *       200:
 *         description: Previsão realizada com sucesso
 *         content:
 *           application/json:
 *             example:
 *               modelo: Random Forest
 *               versao: '1.0.0'
 *               limiteClassificacao: 0.1
 *               scoreChurn: 0.633334
 *               classificacao: 1
 *               situacao: Propenso ao abandono
 *               risco: Crítico
 *               estrategia: Contato imediato e atendimento personalizado
 *       400:
 *         description: Dados inválidos
 *       500:
 *         description: Erro interno do servidor
 */
router.post('/predizer', previsaoController.predizer);

module.exports = router;