
const fs = require('fs');
const path = require('path');

const arquivo = path.join(
    __dirname, '..', 'results', 'crossValidation.json'
);

const dados = JSON.parse(
    fs.readFileSync(arquivo, 'utf8')
);

const nomes = {
    regressao: 'Regressão logística',
    arvore: 'Decision Tree',
    floresta: 'Random Forest'
};

const ranking = Object.entries(dados.resumo).map(
    ([modelo, metricas]) => ({
        modelo,
        nome: nomes[modelo],
        averagePrecision: metricas.averagePrecision.media,
        rocAuc: metricas.rocAuc.media,
        f1Score: metricas.f1Score.media,
        recall: metricas.recall.media,
        desvio: metricas.averagePrecision.desvio
    })
);

ranking.sort((a, b) =>
    b.averagePrecision - a.averagePrecision ||
    b.rocAuc - a.rocAuc
);

const melhorModelo = ranking[0];

console.log('\n===== RANKING DOS MODELOS =====');

console.table(ranking.map((modelo, i) => ({
    posicao: i + 1,
    modelo: modelo.nome,
    averagePrecision: modelo.averagePrecision.toFixed(4),
    rocAuc: modelo.rocAuc.toFixed(4),
    f1Score: modelo.f1Score.toFixed(4),
    recall: modelo.recall.toFixed(4),
    desvio: modelo.desvio.toFixed(4)
})));

console.log('\nModelo selecionado:', melhorModelo.nome);

fs.writeFileSync(
    path.join(__dirname, '..', 'results', 'selectedModel.json'),
    JSON.stringify(melhorModelo, null, 2)
);

console.log('Seleção salva com sucesso.');
