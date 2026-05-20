
import React, { useState } from 'react';
import { 
  Target, Users, UserPlus, Handshake, TrendingUp, DollarSign,
  Search, Plus, Settings, BarChart3, List, Calendar, ChevronRight,
  Filter, MoreVertical, Star, Flame, MessageCircle, Instagram, Phone,
  ChevronDown
} from 'lucide-react';
import KanbanBoard from './crm/KanbanBoard';
import LeadDrawer from './crm/LeadDrawer';
import LeadModal from './crm/LeadModal';
import LeadsList from './crm/LeadsList';
import ActivitiesPanel from './crm/ActivitiesPanel';
import CRMReports from './crm/CRMReports';

const CRMPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'kanban' | 'list' | 'activities' | 'reports'>('kanban');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedLeadId, setSelectedLeadId] = useState<string | null>(null);

  const metrics = [
    { label: 'Total de Leads', value: '147', sub: '+12 esta semana', icon: <Users size={20} />, color: 'bg-indigo-500/10 text-indigo-500' },
    { label: 'Novos Este Mês', value: '23', sub: 'vs 18 mês anterior', icon: <UserPlus size={20} />, color: 'bg-violet-500/10 text-violet-500', trend: 'up' },
    { label: 'Em Negociação', value: '12', sub: 'R$ 42.600 potencial', icon: <Handshake size={20} />, color: 'bg-blue-500/10 text-blue-500' },
    { label: 'Taxa de Conversão', value: '24.5%', sub: 'Meta: 30%', icon: <TrendingUp size={20} />, color: 'bg-emerald-500/10 text-emerald-500', progress: 81 },
    { label: 'Valor do Pipeline', value: 'R$ 89.400', sub: 'Previsão 30 dias', icon: <DollarSign size={20} />, color: 'bg-amber-500/10 text-amber-500' },
  ];

  return (
    <div className="p-4 md:p-8 space-y-8 animate-in fade-in duration-500 h-full flex flex-col overflow-hidden">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-nexus/10 text-nexus rounded-2xl">
            <Target size={24} />
          </div>
          <div>
            <h1 className="text-3xl font-black text-gray-dark dark:text-white tracking-tight leading-none">CRM & Pipeline</h1>
            <p className="text-xs text-gray-medium dark:text-gray-light font-bold mt-2 uppercase tracking-widest flex items-center gap-2">
              Gestão comercial integrada Nexus Chat
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="relative hidden md:block w-64 lg:w-80">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-light" size={18} />
            <input 
              type="text" 
              placeholder="Buscar lead por nome, e-mail..." 
              className="w-full pl-10 pr-4 py-3 bg-white dark:bg-background-cardDark border border-gray-100 dark:border-white/5 rounded-2xl text-sm outline-none focus:ring-2 focus:ring-nexus/20 transition-theme shadow-sm"
            />
          </div>
          <button className="p-3 bg-white dark:bg-background-cardDark border border-gray-100 dark:border-white/5 text-gray-medium dark:text-gray-light rounded-2xl hover:text-nexus transition-all shadow-sm">
            <Filter size={18} />
          </button>
          <button 
            onClick={() => setIsModalOpen(true)}
            className="flex items-center gap-2 bg-nexus hover:bg-nexus-hover text-white px-6 py-3 rounded-2xl font-black text-sm transition-all shadow-lg shadow-orange-500/20 active:scale-95 whitespace-nowrap"
          >
            <Plus size={20} />
            Novo Lead
          </button>
          <button className="p-3 bg-white dark:bg-background-cardDark border border-gray-100 dark:border-white/5 text-gray-medium dark:text-gray-light rounded-2xl hover:text-nexus transition-all shadow-sm">
            <Settings size={18} />
          </button>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {metrics.map((m, i) => (
          <div key={i} className="bg-white dark:bg-background-cardDark p-5 rounded-[32px] border border-gray-100 dark:border-white/5 shadow-sm transition-theme group relative overflow-hidden">
            <div className="flex items-center justify-between mb-4">
              <div className={`p-2.5 rounded-2xl ${m.color} shadow-sm group-hover:scale-110 transition-transform`}>
                {m.icon}
              </div>
              {m.trend && (
                <span className="text-[10px] font-black bg-emerald-50 text-emerald-500 dark:bg-emerald-500/10 px-2 py-0.5 rounded-lg">+27%</span>
              )}
            </div>
            <p className="text-[10px] font-black text-gray-light uppercase tracking-widest">{m.label}</p>
            <h3 className="text-2xl font-black text-gray-dark dark:text-white mt-1 leading-none">{m.value}</h3>
            {m.progress ? (
              <div className="mt-3">
                <div className="w-full h-1 bg-gray-50 dark:bg-white/5 rounded-full overflow-hidden">
                  <div className="h-full bg-emerald-500 rounded-full" style={{ width: `${m.progress}%` }} />
                </div>
                <p className="text-[9px] text-gray-medium dark:text-gray-light font-bold mt-1 uppercase tracking-tighter">{m.sub}</p>
              </div>
            ) : (
              <p className={`text-[10px] font-bold mt-2 ${m.label.includes('Potencial') || m.label.includes('Valor') ? 'text-nexus' : 'text-gray-medium dark:text-gray-light'}`}>{m.sub}</p>
            )}
          </div>
        ))}
      </div>

      {/* Navigation Tabs */}
      <div className="flex items-center gap-1 border-b border-gray-100 dark:border-white/5 scrollbar-hide overflow-x-auto shrink-0">
        <button 
          onClick={() => setActiveTab('kanban')}
          className={`px-6 py-4 text-xs font-black transition-all flex items-center gap-2 relative ${activeTab === 'kanban' ? 'text-nexus' : 'text-gray-medium dark:text-gray-light hover:text-gray-dark dark:hover:text-white'}`}
        >
          <BarChart3 size={16} /> Pipeline Kanban <span className="bg-nexus/10 text-nexus text-[10px] px-1.5 py-0.5 rounded-md ml-1">48</span>
          {activeTab === 'kanban' && <div className="absolute bottom-0 left-0 right-0 h-1 bg-nexus rounded-t-full shadow-[0_-2px_10px_rgba(255,115,0,0.5)]" />}
        </button>
        <button 
          onClick={() => setActiveTab('list')}
          className={`px-6 py-4 text-xs font-black transition-all flex items-center gap-2 relative ${activeTab === 'list' ? 'text-nexus' : 'text-gray-medium dark:text-gray-light hover:text-gray-dark dark:hover:text-white'}`}
        >
          <List size={16} /> Lista de Leads <span className="bg-gray-100 dark:bg-white/10 text-gray-medium dark:text-gray-light text-[10px] px-1.5 py-0.5 rounded-md ml-1">147</span>
          {activeTab === 'list' && <div className="absolute bottom-0 left-0 right-0 h-1 bg-nexus rounded-t-full shadow-[0_-2px_10px_rgba(255,115,0,0.5)]" />}
        </button>
        <button 
          onClick={() => setActiveTab('activities')}
          className={`px-6 py-4 text-xs font-black transition-all flex items-center gap-2 relative ${activeTab === 'activities' ? 'text-nexus' : 'text-gray-medium dark:text-gray-light hover:text-gray-dark dark:hover:text-white'}`}
        >
          <Calendar size={16} /> Atividades <span className="bg-rose-50 text-rose-500 text-[10px] px-1.5 py-0.5 rounded-md ml-1">8</span>
          {activeTab === 'activities' && <div className="absolute bottom-0 left-0 right-0 h-1 bg-nexus rounded-t-full shadow-[0_-2px_10px_rgba(255,115,0,0.5)]" />}
        </button>
        <button 
          onClick={() => setActiveTab('reports')}
          className={`px-6 py-4 text-xs font-black transition-all flex items-center gap-2 relative ${activeTab === 'reports' ? 'text-nexus' : 'text-gray-medium dark:text-gray-light hover:text-gray-dark dark:hover:text-white'}`}
        >
          <TrendingUp size={16} /> Relatórios
          {activeTab === 'reports' && <div className="absolute bottom-0 left-0 right-0 h-1 bg-nexus rounded-t-full shadow-[0_-2px_10px_rgba(255,115,0,0.5)]" />}
        </button>
      </div>

      {/* Main Area */}
      <div className="flex-1 overflow-y-auto scrollbar-hide">
        {activeTab === 'kanban' && <KanbanBoard onOpenLead={setSelectedLeadId} />}
        {activeTab === 'list' && <LeadsList onOpenLead={setSelectedLeadId} />}
        {activeTab === 'activities' && <ActivitiesPanel onOpenLead={setSelectedLeadId} />}
        {activeTab === 'reports' && <CRMReports />}
      </div>

      {/* CRM UI Components */}
      <LeadDrawer leadId={selectedLeadId} onClose={() => setSelectedLeadId(null)} />
      <LeadModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  );
};

export default CRMPage;
