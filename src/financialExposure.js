const { carregarModelo } = require('./loadModel');
const { prepararDados } = require('./preprocessData');
const { validarDados } = require('./validateData');
const { dividirDados } = require('./splitData');
const { preverEmLote } = require('./batchPrediction');
const { segmentarClientes } = require('./riskSegmentation');

function calcularExposicao(clientes) {
    const segmentos = ['Baixo', 'Moderado', 'Alto', 'Crítico'];

    return segmentos.map(risco => {
        const grupo = clientes.filter(cliente => cliente.risco === risco);

        const saldoTotal = grupo.reduce((total, cliente) =>
            total + cliente.saldo, 0);

        return {
            risco,
            quantidade: grupo.length,
            saldoTotal,
            saldoMedio: grupo.length ? saldoTotal / grupo.length : 0
        };
    });
}

function formatarValor(valor) {
    return valor.toLocaleString('pt-BR', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    });
}

if (require.main === module) {
    const modelo = carregarModelo();
    const { validos } = validarDados(prepararDados());
    const { treino } = dividirDados(validos);

    const previsoes = preverEmLote(treino, modelo);
    const clientes = segmentarClientes(previsoes);
    const exposicao = calcularExposicao(clientes);

    const saldoTotal = clientes.reduce((total, cliente) =>
        total + cliente.saldo, 0);

    const saldoEmRisco = exposicao
        .filter(grupo => grupo.risco !== 'Baixo')
        .reduce((total, grupo) => total + grupo.saldoTotal, 0);

    const percentualExposto = saldoTotal
        ? saldoEmRisco / saldoTotal * 100
        : 0;

    console.log('\n===== EXPOSIÇÃO FINANCEIRA =====');

    console.table(exposicao.map(grupo => ({
        risco: grupo.risco,
        quantidade: grupo.quantidade,
        saldoTotal: formatarValor(grupo.saldoTotal),
        saldoMedio: formatarValor(grupo.saldoMedio)
    })));

    console.log('Saldo total:', formatarValor(saldoTotal));
    console.log('Saldo em risco:', formatarValor(saldoEmRisco));
    console.log('Exposição:', formatarValor(percentualExposto) + '%');
}

module.exports = {
    calcularExposicao,
    formatarValor
};