const clienteService = require('../services/clienteService');

async function listar(req, res, next) {
    try {
        const pagina = Number(req.query.pagina ?? 1);
        const limite = Number(req.query.limite ?? 20);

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

        const resultado = await clienteService.listarClientes(
            pagina, limite
        );

        return res.status(200).json(resultado);

    } catch (erro) {
        next(erro);
    }
}

async function buscar(req, res, next) {
    try {
        const id = Number(req.params.id);

        if (!Number.isInteger(id) || id < 1 || id > 2147483647) {
            return res.status(400).json({
                erro: 'ID do cliente inválido.'
            });
        }

        const cliente = await clienteService.buscarCliente(id);

        if (!cliente) {
            return res.status(404).json({
                erro: 'Cliente não encontrado.'
            });
        }

        return res.status(200).json(cliente);

    } catch (erro) {
        next(erro);
    }
}

async function resumir(req, res, next) {
    try {
        const resumo = await clienteService.resumirClientes();

        return res.status(200).json(resumo);

    } catch (erro) {
        next(erro);
    }
}

module.exports = {
    listar,
    buscar,
    resumir
};