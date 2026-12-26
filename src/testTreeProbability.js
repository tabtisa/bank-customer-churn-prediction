
const {
    treinarArvore,
    preverArvore,
    preverProbabilidadesArvore
} = require('./decisionTree');

const clientes = [
    { idade: 20 },
    { idade: 25 },
    { idade: 30 },
    { idade: 45 },
    { idade: 50 },
    { idade: 60 }
];

const resultados = [0, 0, 0, 1, 1, 1];

const modelo = treinarArvore(clientes, resultados,1);

const novosClientes = [
    { idade: 25 },
    { idade: 50 }
];

console.log('Classificações:');
console.log(preverArvore(novosClientes, modelo));

console.log('Probabilidades:');
console.log(
    preverProbabilidadesArvore(novosClientes, modelo)
);
