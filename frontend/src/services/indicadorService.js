import requisicao from './api';

export function buscarIndicadores() {
    return requisicao('/indicadores/resumo');
}

export function buscarExposicao() {
    return requisicao('/indicadores/exposicao');
}

export function buscarSegmentacao() {
    return requisicao('/riscos/resumo');
}