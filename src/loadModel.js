
const fs = require('fs');
const path = require('path');

const { RandomForestClassifier } = require('ml-random-forest');

function carregarModelo() {
    const arquivo = path.join(
        __dirname, '..', 'models', 'randomForest.json'
    );

    const dados = JSON.parse(
        fs.readFileSync(arquivo, 'utf8')
    );

    const floresta = RandomForestClassifier.load(dados.modelo);

    return {
        floresta,
        variaveis: dados.variaveis,
        limiteClassificacao: dados.limiteClassificacao,
        versao: dados.versao
    };
}

if (require.main === module) {
    console.time('Tempo de carregamento');

    const modelo = carregarModelo();

    console.timeEnd('Tempo de carregamento');

    console.log('\n===== MODELO CARREGADO =====');
    console.log('Algoritmo: Random Forest');
    console.log('Versão:', modelo.versao);
    console.log('Quantidade de variáveis:', modelo.variaveis.length);
    console.log('Limite de classificação:', modelo.limiteClassificacao);
    console.log('Modelo carregado com sucesso.');
}

module.exports = { carregarModelo };
