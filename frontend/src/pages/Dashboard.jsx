import { useEffect, useState } from 'react';
import {
    Users,
    TriangleAlert,
    ShieldAlert,
    Activity,
    Wallet,
    ChartLine,
    UserCheck,
    ChartPie
} from 'lucide-react';

import KpiCard from '../components/KpiCard';
import GraficoRisco from '../components/GraficoRisco';
import GraficoExposicao from '../components/GraficoExposicao';

import {
    buscarIndicadores,
    buscarSegmentacao,
    buscarExposicao
} from '../services/indicadorService';

import {
    formatarNumero,
    formatarValor,
    formatarPercentual
} from '../utils/formatadores';

function Dashboard() {
    const [indicadores, setIndicadores] = useState(null);
    const [segmentos, setSegmentos] = useState([]);
    const [exposicao, setExposicao] = useState([]);
    const [erro, setErro] = useState('');

    useEffect(() => {
        Promise.all([
            buscarIndicadores(),
            buscarSegmentacao(),
            buscarExposicao()
        ])
            .then(([indicadores, riscos, exposicao]) => {
                setIndicadores(indicadores);
                setSegmentos(riscos.segmentos);
                setExposicao(exposicao);
            })
            .catch(erro => setErro(erro.message));
    }, []);

    if (erro) {
        return <p>Erro: {erro}</p>;
    }

    if (!indicadores) {
        return <p>Carregando indicadores...</p>;
    }

    return (
        <div className="dashboard">
            <div className="pagina-titulo">
                <h2>Visão geral da carteira</h2>
                <p>Indicadores de risco e inteligência comercial</p>
            </div>

            <div className="kpi-grid">
                <KpiCard
                    titulo="Clientes analisados"
                    valor={formatarNumero(indicadores.totalClientes)}
                    icone={Users}
                    descricao="Carteira demonstrativa"
                />

                <KpiCard
                    titulo="Clientes em risco"
                    valor={formatarNumero(indicadores.clientesEmRisco)}
                    icone={TriangleAlert}
                    descricao="Clientes com alerta de churn"
                    cor="amarelo"
                />

                <KpiCard
                    titulo="Clientes críticos"
                    valor={formatarNumero(indicadores.clientesCriticos)}
                    icone={ShieldAlert}
                    descricao="Prioridade comercial"
                    cor="vermelho"
                />

                <KpiCard
                    titulo="Taxa de risco"
                    valor={formatarPercentual(indicadores.taxaRisco)}
                    icone={Activity}
                    descricao="Percentual da carteira em risco"
                    cor="amarelo"
                />

                <KpiCard
                    titulo="Saldo total"
                    valor={formatarValor(indicadores.saldoTotal)}
                    icone={Wallet}
                    descricao="Saldo da carteira analisada"
                />

                <KpiCard
                    titulo="Saldo exposto"
                    valor={formatarValor(indicadores.saldoExposto)}
                    icone={ChartLine}
                    descricao="Saldo dos clientes em risco"
                    cor="vermelho"
                />

                <KpiCard
                    titulo="Taxa de atividade"
                    valor={formatarPercentual(indicadores.taxaAtividade)}
                    icone={UserCheck}
                    descricao="Percentual de clientes ativos"
                    cor="verde"
                />

                <KpiCard
                    titulo="Exposição financeira"
                    valor={formatarPercentual(indicadores.exposicaoFinanceira)}
                    icone={ChartPie}
                    descricao="Participação do saldo exposto"
                    cor="amarelo"
                />
            </div>

            <div className="graficos-grid">
                <GraficoRisco segmentos={segmentos} />
                <GraficoExposicao exposicao={exposicao} />
            </div>

            <p className="dashboard-nota">
                Carteira demonstrativa baseada nos dados de treinamento.
                Moeda original da base não confirmada.
            </p>
        </div>
    );
}

export default Dashboard;