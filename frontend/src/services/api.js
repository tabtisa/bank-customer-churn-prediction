const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';

async function requisicao(rota, opcoes = {}) {
    const resposta = await fetch(`${API_URL}${rota}`, {
        ...opcoes,
        headers: {
            'Content-Type': 'application/json',
            ...opcoes.headers
        }
    });

    const dados = await resposta.json();

    if (!resposta.ok) {
        throw new Error(dados.mensagem || 'Erro ao consultar a API.');
    }

    return dados;
}

export default requisicao;