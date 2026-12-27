import { Brain, ShieldAlert, Target } from 'lucide-react';
import { formatarPercentual } from '../utils/formatadores';

const coresRisco = {
    Baixo: '#16a34a',
    Moderado: '#eab308',
    Alto: '#ea580c',
    Crítico: '#dc2626'
};

function ResultadoPrevisao({ resultado }) {
    const cor = coresRisco[resultado.risco] || '#64748b';

    return (
        <div className="resultado-card">
            <div className="resultado-titulo">
                <Brain size={24} />
                <h3>Resultado da análise</h3>
            </div>

            <div className="resultado-score">
                <span>Score de churn</span>

                <strong style={{ color: cor }}>
                    {formatarPercentual(resultado.scoreChurn)}
                </strong>

                <div className="score-barra">
                    <div
                        className="score-preenchimento"
                        style={{
                            width: `${resultado.scoreChurn * 100}%`,
                            backgroundColor: cor
                        }}
                    />
                </div>
            </div>

            <div className="resultado-informacoes">
                <div>
                    <span>Nível de risco</span>
                    <strong style={{ color: cor }}>
                        {resultado.risco}
                    </strong>
                </div>

                <div>
                    <span>Classificação</span>
                    <strong>{resultado.situacao}</strong>
                </div>

                <div>
                    <span>Limite de classificação</span>
                    <strong>
                        {formatarPercentual(resultado.limiteClassificacao)}
                    </strong>
                </div>
            </div>

            <div className="resultado-estrategia">
                <Target size={22} />
                <div>
                    <h4>Estratégia recomendada</h4>
                    <p>{resultado.estrategia}</p>
                </div>
            </div>

            <div className="resultado-modelo">
                <span>Modelo: {resultado.modelo}</span>
                <span>Versão: {resultado.versao}</span>
            </div>

            <div className="resultado-nota">
                <ShieldAlert size={18} />
                <p>
                    O score representa uma estimativa do modelo,
                    não uma probabilidade calibrada de abandono.
                </p>
            </div>
        </div>
    );
}

export default ResultadoPrevisao;
