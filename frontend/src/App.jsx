import { BrowserRouter, Routes, Route } from 'react-router-dom';

import MainLayout from './layouts/MainLayout';

import Dashboard from './pages/Dashboard';
import Clientes from './pages/Clientes';
import Previsoes from './pages/Previsoes';
import Riscos from './pages/Riscos';
import Ranking from './pages/Ranking';
import Estrategias from './pages/Estrategias';
import Simulacoes from './pages/Simulacoes';
import Desempenho from './pages/Desempenho';

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<MainLayout />}>
                    <Route index element={<Dashboard />} />
                    <Route path="clientes" element={<Clientes />} />
                    <Route path="previsoes" element={<Previsoes />} />
                    <Route path="riscos" element={<Riscos />} />
                    <Route path="ranking" element={<Ranking />} />
                    <Route path="estrategias" element={<Estrategias />} />
                    <Route path="simulacoes" element={<Simulacoes />} />
                    <Route path="desempenho" element={<Desempenho />} />
                    <Route path="*" element={<h2>Página não encontrada</h2>} />
                </Route>
            </Routes>
        </BrowserRouter>
    );
}

export default App;