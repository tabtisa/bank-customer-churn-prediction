export function formatarNumero(valor) {
    return Number(valor).toLocaleString('pt-BR');
}

export function formatarValor(valor) {
    return Number(valor).toLocaleString('pt-BR', {
        style: 'currency',
        currency: 'BRL'
    });
}

export function formatarPercentual(valor) {
    return Number(valor * 100).toLocaleString('pt-BR', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    }) + '%';
}

export function formatarMetrica(valor) {
    return Number(valor).toLocaleString('pt-BR', {
        minimumFractionDigits: 4,
        maximumFractionDigits: 4
    });
}

export function formatarMoeda(valor) {
    const numeros = String(valor).replace(/\D/g, '');

    if (!numeros) {
        return '';
    }

    return formatarValor(Number(numeros) / 100);
}

export function converterMoeda(valor) {
    const numeros = String(valor).replace(/\D/g, '');

    return Number(numeros) / 100;
}
export function formatarGenero(genero) {
    const generos = {
        female: 'Feminino',
        male: 'Masculino'
    };

    return generos[String(genero).toLowerCase()] || genero;
}