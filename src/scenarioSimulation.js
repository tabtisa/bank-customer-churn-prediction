const { carregarModelo } = require('./loadModel');
const { prepararDados } = require('./preprocessData');
const { validarDados } = require('./validateData');
const { dividirDados } = require('./splitData');
const { preverEmLote } = require('./batchPrediction');
const { segmentarClientes } = require('./riskSegmentation');
const { calcularExposicao, formatarValor } = require('./financialExposure');

function simularCenarios(saldoExposto) {
    const cenarios = [
        { nome: 'Conservador', taxa: 0.05 },
        { nome: 'Moderado', taxa: 0.10 },
        { nome: 'Otimista', taxa: 0.20 },
        { nome: 'Agressivo', taxa: 0.30 }
    ];

    return cenarios.map(cenario => {
        const saldoPreservado = saldoExposto * cenario.taxa;
        const saldoRemanescente = saldoExposto - saldoPreservado;

        return {
            cenario: cenario.nome,
            taxa: cenario.taxa,
            saldoPreservado,
            saldoRemanescente
        };
    });
}

if (require.main === module) {
    const modelo = carregarModelo();
    const { validos } = validarDados(prepararDados());
    const { treino } = dividirDados(validos);

    const previsoes = preverEmLote(treino, modelo);
    const clientes = segmentarClientes(previsoes);
    const exposicao = calcularExposicao(clientes);

    const saldoExposto = exposicao
        .filter(grupo => grupo.risco !== 'Baixo')
        .reduce((total, grupo) => total + grupo.saldoTotal, 0);

    const cenarios = simularCenarios(saldoExposto);

    console.log('\n===== SIMULAÇÃO DE CENÁRIOS =====');
    console.log('Saldo exposto:', formatarValor(saldoExposto));

    console.table(cenarios.map(cenario => ({
        cenario: cenario.cenario,
        taxa: formatarValor(cenario.taxa * 100) + '%',
        saldoPreservado: formatarValor(cenario.saldoPreservado),
        saldoRemanescente: formatarValor(cenario.saldoRemanescente)
    })));
}

module.exports = { simularCenarios };