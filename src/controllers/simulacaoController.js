const simulacaoService = require('../services/simulacaoService');

async function listarCenarios(req, res, next) {
    try {
        const resultado = await simulacaoService.listarCenarios();

        return res.status(200).json(resultado);

    } catch (erro) {
        next(erro);
    }
}

module.exports = {
    listarCenarios
};