
const fs = require('fs');
const path = require('path');

const { prepararDados } = require('./preprocessData');
const { validarDados } = require('./validateData');
const { dividirDados } = require('./splitData');
const { prepararFeatures } = require('./featureEngineering');
const { treinarFloresta } = require('./randomForest');

const { validos } = validarDados(prepararDados());

const { treino } = dividirDados(validos);

const dados = prepararFeatures(treino);

console.log('\n===== TREINAMENTO FINAL =====');
console.log('Modelo: Random Forest');
console.log('Clientes utilizados:', treino.length);

console.time('Tempo de treinamento');

const modelo = treinarFloresta(dados.X, dados.y);

console.timeEnd('Tempo de treinamento');

const pasta = path.join(__dirname, '..', 'models');

fs.mkdirSync(pasta, { recursive: true });

const modeloExportado = {
    algoritmo: 'Random Forest',
    versao: '1.0.0',
    dataTreinamento: new Date().toISOString(),
    quantidadeClientes: treino.length,
    limiteClassificacao: 0.1,
    variaveis: modelo.variaveis,
    configuracao: {
        seed: 42,
        nEstimators: 30,
        maxFeatures: 0.7,
        replacement: false,
        useSampleBagging: true,
        treeOptions: {
            gainFunction: 'gini',
            maxDepth: 6,
            minNumSamples: 20
        }
    },
    modelo: modelo.floresta.toJSON()
};

fs.writeFileSync(
    path.join(pasta, 'randomForest.json'),
    JSON.stringify(modeloExportado, null, 2)
);

console.log('\nModelo exportado com sucesso.');
console.log('Arquivo: models/randomForest.json');
