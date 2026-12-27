const express = require('express');
const clienteController = require('../controllers/clienteController');

const router = express.Router();

/**
 * @swagger
 * /api/clientes:
 *   get:
 *     summary: Lista os clientes cadastrados
 *     tags: [Clientes]
 *     parameters:
 *       - in: query
 *         name: pagina
 *         schema:
 *           type: integer
 *           minimum: 1
 *           maximum: 1000000
 *           default: 1
 *         description: Número da página
 *       - in: query
 *         name: limite
 *         schema:
 *           type: integer
 *           minimum: 1
 *           maximum: 100
 *           default: 20
 *         description: Quantidade de clientes por página
 *     responses:
 *       200:
 *         description: Clientes listados com sucesso
 *       400:
 *         description: Paginação inválida
 *       500:
 *         description: Erro interno do servidor
 */
router.get('/', clienteController.listar);

/**
 * @swagger
 * /api/clientes/resumo:
 *   get:
 *     summary: Apresenta os indicadores gerais dos clientes
 *     tags: [Clientes]
 *     responses:
 *       200:
 *         description: Resumo dos clientes obtido com sucesso
 *       500:
 *         description: Erro interno do servidor
 */
router.get('/resumo', clienteController.resumir);

/**
 * @swagger
 * /api/clientes/{id}:
 *   get:
 *     summary: Busca um cliente pelo ID
 *     tags: [Clientes]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *           minimum: 1
 *           maximum: 2147483647
 *         description: Identificador interno do cliente
 *     responses:
 *       200:
 *         description: Cliente encontrado
 *       400:
 *         description: ID inválido
 *       404:
 *         description: Cliente não encontrado
 *       500:
 *         description: Erro interno do servidor
 */
router.get('/:id', clienteController.buscar);

module.exports = router;