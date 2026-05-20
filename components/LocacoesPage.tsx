
import React, { useState } from 'react';
import { 
  FileText, Search, Filter, Plus, Calendar, CalendarDays, 
  Clock, PlayCircle, DollarSign, MoreVertical, ChevronLeft, 
  ChevronRight, Eye, Edit2, XCircle, FileSignature, X, User, Cpu, MapPin, Truck
} from 'lucide-react';

interface LocacoesPageProps {
  onNewRental: () => void;
}

const MOCK_LOCACOES = [
  {
    id: '1',
    codigo: 'LOC-0001',
    cliente: { nome: 'Clínica Bella Pele', cidade: 'São Paulo, SP', fone: '(11) 98888-7777' },
    equipamento: { tipo: 'Lavieen', numero: '#002', serie: 'LAV-2024-088' },
    periodo: { inicio: '25/01', fim: '25/01', horario: '08:00 - 18:00' },
    status: 'ativa',
    valor: 1200,
    tipoLocacao: 'diaria',
    depot: 'Matriz'
  },
  {
    id: '2',
    codigo: 'LOC-0002',
    cliente: { nome: 'Dra. Ana Estética', cidade: 'Curitiba, PR', fone: '(41) 97777-6666' },
    equipamento: { tipo: 'Ultraformer', numero: '#001', serie: 'UF3-2023-112' },
    periodo: { inicio: '26/01', fim: '27/01', horario: '09:00 - 17:00' },
    status: 'agendada',
    valor: 2400,
    tipoLocacao: 'diaria',
    depot: 'Sul'
  },
  {
    id: '3',
    codigo: 'LOC-0003',
    cliente: { nome: 'Instituto Face', cidade: 'Rio de Janeiro, RJ', fone: '(21) 96666-5555' },
    equipamento: { tipo: 'Lavieen', numero: '#001', serie: 'LAV-2024-001' },
    periodo: { inicio: '24/01', fim: '24/01', horario: '08:00 - 18:00' },
    status: 'finalizada',
    valor: 1200,
    tipoLocacao: 'diaria',
    depot: 'Matriz'
  },
  {
    id: '4',
    codigo: 'LOC-0004',
    cliente: { nome: 'Clínica Dermato+', cidade: 'Belo Horizonte, MG', fone: '(31) 95555-4444' },
    equipamento: { tipo: 'Ultraformer', numero: '#002', serie: 'UF3-2023-095' },
    periodo: { inicio: '20/01', fim: '22/01', horario: '08:30 - 17:30' },
    status: 'atrasada',
    valor: 3600,
    tipoLocacao: 'diaria',
    depot: 'Sul'
  },
  {
    id: '5',
    codigo: 'LOC-0005',
    cliente: { nome: 'Espaço Beleza', cidade: 'Florianópolis, SC', fone: '(48) 94444-3333' },
    equipamento: { tipo: 'Lavieen', numero: '#003', serie: 'LAV-2024-102' },
    periodo: { inicio: '28/01', fim: '28/01', horario: '10:00 - 19:00' },
    status: 'pendente',
    valor: 1200,
    tipoLocacao: 'diaria',
    depot: 'Matriz'
  },
];

const metrics = [
  { label: 'Hoje', value: '12', sub: '3 entregas', icon: Calendar, color: 'bg-blue-500/10 text-blue-500' },
  { label: 'Esta Semana', value: '47', sub: '+8 vs anterior', icon: CalendarDays, color: 'bg-indigo-500/10 text-indigo-500' },
  { label: 'Pendentes', value: '5', sub: 'aguardando', icon: Clock, color: 'bg-amber-500/10 text-amber-500' },
  { label: 'Ativas', value: '23', sub: 'em andamento', icon: PlayCircle, color: 'bg-emerald-500/10 text-emerald-500' },
  { label: 'Receita Mês', value: 'R$ 45.8k', sub: '+12% vs anterior', icon: DollarSign, color: 'bg-nexus/10 text-nexus' },
];

const tabs = [
  { id: 'all', label: 'Todas', count: 847 },
  { id: 'active', label: 'Ativas', count: 23 },
  { id: 'pending', label: 'Pendentes', count: 5 },
  { id: 'completed', label: 'Finalizadas', count: 812 },
  { id: 'cancelled', label: 'Canceladas', count: 7 },
];

const statusConfig: Record<string, { label: string; color: string }> = {
  ativa: { label: 'Ativa', color: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-400' },
  agendada: { label: 'Agendada', color: 'bg-blue-100 text-blue-700 dark:bg-blue-500/20 dark:text-blue-400' },
  pendente: { label: 'Pendente', color: 'bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-400' },
  finalizada: { label: 'Finalizada', color: 'bg-gray-100 text-gray-700 dark:bg-white/10 dark:text-gray-400' },
  cancelada: { label: 'Cancelada', color: 'bg-red-100 text-red-700 dark:bg-red-500/20 dark:text-red-400' },
  atrasada: { label: 'Atrasada', color: 'bg-red-100 text-red-700 dark:bg-red-500/20 dark:text-red-400 animate-pulse' },
};

const LocacoesPage: React.FC<LocacoesPageProps> = ({ onNewRental }) => {
  const [activeTab, setActiveTab] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedRental, setSelectedRental] = useState<any>(null);

  return (
    <div className="p-4 md:p-8 space-y-8 animate-in fade-in duration-500 h-full flex flex-col overflow-hidden">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div>
          <div className="flex items-center gap-3">
            <div className="p-3 bg-nexus/10 text-nexus rounded-2xl">
              <FileText size={24} />
            </div>
            <div>
              <h1 className="text-3xl font-black text-gray-dark dark:text-white tracking-tight">Locações</h1>
              <p className="text-xs text-gray-medium dark:text-gray-light font-bold mt-1 uppercase tracking-widest">
                847 locações • Gestão completa de aluguéis
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="relative flex-1 md:w-64 lg:w-80">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-light" size={18} />
            <input 
              type="text" 
              placeholder="Buscar por código ou cliente..." 
              className="w-full pl-10 pr-4 py-3 bg-white dark:bg-background-cardDark border border-gray-100 dark:border-white/5 rounded-2xl text-sm outline-none focus:ring-2 focus:ring-nexus/20 transition-theme shadow-sm"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <button className="p-3 bg-white dark:bg-background-cardDark border border-gray-100 dark:border-white/5 text-gray-medium dark:text-gray-light rounded-2xl hover:text-nexus transition-all shadow-sm">
            <Calendar size={18} />
          </button>
          <button className="p-3 bg-white dark:bg-background-cardDark border border-gray-100 dark:border-white/5 text-gray-medium dark:text-gray-light rounded-2xl hover:text-nexus transition-all shadow-sm">
            <Filter size={18} />
          </button>
          <button 
            onClick={onNewRental}
            className="flex items-center gap-2 bg-nexus hover:bg-nexus-hover text-white px-6 py-3 rounded-2xl font-black text-sm transition-all shadow-lg shadow-orange-500/20 active:scale-95 whitespace-nowrap"
          >
            <Plus size={20} />
            Nova Locação
          </button>
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
        {metrics.map((m, i) => (
          <div key={i} className="bg-white dark:bg-background-cardDark p-5 rounded-[32px] border border-gray-100 dark:border-white/5 shadow-sm transition-theme flex flex-col justify-between group">
            <div className="flex items-center justify-between mb-4">
              <div className={`p-2.5 rounded-2xl ${m.color} shadow-sm group-hover:scale-110 transition-transform`}>
                <m.icon size={20} />
              </div>
            </div>
            <div>
              <p className="text-[10px] font-bold text-gray-light uppercase tracking-widest">{m.label}</p>
              <h3 className="text-2xl font-black text-gray-dark dark:text-white mt-1 leading-none">{m.value}</h3>
              <p className="text-[10px] font-bold text-gray-medium dark:text-gray-light mt-2 uppercase tracking-tighter">{m.sub}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Main Content Area */}
      <div className="bg-white dark:bg-background-cardDark rounded-[40px] border border-gray-100 dark:border-white/5 shadow-xl transition-theme flex flex-col flex-1 overflow-hidden">
        {/* Tabs */}
        <div className="flex items-center gap-1 border-b border-gray-100 dark:border-white/5 scrollbar-hide overflow-x-auto shrink-0 px-4">
          {tabs.map(tab => (
            <button 
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-6 py-5 text-xs font-black transition-all flex items-center gap-2 relative whitespace-nowrap ${activeTab === tab.id ? 'text-nexus' : 'text-gray-medium dark:text-gray-light hover:text-gray-dark dark:hover:text-white'}`}
            >
              {tab.label} <span className={`text-[10px] px-1.5 py-0.5 rounded-md ml-1 ${activeTab === tab.id ? 'bg-nexus/10 text-nexus' : 'bg-gray-100 dark:bg-white/5'}`}>{tab.count}</span>
              {activeTab === tab.id && <div className="absolute bottom-0 left-0 right-0 h-1 bg-nexus rounded-t-full shadow-[0_-2px_10px_rgba(255,115,0,0.5)]" />}
            </button>
          ))}
        </div>

        {/* Table Body */}
        <div className="flex-1 overflow-y-auto scrollbar-hide">
          <table className="w-full text-left">
            <thead className="sticky top-0 bg-white dark:bg-background-cardDark z-10">
              <tr className="text-[10px] uppercase tracking-wider text-gray-light border-b border-gray-50 dark:border-white/5 bg-gray-50/30 dark:bg-white/2">
                <th className="px-6 py-4 font-black">Código</th>
                <th className="px-6 py-4 font-black">Cliente</th>
                <th className="px-6 py-4 font-black">Equipamento</th>
                <th className="px-6 py-4 font-black text-center">Período</th>
                <th className="px-6 py-4 font-black text-center">Status</th>
                <th className="px-6 py-4 font-black text-right">Valor</th>
                <th className="px-6 py-4 font-black text-right">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50 dark:divide-white/5">
              {MOCK_LOCACOES.map((item) => (
                <tr 
                  key={item.id} 
                  onClick={() => setSelectedRental(item)}
                  className="hover:bg-gray-50 dark:hover:bg-white/5 transition-colors cursor-pointer group"
                >
                  <td className="px-6 py-5">
                    <p className="text-xs font-black text-gray-dark dark:text-white group-hover:text-nexus transition-colors">{item.codigo}</p>
                    <p className="text-[9px] text-gray-light font-bold uppercase mt-1 tracking-tighter">Loc. Diária</p>
                  </td>
                  <td className="px-6 py-5">
                    <p className="text-sm font-bold text-gray-dark dark:text-white leading-tight">{item.cliente.nome}</p>
                    <p className="text-[10px] text-gray-light font-medium">{item.cliente.cidade}</p>
                  </td>
                  <td className="px-6 py-5">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-lg bg-gray-100 dark:bg-[#0F0F0F] flex items-center justify-center text-nexus/40">
                        <PlayCircle size={16} />
                      </div>
                      <div>
                        <p className="text-xs font-black text-gray-dark dark:text-white">{item.equipamento.tipo}</p>
                        <p className="text-[10px] text-gray-light font-bold">{item.equipamento.numero}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-5 text-center">
                    <p className="text-xs font-black text-gray-dark dark:text-white">{item.periodo.inicio} — {item.periodo.fim}</p>
                    <p className="text-[9px] text-gray-light font-bold uppercase mt-1">Jan 2026</p>
                  </td>
                  <td className="px-6 py-5 text-center">
                    <span className={`px-2.5 py-1 rounded-lg text-[10px] font-black uppercase tracking-wider ${statusConfig[item.status].color}`}>
                      {statusConfig[item.status].label}
                    </span>
                  </td>
                  <td className="px-6 py-5 text-right">
                    <p className="text-sm font-black text-gray-dark dark:text-white">R$ {item.valor.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</p>
                  </td>
                  <td className="px-6 py-5 text-right" onClick={(e) => e.stopPropagation()}>
                    <div className="flex items-center justify-end gap-1">
                      <button className="p-2 text-gray-light hover:text-nexus transition-colors rounded-xl hover:bg-nexus/5 opacity-0 group-hover:opacity-100">
                        <Eye size={16} />
                      </button>
                      <button className="p-2 text-gray-light hover:text-nexus transition-colors rounded-xl hover:bg-nexus/5">
                        <MoreVertical size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination Footer */}
        <div className="p-6 border-t border-gray-100 dark:border-white/5 flex flex-col md:flex-row items-center justify-between gap-4 bg-gray-50/30 dark:bg-white/2">
          <p className="text-[10px] font-black text-gray-light uppercase tracking-widest">
            Mostrando 1-20 de 847 locações
          </p>
          <div className="flex items-center gap-2">
            <button className="p-2 rounded-xl bg-white dark:bg-background-cardDark border border-gray-100 dark:border-white/5 text-gray-light hover:text-nexus transition-all shadow-sm disabled:opacity-30" disabled>
              <ChevronLeft size={18} />
            </button>
            <div className="flex items-center gap-1">
              {[1, 2, 3, '...', 43].map((p, i) => (
                <button 
                  key={i} 
                  className={`w-9 h-9 rounded-xl text-xs font-black transition-all ${p === 1 ? 'bg-nexus text-white shadow-lg shadow-orange-500/20' : 'text-gray-medium dark:text-gray-light hover:bg-white dark:hover:bg-background-cardDark hover:text-nexus'}`}
                >
                  {p}
                </button>
              ))}
            </div>
            <button className="p-2 rounded-xl bg-white dark:bg-background-cardDark border border-gray-100 dark:border-white/5 text-gray-light hover:text-nexus transition-all shadow-sm">
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>

      {/* DETAIL DRAWER */}
      {selectedRental && (
        <>
          <div 
            className="fixed inset-0 z-[100] bg-black/50 backdrop-blur-sm animate-in fade-in duration-300" 
            onClick={() => setSelectedRental(null)}
          />
          <div className="fixed inset-y-0 right-0 z-[110] w-full sm:w-[500px] bg-white dark:bg-background-cardDark shadow-2xl animate-in slide-in-from-right duration-500 transition-theme flex flex-col">
            <div className="p-8 border-b border-gray-100 dark:border-white/5 flex items-center justify-between bg-gray-50/30 dark:bg-white/2">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-nexus/10 text-nexus rounded-2xl">
                  <FileSignature size={24} />
                </div>
                <div>
                  <h2 className="text-xl font-black text-gray-dark dark:text-white leading-tight tracking-tight">{selectedRental.codigo}</h2>
                  <div className={`mt-1 inline-block px-2 py-0.5 rounded-lg text-[10px] font-black uppercase tracking-widest ${statusConfig[selectedRental.status].color}`}>
                    {statusConfig[selectedRental.status].label}
                  </div>
                </div>
              </div>
              <button onClick={() => setSelectedRental(null)} className="p-2 hover:bg-gray-50 dark:hover:bg-white/10 rounded-2xl text-gray-light transition-colors">
                <X size={24} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-8 space-y-8 scrollbar-hide">
              {/* Summary Values */}
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-gray-50 dark:bg-[#0F0F0F] p-5 rounded-3xl border border-gray-100 dark:border-white/5 shadow-sm">
                  <p className="text-[10px] font-bold text-gray-light uppercase tracking-widest mb-1">Valor da Locação</p>
                  <p className="text-xl font-black text-nexus">R$ {selectedRental.valor.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</p>
                </div>
                <div className="bg-gray-50 dark:bg-[#0F0F0F] p-5 rounded-3xl border border-gray-100 dark:border-white/5 shadow-sm">
                  <p className="text-[10px] font-bold text-gray-light uppercase tracking-widest mb-1">Tipo de Locação</p>
                  <p className="text-lg font-black text-gray-dark dark:text-white capitalize">{selectedRental.tipoLocacao}</p>
                </div>
              </div>

              {/* Client Info */}
              <section className="space-y-4">
                <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-nexus flex items-center gap-2">
                  <User size={14} /> Dados do Cliente
                </h3>
                <div className="p-5 rounded-3xl bg-white dark:bg-white/2 border border-gray-100 dark:border-white/5 space-y-3 shadow-sm">
                  <div>
                    <p className="text-sm font-black text-gray-dark dark:text-white">{selectedRental.cliente.nome}</p>
                    <p className="text-xs text-gray-medium dark:text-gray-light font-medium flex items-center gap-1.5 mt-1">
                      <MapPin size={12} className="text-nexus" /> {selectedRental.cliente.cidade}
                    </p>
                  </div>
                  <div className="pt-2 border-t border-gray-50 dark:border-white/5 flex items-center gap-2 text-xs font-bold text-gray-dark dark:text-white">
                    <span className="text-gray-medium dark:text-gray-light">Contato:</span>
                    {selectedRental.cliente.fone}
                  </div>
                </div>
              </section>

              {/* Equipment Info */}
              <section className="space-y-4">
                <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-nexus flex items-center gap-2">
                  <Cpu size={14} /> Equipamento Alocado
                </h3>
                <div className="p-5 rounded-3xl bg-white dark:bg-white/2 border border-gray-100 dark:border-white/5 space-y-3 shadow-sm">
                  <div className="flex items-center gap-3">
                    <div className="p-3 rounded-2xl bg-gray-50 dark:bg-[#0F0F0F] text-nexus">
                      <PlayCircle size={20} />
                    </div>
                    <div>
                      <p className="text-sm font-black text-gray-dark dark:text-white">{selectedRental.equipamento.tipo}</p>
                      <p className="text-[10px] font-bold text-gray-light uppercase tracking-tighter">{selectedRental.equipamento.numero} • S/N: {selectedRental.equipamento.serie}</p>
                    </div>
                  </div>
                  <div className="pt-2 border-t border-gray-50 dark:border-white/5 flex items-center justify-between">
                    <span className="text-[10px] font-black text-gray-light uppercase">Depot Origem</span>
                    <span className="text-xs font-black text-gray-dark dark:text-white">{selectedRental.depot}</span>
                  </div>
                </div>
              </section>

              {/* Period Info */}
              <section className="space-y-4">
                <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-nexus flex items-center gap-2">
                  <Clock size={14} /> Período e Agendamento
                </h3>
                <div className="p-5 rounded-3xl bg-gray-50 dark:bg-[#0F0F0F] border border-gray-100 dark:border-white/5 space-y-4 shadow-sm">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-[10px] font-bold text-gray-light uppercase tracking-widest">Início</p>
                      <p className="text-sm font-black text-gray-dark dark:text-white">{selectedRental.periodo.inicio}</p>
                    </div>
                    <div className="h-8 w-px bg-gray-200 dark:bg-white/10" />
                    <div className="text-right">
                      <p className="text-[10px] font-bold text-gray-light uppercase tracking-widest">Término</p>
                      <p className="text-sm font-black text-gray-dark dark:text-white">{selectedRental.periodo.fim}</p>
                    </div>
                  </div>
                  <div className="pt-2 border-t border-gray-100 dark:border-white/5 flex items-center justify-between">
                    <span className="text-[10px] font-bold text-gray-light uppercase">Janela de Horário</span>
                    <span className="text-xs font-black text-gray-dark dark:text-white">{selectedRental.periodo.horario}</span>
                  </div>
                </div>
              </section>

              {/* Status & Logistics Steps */}
              <section className="space-y-4">
                <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-nexus flex items-center gap-2">
                  <Truck size={14} /> Logística & Contrato
                </h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-4 rounded-2xl bg-white dark:bg-white/2 border border-gray-50 dark:border-white/5">
                    <div className="flex items-center gap-3">
                      <FileSignature size={18} className="text-emerald-500" />
                      <span className="text-xs font-bold text-gray-dark dark:text-white">Contrato Digital</span>
                    </div>
                    <span className="text-[10px] font-black text-emerald-500 uppercase">Assinado</span>
                  </div>
                  <div className="flex items-center justify-between p-4 rounded-2xl bg-white dark:bg-white/2 border border-gray-50 dark:border-white/5">
                    <div className="flex items-center gap-3">
                      <Truck size={18} className="text-nexus" />
                      <span className="text-xs font-bold text-gray-dark dark:text-white">Entrega Agendada</span>
                    </div>
                    <span className="text-[10px] font-black text-nexus uppercase">Pendente</span>
                  </div>
                </div>
              </section>
            </div>

            {/* Actions Footer */}
            <div className="p-8 border-t border-gray-100 dark:border-white/5 bg-gray-50/50 dark:bg-white/2 space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <button className="py-4 bg-white dark:bg-background-cardDark border border-gray-200 dark:border-white/10 rounded-2xl text-xs font-black text-gray-dark dark:text-white hover:bg-gray-50 dark:hover:bg-white/5 transition-all flex items-center justify-center gap-2">
                  <Edit2 size={16} /> Editar Locação
                </button>
                <button className="py-4 bg-white dark:bg-background-cardDark border border-gray-200 dark:border-white/10 rounded-2xl text-xs font-black text-gray-dark dark:text-white hover:bg-gray-50 dark:hover:bg-white/5 transition-all flex items-center justify-center gap-2">
                  <Eye size={16} /> Ver Contrato
                </button>
              </div>
              <button className="w-full py-4 bg-nexus hover:bg-nexus-hover text-white rounded-2xl font-black text-sm transition-all shadow-lg shadow-orange-500/20 flex items-center justify-center gap-2 active:scale-95">
                <Plus size={18} /> Renovar / Estender
              </button>
              <button className="w-full py-2 text-[10px] font-black text-rose-500 hover:bg-rose-500/10 rounded-xl transition-all uppercase tracking-widest flex items-center justify-center gap-2">
                <XCircle size={14} /> Cancelar Locação
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default LocacoesPage;
