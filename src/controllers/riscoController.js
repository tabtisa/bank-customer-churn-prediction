const riscoService = require('../services/riscoService');

async function resumir(req, res, next) {
    try {
        const resultado = await riscoService.resumirRiscos();

        return res.status(200).json(resultado);

    } catch (erro) {
        next(erro);
    }
}

async function ranking(req, res, next) {
    try {
        const limite = Number(req.query.limite ?? 20);

        if (!Number.isInteger(limite) || limite < 1 || limite > 100) {
            return res.status(400).json({
                erro: 'Limite inválido.'
            });
        }

        const resultado = await riscoService.listarRanking(limite);

        return res.status(200).json(resultado);

    } catch (erro) {
        next(erro);
    }
}

async function listarClientes(req, res, next) {
    try {
        const risco = req.query.risco;
        const pagina = Number(req.query.pagina ?? 1);
        const limite = Number(req.query.limite ?? 20);

        const riscosValidos = [
            'Baixo',
            'Moderado',
            'Alto',
            'Crítico'
        ];

        if (!riscosValidos.includes(risco)) {
            return res.status(400).json({
                erro: 'Nível de risco inválido.',
                riscosValidos
            });
        }

        if (
            !Number.isSafeInteger(pagina) ||
            !Number.isSafeInteger(limite) ||
            pagina < 1 ||
            pagina > 1000000 ||
            limite < 1 ||
            limite > 100
        ) {
            return res.status(400).json({
                erro: 'Parâmetros de paginação inválidos.'
            });
        }

        const resultado = await riscoService.listarPorRisco(
            risco, pagina, limite
        );

        return res.status(200).json(resultado);

    } catch (erro) {
        next(erro);
    }
}

module.exports = {
    resumir,
    ranking,
    listarClientes
};