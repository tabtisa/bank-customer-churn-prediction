const previsaoService = require('../services/previsaoService');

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

        const resultado = await previsaoService.listarPrevisoes(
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
                erro: 'ID da previsão inválido.'
            });
        }

        const previsao = await previsaoService.buscarPrevisao(id);

        if (!previsao) {
            return res.status(404).json({
                erro: 'Previsão não encontrada.'
            });
        }

        return res.status(200).json(previsao);

    } catch (erro) {
        next(erro);
    }
}

async function resumir(req, res, next) {
    try {
        const resumo = await previsaoService.resumirPrevisoes();

        return res.status(200).json(resumo);

    } catch (erro) {
        next(erro);
    }
}

function predizer(req, res, next) {
    try {
        const cliente = req.body;

        if (!cliente || typeof cliente !== 'object' || Array.isArray(cliente)) {
            return res.status(400).json({
                erro: 'Dados do cliente não informados.'
            });
        }

        const camposNumericos = [
            'pontuacaoCredito',
            'idade',
            'tempoRelacionamento',
            'saldo',
            'quantidadeProdutos',
            'possuiCartao',
            'clienteAtivo',
            'salarioEstimado'
        ];

        for (const campo of camposNumericos) {
            if (!Number.isFinite(cliente[campo])) {
                return res.status(400).json({
                    erro: 'Campo inválido: ' + campo
                });
            }
        }

        if (
            !Number.isInteger(cliente.pontuacaoCredito) ||
            cliente.pontuacaoCredito < 300 ||
            cliente.pontuacaoCredito > 850 ||
            !Number.isInteger(cliente.idade) ||
            cliente.idade < 18 ||
            cliente.idade > 100 ||
            !Number.isInteger(cliente.tempoRelacionamento) ||
            cliente.tempoRelacionamento < 0 ||
            cliente.tempoRelacionamento > 10 ||
            cliente.saldo < 0 ||
            cliente.salarioEstimado < 0 ||
            !Number.isInteger(cliente.quantidadeProdutos) ||
            cliente.quantidadeProdutos < 1 ||
            cliente.quantidadeProdutos > 4 ||
            ![0, 1].includes(cliente.possuiCartao) ||
            ![0, 1].includes(cliente.clienteAtivo) ||
            !['France', 'Germany', 'Spain'].includes(cliente.pais) ||
            !['Male', 'Female'].includes(cliente.genero)
        ) {
            return res.status(400).json({
                erro: 'Dados fora dos limites aceitos pelo sistema.'
            });
        }

        const resultado = previsaoService.realizarPrevisao(cliente);

        return res.status(200).json(resultado);

    } catch (erro) {
        next(erro);
    }
}

module.exports = {
    listar,
    buscar,
    resumir,
    predizer
};