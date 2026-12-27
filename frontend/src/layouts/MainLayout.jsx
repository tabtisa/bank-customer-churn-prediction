import { useState } from 'react';
import { Outlet } from 'react-router-dom';

import Sidebar from '../components/Sidebar';
import Header from '../components/Header';

function MainLayout() {
    const [menuAberto, setMenuAberto] = useState(false);

    function alternarMenu() {
        setMenuAberto(anterior => !anterior);
    }

    function fecharMenu() {
        setMenuAberto(false);
    }

    return (
        <div className="app-layout">
            {menuAberto && (
                <button
                    type="button"
                    className="menu-overlay"
                    onClick={fecharMenu}
                    aria-label="Fechar menu"
                />
            )}

            <Sidebar
                menuAberto={menuAberto}
                fecharMenu={fecharMenu}
            />

            <div className="main-container">
                <Header
                    alternarMenu={alternarMenu}
                    menuAberto={menuAberto}
                />

                <main className="main-content">
                    <Outlet />
                </main>
            </div>
        </div>
    );
}

export default MainLayout;