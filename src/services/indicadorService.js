const { carregarCarteira } = require('./riscoService');
const { calcularIndicadores } = require('../commercialIndicators');
const { calcularExposicao } = require('../financialExposure');

async function resumirIndicadores() {
    const clientes = await carregarCarteira();

    return calcularIndicadores(clientes);
}

async function resumirExposicao() {
    const clientes = await carregarCarteira();

    return calcularExposicao(clientes);
}

module.exports = {
    resumirIndicadores,
    resumirExposicao
};