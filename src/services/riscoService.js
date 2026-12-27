const { Cliente, Modelo, Previsao } = require('../models');

const { resumirSegmentos } = require('../riskSegmentation');
const { gerarRanking } = require('../commercialRanking');

async function carregarCarteira() {
    const modelo = await Modelo.findOne({
        order: [['dataTreinamento', 'DESC'], ['id', 'DESC']]
    });

    if (!modelo) {
        return [];
    }

    const dataPrevisao = await Previsao.max('dataPrevisao', {
        where: { modeloId: modelo.id }
    });

    if (!dataPrevisao) {
        return [];
    }

    const previsoes = await Previsao.findAll({
        where: {
            modeloId: modelo.id,
            dataPrevisao
        },
        include: [Cliente]
    });

    return previsoes.map(previsao => {
        const cliente = previsao.Cliente.get({ plain: true });

        return {
            ...cliente,
            saldo: Number(cliente.saldo),
            salarioEstimado: Number(cliente.salarioEstimado),
            probabilidade: previsao.scoreChurn,
            classificacao: previsao.classificacao,
            risco: previsao.risco
        };
    });
}

async function resumirRiscos() {
    const clientes = await carregarCarteira();

    return {
        totalClientes: clientes.length,
        segmentos: resumirSegmentos(clientes)
    };
}

async function listarRanking(limite = 20) {
    const clientes = await carregarCarteira();
    const ranking = gerarRanking(clientes);

    return ranking.slice(0, limite);
}

async function listarPorRisco(risco, pagina = 1, limite = 20) {
    const clientes = await carregarCarteira();

    const filtrados = clientes.filter(
        cliente => cliente.risco === risco
    );

    const ranking = gerarRanking(filtrados);
    const offset = (pagina - 1) * limite;

    return {
        risco,
        total: filtrados.length,
        pagina,
        limite,
        totalPaginas: Math.ceil(filtrados.length / limite),
        clientes: ranking.slice(offset, offset + limite)
    };
}

module.exports = {
    carregarCarteira,
    resumirRiscos,
    listarRanking,
    listarPorRisco
};