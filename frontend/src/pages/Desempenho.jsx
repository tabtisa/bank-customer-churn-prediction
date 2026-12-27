import { useEffect, useState } from 'react';
import {
    Brain,
    Trophy,
    Target,
    Activity,
    ShieldCheck,
    ChartLine,
    ChartBar,
    Gauge
} from 'lucide-react';

import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer
} from 'recharts';

import KpiCard from '../components/KpiCard';
import { buscarDesempenho } from '../services/desempenhoService';

import {
    formatarNumero,
    formatarPercentual,
    formatarMetrica
} from '../utils/formatadores';

const nomesModelos = {
    regressao: 'Regressão logística',
    arvore: 'Árvore de decisão',
    floresta: 'Random Forest'
};

const nomesMetricas = {
    acuracia: 'Acurácia',
    precisao: 'Precisão',
    recall: 'Recall',
    especificidade: 'Especificidade',
    f1Score: 'F1-Score',
    rocAuc: 'ROC-AUC',
    prAuc: 'PR-AUC',
    averagePrecision: 'Average Precision'
};

function Desempenho() {
    const [dados, setDados] = useState(null);
    const [erro, setErro] = useState('');

    useEffect(() => {
        buscarDesempenho()
            .then(setDados)
            .catch(erro => setErro(erro.message));
    }, []);

    if (erro) {
        return <p role="alert">{erro}</p>;
    }

    if (!dados) {
        return <p>Carregando desempenho dos modelos...</p>;
    }

    const {
        validacaoCruzada,
        modeloSelecionado,
        avaliacaoFinal
    } = dados;

    const resumo = validacaoCruzada.resumo;
    const metricas = avaliacaoFinal.metricas;
    const matriz = avaliacaoFinal.matrizConfusao;

    const comparacao = Object.entries(resumo)
        .map(([modelo, resultado]) => ({
            nome: nomesModelos[modelo],
            averagePrecision: resultado.averagePrecision.media,
            rocAuc: resultado.rocAuc.media,
            f1Score: resultado.f1Score.media
        }))
        .sort((a, b) => b.averagePrecision - a.averagePrecision);

    return (
        <div className="dashboard">
            <div className="pagina-titulo">
                <h2>Desempenho dos modelos</h2>
                <p>
                    Avaliação e comparação dos algoritmos
                    de Machine Learning
                </p>
            </div>

            <div className="modelo-destaque">
                <div className="modelo-identificacao">
                    <Brain size={42} />

                    <div>
                        <span>Modelo selecionado</span>
                        <h2>{modeloSelecionado.nome}</h2>
                        <p>
                            Versão {avaliacaoFinal.versao} |
                            {' '}
                            {formatarNumero(avaliacaoFinal.quantidadeClientes)}
                            {' '}clientes avaliados
                        </p>
                    </div>
                </div>

                <div className="modelo-premiacao">
                    <Trophy size={32} />
                    <span>Maior Average Precision</span>
                    <strong>
                        {formatarMetrica(modeloSelecionado.averagePrecision)}
                    </strong>
                </div>
            </div>

            <div className="pagina-titulo">
                <h2>Avaliação final</h2>
                <p>
                    Resultados na base de teste com limite de
                    classificação de{' '}
                    {formatarPercentual(avaliacaoFinal.limiteClassificacao)}
                </p>
            </div>

            <div className="desempenho-kpi-grid">
                <KpiCard
                    titulo="Acurácia"
                    valor={formatarPercentual(metricas.acuracia)}
                    icone={Target}
                    descricao="Classificações corretas"
                    cor="azul"
                />

                <KpiCard
                    titulo="Precisão"
                    valor={formatarPercentual(metricas.precisao)}
                    icone={ShieldCheck}
                    descricao="Acertos entre os alertas"
                    cor="verde"
                />

                <KpiCard
                    titulo="Recall"
                    valor={formatarPercentual(metricas.recall)}
                    icone={Activity}
                    descricao="Clientes perdidos identificados"
                    cor="amarelo"
                />

                <KpiCard
                    titulo="F1-Score"
                    valor={formatarMetrica(metricas.f1Score)}
                    icone={Gauge}
                    descricao="Equilíbrio entre precisão e recall"
                    cor="azul"
                />

                <KpiCard
                    titulo="ROC-AUC"
                    valor={formatarMetrica(metricas.rocAuc)}
                    icone={ChartLine}
                    descricao="Capacidade de discriminação"
                    cor="verde"
                />

                <KpiCard
                    titulo="Average Precision"
                    valor={formatarMetrica(metricas.averagePrecision)}
                    icone={ChartBar}
                    descricao="Desempenho na identificação do churn"
                    cor="azul"
                />
            </div>

            <div className="graficos-grid">
                <div className="grafico-card">
                    <h3>Comparação dos modelos</h3>
                    <p>Average Precision na validação cruzada</p>

                    <ResponsiveContainer width="100%" height={300}>
                        <BarChart
                            data={comparacao}
                            layout="vertical"
                            margin={{ left: 10, right: 20 }}
                        >
                            <CartesianGrid
                                strokeDasharray="3 3"
                                horizontal={false}
                            />

                            <XAxis
                                type="number"
                                domain={[0, 1]}
                                tickFormatter={valor =>
                                    formatarPercentual(valor)
                                }
                            />

                            <YAxis
                                type="category"
                                dataKey="nome"
                                width={130}
                                tick={{ fontSize: 12 }}
                            />

                            <Tooltip
                                formatter={valor => [
                                    formatarMetrica(valor),
                                    'Average Precision'
                                ]}
                            />

                            <Bar
                                dataKey="averagePrecision"
                                fill="#2563eb"
                                radius={[0, 6, 6, 0]}
                                barSize={28}
                            />
                        </BarChart>
                    </ResponsiveContainer>
                </div>

                <div className="grafico-card">
                    <h3>Matriz de confusão</h3>
                    <p>Resultados da classificação na base de teste</p>

                    <div className="matriz-confusao">
                        <div className="matriz-celula acerto">
                            <strong>{formatarNumero(matriz.vn)}</strong>
                            <span>Verdadeiros negativos</span>
                            <small>Retidos identificados</small>
                        </div>

                        <div className="matriz-celula erro">
                            <strong>{formatarNumero(matriz.fp)}</strong>
                            <span>Falsos positivos</span>
                            <small>Alertas incorretos</small>
                        </div>

                        <div className="matriz-celula erro">
                            <strong>{formatarNumero(matriz.fn)}</strong>
                            <span>Falsos negativos</span>
                            <small>Perdidos não identificados</small>
                        </div>

                        <div className="matriz-celula acerto">
                            <strong>{formatarNumero(matriz.vp)}</strong>
                            <span>Verdadeiros positivos</span>
                            <small>Perdidos identificados</small>
                        </div>
                    </div>
                </div>
            </div>

            <div className="tabela-card">
                <h3>Resultados da validação cruzada</h3>

                <div className="tabela-container">
                    <table className="tabela-dados">
                        <thead>
                            <tr>
                                <th>Métrica</th>
                                <th>Regressão logística</th>
                                <th>Árvore de decisão</th>
                                <th>Random Forest</th>
                            </tr>
                        </thead>

                        <tbody>
                            {Object.entries(nomesMetricas).map(
                                ([chave, nome]) => (
                                    <tr key={chave}>
                                        <td>{nome}</td>

                                        {['regressao', 'arvore', 'floresta'].map(
                                            modelo => (
                                                <td
                                                    key={modelo}
                                                    className={
                                                        modelo === modeloSelecionado.modelo
                                                            ? 'metrica-selecionada'
                                                            : ''
                                                    }
                                                >
                                                    {formatarMetrica(
                                                        resumo[modelo][chave].media
                                                    )}
                                                    {' ± '}
                                                    {formatarMetrica(
                                                        resumo[modelo][chave].desvio
                                                    )}
                                                </td>
                                            )
                                        )}
                                    </tr>
                                )
                            )}
                        </tbody>
                    </table>
                </div>

                <p className="desempenho-nota">
                    Resultados apresentados como média e desvio
                    padrão dos cinco grupos da validação cruzada.
                </p>
            </div>

            <div className="grafico-card">
                <h3>Critério de seleção do modelo</h3>

                <p>
                    O modelo {modeloSelecionado.nome} foi selecionado
                    por apresentar a maior Average Precision na
                    validação cruzada, considerando o desequilíbrio
                    entre clientes retidos e perdidos.
                </p>

                <p>
                    A avaliação final utiliza um limite de
                    classificação de{' '}
                    {formatarPercentual(avaliacaoFinal.limiteClassificacao)},
                    definido na etapa de validação.
                </p>
            </div>

            <p className="dashboard-nota">
                Resultados experimentais obtidos em uma base
                demonstrativa. As métricas da validação cruzada e
                da avaliação final utilizam protocolos distintos.
                O desempenho observado não garante os mesmos
                resultados em uma carteira bancária real.
            </p>
        </div>
    );
}

export default Desempenho;