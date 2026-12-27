function KpiCard({
    titulo,
    valor,
    icone: Icone,
    descricao,
    cor = 'azul'
}) {
    return (
        <div className="kpi-card">
            <div className="kpi-topo">
                <span className="kpi-titulo">
                    {titulo}
                </span>

                <div className={`kpi-icone ${cor}`}>
                    <Icone size={22} />
                </div>
            </div>

            <strong className="kpi-valor">
                {valor}
            </strong>

            {descricao && (
                <p className="kpi-descricao">
                    {descricao}
                </p>
            )}
        </div>
    );
}

export default KpiCard;