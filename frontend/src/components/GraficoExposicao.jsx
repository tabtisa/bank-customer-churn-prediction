import {
    BarChart,
    Bar,
    Cell,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer
} from 'recharts';

import { formatarValor } from '../utils/formatadores';

const cores = {
    Baixo: '#16a34a',
    Moderado: '#eab308',
    Alto: '#ea580c',
    Crítico: '#dc2626'
};

function GraficoExposicao({ exposicao }) {
    return (
        <div className="grafico-card">
            <h3>Exposição financeira</h3>
            <p>Saldo bancário por nível de risco</p>

            <ResponsiveContainer width="100%" height={300}>
                <BarChart data={exposicao}>
                    <CartesianGrid
                        strokeDasharray="3 3"
                        vertical={false}
                    />

                    <XAxis dataKey="risco" />

                    <YAxis
                        tickFormatter={valor =>
                            (valor / 1000000).toLocaleString('pt-BR') + ' M'
                        }
                    />

                    <Tooltip
                        formatter={valor => [
                            formatarValor(valor),
                            'Saldo total'
                        ]}
                    />

                    <Bar
                        dataKey="saldoTotal"
                        radius={[6, 6, 0, 0]}
                        maxBarSize={65}
                    >
                        {exposicao.map(segmento => (
                            <Cell
                                key={segmento.risco}
                                fill={cores[segmento.risco]}
                            />
                        ))}
                    </Bar>
                </BarChart>
            </ResponsiveContainer>
        </div>
    );
}

export default GraficoExposicao;