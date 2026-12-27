function rotaNaoEncontrada(req, res) {
    return res.status(404).json({
        mensagem: 'Rota não encontrada.',
        metodo: req.method,
        rota: req.path
    });
}

module.exports = rotaNaoEncontrada;