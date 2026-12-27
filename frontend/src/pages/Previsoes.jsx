import { useState } from 'react';
import { Brain } from 'lucide-react';
import { realizarPrevisao } from '../services/previsaoService';
import ResultadoPrevisao from '../components/ResultadoPrevisao';
import { formatarMoeda, converterMoeda } from '../utils/formatadores';

const dadosIniciais = {
    pontuacaoCredito: '',
    idade: '',
    pais: 'France',
    genero: '',
    tempoRelacionamento: '',
    saldo: '',
    quantidadeProdutos: 1,
    possuiCartao: 1,
    clienteAtivo: 1,
    salarioEstimado: ''
};

function Previsoes() {
    const [cliente, setCliente] = useState(dadosIniciais);
    const [resultado, setResultado] = useState(null);
    const [carregando, setCarregando] = useState(false);
    const [erro, setErro] = useState('');

    function atualizarCampo(evento) {
        const { name, value } = evento.target;

        const campoMonetario =
            name === 'saldo' || name === 'salarioEstimado';

        const valor = campoMonetario
            ? formatarMoeda(value)
            : value;

        setCliente(anterior => ({
            ...anterior,
            [name]: valor
        }));

        setResultado(null);
        setErro('');
    }

    async function analisarCliente(evento) {
        evento.preventDefault();

        setCarregando(true);
        setErro('');
        setResultado(null);

        const dados = {
            ...cliente,
            pontuacaoCredito: Number(cliente.pontuacaoCredito),
            idade: Number(cliente.idade),
            tempoRelacionamento: Number(cliente.tempoRelacionamento),
            saldo: converterMoeda(cliente.saldo),
            quantidadeProdutos: Number(cliente.quantidadeProdutos),
            possuiCartao: Number(cliente.possuiCartao),
            clienteAtivo: Number(cliente.clienteAtivo),
            salarioEstimado: converterMoeda(cliente.salarioEstimado)
        };

        try {
            const previsao = await realizarPrevisao(dados);

            setResultado(previsao);
        } catch (erro) {
            setErro(erro.message);
        } finally {
            setCarregando(false);
        }
    }

    return (
        <div className="dashboard">
            <div className="pagina-titulo">
                <h2>Predição de churn</h2>
                <p>Análise preditiva individual de clientes</p>
            </div>

            <div className="formulario-card">
                <h3>Dados do cliente</h3>

                <form onSubmit={analisarCliente}>
                    <fieldset
                        disabled={carregando}
                        style={{
                            border: 'none',
                            padding: 0,
                            margin: 0,
                            minWidth: 0
                        }}
                    >
                        <div className="formulario-grid">

                            <label>
                                Pontuação de crédito
                                <input
                                    type="number"
                                    name="pontuacaoCredito"
                                    min="300"
                                    max="850"
                                    placeholder="Ex.: 650"
                                    value={cliente.pontuacaoCredito}
                                    onChange={atualizarCampo}
                                    required
                                />
                            </label>

                            <label>
                                Idade
                                <input
                                    type="number"
                                    name="idade"
                                    min="18"
                                    max="100"
                                    placeholder="Ex.: 35"
                                    value={cliente.idade}
                                    onChange={atualizarCampo}
                                    required
                                />
                            </label>

                            <label>
                                País
                                <select
                                    name="pais"
                                    value={cliente.pais}
                                    onChange={atualizarCampo}
                                >
                                    <option value="France">
                                        França
                                    </option>
                                    <option value="Germany">
                                        Alemanha
                                    </option>
                                    <option value="Spain">
                                        Espanha
                                    </option>
                                </select>
                            </label>

                            <label>
                                Gênero
                                <select
                                    name="genero"
                                    value={cliente.genero}
                                    onChange={atualizarCampo}
                                    required
                                >
                                    <option value="" disabled>
                                        Selecione o gênero
                                    </option>
                                    <option value="Male">
                                        Masculino
                                    </option>
                                    <option value="Female">
                                        Feminino
                                    </option>
                                </select>
                            </label>

                            <label>
                                Tempo de relacionamento (anos)
                                <input
                                    type="number"
                                    name="tempoRelacionamento"
                                    min="0"
                                    max="10"
                                    placeholder="Ex.: 5"
                                    value={cliente.tempoRelacionamento}
                                    onChange={atualizarCampo}
                                    required
                                />
                            </label>

                            <label>
                                Saldo bancário
                                <input
                                    type="text"
                                    inputMode="numeric"
                                    name="saldo"
                                    placeholder="R$ 0,00"
                                    value={cliente.saldo}
                                    onChange={atualizarCampo}
                                    required
                                />
                            </label>

                            <label>
                                Quantidade de produtos
                                <select
                                    name="quantidadeProdutos"
                                    value={cliente.quantidadeProdutos}
                                    onChange={atualizarCampo}
                                >
                                    <option value="1">1 produto</option>
                                    <option value="2">2 produtos</option>
                                    <option value="3">3 produtos</option>
                                    <option value="4">4 produtos</option>
                                </select>
                            </label>

                            <label>
                                Salário estimado
                                <input
                                    type="text"
                                    inputMode="numeric"
                                    name="salarioEstimado"
                                    placeholder="R$ 0,00"
                                    value={cliente.salarioEstimado}
                                    onChange={atualizarCampo}
                                    required
                                />
                            </label>

                            <label>
                                Possui cartão de crédito?
                                <select
                                    name="possuiCartao"
                                    value={cliente.possuiCartao}
                                    onChange={atualizarCampo}
                                >
                                    <option value="1">Sim</option>
                                    <option value="0">Não</option>
                                </select>
                            </label>

                            <label>
                                Cliente ativo?
                                <select
                                    name="clienteAtivo"
                                    value={cliente.clienteAtivo}
                                    onChange={atualizarCampo}
                                >
                                    <option value="1">Sim</option>
                                    <option value="0">Não</option>
                                </select>
                            </label>

                        </div>

                        <button
                            type="submit"
                            className="botao-primario"
                            disabled={carregando}
                        >
                            <Brain size={20} />

                            {carregando
                                ? 'Analisando cliente...'
                                : 'Analisar risco de abandono'}
                        </button>
                    </fieldset>
                </form>

                <p
                    className="dashboard-nota"
                    style={{ marginTop: 16 }}
                >
                    Valores em R$ para fins demonstrativos.
                    A moeda original da base não foi confirmada.
                </p>
            </div>

            {erro && (
                <div className="mensagem-erro" role="alert">
                    {erro}
                </div>
            )}

            {resultado && (
                <ResultadoPrevisao resultado={resultado} />
            )}
        </div>
    );
}

export default Previsoes;