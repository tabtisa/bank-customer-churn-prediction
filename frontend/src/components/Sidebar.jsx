import { NavLink } from 'react-router-dom';

import {
    LayoutDashboard,
    Users,
    Brain,
    ShieldAlert,
    ListOrdered,
    Target,
    Calculator,
    ChartLine,
    X
} from 'lucide-react';

const menus = [
    { nome: 'Visão geral', rota: '/', icone: LayoutDashboard },
    { nome: 'Clientes', rota: '/clientes', icone: Users },
    { nome: 'Previsões', rota: '/previsoes', icone: Brain },
    { nome: 'Riscos', rota: '/riscos', icone: ShieldAlert },
    { nome: 'Ranking comercial', rota: '/ranking', icone: ListOrdered },
    { nome: 'Estratégias', rota: '/estrategias', icone: Target },
    { nome: 'Simulações', rota: '/simulacoes', icone: Calculator },
    { nome: 'Desempenho', rota: '/desempenho', icone: ChartLine }
];

function Sidebar({ menuAberto, fecharMenu }) {
    return (
        <aside
            id="menu-lateral"
            className={`sidebar ${menuAberto ? 'sidebar-aberta' : ''}`}
        >
            <div className="sidebar-logo">
                <div className="sidebar-logo-conteudo">
                    <h2>Bank Intelligence</h2>
                    <span>Customer Churn Analytics</span>
                </div>

                <button
                    type="button"
                    className="sidebar-fechar"
                    onClick={fecharMenu}
                    aria-label="Fechar menu lateral"
                >
                    <X size={22} />
                </button>
            </div>

            <nav className="sidebar-menu" aria-label="Menu principal">
                {menus.map(menu => {
                    const Icone = menu.icone;

                    return (
                        <NavLink
                            key={menu.rota}
                            to={menu.rota}
                            end={menu.rota === '/'}
                            onClick={fecharMenu}
                            className={({ isActive }) =>
                                isActive
                                    ? 'menu-item active'
                                    : 'menu-item'
                            }
                        >
                            <Icone size={20} />
                            <span>{menu.nome}</span>
                        </NavLink>
                    );
                })}
            </nav>

            <div className="sidebar-footer">
                <strong>Random Forest</strong>
                <small>Versão 1.0.0</small>
            </div>
        </aside>
    );
}

export default Sidebar;