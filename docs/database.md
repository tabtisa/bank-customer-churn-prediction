# Modelagem do banco de dados

## Banco de dados

PostgreSQL 17

## Objetivo

Armazenar os dados dos clientes, modelos de machine
learning, previsões de churn e estratégias de retenção.

## Entidades

- clientes
- modelos
- previsoes
- estrategias_retencao

## Relacionamentos

- Cliente e previsões: 1:N
- Modelo e previsões: 1:N
- Previsão e estratégia de retenção: 1:0..1

## Regras de negócio

- Cada cliente possui um identificador único.
- Cada previsão pertence a um cliente e a um modelo.
- O score de churn deve estar entre 0 e 1.
- As previsões devem preservar o histórico.
- Cada previsão pode possuir uma estratégia de retenção.
- As credenciais do banco não devem ser versionadas.
- O churn observado não deve ser utilizado como preditor.
- Os scores do modelo não representam probabilidades calibradas.
