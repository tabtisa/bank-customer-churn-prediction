const express = require('express');
const cors = require('cors');
const swaggerUi = require('swagger-ui-express');
const swaggerSpec = require('./config/swagger');
const { sequelize } = require('./models');

const clienteRoutes = require('./routes/clienteRoutes');
const previsaoRoutes = require('./routes/previsaoRoutes');
const riscoRoutes = require('./routes/riscoRoutes');
const indicadorRoutes = require('./routes/indicadorRoutes');
const estrategiaRoutes = require('./routes/estrategiaRoutes');
const simulacaoRoutes = require('./routes/simulacaoRoutes');
const desempenhoRoutes = require('./routes/desempenhoRoutes');

const rotaNaoEncontrada = require('./middlewares/notFound');
const tratarErro = require('./middlewares/errorHandler');

const app = express();
const porta = process.env.PORT || 3000;

app.use(cors({
    origin: [
        'http://localhost:5173',
        'http://localhost:4173'
    ]
}));

app.use(express.json());

app.use('/api/docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

app.get('/api/docs.json', (req, res) => {
    res.json(swaggerSpec);
});

app.use('/api/clientes', clienteRoutes);
app.use('/api/previsoes', previsaoRoutes);
app.use('/api/riscos', riscoRoutes);
app.use('/api/indicadores', indicadorRoutes);
app.use('/api/estrategias', estrategiaRoutes);
app.use('/api/simulacoes', simulacaoRoutes);
app.use('/api/desempenho', desempenhoRoutes);

app.get('/', (req, res) => {
    res.json({
        projeto: 'Bank Customer Churn Prediction',
        versao: '1.0.0',
        status: 'API em funcionamento'
    });
});

app.use(rotaNaoEncontrada);
app.use(tratarErro);

async function iniciarServidor() {
    try {
        await sequelize.authenticate();

        console.log('Banco de dados conectado.');

        app.listen(porta, '127.0.0.1', () => {
            console.log('Servidor iniciado na porta ' + porta);
            console.log('http://localhost:' + porta);
        });

    } catch (erro) {
        console.error('Erro ao iniciar servidor:', erro.message);
        process.exitCode = 1;
        await sequelize.close();
    }
}

iniciarServidor();