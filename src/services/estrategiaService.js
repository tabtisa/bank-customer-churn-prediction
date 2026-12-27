const { carregarCarteira } = require('./riscoService');
const {
    recomendarEstrategias,
    resumirEstrategias
} = require('../retentionStrategy');

const { gerarRanking } = require('../commercialRanking');

async function resumir() {
    const clientes = await carregarCarteira();
    const recomendacoes = recomendarEstrategias(clientes);

    return {
        totalClientes: clientes.length,
        estrategias: resumirEstrategias(recomendacoes)
    };
}

async function listarClientes(pagina = 1, limite = 20) {
    const clientes = await carregarCarteira();
    const ranking = gerarRanking(clientes);
    const recomendacoes = recomendarEstrategias(ranking);

    const offset = (pagina - 1) * limite;

    return {
        total: recomendacoes.length,
        pagina,
        limite,
        totalPaginas: Math.ceil(recomendacoes.length / limite),
        clientes: recomendacoes.slice(offset, offset + limite)
    };
}

module.exports = {
    resumir,
    listarClientes
};