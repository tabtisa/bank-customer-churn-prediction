const cliente = {
    id: 1,
    idade: 25,
    saldo: 5000,
    produtos: 2,
    ativo: true,
    churn: 0
};

const clientes = [
    
    {
        id: 1,
        idade: 25,
        saldo: 5000,
        produtos: 2,
        ativo: true,
        churn: 0
    },
    {
        id: 2,
        idade: 42,
        saldo: 12000,
        produtos: 1,
        ativo: false,
        churn: 1
    },
    {
        id: 3,
        idade: 35,
        saldo: 8000,
        produtos: 3,
        ativo: true,
        churn: 0
    },
    {
        id: 4,
        idade: 51,
        saldo: 2000,
        produtos: 1,
        ativo: false,
        churn: 1
    },
    {
        id: 5,
        idade: 29,
        saldo: 15000,
        produtos: 4,
        ativo: true,
        churn: 0
    },
    {
    id: 6,
    idade: 38,
    saldo: 18000,
    produtos: 3,
    ativo: true,
    churn: 0
}
];

console.table(clientes);

console.log(`Total de clientes: ${clientes.length}`);

const clientesPerdidos = clientes.filter(
    cliente => cliente.churn === 1
);

const clientesRetidos = clientes.filter(
    cliente => cliente.churn === 0
);

console.log("Clientes que abandonaram:");
console.table(clientesPerdidos);

console.log("Clientes que permaneceram:");
console.table(clientesRetidos);

console.log(`Total de perdidos: ${clientesPerdidos.length}`);
console.log(`Total de retidos: ${clientesRetidos.length}`);
const clientesMultiplosProdutos = clientes.filter(
    cliente => cliente.produtos > 2
);

console.table(clientesMultiplosProdutos);
const totalClientes = clientes.length;
const totalPerdidos = clientesPerdidos.length;
const totalRetidos = clientesRetidos.length;

const taxaChurn = (totalPerdidos / totalClientes) * 100;
const taxaRetencao = (totalRetidos / totalClientes) * 100;

console.log("===== ANÁLISE ESTATÍSTICA =====");

console.log(`Total de clientes: ${totalClientes}`);
console.log(`Total de perdidos: ${totalPerdidos}`);
console.log(`Total de retidos: ${totalRetidos}`);

console.log(`Taxa de churn: ${taxaChurn.toLocaleString('pt-BR', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
})}%`);

console.log(`Taxa de retenção: ${taxaRetencao.toLocaleString('pt-BR', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
})}%`);
const idades = clientes.map(cliente => cliente.idade);

const saldos = clientes.map(cliente => cliente.saldo);

const quantidadesProdutos = clientes.map(
    cliente => cliente.produtos
);

console.log("===== VARIÁVEIS QUANTITATIVAS =====");

console.log("Idades:", idades);
console.log("Saldos:", saldos);
console.log("Quantidade de produtos:", quantidadesProdutos);
const valoresChurn = clientes.map(
    cliente => cliente.churn
);

console.log("Valores de churn:", valoresChurn);
const somaIdades = idades.reduce(
    (acumulador, valor) => acumulador + valor,
    0
);
function calcularMedia(valores) {
    const soma = valores.reduce(
        (acumulador, valor) => acumulador + valor,
        0
    );

    return soma / valores.length;
}

const mediaIdades = calcularMedia(idades);
const mediaSaldos = calcularMedia(saldos);
const mediaProdutos = calcularMedia(quantidadesProdutos);

console.log("===== ESTATÍSTICA DESCRITIVA =====");

console.log(`Idade média: ${mediaIdades.toLocaleString('pt-BR', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
})} anos`);

console.log(`Saldo médio: ${mediaSaldos.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL'
})}`);

console.log(`Média de produtos: ${mediaProdutos.toLocaleString('pt-BR', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
})}`);
const mediaIdadePerdidos = calcularMedia(
    clientesPerdidos.map(cliente => cliente.idade)
);

const mediaIdadeRetidos = calcularMedia(
    clientesRetidos.map(cliente => cliente.idade)
);

const mediaSaldoPerdidos = calcularMedia(
    clientesPerdidos.map(cliente => cliente.saldo)
);

const mediaSaldoRetidos = calcularMedia(
    clientesRetidos.map(cliente => cliente.saldo)
);

const mediaProdutosPerdidos = calcularMedia(
    clientesPerdidos.map(cliente => cliente.produtos)
);

const mediaProdutosRetidos = calcularMedia(
    clientesRetidos.map(cliente => cliente.produtos)
);
const analiseSegmentada = [
    {
        indicador: "Idade média",
        perdidos: mediaIdadePerdidos.toFixed(2),
        retidos: mediaIdadeRetidos.toFixed(2)
    },
    {
        indicador: "Saldo médio",
        perdidos: mediaSaldoPerdidos.toLocaleString('pt-BR', {
            style: 'currency',
            currency: 'BRL'
        }),
        retidos: mediaSaldoRetidos.toLocaleString('pt-BR', {
            style: 'currency',
            currency: 'BRL'
        })
    },
    {
        indicador: "Média de produtos",
        perdidos: mediaProdutosPerdidos.toFixed(2),
        retidos: mediaProdutosRetidos.toFixed(2)
    }
];

console.log("===== ANÁLISE SEGMENTADA =====");

console.table(analiseSegmentada);