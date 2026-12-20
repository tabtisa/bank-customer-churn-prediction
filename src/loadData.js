const fs = require('node:fs');
const path = require('node:path');
const { parse } = require('csv-parse/sync');

function carregarDados() {
    const caminho = path.join(
        __dirname,
        '..',
        'data',
        'Churn_Modelling.csv'
    );

    const arquivo = fs.readFileSync(caminho, 'utf8');

    const clientes = parse(arquivo, {
        columns: true,
        skip_empty_lines: true,
        trim: true,
        bom: true
    });

    return clientes;
}

module.exports = { carregarDados };