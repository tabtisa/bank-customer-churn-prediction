import requisicao from './api';

export function buscarDesempenho() {
    return requisicao('/desempenho');
}