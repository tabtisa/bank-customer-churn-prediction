const { carregarModelo } = require('./loadModel');
const { prepararDados } = require('./preprocessData');
const { validarDados } = require('./validateData');
const { dividirDados } = require('./splitData');
const { preverEmLote } = require('./batchPrediction');
const { segmentarClientes } = require('./riskSegmentation');
const { formatarValor } = require('./financialExposure');

function calcularIndicadores(clientes) {
    const total = clientes.length;

    const clientesEmRisco = clientes.filter(cliente =>
        cliente.risco !== 'Baixo');

    const clientesCriticos = clientes.filter(cliente =>
        cliente.risco === 'Crítico');

    const clientesAtivos = clientes.filter(cliente =>
        cliente.clienteAtivo === 1);

    const saldoTotal = clientes.reduce((soma, cliente) =>
        soma + cliente.saldo, 0);

    const saldoExposto = clientesEmRisco.reduce((soma, cliente) =>
        soma + cliente.saldo, 0);

    const totalProdutos = clientes.reduce((soma, cliente) =>
        soma + cliente.quantidadeProdutos, 0);

    const somaScores = clientes.reduce((soma, cliente) =>
        soma + cliente.probabilidade, 0);

    return {
        totalClientes: total,
        clientesEmRisco: clientesEmRisco.length,
        clientesCriticos: clientesCriticos.length,
        taxaRisco: total ? clientesEmRisco.length / total : 0,
        taxaAtividade: total ? clientesAtivos.length / total : 0,
        saldoTotal,
        saldoMedio: total ? saldoTotal / total : 0,
        saldoExposto,
        exposicaoFinanceira: saldoTotal ? saldoExposto / saldoTotal : 0,
        produtosPorCliente: total ? totalProdutos / total : 0,
        scoreMedio: total ? somaScores / total : 0
    };
}

function formatarPercentual(valor) {
    return formatarValor(valor * 100) + '%';
}

if (require.main === module) {
    const modelo = carregarModelo();
    const { validos } = validarDados(prepararDados());
    const { treino } = dividirDados(validos);

    const previsoes = preverEmLote(treino, modelo);
    const clientes = segmentarClientes(previsoes);
    const indicadores = calcularIndicadores(clientes);

    console.log('\n===== INDICADORES COMERCIAIS =====');

    console.table({
        'Total de clientes': indicadores.totalClientes,
        'Clientes em risco': indicadores.clientesEmRisco,
        'Clientes críticos': indicadores.clientesCriticos,
        'Taxa de risco': formatarPercentual(indicadores.taxaRisco),
        'Taxa de atividade': formatarPercentual(indicadores.taxaAtividade),
        'Saldo total': formatarValor(indicadores.saldoTotal),
        'Saldo médio': formatarValor(indicadores.saldoMedio),
        'Saldo exposto': formatarValor(indicadores.saldoExposto),
        'Exposição financeira': formatarPercentual(indicadores.exposicaoFinanceira),
        'Produtos por cliente': formatarValor(indicadores.produtosPorCliente),
        'Score médio': formatarPercentual(indicadores.scoreMedio)
    });
}

module.exports = {
    calcularIndicadores,
    formatarPercentual
};