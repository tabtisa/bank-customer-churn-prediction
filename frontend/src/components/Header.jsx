import {
    CircleUserRound,
    CalendarDays,
    Menu
} from 'lucide-react';

function Header({ alternarMenu, menuAberto }) {
    const dataAtual = new Date().toLocaleDateString('pt-BR', {
        day: '2-digit',
        month: 'long',
        year: 'numeric'
    });

    return (
        <header className="header">
            <div className="header-principal">
                <button
                    type="button"
                    className="header-menu"
                    onClick={alternarMenu}
                    aria-label="Abrir ou fechar menu lateral"
                    aria-expanded={menuAberto}
                    aria-controls="menu-lateral"
                >
                    <Menu size={24} />
                </button>

                <div className="header-titulo">
                    <h1>Inteligência Comercial</h1>
                    <p>Monitoramento e predição de churn bancário</p>
                </div>
            </div>

            <div className="header-acoes">
                <div className="header-data">
                    <CalendarDays size={18} />
                    <span>{dataAtual}</span>
                </div>

                <div className="header-perfil">
                    <CircleUserRound size={32} />

                    <div>
                        <strong>Analista Comercial</strong>
                        <small>Ambiente demonstrativo</small>
                    </div>
                </div>
            </div>
        </header>
    );
}

export default Header;