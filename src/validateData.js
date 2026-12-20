const { z } = require('zod');
const { prepararDados } = require('./preprocessData');

const clienteSchema = z.object({
    id: z.number().int().positive(),

    pontuacaoCredito: z.number().int().nonnegative(),

    pais: z.string().trim().min(1),

    genero: z.string().trim().min(1),

    idade: z.number().int().min(18).max(120),

    tempoRelacionamento: z.number().int().nonnegative(),

    saldo: z.number().finite(),

    quantidadeProdutos: z.number().int().nonnegative(),

    possuiCartao: z.union([
        z.literal(0),
        z.literal(1)
    ]),

    clienteAtivo: z.union([
        z.literal(0),
        z.literal(1)
    ]),

    salarioEstimado: z.number().nonnegative(),

    churn: z.union([
        z.literal(0),
        z.literal(1)
    ])
});
function validarDados(clientes) {
    const validos = [];
    const invalidos = [];
    const duplicados = [];

    const idsEncontrados = new Set();

    for (const cliente of clientes) {
        const resultado = clienteSchema.safeParse(cliente);

        if (!resultado.success) {
            invalidos.push({
                id: cliente.id,
                erros: resultado.error.issues
            });

            continue;
        }

        if (idsEncontrados.has(cliente.id)) {
            duplicados.push(cliente);
            continue;
        }

        idsEncontrados.add(cliente.id);

        validos.push(resultado.data);
    }

    return {
        validos,
        invalidos,
        duplicados
    };
}
const clientes = prepararDados();

const resultado = validarDados(clientes);

const taxaQualidade =
    (resultado.validos.length / clientes.length) * 100;

console.log("===== RELATÓRIO DE QUALIDADE =====");

console.log("Registros originais:", clientes.length);

console.log("Registros válidos:", resultado.validos.length);

console.log("Registros inválidos:", resultado.invalidos.length);

console.log("Registros duplicados:", resultado.duplicados.length);

console.log(`Taxa de qualidade: ${taxaQualidade.toLocaleString('pt-BR', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
})}%`);

if (resultado.invalidos.length > 0) {
    console.log("Exemplos de registros inválidos:");

    console.dir(resultado.invalidos.slice(0, 5), {
        depth: null
    });
}

module.exports = { validarDados };