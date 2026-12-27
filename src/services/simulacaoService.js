const { carregarCarteira } = require('./riscoService');
const { calcularIndicadores } = require('../commercialIndicators');
const { simularCenarios } = require('../scenarioSimulation');

async function listarCenarios() {
    const clientes = await carregarCarteira();
    const indicadores = calcularIndicadores(clientes);

    const saldoExposto = indicadores.saldoExposto;
    const cenarios = simularCenarios(saldoExposto);

    return {
        totalClientes: clientes.length,
        clientesEmRisco: indicadores.clientesEmRisco,
        saldoExposto,
        cenarios
    };
}

module.exports = {
    listarCenarios
};