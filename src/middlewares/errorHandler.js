function tratarErro(erro, req, res, next) {
    if (res.headersSent) {
        return next(erro);
    }

    if (erro.type === 'entity.parse.failed') {
        return res.status(400).json({
            mensagem: 'JSON inválido.'
        });
    }

    if (erro.name === 'SequelizeUniqueConstraintError') {
        return res.status(409).json({
            mensagem: 'Registro já existente.'
        });
    }

    if (erro.name === 'SequelizeValidationError') {
        return res.status(400).json({
            mensagem: 'Dados inválidos.'
        });
    }

    console.error(erro.message);

    return res.status(500).json({
        mensagem: 'Erro interno do servidor.'
    });
}

module.exports = tratarErro;