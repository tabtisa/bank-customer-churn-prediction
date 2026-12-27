import { useEffect, useState } from 'react';
import { Users, UserCheck, UserMinus } from 'lucide-react';

import KpiCard from '../components/KpiCard';

import {
    buscarClientes,
    buscarResumoClientes
} from '../services/clienteService';

import {
    formatarNumero,
    formatarValor,
    formatarGenero
} from '../utils/formatadores';

function Clientes() {
    const [clientes, setClientes] = useState([]);
    const [resumo, setResumo] = useState(null);
    const [pagina, setPagina] = useState(1);
    const [totalPaginas, setTotalPaginas] = useState(1);
    const [carregando, setCarregando] = useState(true);
    const [erro, setErro] = useState('');

    useEffect(() => {
        buscarResumoClientes()
            .then(dados => setResumo(dados))
            .catch(erro => setErro(erro.message));
    }, []);

    useEffect(() => {
        let ativo = true;

        buscarClientes(pagina, 20)
            .then(dados => {
                if (!ativo) return;

                setClientes(dados.clientes);
                setTotalPaginas(dados.totalPaginas);
            })
            .catch(erro => {
                if (ativo) setErro(erro.message);
            })
            .finally(() => {
                if (ativo) setCarregando(false);
            });

        return () => {
            ativo = false;
        };
    }, [pagina]);

    function mudarPagina(novaPagina) {
        setErro('');
        setCarregando(true);
        setPagina(novaPagina);
    }

    return (
        <div className="dashboard">
            <div className="pagina-titulo">
                <h2>Gestão de clientes</h2>
                <p>Consulta e acompanhamento da base de clientes</p>
            </div>

            {resumo && (
                <div className="clientes-kpi-grid">
                    <KpiCard
                        titulo="Total de clientes"
                        valor={formatarNumero(resumo.totalClientes)}
                        icone={Users}
                        descricao="Base completa de clientes"
                    />

                    <KpiCard
                        titulo="Clientes retidos"
                        valor={formatarNumero(resumo.clientesRetidos)}
                        icone={UserCheck}
                        descricao="Clientes que permaneceram"
                        cor="verde"
                    />

                    <KpiCard
                        titulo="Clientes perdidos"
                        valor={formatarNumero(resumo.clientesPerdidos)}
                        icone={UserMinus}
                        descricao="Clientes que abandonaram"
                        cor="vermelho"
                    />
                </div>
            )}

            {erro && <p>Erro: {erro}</p>}

            <div className="tabela-card">
                <h3>Base de clientes</h3>

                {carregando ? (
                    <p>Carregando clientes...</p>
                ) : (
                    <div className="tabela-container">
                        <table className="tabela-dados">
                            <thead>
                                <tr>
                                    <th>Código</th>
                                    <th>Idade</th>
                                    <th>País</th>
                                    <th>Gênero</th>
                                    <th>Crédito</th>
                                    <th>Saldo</th>
                                    <th>Produtos</th>
                                    <th>Situação</th>
                                </tr>
                            </thead>

                            <tbody>
                                {clientes.map(cliente => (
                                    <tr key={cliente.id}>
                                        <td>{cliente.codigoCliente}</td>
                                        <td>{cliente.idade}</td>
                                        <td>{cliente.pais}</td>
                                       <td>{formatarGenero(cliente.genero)}</td>
                                        <td>{cliente.pontuacaoCredito}</td>
                                        <td>{formatarValor(cliente.saldo)}</td>
                                        <td>{cliente.quantidadeProdutos}</td>
                                        <td>
                                            <span className={
                                                cliente.churn === 1
                                                    ? 'status-perdido'
                                                    : 'status-retido'
                                            }>
                                                {cliente.churn === 1
                                                    ? 'Perdido'
                                                    : 'Retido'}
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}

                <div className="paginacao">
                    <button
                        disabled={pagina === 1 || carregando}
                        onClick={() => mudarPagina(pagina - 1)}
                    >
                        Anterior
                    </button>

                    <span>
                        Página {pagina} de {totalPaginas}
                    </span>

                    <button
                        disabled={pagina >= totalPaginas || carregando}
                        onClick={() => mudarPagina(pagina + 1)}
                    >
                        Próxima
                    </button>
                </div>
            </div>
        </div>
    );
}

export default Clientes;