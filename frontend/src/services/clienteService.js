import requisicao from './api';

export function buscarClientes(pagina = 1, limite = 20) {
    return requisicao(
        `/clientes?pagina=${pagina}&limite=${limite}`
    );
}

export function buscarResumoClientes() {
    return requisicao('/clientes/resumo');
}

export function buscarCliente(id) {
    return requisicao(`/clientes/${id}`);
}