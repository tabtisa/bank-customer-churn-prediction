const fs = require('fs');
const path = require('path');

const { carregarModelo } = require('./loadModel');
const { prepararDados } = require('./preprocessData');
const { validarDados } = require('./validateData');
const { dividirDados } = require('./splitData');
const { preverEmLote } = require('./batchPrediction');

const { segmentarClientes, resumirSegmentos } = require('./riskSegmentation');
const { gerarRanking } = require('./commercialRanking');
const { calcularExposicao } = require('./financialExposure');
const { recomendarEstrategias, resumirEstrategias } = require('./retentionStrategy');
const { simularCenarios } = require('./scenarioSimulation');
const { calcularIndicadores } = require('./commercialIndicators');

function gerarRelatorio(clientes, modelo) {
    const previsoes = preverEmLote(clientes, modelo);
    const segmentos = segmentarClientes(previsoes);
    const ranking = gerarRanking(segmentos);
    const recomendacoes = recomendarEstrategias(ranking);

    const indicadores = calcularIndicadores(segmentos);
    const exposicao = calcularExposicao(segmentos);
    const cenarios = simularCenarios(indicadores.saldoExposto);

    return {
        dataGeracao: new Date().toISOString(),
        modelo: 'Random Forest',
        versao: modelo.versao,
        limiteClassificacao: modelo.limiteClassificacao,
        tipoCarteira: 'Demonstrativa - base de treinamento',
        indicadores,
        segmentacao: resumirSegmentos(segmentos),
        exposicaoFinanceira: exposicao,
        estrategias: resumirEstrategias(recomendacoes),
        cenarios
    };
}

if (require.main === module) {
    const modelo = carregarModelo();
    const { validos } = validarDados(prepararDados());
    const { treino } = dividirDados(validos);

    const relatorio = gerarRelatorio(treino, modelo);

    const pasta = path.join(__dirname, '..', 'results');

    fs.mkdirSync(pasta, { recursive: true });

    fs.writeFileSync(
        path.join(pasta, 'commercialReport.json'),
        JSON.stringify(relatorio, null, 2)
    );

    console.log('\n===== RELATÓRIO COMERCIAL =====');
    console.log('Clientes analisados:', relatorio.indicadores.totalClientes);
    console.log('Modelo:', relatorio.modelo);
    console.log('Relatório gerado com sucesso.');
    console.log('Arquivo: results/commercialReport.json');
}

module.exports = { gerarRelatorio };