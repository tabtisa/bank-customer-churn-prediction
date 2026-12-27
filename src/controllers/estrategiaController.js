const estrategiaService = require('../services/estrategiaService');

async function resumir(req, res, next) {
    try {
        const resultado = await estrategiaService.resumir();

        return res.status(200).json(resultado);

    } catch (erro) {
        next(erro);
    }
}

async function listarClientes(req, res, next) {
    try {
        const pagina = Number(req.query.pagina ?? 1);
        const limite = Number(req.query.limite ?? 20);

        if (
            !Number.isSafeInteger(pagina) ||
            pagina < 1 ||
            pagina > 1000000 ||
            !Number.isSafeInteger(limite) ||
            limite < 1 ||
            limite > 100
        ) {
            return res.status(400).json({
                mensagem: 'Paginação inválida.'
            });
        }

        const resultado = await estrategiaService.listarClientes(
            pagina,
            limite
        );

        return res.status(200).json(resultado);

    } catch (erro) {
        next(erro);
    }
}

module.exports = {
    resumir,
    listarClientes
};