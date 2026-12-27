import requisicao from './api';

export function buscarResumoRiscos() {
    return requisicao('/riscos/resumo');
}

export function buscarClientesPorRisco(
    risco,
    pagina = 1,
    limite = 20
) {
    return requisicao(
        `/riscos/clientes?risco=${encodeURIComponent(risco)}&pagina=${pagina}&limite=${limite}`
    );
}

export function buscarRanking(limite = 20) {
    return requisicao(`/riscos/ranking?limite=${limite}`);
}