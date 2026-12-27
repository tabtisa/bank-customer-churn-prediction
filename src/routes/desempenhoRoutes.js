const express = require('express');

const desempenhoController = require(
    '../controllers/desempenhoController'
);

const router = express.Router();

/**
 * @swagger
 * /api/desempenho:
 *   get:
 *     summary: Consulta o desempenho dos modelos
 *     description: Retorna os resultados da validação cruzada,
 *       do modelo selecionado e da avaliação final.
 *     tags:
 *       - Desempenho
 *     responses:
 *       200:
 *         description: Resultados recuperados com sucesso
 *       500:
 *         description: Erro interno do servidor
 */

router.get(
    '/',
    desempenhoController.consultarDesempenho
);

module.exports = router;