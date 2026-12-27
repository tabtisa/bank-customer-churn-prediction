const desempenhoService = require('../services/desempenhoService');

function consultarDesempenho(req, res, next) {
    try {
        const desempenho = desempenhoService.buscarDesempenho();

        return res.status(200).json(desempenho);
    } catch (erro) {
        next(erro);
    }
}

module.exports = {
    consultarDesempenho
};