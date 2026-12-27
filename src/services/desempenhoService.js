const fs = require('node:fs');
const path = require('node:path');

const pastaResultados = path.join(
    __dirname,
    '../../results'
);

function lerResultado(nomeArquivo) {
    const caminho = path.join(
        pastaResultados,
        nomeArquivo
    );

    const conteudo = fs.readFileSync(caminho, 'utf-8');

    return JSON.parse(conteudo);
}

function buscarValidacaoCruzada() {
    return lerResultado('crossValidation.json');
}

function buscarModeloSelecionado() {
    return lerResultado('selectedModel.json');
}

function buscarAvaliacaoFinal() {
    return lerResultado('finalEvaluation.json');
}

function buscarDesempenho() {
    return {
        validacaoCruzada: buscarValidacaoCruzada(),
        modeloSelecionado: buscarModeloSelecionado(),
        avaliacaoFinal: buscarAvaliacaoFinal()
    };
}

module.exports = {
    buscarValidacaoCruzada,
    buscarModeloSelecionado,
    buscarAvaliacaoFinal,
    buscarDesempenho
};