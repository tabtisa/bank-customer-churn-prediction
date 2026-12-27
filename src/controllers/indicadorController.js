const indicadorService = require('../services/indicadorService');

async function resumir(req, res, next) {
    try {
        const resultado = await indicadorService.resumirIndicadores();

        return res.status(200).json(resultado);

    } catch (erro) {
        next(erro);
    }
}

async function exposicao(req, res, next) {
    try {
        const resultado = await indicadorService.resumirExposicao();

        return res.status(200).json(resultado);

    } catch (erro) {
        next(erro);
    }
}

module.exports = {
    resumir,
    exposicao
};