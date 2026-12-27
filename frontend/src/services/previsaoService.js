import requisicao from './api';

export function realizarPrevisao(cliente) {
    return requisicao('/previsoes/predizer', {
        method: 'POST',
        body: JSON.stringify(cliente)
    });
}

export function buscarPrevisoes(pagina = 1, limite = 20) {
    return requisicao(
        `/previsoes?pagina=${pagina}&limite=${limite}`
    );
}

export function buscarResumoPrevisoes() {
    return requisicao('/previsoes/resumo');
}