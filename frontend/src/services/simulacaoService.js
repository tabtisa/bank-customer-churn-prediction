import requisicao from './api';

export function buscarCenarios() {
    return requisicao('/simulacoes/cenarios');
}