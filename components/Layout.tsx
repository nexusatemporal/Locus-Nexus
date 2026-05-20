
import React, { useState } from 'react';
import Sidebar from './Sidebar';
import Header from './Header';

interface LayoutProps {
  children: React.ReactNode;
  isDarkMode: boolean;
  toggleTheme: () => void;
  onLogout: () => void;
  activeItem: string;
  onNavigate: (item: string) => void;
}

const Layout: React.FC<LayoutProps> = ({ children, isDarkMode, toggleTheme, onLogout, activeItem, onNavigate }) => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  return (
    <div className="flex h-screen overflow-hidden bg-white dark:bg-[#0F0F0F] transition-theme">
      {/* Sidebar for Desktop */}
      <div className={`hidden lg:block transition-all duration-300 ease-in-out border-r border-gray-100 dark:border-white/5 ${sidebarCollapsed ? 'w-20' : 'w-[280px]'}`}>
        <Sidebar 
          collapsed={sidebarCollapsed} 
          onToggle={() => setSidebarCollapsed(!sidebarCollapsed)} 
          activeItem={activeItem}
          onNavigate={onNavigate}
        />
      </div>

      {/* Mobile Sidebar Overlay */}
      {mobileSidebarOpen && (
        <div 
          className="lg:hidden fixed inset-0 z-40 bg-black/50 backdrop-blur-sm transition-opacity"
          onClick={() => setMobileSidebarOpen(false)}
        />
      )}

      {/* Mobile Sidebar Content */}
      <div className={`lg:hidden fixed inset-y-0 left-0 z-50 w-72 bg-white dark:bg-[#1A1A1A] transition-transform duration-300 ease-in-out border-r border-gray-100 dark:border-white/5 ${mobileSidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <Sidebar 
          collapsed={false} 
          isMobile 
          onToggle={() => setMobileSidebarOpen(false)} 
          activeItem={activeItem}
          onNavigate={(item) => {
            onNavigate(item);
            setMobileSidebarOpen(false);
          }}
        />
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <Header 
          isDarkMode={isDarkMode} 
          toggleTheme={toggleTheme} 
          onOpenMobileSidebar={() => setMobileSidebarOpen(true)}
          onLogout={onLogout}
        />
        <main className="flex-1 overflow-y-auto scrollbar-hide">
          <div className="max-w-7xl mx-auto px-4 md:px-0">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
};

export default Layout;
