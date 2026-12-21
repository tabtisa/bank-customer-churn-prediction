
const { prepararDados } = require('./preprocessData');
const { validarDados } = require('./validateData');
const { dividirDados } = require('./splitData');

function transformarCliente(cliente) {
    if (!['France', 'Germany', 'Spain'].includes(cliente.pais)) {
        throw new Error('País inválido: ' + cliente.pais);
    }

    if (!['Male', 'Female'].includes(cliente.genero)) {
        throw new Error('Gênero não reconhecido: ' + cliente.genero);
    }

    return {
        pontuacaoCredito: cliente.pontuacaoCredito,
        idade: cliente.idade,
        tempoRelacionamento: cliente.tempoRelacionamento,
        saldo: cliente.saldo,
        quantidadeProdutos: cliente.quantidadeProdutos,
        possuiCartao: Number(cliente.possuiCartao),
        clienteAtivo: Number(cliente.clienteAtivo),
        salarioEstimado: cliente.salarioEstimado,
        alemanha: Number(cliente.pais === 'Germany'),
        espanha: Number(cliente.pais === 'Spain'),
        masculino: Number(cliente.genero === 'Male')
    };
}

function prepararFeatures(clientes) {
    const X = clientes.map(transformarCliente);
    const y = clientes.map(cliente => cliente.churn);

    return { X, y };
}

if (require.main === module) {
    const { validos } = validarDados(prepararDados());
    const { treino, teste } = dividirDados(validos);

    const dadosTreino = prepararFeatures(treino);
    const dadosTeste = prepararFeatures(teste);

    console.log('Preparação das variáveis');

    console.log('Registros de treino:', dadosTreino.X.length);
    console.log('Registros de teste:', dadosTeste.X.length);

    console.log('Total de features:',
        Object.keys(dadosTreino.X[0]).length
    );

    console.log('Primeiro cliente de treino:');
    console.table(dadosTreino.X[0]);

    console.log('Churn:', dadosTreino.y[0]);
}

module.exports = { transformarCliente, prepararFeatures };
