import { useEffect, useState } from 'react';

import {
    Users,
    PhoneCall,
    UserCheck
} from 'lucide-react';

import KpiCard from '../components/KpiCard';

import {
    buscarResumoEstrategias,
    buscarEstrategias
} from '../services/estrategiaService';

import {
    formatarNumero,
    formatarValor,
    formatarPercentual
} from '../utils/formatadores';

const coresRisco = {
    Baixo: 'verde',
    Moderado: 'amarelo',
    Alto: 'laranja',
    Crítico: 'vermelho'
};

const coresEstrategias = [
    '#16a34a',
    '#2563eb',
    '#dc2626',
    '#ea580c',
    '#ca8a04',
    '#0891b2',
    '#7c3aed'
];

function Estrategias() {
    const [resumo, setResumo] = useState(null);
    const [clientes, setClientes] = useState([]);
    const [pagina, setPagina] = useState(1);
    const [totalPaginas, setTotalPaginas] = useState(1);
    const [total, setTotal] = useState(0);
    const [carregando, setCarregando] = useState(true);
    const [erro, setErro] = useState('');

    useEffect(() => {
        buscarResumoEstrategias()
            .then(setResumo)
            .catch(erro => setErro(erro.message));
    }, []);

    useEffect(() => {
        let ativo = true;

        buscarEstrategias(pagina)
            .then(dados => {
                if (!ativo) return;

                setClientes(dados.clientes);
                setTotalPaginas(dados.totalPaginas);
                setTotal(dados.total);
            })
            .catch(erro => {
                if (ativo) {
                    setErro(erro.message);
                }
            })
            .finally(() => {
                if (ativo) {
                    setCarregando(false);
                }
            });

        return () => {
            ativo = false;
        };
    }, [pagina]);

    function mudarPagina(novaPagina) {
        setPagina(novaPagina);
        setCarregando(true);
        setErro('');
    }

    if (erro) {
        return (
            <div className="mensagem-erro">
                {erro}
            </div>
        );
    }

    if (!resumo) {
        return <p>Carregando estratégias de retenção...</p>;
    }

    const estrategias = [...resumo.estrategias].sort(
        (a, b) => b.quantidade - a.quantidade
    );

    const contatoImediato = estrategias.find(
        item => item.estrategia.toLowerCase()
            .includes('contato imediato')
    )?.quantidade || 0;

    const reativacao = estrategias.find(
        item => item.estrategia.toLowerCase()
            .includes('reativa')
    )?.quantidade || 0;

    function calcularProporcao(quantidade) {
        return resumo.totalClientes
            ? quantidade / resumo.totalClientes
            : 0;
    }

    return (
        <div className="dashboard">

            <div className="pagina-titulo">
                <h2>Estratégias de retenção</h2>

                <p>
                    Recomendações comerciais para prevenção
                    do abandono bancário
                </p>
            </div>

            <div className="clientes-kpi-grid">

                <KpiCard
                    titulo="Clientes analisados"
                    valor={formatarNumero(
                        resumo.totalClientes
                    )}
                    icone={Users}
                    cor="azul"
                    descricao="Carteira com estratégias recomendadas"
                />

                <KpiCard
                    titulo="Contato imediato"
                    valor={formatarNumero(contatoImediato)}
                    icone={PhoneCall}
                    cor="vermelho"
                    descricao={
                        formatarPercentual(
                            calcularProporcao(contatoImediato)
                        ) + ' da carteira'
                    }
                />

                <KpiCard
                    titulo="Reativação de clientes"
                    valor={formatarNumero(reativacao)}
                    icone={UserCheck}
                    cor="verde"
                    descricao={
                        formatarPercentual(
                            calcularProporcao(reativacao)
                        ) + ' da carteira'
                    }
                />

            </div>

            <div className="grafico-card">

                <h3>
                    Distribuição das estratégias recomendadas
                </h3>

                <p>
                    Participação de cada estratégia na
                    carteira analisada
                </p>

                <div className="estrategias-grafico">

                    {estrategias.map((item, indice) => {
                        const proporcao = calcularProporcao(
                            item.quantidade
                        );

                        return (
                            <div
                                className="estrategia-item"
                                key={item.estrategia}
                            >

                                <div className="estrategia-info">

                                    <span>
                                        {item.estrategia}
                                    </span>

                                    <strong>
                                        {formatarNumero(
                                            item.quantidade
                                        )}
                                        {' '}
                                        ({formatarPercentual(
                                            proporcao
                                        )})
                                    </strong>

                                </div>

                                <div className="estrategia-barra">

                                    <div
                                        className="estrategia-preenchimento"
                                        style={{
                                            width: `${proporcao * 100}%`,
                                            backgroundColor:
                                                coresEstrategias[
                                                    indice % coresEstrategias.length
                                                ]
                                        }}
                                    />

                                </div>

                            </div>
                        );
                    })}

                </div>

            </div>

            <div className="tabela-card">

                <div className="ranking-cabecalho">

                    <div>
                        <h3>Plano de ação comercial</h3>

                        <p>
                            {carregando
                                ? 'Carregando recomendações...'
                                : `${formatarNumero(total)} clientes com estratégias`
                            }
                        </p>
                    </div>

                </div>

                {carregando ? (
                    <p>Carregando clientes...</p>
                ) : (
                    <>

                        <div className="tabela-container">

                            <table className="tabela-dados">

                                <thead>
                                    <tr>
                                        <th>Código</th>
                                        <th>Idade</th>
                                        <th>Saldo bancário</th>
                                        <th>Score de churn</th>
                                        <th>Risco</th>
                                        <th>Estratégia recomendada</th>
                                    </tr>
                                </thead>

                                <tbody>

                                    {clientes.map(cliente => (
                                        <tr key={cliente.id}>

                                            <td>
                                                {cliente.codigoCliente}
                                            </td>

                                            <td>
                                                {cliente.idade}
                                            </td>

                                            <td>
                                                {formatarValor(
                                                    cliente.saldo
                                                )}
                                            </td>

                                            <td>
                                                <span className="ranking-score">
                                                    {formatarPercentual(
                                                        cliente.probabilidade
                                                    )}
                                                </span>
                                            </td>

                                            <td>
                                                <span
                                                    className={
                                                        `status-risco ${
                                                            coresRisco[cliente.risco]
                                                        }`
                                                    }
                                                >
                                                    {cliente.risco}
                                                </span>
                                            </td>

                                            <td>
                                                <span className="estrategia-recomendacao">
                                                    {cliente.estrategia}
                                                </span>
                                            </td>

                                        </tr>
                                    ))}

                                    {clientes.length === 0 && (
                                        <tr>
                                            <td colSpan={6}>
                                                Nenhum cliente encontrado.
                                            </td>
                                        </tr>
                                    )}

                                </tbody>

                            </table>

                        </div>

                        <div className="paginacao">

                            <button
                                disabled={pagina <= 1}
                                onClick={() =>
                                    mudarPagina(pagina - 1)
                                }
                            >
                                Anterior
                            </button>

                            <span>
                                Página {pagina} de{' '}
                                {Math.max(1, totalPaginas)}
                            </span>

                            <button
                                disabled={pagina >= totalPaginas}
                                onClick={() =>
                                    mudarPagina(pagina + 1)
                                }
                            >
                                Próxima
                            </button>

                        </div>

                    </>
                )}

            </div>

            <p className="dashboard-nota">
                Estratégias demonstrativas elaboradas a partir
                das regras de inteligência comercial e dos
                scores do modelo Random Forest. A efetividade
                das recomendações depende de validação prática.
                Valores em R$ para fins demonstrativos,
                sem conversão cambial.
            </p>

        </div>
    );
}

export default Estrategias;