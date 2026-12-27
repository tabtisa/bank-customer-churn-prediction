# Bank Customer Churn Prediction

Sistema de inteligência comercial e predição de abandono de clientes bancários desenvolvido em JavaScript, utilizando estatística, Ciência de Dados e Machine Learning.

O projeto integra análise de dados, modelos preditivos, banco de dados relacional, API REST e um dashboard interativo denominado Bank Intelligence.

## Objetivo

Identificar padrões associados ao abandono de clientes bancários, avaliar o desempenho de diferentes modelos preditivos e utilizar seus resultados como apoio à tomada de decisões comerciais.

A proposta é auxiliar na identificação de clientes com maior risco de abandono, na priorização do atendimento e no desenvolvimento de estratégias de retenção.

## Tecnologias utilizadas

### Backend

- JavaScript
- Node.js
- Express
- PostgreSQL
- Sequelize
- Swagger / OpenAPI
- CORS
- Dotenv

### Frontend

- React
- Vite
- React Router
- Recharts
- Lucide React
- CSS
- ESLint

### Ciência de Dados e Machine Learning

- CSV Parse
- Simple Statistics
- JStat
- Seedrandom
- ML-CART
- ML-Random-Forest

### Versionamento

- Git
- GitHub

## Funcionalidades

### Análise de dados

- Importação de datasets CSV.
- Pré-processamento e validação de dados.
- Identificação de registros duplicados.
- Estatística descritiva.
- Identificação de outliers pelo método IQR.
- Análise exploratória de dados.
- Análise de correlação.
- Teste qui-quadrado de independência.
- Análise de associação pelo V de Cramér.
- Comparação entre clientes retidos e perdidos.

### Machine Learning

- Engenharia de atributos.
- Divisão estratificada dos dados.
- Padronização de variáveis.
- Regressão logística.
- Árvore de decisão.
- Random Forest.
- Validação cruzada com cinco folds.
- Comparação de modelos preditivos.
- Análise de limiares de classificação.
- Avaliação em conjunto de teste.
- Persistência e carregamento do modelo treinado.
- Previsões individuais e em lote.

### Inteligência comercial

- Indicadores de desempenho comercial.
- Segmentação de clientes por nível de risco.
- Ranking de prioridade comercial.
- Análise de exposição financeira.
- Recomendações de estratégias de retenção.
- Simulação de cenários de retenção.

### Banco de dados e API

- Persistência de clientes no PostgreSQL.
- Registro de modelos preditivos.
- Armazenamento do histórico de previsões.
- Registro de estratégias de retenção.
- API REST com Express.
- Paginação de registros.
- Validação de parâmetros e tratamento de erros.
- Documentação interativa com Swagger.

## Bank Intelligence

O Bank Intelligence é a interface de inteligência comercial do projeto, desenvolvida em React e integrada à API REST.

O dashboard possui oito módulos:

| Módulo | Descrição |
| --- | --- |
| Visão geral | Indicadores comerciais, segmentação e exposição financeira. |
| Clientes | Consulta paginada da base de clientes. |
| Previsões | Análise individual do risco de abandono. |
| Riscos | Distribuição e consulta de clientes por nível de risco. |
| Ranking comercial | Priorização de clientes para atendimento. |
| Estratégias | Recomendações de ações de retenção. |
| Simulações | Simulação de cenários de preservação de saldo. |
| Desempenho | Comparação e avaliação dos modelos preditivos. |

A interface possui layout responsivo para computadores, tablets e dispositivos móveis.

## Dataset

O projeto utiliza a base Churn Modelling, composta por 10.000 registros de clientes bancários.

Fonte: [Churn Modelling — Kaggle](https://www.kaggle.com/datasets/shrutimechlearn/churn-modelling)

### Características da base

| Indicador | Resultado |
| --- | ---: |
| Total de registros | 10.000 |
| Registros válidos | 10.000 |
| Registros inválidos | 0 |
| Registros duplicados | 0 |
| Clientes retidos | 7.963 |
| Clientes perdidos | 2.037 |
| Taxa de retenção | 79,63% |
| Taxa de churn | 20,37% |

A base contém informações demográficas, financeiras e comportamentais utilizadas no desenvolvimento dos modelos.

Os dados são provenientes de uma base pública disponibilizada no Kaggle e não representam informações internas de uma instituição financeira vinculada ao autor.

## Comparação dos modelos

Os modelos foram comparados utilizando validação cruzada estratificada com cinco folds.

| Modelo | ROC-AUC | Average Precision | F1-Score |
| --- | ---: | ---: | ---: |
| Regressão logística | 0,7608 | 0,4704 | 0,3172 |
| Árvore de decisão | 0,7602 | 0,5499 | 0,5428 |
| Random Forest | 0,8165 | 0,6505 | 0,4158 |

O Random Forest foi selecionado por apresentar o maior Average Precision e ROC-AUC entre os modelos avaliados.

## Avaliação do modelo final

O modelo final foi treinado com 8.000 registros e avaliado em um conjunto de teste composto por 2.000 registros.

### Random Forest — versão 1.0.0

| Métrica | Resultado |
| --- | ---: |
| Acurácia | 83,85% |
| Precisão | 59,81% |
| Recall | 62,90% |
| Especificidade | 89,20% |
| F1-Score | 0,6132 |
| ROC-AUC | 0,8352 |
| PR-AUC | 0,6806 |
| Average Precision | 0,6457 |
| Limiar de classificação | 0,10 |

### Matriz de confusão

| Classe real | Previsto: retenção | Previsto: abandono |
| --- | ---: | ---: |
| Retenção | 1.421 | 172 |
| Abandono | 151 | 256 |

O limiar de classificação foi definido a partir da análise realizada no conjunto de validação, buscando um equilíbrio entre precisão e recall por meio do F1-Score.

## Estrutura do projeto

    bank-customer-churn-prediction/
    ├── data/
    ├── docs/
    ├── frontend/
    │   ├── public/
    │   └── src/
    │       ├── components/
    │       ├── layouts/
    │       ├── pages/
    │       ├── services/
    │       ├── styles/
    │       └── utils/
    ├── models/
    ├── results/
    ├── src/
    │   ├── config/
    │   ├── controllers/
    │   ├── middlewares/
    │   ├── models/
    │   ├── routes/
    │   └── services/
    ├── .gitignore
    ├── package.json
    └── README.md

## Instalação

### Pré-requisitos

- Node.js
- npm
- PostgreSQL
- Git

### Clonar o repositório

    git clone https://github.com/tabtisa/bank-customer-churn-prediction.git

    cd bank-customer-churn-prediction

### Instalar as dependências do backend

    npm install

### Configurar o dataset

Baixe o arquivo Churn_Modelling.csv na página do dataset e coloque-o na pasta data/ da raiz do projeto.

Caso a pasta não exista, crie-a.

### Configurar o banco de dados

Crie um banco de dados PostgreSQL chamado bank_churn.

Na raiz do projeto, crie um arquivo .env com as seguintes variáveis:

    DB_HOST=localhost
    DB_PORT=5432
    DB_NAME=bank_churn
    DB_USER=postgres
    DB_PASSWORD=sua_senha

O arquivo .env não deve ser enviado ao GitHub.

### Preparar o banco de dados

Execute os comandos na ordem indicada:

    node src/createTables.js
    node src/importClients.js
    node src/registerModel.js
    node src/savePredictions.js
    node src/saveStrategies.js
    node src/validateDatabase.js

A execução pressupõe que o dataset e o modelo treinado estejam disponíveis. Caso o modelo ainda não exista, execute:

    node src/trainFinalModel.js

A execução repetida de savePredictions.js gera novos registros no histórico de previsões.

## Executando o sistema

### Backend

Na raiz do projeto, execute:

    node src/server.js

API disponível em:

http://localhost:3000

### Frontend

Em outro terminal, execute:

    cd frontend
    npm install
    npm run dev

Dashboard disponível em:

http://localhost:5173

### Documentação da API

http://localhost:3000/api/docs

## Endpoints da API

| Método | Endpoint | Descrição |
| --- | --- | --- |
| GET | /api/clientes | Listagem de clientes |
| GET | /api/clientes/resumo | Resumo da base de clientes |
| GET | /api/clientes/:id | Consulta individual |
| GET | /api/previsoes | Histórico de previsões |
| GET | /api/previsoes/resumo | Resumo das previsões |
| GET | /api/previsoes/:id | Consulta de previsão |
| POST | /api/previsoes/predizer | Previsão individual de churn |
| GET | /api/riscos/resumo | Segmentação de riscos |
| GET | /api/riscos/ranking | Ranking comercial |
| GET | /api/riscos/clientes | Clientes por nível de risco |
| GET | /api/indicadores/resumo | Indicadores comerciais |
| GET | /api/indicadores/exposicao | Exposição financeira |
| GET | /api/estrategias/resumo | Resumo das estratégias |
| GET | /api/estrategias/clientes | Recomendações por cliente |
| GET | /api/simulacoes/cenarios | Cenários de retenção |
| GET | /api/desempenho | Desempenho dos modelos |

## Qualidade do frontend

Para verificar o código:

    npm run lint

Para gerar o build de produção:

    npm run build

Para visualizar o build localmente:

    npm run preview

Os comandos devem ser executados dentro da pasta frontend.

## Limitações

- A origem institucional e a moeda original do dataset não estão confirmadas.
- Os valores monetários são apresentados em reais no dashboard apenas como convenção demonstrativa, sem conversão cambial.
- Os scores do Random Forest não representam probabilidades necessariamente calibradas.
- A análise exploratória inicial utilizou a base completa.
- O conjunto de teste foi avaliado em dois limiares de classificação, o que deve ser considerado na interpretação dos resultados.
- As estratégias de retenção são recomendações demonstrativas e não possuem eficácia comercial comprovada.
- As simulações financeiras representam cenários hipotéticos de preservação de saldo, não estimativas de receita ou lucro.
- O sistema não foi desenvolvido para decisões bancárias reais sem validação adicional.

## Status do projeto

Em desenvolvimento.

- [x] Fundamentos de inteligência comercial
- [x] Importação de dados
- [x] Pré-processamento
- [x] Validação e limpeza
- [x] Estatística descritiva e análise exploratória
- [x] Análise de associação estatística
- [x] Machine Learning
- [x] Avaliação de modelos
- [x] Inteligência comercial
- [x] PostgreSQL e Sequelize
- [x] API REST e Swagger
- [x] Dashboard de inteligência comercial
- [ ] Testes automatizados
- [ ] Deploy e documentação final
- [ ] Artigo científico

## Pesquisa acadêmica

O projeto faz parte do desenvolvimento de uma pesquisa aplicada à Ciência de Dados e à inteligência comercial no setor bancário.

Tema da pesquisa:

Predição de abandono de clientes no setor bancário utilizando modelos estatísticos e algoritmos de Machine Learning: uma abordagem aplicada à inteligência comercial.

## Autor

João Leal

Estudante de Ciência da Computação.

Projeto desenvolvido com foco em Ciência de Dados, Machine Learning, desenvolvimento de software e inteligência comercial aplicada ao setor bancário.