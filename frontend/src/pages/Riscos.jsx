import { useEffect, useState } from 'react';

import {
    ShieldCheck,
    ShieldAlert,
    TriangleAlert,
    ShieldX
} from 'lucide-react';

import {
    PieChart,
    Pie,
    Cell,
    Tooltip,
    Legend,
    ResponsiveContainer
} from 'recharts';

import KpiCard from '../components/KpiCard';

import {
    buscarResumoRiscos,
    buscarClientesPorRisco
} from '../services/riscoService';

import {
    formatarNumero,
    formatarValor,
    formatarPercentual,
    formatarGenero
} from '../utils/formatadores';

const categorias = {
    Baixo: {
        cor: '#16a34a',
        estilo: 'verde',
        icone: ShieldCheck
    },
    Moderado: {
        cor: '#eab308',
        estilo: 'amarelo',
        icone: ShieldAlert
    },
    Alto: {
        cor: '#ea580c',
        estilo: 'laranja',
        icone: TriangleAlert
    },
    Crítico: {
        cor: '#dc2626',
        estilo: 'vermelho',
        icone: ShieldX
    }
};

const paises = {
    France: 'França',
    Germany: 'Alemanha',
    Spain: 'Espanha'
};

function Riscos() {
    const [resumo, setResumo] = useState(null);
    const [clientes, setClientes] = useState([]);
    const [risco, setRisco] = useState('Crítico');
    const [pagina, setPagina] = useState(1);
    const [totalPaginas, setTotalPaginas] = useState(1);
    const [total, setTotal] = useState(0);
    const [carregando, setCarregando] = useState(true);
    const [erro, setErro] = useState('');

    useEffect(() => {
        buscarResumoRiscos()
            .then(setResumo)
            .catch(erro => setErro(erro.message));
    }, []);

    useEffect(() => {
        let ativo = true;

        buscarClientesPorRisco(risco, pagina)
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
    }, [risco, pagina]);

    function alterarRisco(novoRisco) {
        if (novoRisco === risco) return;

        setRisco(novoRisco);
        setPagina(1);
        setCarregando(true);
        setErro('');
    }

    function mudarPagina(novaPagina) {
        setPagina(novaPagina);
        setCarregando(true);
        setErro('');
    }

    function calcularPercentual(quantidade) {
        if (!resumo || !resumo.totalClientes) {
            return formatarPercentual(0);
        }

        return formatarPercentual(
            quantidade / resumo.totalClientes
        );
    }

    if (erro) {
        return (
            <div className="mensagem-erro">
                {erro}
            </div>
        );
    }

    if (!resumo) {
        return <p>Carregando indicadores de risco...</p>;
    }

    return (
        <div className="dashboard">

            <div className="pagina-titulo">
                <h2>Segmentação de risco</h2>

                <p>
                    Monitoramento dos níveis de risco
                    de abandono da carteira
                </p>
            </div>

            <div className="kpi-grid">
                {resumo.segmentos.map(segmento => {
                    const categoria = categorias[segmento.risco];

                    return (
                        <KpiCard
                            key={segmento.risco}
                            titulo={`Risco ${segmento.risco.toLowerCase()}`}
                            valor={formatarNumero(segmento.quantidade)}
                            icone={categoria.icone}
                            cor={categoria.estilo}
                            descricao={
                                calcularPercentual(segmento.quantidade)
                                + ' da carteira'
                            }
                        />
                    );
                })}
            </div>

            <div className="grafico-card">
                <h3>Distribuição dos clientes por risco</h3>

                <p>
                    Carteira analisada de{' '}
                    {formatarNumero(resumo.totalClientes)}
                    {' '}clientes
                </p>

                <ResponsiveContainer width="100%" height={380}>
                    <PieChart>

                        <Pie
                            data={resumo.segmentos}
                            dataKey="quantidade"
                            nameKey="risco"
                            innerRadius={75}
                            outerRadius={115}
                            paddingAngle={2}
                            labelLine={true}
                            label={({ percent }) =>
                                formatarPercentual(percent)
                            }
                        >
                            {resumo.segmentos.map(segmento => (
                                <Cell
                                    key={segmento.risco}
                                    fill={
                                        categorias[segmento.risco].cor
                                    }
                                />
                            ))}
                        </Pie>

                        <text
                            x="50%"
                            y="46%"
                            textAnchor="middle"
                            fill="#10243b"
                            fontSize={26}
                            fontWeight={700}
                        >
                            {formatarNumero(resumo.totalClientes)}
                        </text>

                        <text
                            x="50%"
                            y="53%"
                            textAnchor="middle"
                            fill="#64748b"
                            fontSize={13}
                        >
                            Total de clientes
                        </text>

                        <Tooltip
                            formatter={(valor, nome) => [
                                `${formatarNumero(valor)} clientes (${calcularPercentual(valor)})`,
                                nome
                            ]}
                        />

                        <Legend
                            formatter={nome => {
                                const segmento = resumo.segmentos.find(
                                    item => item.risco === nome
                                );

                                if (!segmento) return nome;

                                return `${nome} (${calcularPercentual(
                                    segmento.quantidade
                                )})`;
                            }}
                        />

                    </PieChart>
                </ResponsiveContainer>
            </div>

            <div className="tabela-card">

                <div className="risco-cabecalho">
                    <h3>Clientes por nível de risco</h3>

                    <span>
                        {carregando
                            ? 'Carregando...'
                            : `${formatarNumero(total)} clientes`
                        }
                    </span>
                </div>

                <div className="filtros-risco">
                    {Object.keys(categorias).map(categoria => (
                        <button
                            key={categoria}
                            type="button"
                            className={
                                risco === categoria
                                    ? 'filtro-risco selecionado'
                                    : 'filtro-risco'
                            }
                            onClick={() => alterarRisco(categoria)}
                        >
                            {categoria}
                        </button>
                    ))}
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
                                        <th>País</th>
                                        <th>Gênero</th>
                                        <th>Saldo</th>
                                        <th>Score de churn</th>
                                        <th>Risco</th>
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
                                                {formatarPercentual(
                                                    cliente.probabilidade
                                                )}
                                            </td>

                                            <td>
                                                <span
                                                    className={
                                                        `status-risco ${
                                                            categorias[cliente.risco].estilo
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
                                            <td colSpan={7}>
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
                                onClick={() => mudarPagina(pagina - 1)}
                            >
                                Anterior
                            </button>

                            <span>
                                Página {pagina} de{' '}
                                {Math.max(1, totalPaginas)}
                            </span>

                            <button
                                disabled={pagina >= totalPaginas}
                                onClick={() => mudarPagina(pagina + 1)}
                            >
                                Próxima
                            </button>

                        </div>
                    </>
                )}
            </div>

            <p className="dashboard-nota">
                Carteira demonstrativa baseada nos dados de
                treinamento. Os scores não representam
                probabilidades calibradas. Valores em R$
                para fins demonstrativos, sem conversão cambial.
            </p>

        </div>
    );
}

export default Riscos;