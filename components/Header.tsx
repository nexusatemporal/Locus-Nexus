
import React, { useState } from 'react';
import { 
  Search, 
  Bell, 
  Menu, 
  Sun, 
  Moon, 
  ChevronDown,
  LogOut,
  User,
  HelpCircle
} from 'lucide-react';

interface HeaderProps {
  isDarkMode: boolean;
  toggleTheme: () => void;
  onOpenMobileSidebar: () => void;
  onLogout: () => void;
}

const Header: React.FC<HeaderProps> = ({ isDarkMode, toggleTheme, onOpenMobileSidebar, onLogout }) => {
  const [profileOpen, setProfileOpen] = useState(false);

  return (
    <header className="h-20 shrink-0 border-b border-gray-100 dark:border-white/5 bg-white dark:bg-[#1A1A1A] px-4 md:px-8 flex items-center justify-between transition-theme relative z-30">
      {/* Mobile Menu & Search */}
      <div className="flex items-center gap-4 flex-1">
        <button
          onClick={onOpenMobileSidebar}
          className="lg:hidden p-2 text-gray-medium dark:text-gray-light hover:text-nexus transition-colors"
        >
          <Menu size={24} />
        </button>
        
        <div className="hidden md:flex items-center max-w-md w-full relative">
          <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none text-gray-light">
            <Search size={18} />
          </div>
          <input
            type="text"
            className="w-full bg-gray-50 dark:bg-[#0F0F0F] border-none rounded-xl py-2 pl-10 pr-4 text-sm focus:ring-2 focus:ring-nexus/20 outline-none transition-theme"
            placeholder="Buscar por clientes, equipamentos, contratos..."
          />
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex items-center gap-2 md:gap-4">
        {/* Theme Toggle */}
        <button
          onClick={toggleTheme}
          className="p-2.5 rounded-xl hover:bg-gray-50 dark:hover:bg-white/5 text-gray-medium dark:text-gray-light transition-colors"
          title="Alternar Tema"
        >
          {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
        </button>

        {/* Notifications */}
        <button className="p-2.5 rounded-xl hover:bg-gray-50 dark:hover:bg-white/5 text-gray-medium dark:text-gray-light relative transition-colors">
          <Bell size={20} />
          <span className="absolute top-2 right-2 w-2 h-2 bg-[#FF7300] rounded-full ring-2 ring-white dark:ring-[#1A1A1A]"></span>
        </button>

        <div className="h-8 w-px bg-gray-100 dark:bg-white/5 mx-1 hidden sm:block"></div>

        {/* User Profile */}
        <div className="relative">
          <button
            onClick={() => setProfileOpen(!profileOpen)}
            className="flex items-center gap-3 p-1 rounded-xl hover:bg-gray-50 dark:hover:bg-white/5 transition-colors"
          >
            <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-nexus to-nexus-hover flex items-center justify-center text-white font-bold shadow-sm">
              AD
            </div>
            <div className="hidden sm:block text-left">
              <p className="text-sm font-bold text-[#4B4B4D] dark:text-white leading-none">Admin Nexus</p>
              <p className="text-[10px] text-gray-medium dark:text-gray-light mt-1">admin@locus.com</p>
            </div>
            <ChevronDown size={14} className={`text-gray-light transition-transform ${profileOpen ? 'rotate-180' : ''}`} />
          </button>

          {/* Profile Dropdown */}
          {profileOpen && (
            <>
              <div 
                className="fixed inset-0 z-10" 
                onClick={() => setProfileOpen(false)}
              />
              <div className="absolute right-0 mt-2 w-56 bg-white dark:bg-[#1A1A1A] rounded-xl shadow-xl border border-gray-100 dark:border-white/10 p-2 z-20 transition-theme animate-in fade-in slide-in-from-top-2">
                <button className="w-full flex items-center gap-3 px-3 py-2 text-sm text-gray-medium dark:text-gray-light hover:bg-gray-50 dark:hover:bg-white/5 rounded-lg transition-colors text-left font-semibold">
                  <User size={16} /> Meu Perfil
                </button>
                <button className="w-full flex items-center gap-3 px-3 py-2 text-sm text-gray-medium dark:text-gray-light hover:bg-gray-50 dark:hover:bg-white/5 rounded-lg transition-colors text-left font-semibold">
                  <HelpCircle size={16} /> Suporte Técnico
                </button>
                <div className="h-px bg-gray-100 dark:bg-white/5 my-2"></div>
                <button 
                  onClick={onLogout}
                  className="w-full flex items-center gap-3 px-3 py-2 text-sm text-rose-500 font-bold hover:bg-rose-50 dark:hover:bg-rose-500/10 rounded-lg transition-colors text-left"
                >
                  <LogOut size={16} /> Encerrar Sessão
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
