# Bank Customer Churn Prediction

Sistema de inteligência comercial e predição de abandono de clientes bancários utilizando estatística, Ciência de Dados e Machine Learning em JavaScript.

## Objetivo

Desenvolver uma solução capaz de identificar padrões associados ao abandono de clientes bancários e estimar probabilidades de churn por meio de modelos estatísticos e algoritmos de Machine Learning.

## Tecnologias

- JavaScript
- Node.js
- CSV Parse
- Simple Statistics
- Zod
- Git e GitHub

## Funcionalidades implementadas

- Indicadores de inteligência comercial.
- Importação de datasets CSV.
- Pré-processamento de dados.
- Validação e identificação de duplicidades.
- Estatística descritiva.
- Identificação de outliers pelo método IQR.
- Análise exploratória de dados.
- Segmentação de clientes perdidos e retidos.

## Funcionalidades planejadas

- Inferência estatística.
- Regressão logística.
- Machine Learning.
- Avaliação de modelos preditivos.
- PostgreSQL e Sequelize.
- API REST.
- Dashboard de inteligência comercial.

## Dataset

O projeto utiliza a base Churn Modelling, composta por 10.000 registros de clientes bancários.

Fonte: [Churn Modelling — Kaggle](https://www.kaggle.com/datasets/shrutimechlearn/churn-modelling)

Para executar o projeto, baixe o arquivo `Churn_Modelling.csv` e coloque-o na pasta `data/`, localizada na raiz do projeto. Caso a pasta não exista, crie-a.

## Instalação

Execute `npm install` para instalar as dependências do projeto.

## Execução

- `node src/validateData.js`
- `node src/statistics.js`
- `node src/exploratoryAnalysis.js`

## Status

Em desenvolvimento — versão 0.1.0.

## Autor

João Leal

Projeto de Ciência de Dados, inteligência comercial e pesquisa acadêmica aplicada ao setor bancário.