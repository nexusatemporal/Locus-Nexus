
import React from 'react';
import { 
  LayoutDashboard, 
  Target,
  Calendar, 
  FileText, 
  Cpu, 
  Users, 
  FileSignature, 
  Truck, 
  DollarSign, 
  Package, 
  BarChart3, 
  Settings,
  ChevronLeft,
  ChevronRight,
  ShieldCheck
} from 'lucide-react';

interface SidebarProps {
  collapsed: boolean;
  onToggle: () => void;
  isMobile?: boolean;
  activeItem: string;
  onNavigate: (item: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ collapsed, onToggle, isMobile, activeItem, onNavigate }) => {
  const menuItems = [
    { name: 'Dashboard', icon: <LayoutDashboard size={20} /> },
    { name: 'CRM & Pipeline', icon: <Target size={20} /> },
    { name: 'Agenda', icon: <Calendar size={20} /> },
    { name: 'Locações', icon: <FileText size={20} /> },
    { name: 'Equipamentos', icon: <Cpu size={20} /> },
    { name: 'Clientes', icon: <Users size={20} /> },
    { name: 'Contratos', icon: <FileSignature size={20} /> },
    { name: 'Logística', icon: <Truck size={20} /> },
    { name: 'Financeiro', icon: <DollarSign size={20} /> },
    { name: 'Consumíveis', icon: <Package size={20} /> },
    { name: 'Relatórios', icon: <BarChart3 size={20} /> },
    { name: 'Configurações', icon: <Settings size={20} /> },
  ];

  return (
    <div className="flex flex-col h-full bg-white dark:bg-[#1A1A1A] relative transition-theme">
      {/* Brand Section */}
      <div className={`flex items-center p-6 mb-4 ${collapsed ? 'justify-center px-2' : ''}`}>
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-[#FF7300] shrink-0 shadow-lg shadow-orange-500/20">
            <ShieldCheck className="text-white w-6 h-6" />
          </div>
          {!collapsed && (
            <div className="flex flex-col">
              <span className="font-black text-2xl text-[#4B4B4D] dark:text-white tracking-tighter leading-none">
                LOCUS<span className="text-[#FF7300]">.</span>
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 space-y-1 overflow-y-auto scrollbar-hide pb-20">
        {menuItems.map((item) => (
          <button
            key={item.name}
            onClick={() => onNavigate(item.name)}
            className={`w-full group flex items-center p-3 rounded-xl transition-all duration-200 ${
              activeItem === item.name
                ? 'bg-nexus/10 text-nexus border-l-4 border-nexus font-semibold'
                : 'text-gray-medium dark:text-gray-light hover:bg-gray-50 dark:hover:bg-white/5 border-l-4 border-transparent'
            } ${collapsed ? 'justify-center border-none' : ''}`}
          >
            <div className={`shrink-0 ${activeItem === item.name ? 'text-nexus' : 'group-hover:text-nexus transition-colors'}`}>
              {item.icon}
            </div>
            {!collapsed && <span className="ml-3 truncate font-medium">{item.name}</span>}
            {collapsed && (
              <div className="absolute left-full ml-4 px-2 py-1 bg-[#4B4B4D] text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-50 whitespace-nowrap">
                {item.name}
              </div>
            )}
          </button>
        ))}
      </nav>

      {!isMobile && (
        <button
          onClick={onToggle}
          className="absolute -right-3 top-24 w-6 h-6 rounded-full bg-white dark:bg-[#1A1A1A] border border-gray-100 dark:border-white/10 shadow-md flex items-center justify-center text-gray-medium dark:text-gray-light hover:text-nexus transition-colors z-20"
        >
          {collapsed ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
        </button>
      )}

      {!collapsed && (
        <div className="p-4 mt-auto border-t border-gray-100 dark:border-white/5 mx-2 mb-2">
          <div className="p-3 bg-nexus/5 rounded-xl border border-nexus/10">
            <p className="text-[10px] font-bold text-nexus uppercase tracking-wider">Assinatura Pro</p>
            <p className="text-xs text-gray-medium dark:text-gray-light mt-1">Sua conta expira em 12 dias.</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default Sidebar;
