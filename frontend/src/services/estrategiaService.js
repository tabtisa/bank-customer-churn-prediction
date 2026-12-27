import requisicao from './api';

export function buscarResumoEstrategias() {
    return requisicao('/estrategias/resumo');
}

export function buscarEstrategias(pagina = 1, limite = 20) {
    return requisicao(
        `/estrategias/clientes?pagina=${pagina}&limite=${limite}`
    );
}