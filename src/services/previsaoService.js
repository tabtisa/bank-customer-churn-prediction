const {
    Cliente,
    Modelo,
    Previsao,
    EstrategiaRetencao
} = require('../models');

const { carregarModelo } = require('../loadModel');
const { preverChurn } = require('../predictChurn');
const { classificarRisco } = require('../riskSegmentation');
const { definirEstrategia } = require('../retentionStrategy');

const modelo = carregarModelo();

async function listarPrevisoes(pagina = 1, limite = 20) {
    const offset = (pagina - 1) * limite;

    const { count, rows } = await Previsao.findAndCountAll({
        include: [Cliente, Modelo, EstrategiaRetencao],
        distinct: true,
        limit: limite,
        offset,
        order: [['id', 'DESC']]
    });

    return {
        total: count,
        pagina,
        limite,
        totalPaginas: Math.ceil(count / limite),
        previsoes: rows
    };
}

async function buscarPrevisao(id) {
    return Previsao.findByPk(id, {
        include: [Cliente, Modelo, EstrategiaRetencao]
    });
}

async function resumirPrevisoes() {
    const total = await Previsao.count();

    const emRisco = await Previsao.count({
        where: { classificacao: 1 }
    });

    const criticos = await Previsao.count({
        where: { risco: 'Crítico' }
    });

    return {
        totalPrevisoes: total,
        previsoesEmRisco: emRisco,
        previsoesCriticas: criticos,
        previsoesSemAlerta: total - emRisco,
        taxaRisco: total ? emRisco / total : 0
    };
}

function realizarPrevisao(cliente) {
    const resultado = preverChurn(cliente, modelo);
    const risco = classificarRisco(resultado.probabilidade);

    const estrategia = definirEstrategia({
        ...cliente,
        ...resultado,
        risco
    });

    return {
        modelo: 'Random Forest',
        versao: modelo.versao,
        limiteClassificacao: modelo.limiteClassificacao,
        scoreChurn: resultado.probabilidade,
        classificacao: resultado.classificacao,
        situacao: resultado.situacao,
        risco,
        estrategia
    };
}

module.exports = {
    listarPrevisoes,
    buscarPrevisao,
    resumirPrevisoes,
    realizarPrevisao
};