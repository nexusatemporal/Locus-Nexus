import React, { useState, useEffect } from 'react';
import LoginPage from './components/LoginPage';
import Layout from './components/Layout';
import DashboardPage from './components/DashboardPage';
import LocacoesPage from './components/LocacoesPage';
import ContratosPage from './components/ContratosPage';
import AgendaPage from './components/AgendaPage';
import EquipamentosPage from './components/EquipamentosPage';
import ClientesPage from './components/ClientesPage';
import LogisticaPage from './components/LogisticaPage';
import FinanceiroPage from './components/FinanceiroPage';
import ConsumiveisPage from './components/ConsumiveisPage';
import RelatoriosPage from './components/RelatoriosPage';
import ConfiguracoesPage from './components/ConfiguracoesPage';
import CRMPage from './components/CRMPage';
import NovaLocacaoDrawer from './components/NovaLocacaoDrawer';

const App: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [currentView, setCurrentView] = useState<string>('Dashboard');
  const [isDrawerOpen, setIsDrawerOpen] = useState<boolean>(false);
  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    const saved = localStorage.getItem('nexus-theme');
    return saved === 'dark';
  });

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('nexus-theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('nexus-theme', 'light');
    }
  }, [isDarkMode]);

  const toggleTheme = () => setIsDarkMode(!isDarkMode);
  
  const handleLogin = () => {
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
  };

  const openNewRental = () => setIsDrawerOpen(true);

  const renderContent = () => {
    switch (currentView) {
      case 'Dashboard':
        return <DashboardPage onNewRental={openNewRental} />;
      case 'Locações':
        return <LocacoesPage onNewRental={openNewRental} />;
      case 'CRM & Pipeline':
        return <CRMPage />;
      case 'Agenda':
        return <AgendaPage onNewRental={openNewRental} />;
      case 'Equipamentos':
        return <EquipamentosPage onNewRental={openNewRental} />;
      case 'Clientes':
        return <ClientesPage onNewRental={openNewRental} />;
      case 'Contratos':
        return <ContratosPage />;
      case 'Logística':
        return <LogisticaPage />;
      case 'Financeiro':
        return <FinanceiroPage />;
      case 'Consumíveis':
        return <ConsumiveisPage />;
      case 'Relatórios':
        return <RelatoriosPage />;
      case 'Configurações':
        return <ConfiguracoesPage />;
      default:
        return <DashboardPage onNewRental={openNewRental} />;
    }
  };

  return (
    <div className="min-h-screen transition-theme bg-white dark:bg-[#0F0F0F] text-gray-dark dark:text-gray-light font-inter">
      {!isAuthenticated ? (
        <LoginPage isDarkMode={isDarkMode} toggleTheme={toggleTheme} onLogin={handleLogin} />
      ) : (
        <Layout 
          isDarkMode={isDarkMode} 
          toggleTheme={toggleTheme} 
          onLogout={handleLogout}
          activeItem={currentView}
          onNavigate={setCurrentView}
        >
          {renderContent()}
          <NovaLocacaoDrawer isOpen={isDrawerOpen} onClose={() => setIsDrawerOpen(false)} />
        </Layout>
      )}
    </div>
  );
};

export default App;