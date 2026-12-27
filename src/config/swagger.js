const swaggerJsdoc = require('swagger-jsdoc');
const path = require('path');

const opcoes = {
    definition: {
        openapi: '3.0.3',
        info: {
            title: 'Bank Customer Churn Prediction API',
            version: '1.0.0',
            description: 'API de predição de abandono de clientes bancários e inteligência comercial.',
            contact: {
                name: 'João Batista Santos Leal'
            }
        },
        servers: [
            {
                url: 'http://localhost:3000',
                description: 'Servidor de desenvolvimento'
            }
        ],
        tags: [
            { name: 'Clientes' },
            { name: 'Previsões' },
            { name: 'Riscos' },
            { name: 'Indicadores' },
            { name: 'Estratégias' },
            { name: 'Simulações' }
        ]
    },
    apis: [
        path.join(__dirname, '../routes/*.js').replace(/\\/g, '/')
    ],
    failOnErrors: true
};

const swaggerSpec = swaggerJsdoc(opcoes);

module.exports = swaggerSpec;