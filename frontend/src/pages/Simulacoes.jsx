import { useEffect, useState } from 'react';

import {
    Users,
    ShieldAlert,
    Wallet,
    Calculator,
    TrendingUp,
    TrendingDown
} from 'lucide-react';

import KpiCard from '../components/KpiCard';

import { buscarCenarios } from '../services/simulacaoService';

import {
    formatarNumero,
    formatarValor,
    formatarPercentual
} from '../utils/formatadores';

const coresCenarios = {
    Conservador: '#64748b',
    Moderado: '#2563eb',
    Otimista: '#0891b2',
    Agressivo: '#059669'
};

function Simulacoes() {
    const [dados, setDados] = useState(null);
    const [taxa, setTaxa] = useState(15);
    const [erro, setErro] = useState('');

    useEffect(() => {
        buscarCenarios()
            .then(setDados)
            .catch(erro => setErro(erro.message));
    }, []);

    if (erro) {
        return (
            <div className="mensagem-erro">
                {erro}
            </div>
        );
    }

    if (!dados) {
        return <p>Carregando simulações financeiras...</p>;
    }

    const saldoExposto = Number(dados.saldoExposto);

    const saldoPreservado = saldoExposto * (taxa / 100);

    const saldoRemanescente = saldoExposto - saldoPreservado;

    function alterarTaxa(evento) {
        setTaxa(Number(evento.target.value));
    }

    return (
        <div className="dashboard">

            <div className="pagina-titulo">
                <h2>Simulações financeiras</h2>

                <p>
                    Análise de cenários de retenção e
                    preservação de saldo bancário
                </p>
            </div>

            <div className="clientes-kpi-grid">

                <KpiCard
                    titulo="Carteira analisada"
                    valor={formatarNumero(
                        dados.totalClientes
                    )}
                    icone={Users}
                    cor="azul"
                    descricao="Total de clientes analisados"
                />

                <KpiCard
                    titulo="Clientes em risco"
                    valor={formatarNumero(
                        dados.clientesEmRisco
                    )}
                    icone={ShieldAlert}
                    cor="vermelho"
                    descricao="Clientes com alerta de abandono"
                />

                <KpiCard
                    titulo="Saldo exposto"
                    valor={formatarValor(saldoExposto)}
                    icone={Wallet}
                    cor="amarelo"
                    descricao="Saldo bancário dos clientes em risco"
                />

            </div>

            <div className="grafico-card">

                <h3>Cenários de retenção</h3>

                <p>
                    Comparação do saldo potencialmente
                    preservado em diferentes cenários
                </p>

                <div className="estrategias-grafico">

                    {dados.cenarios.map(cenario => (
                        <div
                            className="estrategia-item"
                            key={cenario.cenario}
                        >

                            <div className="estrategia-info">

                                <span>
                                    {cenario.cenario}
                                    {' — '}
                                    {formatarPercentual(
                                        cenario.taxa
                                    )}
                                </span>

                                <strong>
                                    {formatarValor(
                                        cenario.saldoPreservado
                                    )}
                                </strong>

                            </div>

                            <div className="estrategia-barra">

                                <div
                                    className="estrategia-preenchimento"
                                    style={{
                                        width: `${cenario.taxa * 100}%`,
                                        backgroundColor:
                                            coresCenarios[cenario.cenario]
                                            || '#2563eb'
                                    }}
                                />

                            </div>

                        </div>
                    ))}

                </div>

            </div>

            <div className="grafico-card">

                <div className="simulador-cabecalho">

                    <Calculator size={26} />

                    <div>
                        <h3>Simulador personalizado</h3>

                        <p>
                            Ajuste a taxa hipotética de
                            preservação do saldo exposto
                        </p>
                    </div>

                </div>

                <div className="simulador-controle">

                    <div className="simulador-taxa">

                        <label htmlFor="taxa-retencao">
                            Taxa de preservação
                        </label>

                        <strong>
                            {formatarPercentual(taxa / 100)}
                        </strong>

                    </div>

                    <input
                        id="taxa-retencao"
                        className="simulador-slider"
                        type="range"
                        min="0"
                        max="100"
                        step="1"
                        value={taxa}
                        onChange={alterarTaxa}
                    />

                    <div className="simulador-marcacoes">
                        <span>0%</span>
                        <span>25%</span>
                        <span>50%</span>
                        <span>75%</span>
                        <span>100%</span>
                    </div>

                    <div className="simulador-atalhos">

                        {[5, 10, 20, 30].map(valor => (
                            <button
                                key={valor}
                                type="button"
                                className={
                                    taxa === valor
                                        ? 'filtro-risco selecionado'
                                        : 'filtro-risco'
                                }
                                onClick={() => setTaxa(valor)}
                            >
                                {valor}%
                            </button>
                        ))}

                    </div>

                </div>

                <div className="simulador-resultados">

                    <div className="simulador-resultado positivo">

                        <TrendingUp size={26} />

                        <span>Saldo potencialmente preservado</span>

                        <strong>
                            {formatarValor(saldoPreservado)}
                        </strong>

                        <small>
                            {formatarPercentual(taxa / 100)}
                            {' do saldo exposto'}
                        </small>

                    </div>

                    <div className="simulador-resultado negativo">

                        <TrendingDown size={26} />

                        <span>Saldo remanescente exposto</span>

                        <strong>
                            {formatarValor(saldoRemanescente)}
                        </strong>

                        <small>
                            {formatarPercentual(
                                (100 - taxa) / 100
                            )}
                            {' do saldo exposto'}
                        </small>

                    </div>

                </div>

                <div className="simulador-distribuicao">

                    <div
                        className="simulador-preservado"
                        style={{ width: `${taxa}%` }}
                    />

                    <div
                        className="simulador-exposto"
                        style={{ width: `${100 - taxa}%` }}
                    />

                </div>

                <div className="simulador-legenda">

                    <span className="legenda-preservado">
                        Preservado: {formatarPercentual(taxa / 100)}
                    </span>

                    <span className="legenda-exposto">
                        Exposto: {formatarPercentual(
                            (100 - taxa) / 100
                        )}
                    </span>

                </div>

            </div>

            <div className="tabela-card">

                <h3>Comparativo financeiro dos cenários</h3>

                <div className="tabela-container">

                    <table className="tabela-dados">

                        <thead>
                            <tr>
                                <th>Cenário</th>
                                <th>Taxa de preservação</th>
                                <th>Saldo preservado</th>
                                <th>Saldo remanescente</th>
                            </tr>
                        </thead>

                        <tbody>

                            {dados.cenarios.map(cenario => (
                                <tr key={cenario.cenario}>

                                    <td>
                                        {cenario.cenario}
                                    </td>

                                    <td>
                                        {formatarPercentual(
                                            cenario.taxa
                                        )}
                                    </td>

                                    <td className="valor-preservado">
                                        {formatarValor(
                                            cenario.saldoPreservado
                                        )}
                                    </td>

                                    <td className="valor-exposto">
                                        {formatarValor(
                                            cenario.saldoRemanescente
                                        )}
                                    </td>

                                </tr>
                            ))}

                            <tr className="cenario-personalizado">

                                <td>Personalizado</td>

                                <td>
                                    {formatarPercentual(taxa / 100)}
                                </td>

                                <td className="valor-preservado">
                                    {formatarValor(saldoPreservado)}
                                </td>

                                <td className="valor-exposto">
                                    {formatarValor(saldoRemanescente)}
                                </td>

                            </tr>

                        </tbody>

                    </table>

                </div>

            </div>

            <p className="dashboard-nota">
                Simulações hipotéticas baseadas na carteira
                demonstrativa. As taxas de preservação são
                premissas de cenário, não resultados comprovados
                de ações de retenção. O saldo preservado não
                representa receita ou lucro. Valores em R$
                para fins demonstrativos, sem conversão cambial.
            </p>

        </div>
    );
}

export default Simulacoes;