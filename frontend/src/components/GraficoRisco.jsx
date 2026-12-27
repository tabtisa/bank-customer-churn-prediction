import {
    PieChart,
    Pie,
    Cell,
    Tooltip,
    Legend,
    ResponsiveContainer
} from 'recharts';

import { formatarNumero } from '../utils/formatadores';

const cores = {
    Baixo: '#16a34a',
    Moderado: '#eab308',
    Alto: '#ea580c',
    Crítico: '#dc2626'
};

function GraficoRisco({ segmentos }) {
    return (
        <div className="grafico-card">
            <h3>Distribuição de risco</h3>
            <p>Segmentação dos clientes por nível de risco</p>

            <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                    <Pie
                        data={segmentos}
                        dataKey="quantidade"
                        nameKey="risco"
                        innerRadius={65}
                        outerRadius={100}
                        paddingAngle={2}
                    >
                        {segmentos.map(segmento => (
                            <Cell
                                key={segmento.risco}
                                fill={cores[segmento.risco]}
                            />
                        ))}
                    </Pie>

                    <Tooltip
                        formatter={valor => [
                            formatarNumero(valor),
                            'Clientes'
                        ]}
                    />

                    <Legend />
                </PieChart>
            </ResponsiveContainer>
        </div>
    );
}

export default GraficoRisco;