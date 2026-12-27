const { carregarModelo } = require('./loadModel');
const { prepararDados } = require('./preprocessData');
const { validarDados } = require('./validateData');
const { dividirDados } = require('./splitData');
const { preverEmLote } = require('./batchPrediction');
const { segmentarClientes } = require('./riskSegmentation');
const { gerarRanking } = require('./commercialRanking');

function definirEstrategia(cliente) {
    if (cliente.risco === 'Crítico') {
        return 'Contato imediato e atendimento personalizado';
    }

    if (cliente.risco === 'Baixo') {
        return 'Manutenção do relacionamento';
    }

    if (cliente.clienteAtivo === 0) {
        return 'Campanha de reativação';
    }

    if (cliente.quantidadeProdutos === 1) {
        return 'Avaliação de necessidades e oferta adequada';
    }

    if (cliente.possuiCartao === 0) {
        return 'Avaliação de interesse e elegibilidade para cartão';
    }

    if (cliente.risco === 'Alto') {
        return 'Revisão do relacionamento bancário';
    }

    return 'Acompanhamento preventivo';
}

function recomendarEstrategias(clientes) {
    return clientes.map(cliente => ({
        ...cliente,
        estrategia: definirEstrategia(cliente)
    }));
}

function resumirEstrategias(clientes) {
    const resumo = {};

    for (const cliente of clientes) {
        const estrategia = cliente.estrategia;

        resumo[estrategia] = (resumo[estrategia] || 0) + 1;
    }

    return Object.entries(resumo).map(([estrategia, quantidade]) => ({
        estrategia,
        quantidade,
        percentual: (quantidade / clientes.length * 100)
            .toFixed(2).replace('.', ',') + '%'
    }));
}

if (require.main === module) {
    const modelo = carregarModelo();
    const { validos } = validarDados(prepararDados());
    const { treino } = dividirDados(validos);

    const previsoes = preverEmLote(treino, modelo);
    const clientes = segmentarClientes(previsoes);
    const ranking = gerarRanking(clientes);
    const recomendacoes = recomendarEstrategias(ranking);

    console.log('\n===== ESTRATÉGIAS DE RETENÇÃO =====');
    console.log('Clientes analisados:', recomendacoes.length);

    console.table(resumirEstrategias(recomendacoes));

    console.log('\n===== CLIENTES PRIORITÁRIOS =====');

    console.table(recomendacoes.slice(0, 10).map(cliente => ({
        posicao: cliente.posicao,
        risco: cliente.risco,
        estrategia: cliente.estrategia
    })));
}

module.exports = {
    definirEstrategia,
    recomendarEstrategias,
    resumirEstrategias
};