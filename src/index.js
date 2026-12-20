
const clientesIniciais = 12000;
const clientesPerdidos = 960;

function calcularChurn(iniciais, perdidos) {
    return (perdidos / iniciais) * 100;
}

const churn = calcularChurn(
    clientesIniciais,
    clientesPerdidos
);

console.log(`Taxa de churn: ${churn.toFixed(2)}%`);
function calcularRetencao(iniciais, perdidos) {
    return ((iniciais - perdidos) / iniciais) * 100;
}

const retencao = calcularRetencao(
    clientesIniciais,
    clientesPerdidos
);

console.log(`Taxa de retenção: ${retencao.toFixed(2)}%`);
const margemPorCliente = 280;

function calcularPerdaFinanceira(perdidos, margem) {
    return perdidos * margem;
}

const perdaFinanceira = calcularPerdaFinanceira(
    clientesPerdidos,
    margemPorCliente
);

console.log(`Perda potencial mensal: ${perdaFinanceira.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL'
})}`);

const investimentoMarketing = 60000;
const investimentoComercial = 48000;
const novosClientes = 900;

const investimentoTotal = investimentoMarketing + investimentoComercial;

function calcularCAC(investimento, adquiridos) {
    return investimento / adquiridos;
}

const cac = calcularCAC(investimentoTotal, novosClientes);

console.log(`CAC: ${cac.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL'
})}`);

const tempoMedioPermanencia = 36;

function calcularCLV(margem, tempo) {
    return margem * tempo;
}

const clv = calcularCLV(
    margemPorCliente,
    tempoMedioPermanencia
);

const clvLiquido = clv - cac;

console.log(`CLV: ${clv.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL'
})}`);

console.log(`CLV líquido: ${clvLiquido.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL'
})}`);
function calcularClientesFinais(iniciais, perdidos, adquiridos) {
    return iniciais - perdidos + adquiridos;
}

function calcularCrescimento(iniciais, finais) {
    return ((finais - iniciais) / iniciais) * 100;
}

const clientesFinais = calcularClientesFinais(
    clientesIniciais,
    clientesPerdidos,
    novosClientes
);

const crescimento = calcularCrescimento(
    clientesIniciais,
    clientesFinais
);

console.log(`Clientes finais: ${clientesFinais.toLocaleString('pt-BR')}`);

console.log(`Taxa de crescimento: ${crescimento.toFixed(2)}%`);