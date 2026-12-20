
const { carregarDados } = require('./loadData');

function converterNumero(valor) {
    if (
        valor === undefined ||
        valor === null ||
        String(valor).trim() === ''
    ) {
        return NaN;
    }

    return Number(valor);
}

function converterDados(clientes) {
    return clientes.map(cliente => ({
        id: converterNumero(cliente.CustomerId),
        pontuacaoCredito: converterNumero(cliente.CreditScore),
        pais: cliente.Geography,
        genero: cliente.Gender,
        idade: converterNumero(cliente.Age),
        tempoRelacionamento: converterNumero(cliente.Tenure),
        saldo: converterNumero(cliente.Balance),
        quantidadeProdutos: converterNumero(cliente.NumOfProducts),
        possuiCartao: converterNumero(cliente.HasCrCard),
        clienteAtivo: converterNumero(cliente.IsActiveMember),
        salarioEstimado: converterNumero(cliente.EstimatedSalary),
        churn: converterNumero(cliente.Exited)
    }));
}

function prepararDados() {
    const dadosOriginais = carregarDados();

    return converterDados(dadosOriginais);
}

module.exports = { prepararDados };
