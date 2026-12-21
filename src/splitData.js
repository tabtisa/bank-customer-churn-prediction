
const seedrandom = require('seedrandom');
const { prepararDados } = require('./preprocessData');
const { validarDados } = require('./validateData');

function embaralhar(clientes, aleatorio) {
    const lista = [...clientes];

    for (let i = lista.length - 1; i > 0; i--) {
        const j = Math.floor(aleatorio() * (i + 1));

        [lista[i], lista[j]] = [lista[j], lista[i]];
    }

    return lista;
}

function dividirDados(clientes, proporcao = 0.8, semente = 42) {
    const aleatorio = seedrandom(String(semente));

    const retidos = embaralhar(
        clientes.filter(c => c.churn === 0), aleatorio
    );

    const perdidos = embaralhar(
        clientes.filter(c => c.churn === 1), aleatorio
    );

    const corteRetidos = Math.round(retidos.length * proporcao);
    const cortePerdidos = Math.round(perdidos.length * proporcao);

    const treino = [
        ...retidos.slice(0, corteRetidos),
        ...perdidos.slice(0, cortePerdidos)
    ];

    const teste = [
        ...retidos.slice(corteRetidos),
        ...perdidos.slice(cortePerdidos)
    ];

    return {
        treino: embaralhar(treino, aleatorio),
        teste: embaralhar(teste, aleatorio)
    };
}

function resumir(clientes) {
    const perdidos = clientes.filter(c => c.churn === 1).length;
    const taxa = perdidos / clientes.length * 100;

    return {
        total: clientes.length,
        retidos: clientes.length - perdidos,
        perdidos,
        churn: taxa.toLocaleString('pt-BR', {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        }) + '%'
    };
}

if (require.main === module) {
    const { validos } = validarDados(prepararDados());
    const { treino, teste } = dividirDados(validos);

    console.log('Divisão dos dados');

    console.table({
        treino: resumir(treino),
        teste: resumir(teste)
    });
}

module.exports = { dividirDados };
