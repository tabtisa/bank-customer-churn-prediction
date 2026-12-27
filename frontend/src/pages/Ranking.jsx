import { useEffect, useState } from 'react';

import {
    ShieldAlert,
    TriangleAlert,
    Wallet
} from 'lucide-react';

import KpiCard from '../components/KpiCard';

import { buscarRanking } from '../services/riscoService';
import { buscarIndicadores } from '../services/indicadorService';

import {
    formatarNumero,
    formatarValor,
    formatarPercentual,
    formatarGenero
} from '../utils/formatadores';

const coresRisco = {
    Baixo: 'verde',
    Moderado: 'amarelo',
    Alto: 'laranja',
    Crítico: 'vermelho'
};

const paises = {
    France: 'França',
    Germany: 'Alemanha',
    Spain: 'Espanha'
};

function Ranking() {
    const [indicadores, setIndicadores] = useState(null);
    const [clientes, setClientes] = useState([]);
    const [limite, setLimite] = useState(20);
    const [carregando, setCarregando] = useState(true);
    const [erro, setErro] = useState('');

    useEffect(() => {
        buscarIndicadores()
            .then(setIndicadores)
            .catch(erro => setErro(erro.message));
    }, []);

    useEffect(() => {
        let ativo = true;

        buscarRanking(limite)
            .then(dados => {
                if (ativo) {
                    setClientes(dados);
                }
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
    }, [limite]);

    function alterarLimite(evento) {
        setLimite(Number(evento.target.value));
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

    if (!indicadores) {
        return <p>Carregando indicadores comerciais...</p>;
    }

    return (
        <div className="dashboard">

            <div className="pagina-titulo">
                <h2>Ranking comercial</h2>

                <p>
                    Priorização de clientes para ações de
                    retenção e relacionamento
                </p>
            </div>

            <div className="clientes-kpi-grid">

                <KpiCard
                    titulo="Clientes em risco"
                    valor={formatarNumero(
                        indicadores.clientesEmRisco
                    )}
                    icone={ShieldAlert}
                    cor="amarelo"
                    descricao="Clientes com alerta de abandono"
                />

                <KpiCard
                    titulo="Clientes críticos"
                    valor={formatarNumero(
                        indicadores.clientesCriticos
                    )}
                    icone={TriangleAlert}
                    cor="vermelho"
                    descricao="Prioridade máxima de atendimento"
                />

                <KpiCard
                    titulo="Saldo exposto"
                    valor={formatarValor(
                        indicadores.saldoExposto
                    )}
                    icone={Wallet}
                    cor="azul"
                    descricao="Saldo dos clientes em risco"
                />

            </div>

            <div className="ranking-orientacao">

                <ShieldAlert size={24} />

                <div>
                    <h3>Critérios de priorização</h3>

                    <p>
                        Os clientes são classificados pelo nível
                        de risco, maior score de churn e maior
                        saldo bancário como critério de desempate.
                    </p>
                </div>

            </div>

            <div className="tabela-card">

                <div className="ranking-cabecalho">

                    <div>
                        <h3>Clientes prioritários</h3>

                        <p>
                            {carregando
                                ? 'Carregando clientes...'
                                : `${formatarNumero(clientes.length)} clientes listados`
                            }
                        </p>
                    </div>

                    <div className="ranking-filtro">

                        <label htmlFor="limite-ranking">
                            Quantidade de registros
                        </label>

                        <select
                            id="limite-ranking"
                            value={limite}
                            onChange={alterarLimite}
                        >
                            <option value="10">Top 10</option>
                            <option value="20">Top 20</option>
                            <option value="50">Top 50</option>
                            <option value="100">Top 100</option>
                        </select>

                    </div>

                </div>

                {carregando ? (
                    <p>Carregando ranking comercial...</p>
                ) : (
                    <div className="tabela-container">

                        <table className="tabela-dados">

                            <thead>
                                <tr>
                                    <th>Posição</th>
                                    <th>Código</th>
                                    <th>Idade</th>
                                    <th>País</th>
                                    <th>Gênero</th>
                                    <th>Saldo bancário</th>
                                    <th>Score de churn</th>
                                    <th>Risco</th>
                                </tr>
                            </thead>

                            <tbody>
                                {clientes.map(cliente => (
                                    <tr key={cliente.id}>

                                        <td>
                                            <span
                                                className={
                                                    `ranking-posicao ${
                                                        cliente.posicao <= 3
                                                            ? 'destaque'
                                                            : ''
                                                    }`
                                                }
                                            >
                                                #{cliente.posicao}
                                            </span>
                                        </td>

                                        <td>
                                            {cliente.codigoCliente}
                                        </td>

                                        <td>
                                            {cliente.idade}
                                        </td>

                                        <td>
                                            {paises[cliente.pais] ||
                                                cliente.pais}
                                        </td>

                                        <td>
                                            {formatarGenero(
                                                cliente.genero
                                            )}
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

                                    </tr>
                                ))}

                                {clientes.length === 0 && (
                                    <tr>
                                        <td colSpan={8}>
                                            Nenhum cliente encontrado.
                                        </td>
                                    </tr>
                                )}
                            </tbody>

                        </table>

                    </div>
                )}

            </div>

            <p className="dashboard-nota">
                Ranking demonstrativo baseado nos dados de
                treinamento. Os scores não representam
                probabilidades calibradas. A priorização
                auxilia a análise comercial e não substitui
                a avaliação individual dos clientes.
                Valores em R$ para fins demonstrativos,
                sem conversão cambial.
            </p>

        </div>
    );
}

export default Ranking;