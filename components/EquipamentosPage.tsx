
import React, { useState } from 'react';
import { 
  Search, 
  Filter, 
  Plus, 
  LayoutGrid, 
  List, 
  MoreVertical, 
  Cpu, 
  ShieldCheck, 
  AlertCircle, 
  Clock, 
  BarChart, 
  Truck,
  Eye,
  Edit3,
  History,
  Wrench,
  X,
  Save,
  Trash2,
  ChevronRight,
  CheckCircle2,
  Calendar,
  DollarSign,
  Camera,
  Settings,
  ChevronDown
} from 'lucide-react';

type EquipmentStatus = 'Disponível' | 'Em Locação' | 'Em Trânsito' | 'Manutenção' | 'Inativo';
type ActionType = 'view' | 'edit' | 'history' | 'maintenance' | 'create' | null;

interface Equipment {
  id: string;
  code: string;
  name: string;
  category: string;
  status: EquipmentStatus;
  depot: string;
  dailyRate: number;
  usage: {
    current: number;
    limit: number;
    unit: 'disparos' | 'horas';
  };
  nextMaintenance: string;
  lastRental?: string;
  serialNumber?: string;
  purchaseDate?: string;
}

const MOCK_EQUIPMENTS: Equipment[] = [
  { id: '1', code: 'ST-001', name: 'Laser Soprano Titanium', category: 'Depilação a Laser', status: 'Disponível', depot: 'Matriz', dailyRate: 1200, usage: { current: 145000, limit: 200000, unit: 'disparos' }, nextMaintenance: '2026-03-15', serialNumber: 'SN-8822-X', purchaseDate: '2024-05-10' },
  { id: '2', code: 'UF-003', name: 'Ultraformer III', category: 'Ultrassom Microfocado', status: 'Em Locação', depot: 'Sul', dailyRate: 1850, usage: { current: 420, limit: 1000, unit: 'horas' }, nextMaintenance: '2026-02-10', lastRental: '2026-01-12', serialNumber: 'UF3-9901-B' },
  { id: '3', code: 'CF-002', name: 'Criofrequência Body Health', category: 'Radiofrequência', status: 'Manutenção', depot: 'Matriz', dailyRate: 950, usage: { current: 850, limit: 1200, unit: 'horas' }, nextMaintenance: '2026-01-20', serialNumber: 'BH-7721-C' },
  { id: '4', code: 'LV-004', name: 'Lavieen', category: 'Luz Pulsada', status: 'Em Trânsito', depot: 'Leste', dailyRate: 2100, usage: { current: 32000, limit: 50000, unit: 'disparos' }, nextMaintenance: '2026-04-05', lastRental: '2026-01-10', serialNumber: 'LV-4400-K' },
  { id: '5', code: 'CS-005', name: 'CoolSculpting Elite', category: 'Criolipólise', status: 'Disponível', depot: 'Norte', dailyRate: 3500, usage: { current: 150, limit: 500, unit: 'horas' }, nextMaintenance: '2026-05-22' },
  { id: '6', code: 'ST-002', name: 'Laser Soprano Titanium', category: 'Depilação a Laser', status: 'Em Locação', depot: 'Matriz', dailyRate: 1200, usage: { current: 198000, limit: 200000, unit: 'disparos' }, nextMaintenance: '2026-01-25', lastRental: '2026-01-11' },
];

interface EquipamentosPageProps {
  onNewRental: () => void;
}

const EquipamentosPage: React.FC<EquipamentosPageProps> = ({ onNewRental }) => {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [searchTerm, setSearchTerm] = useState('');
  const [activeAction, setActiveAction] = useState<ActionType>(null);
  const [selectedEquipment, setSelectedEquipment] = useState<Equipment | null>(null);

  const getStatusInfo = (status: EquipmentStatus) => {
    switch (status) {
      case 'Disponível': return { color: 'bg-emerald-500', bg: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400' };
      case 'Em Locação': return { color: 'bg-blue-500', bg: 'bg-blue-50 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400' };
      case 'Em Trânsito': return { color: 'bg-amber-500', bg: 'bg-amber-50 text-amber-600 dark:bg-amber-500/10 dark:text-amber-400' };
      case 'Manutenção': return { color: 'bg-error', bg: 'bg-error/10 text-error' };
      case 'Inativo': return { color: 'bg-gray-400', bg: 'bg-gray-100 text-gray-500 dark:bg-white/5 dark:text-gray-400' };
    }
  };

  const handleAction = (type: ActionType, eq: Equipment | null = null) => {
    setSelectedEquipment(eq);
    setActiveAction(type);
  };

  const stats = [
    { label: 'Total', count: 32, color: 'text-gray-dark dark:text-white', icon: <Cpu size={16} /> },
    { label: 'Disponíveis', count: 18, color: 'text-emerald-500', icon: <ShieldCheck size={16} /> },
    { label: 'Em locação', count: 10, color: 'text-blue-500', icon: <Clock size={16} /> },
    { label: 'Manutenção', count: 3, color: 'text-error', icon: <AlertCircle size={16} /> },
    { label: 'Em trânsito', count: 1, color: 'text-amber-500', icon: <Truck size={16} /> },
  ];

  return (
    <div className="p-4 md:p-8 space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div>
          <h1 className="text-2xl md:text-3xl font-black text-gray-dark dark:text-white tracking-tight leading-none">Equipamentos</h1>
          <p className="text-sm text-gray-medium dark:text-gray-light mt-2 font-bold uppercase tracking-widest">
            <span className="text-nexus">32</span> ativos operacionais na frota
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex bg-white dark:bg-background-cardDark border border-gray-100 dark:border-white/5 rounded-xl p-1 shadow-sm transition-theme">
            <button 
              onClick={() => setViewMode('grid')}
              className={`p-2 rounded-lg transition-all ${viewMode === 'grid' ? 'bg-nexus text-white shadow-md' : 'text-gray-light hover:text-gray-dark dark:hover:text-white'}`}
            >
              <LayoutGrid size={20} />
            </button>
            <button 
              onClick={() => setViewMode('list')}
              className={`p-2 rounded-lg transition-all ${viewMode === 'list' ? 'bg-nexus text-white shadow-md' : 'text-gray-light hover:text-gray-dark dark:hover:text-white'}`}
            >
              <List size={20} />
            </button>
          </div>
          <button 
            onClick={() => handleAction('create')}
            className="flex items-center gap-2 bg-nexus hover:bg-nexus-hover text-white px-6 py-3 rounded-2xl font-black text-sm transition-all shadow-lg shadow-orange-500/20 active:scale-95 whitespace-nowrap"
          >
            <Plus size={20} />
            Novo Equipamento
          </button>
        </div>
      </div>

      <div className="flex overflow-x-auto gap-4 pb-2 scrollbar-hide">
        {stats.map((stat, i) => (
          <div key={i} className="bg-white dark:bg-background-cardDark px-6 py-4 rounded-[24px] border border-gray-100 dark:border-white/5 shadow-sm min-w-[160px] flex-shrink-0 transition-theme group hover:border-nexus/20">
            <div className="flex items-center gap-2 mb-1">
              <span className={`${stat.color} group-hover:scale-110 transition-transform`}>{stat.icon}</span>
              <span className="text-[10px] font-black uppercase tracking-widest text-gray-light">{stat.label}</span>
            </div>
            <p className={`text-2xl font-black ${stat.color}`}>{stat.count}</p>
          </div>
        ))}
      </div>

      <div className="bg-white dark:bg-background-cardDark p-4 rounded-[24px] border border-gray-100 dark:border-white/5 shadow-sm flex flex-col md:flex-row items-center gap-4 transition-theme">
        <div className="relative flex-1 w-full">
          <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-light" />
          <input 
            type="text" 
            placeholder="Buscar por nome, série ou código..." 
            className="w-full bg-gray-50 dark:bg-[#0F0F0F] border-none rounded-2xl pl-12 pr-4 py-3 text-sm font-bold focus:ring-2 focus:ring-nexus/20 outline-none transition-theme"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="flex items-center gap-3 w-full md:w-auto">
          <select className="flex-1 md:flex-none bg-gray-50 dark:bg-[#0F0F0F] border-none rounded-2xl px-6 py-3 text-xs font-black uppercase tracking-widest outline-none text-gray-medium dark:text-gray-light transition-theme cursor-pointer">
            <option>Categoria</option>
            <option>Depilação a Laser</option>
            <option>Criolipólise</option>
          </select>
          <button className="p-3.5 rounded-2xl border border-gray-100 dark:border-white/5 text-gray-medium dark:text-gray-light hover:bg-gray-50 dark:hover:bg-white/5 transition-colors">
            <Filter size={18} />
          </button>
        </div>
      </div>

      {viewMode === 'grid' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {MOCK_EQUIPMENTS.map((eq) => {
            const statusInfo = getStatusInfo(eq.status);
            const usagePercent = (eq.usage.current / eq.usage.limit) * 100;
            const needsMaintenance = eq.usage.current > eq.usage.limit * 0.9 || eq.nextMaintenance === 'Vencida';

            return (
              <div key={eq.id} className="group bg-white dark:bg-background-cardDark rounded-[32px] border border-gray-100 dark:border-white/5 shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 overflow-hidden flex flex-col">
                <div className="h-44 bg-gray-100 dark:bg-[#0F0F0F] relative flex items-center justify-center p-6">
                  <div className="w-full h-full bg-nexus/5 rounded-[24px] border-2 border-dashed border-nexus/10 flex items-center justify-center group-hover:bg-nexus/10 transition-colors">
                    <Cpu size={40} className="text-nexus opacity-20 group-hover:scale-110 group-hover:opacity-40 transition-all duration-500" />
                  </div>
                  <span className={`absolute top-4 left-4 px-2.5 py-1 rounded-xl text-[10px] font-black uppercase tracking-widest shadow-sm z-10 ${statusInfo?.bg}`}>
                    {eq.status}
                  </span>
                  <button className="absolute top-4 right-4 p-2 bg-white/80 dark:bg-black/50 backdrop-blur-sm rounded-xl text-gray-medium dark:text-gray-light hover:text-nexus transition-all shadow-sm">
                    <MoreVertical size={16} />
                  </button>
                </div>
                
                <div className="p-6 space-y-4 flex-1 flex flex-col">
                  <div>
                    <span className="text-[10px] font-black text-nexus uppercase tracking-[0.15em]">{eq.category}</span>
                    <h3 className="text-lg font-black text-gray-dark dark:text-white mt-1 leading-tight group-hover:text-nexus transition-colors">{eq.name}</h3>
                    <p className="text-[10px] text-gray-light font-black uppercase tracking-widest mt-1">#{eq.code} • {eq.depot}</p>
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between text-[9px] font-black text-gray-light uppercase tracking-widest">
                      <span>USO ({eq.usage.unit})</span>
                      <span className={usagePercent > 90 ? 'text-error' : 'text-nexus'}>{usagePercent.toFixed(0)}%</span>
                    </div>
                    <div className="w-full h-2 bg-gray-100 dark:bg-white/5 rounded-full overflow-hidden shadow-inner">
                      <div 
                        className={`h-full rounded-full transition-all duration-1000 ${usagePercent > 90 ? 'bg-error shadow-lg shadow-rose-500/20' : 'bg-nexus shadow-lg shadow-orange-500/20'}`}
                        style={{ width: `${Math.min(usagePercent, 100)}%` }}
                      ></div>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-gray-50 dark:border-white/5 grid grid-cols-2 gap-4 mt-auto">
                    <div>
                      <p className="text-[9px] uppercase font-black text-gray-light tracking-widest">Diária</p>
                      <p className="text-base font-black text-nexus">R$ {eq.dailyRate.toLocaleString()}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-[9px] uppercase font-black text-gray-light tracking-widest">Manutenção</p>
                      <p className={`text-xs font-black ${needsMaintenance ? 'text-error animate-pulse' : 'text-gray-dark dark:text-white'}`}>
                        {eq.nextMaintenance}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="px-4 pb-4 grid grid-cols-4 gap-2 transition-all opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 duration-300">
                  <button onClick={() => handleAction('view', eq)} title="Visualizar" className="p-3 bg-gray-50 dark:bg-white/2 rounded-2xl text-gray-medium dark:text-gray-light hover:bg-nexus/10 hover:text-nexus transition-all flex justify-center shadow-sm"><Eye size={18} /></button>
                  <button onClick={() => handleAction('edit', eq)} title="Editar" className="p-3 bg-gray-50 dark:bg-white/2 rounded-2xl text-gray-medium dark:text-gray-light hover:bg-nexus/10 hover:text-nexus transition-all flex justify-center shadow-sm"><Edit3 size={18} /></button>
                  <button onClick={() => handleAction('history', eq)} title="Histórico" className="p-3 bg-gray-50 dark:bg-white/2 rounded-2xl text-gray-medium dark:text-gray-light hover:bg-nexus/10 hover:text-nexus transition-all flex justify-center shadow-sm"><History size={18} /></button>
                  <button onClick={() => handleAction('maintenance', eq)} title="Manutenção" className="p-3 bg-gray-50 dark:bg-white/2 rounded-2xl text-gray-medium dark:text-gray-light hover:bg-rose-500/10 hover:text-rose-500 transition-all flex justify-center shadow-sm"><Wrench size={18} /></button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {viewMode === 'list' && (
        <div className="bg-white dark:bg-background-cardDark rounded-[32px] border border-gray-100 dark:border-white/5 shadow-sm overflow-hidden transition-theme">
          <div className="overflow-x-auto scrollbar-hide">
            <table className="w-full text-left">
              <thead>
                <tr className="text-[10px] uppercase tracking-wider text-gray-light border-b border-gray-50 dark:border-white/5 bg-gray-50/50 dark:bg-white/2">
                  <th className="px-6 py-5 w-12"><input type="checkbox" className="rounded border-gray-300 text-nexus focus:ring-nexus" /></th>
                  <th className="px-6 py-5 font-black">Equipamento</th>
                  <th className="px-6 py-5 font-black">Categoria</th>
                  <th className="px-6 py-5 font-black text-center">Status</th>
                  <th className="px-6 py-5 font-black">Depot</th>
                  <th className="px-6 py-5 font-black text-right">Diária</th>
                  <th className="px-6 py-5 font-black text-right">Ações</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50 dark:divide-white/5">
                {MOCK_EQUIPMENTS.map((eq) => {
                  const statusInfo = getStatusInfo(eq.status);
                  return (
                    <tr key={eq.id} className="hover:bg-gray-50/50 dark:hover:bg-white/2 transition-colors group cursor-pointer" onClick={() => handleAction('view', eq)}>
                      <td className="px-6 py-4" onClick={(e) => e.stopPropagation()}><input type="checkbox" className="rounded border-gray-300 text-nexus focus:ring-nexus" /></td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-4">
                          <div className="w-10 h-10 rounded-xl bg-gray-100 dark:bg-[#0F0F0F] flex items-center justify-center shrink-0 border border-gray-100 dark:border-white/5">
                            <Cpu size={18} className="text-nexus opacity-40" />
                          </div>
                          <div>
                            <p className="text-sm font-black text-gray-dark dark:text-white group-hover:text-nexus transition-colors">{eq.name}</p>
                            <p className="text-[10px] font-black text-gray-light mt-0.5">#{eq.code}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className="text-[10px] font-black text-gray-medium dark:text-gray-light uppercase tracking-widest">{eq.category}</span>
                      </td>
                      <td className="px-6 py-4 text-center">
                        <span className={`inline-flex items-center px-2 py-0.5 rounded-lg text-[10px] font-black uppercase tracking-widest ${statusInfo?.bg}`}>
                          {eq.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-[11px] font-bold text-gray-medium dark:text-gray-light uppercase">{eq.depot}</td>
                      <td className="px-6 py-4 text-right font-black text-nexus text-sm">R$ {eq.dailyRate.toLocaleString()}</td>
                      <td className="px-6 py-4 text-right" onClick={(e) => e.stopPropagation()}>
                        <button className="p-2 text-gray-light hover:text-nexus transition-all"><MoreVertical size={18} /></button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* --- DRAWERS & MODALS --- */}

      {/* VIEW DETAILS DRAWER */}
      {activeAction === 'view' && selectedEquipment && (
        <>
          <div className="fixed inset-0 z-[100] bg-black/50 backdrop-blur-sm animate-in fade-in duration-300" onClick={() => handleAction(null)}></div>
          <div className="fixed inset-y-0 right-0 z-[110] w-full sm:w-[550px] bg-white dark:bg-background-cardDark shadow-2xl animate-in slide-in-from-right duration-500 transition-theme flex flex-col">
             <div className="p-8 border-b border-gray-100 dark:border-white/5 flex items-center justify-between bg-gray-50/30 dark:bg-white/2 shrink-0">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-[24px] bg-nexus text-white flex items-center justify-center font-black shadow-lg shadow-orange-500/20">
                    <Cpu size={32} />
                  </div>
                  <div>
                    <h2 className="text-2xl font-black text-gray-dark dark:text-white tracking-tight">{selectedEquipment.name}</h2>
                    <div className="flex items-center gap-3 mt-1.5">
                       <span className={`px-2 py-0.5 rounded-lg text-[9px] font-black uppercase tracking-widest ${getStatusInfo(selectedEquipment.status)?.bg}`}>
                        {selectedEquipment.status}
                      </span>
                      <span className="text-[10px] font-black text-gray-light uppercase tracking-widest">#{selectedEquipment.code}</span>
                    </div>
                  </div>
                </div>
                <button onClick={() => handleAction(null)} className="p-2 hover:bg-gray-100 dark:hover:bg-white/5 rounded-2xl text-gray-light transition-colors"><X size={28} /></button>
             </div>

             <div className="flex-1 overflow-y-auto p-8 space-y-8 scrollbar-hide">
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-5 rounded-[28px] bg-gray-50 dark:bg-white/2 border border-gray-100 dark:border-white/5">
                    <p className="text-[10px] font-black text-gray-light uppercase tracking-widest mb-1">Diária Base</p>
                    <p className="text-xl font-black text-nexus">R$ {selectedEquipment.dailyRate.toLocaleString()}</p>
                  </div>
                  <div className="p-5 rounded-[28px] bg-gray-50 dark:bg-white/2 border border-gray-100 dark:border-white/5">
                    <p className="text-[10px] font-black text-gray-light uppercase tracking-widest mb-1">Depot Atual</p>
                    <p className="text-xl font-black text-gray-dark dark:text-white uppercase">{selectedEquipment.depot}</p>
                  </div>
                </div>

                <section className="space-y-4">
                  <h3 className="text-xs font-black uppercase tracking-[0.2em] text-nexus border-b border-gray-100 dark:border-white/5 pb-2">Especificações Técnicas</h3>
                  <div className="grid gap-3">
                    <div className="flex justify-between items-center py-2">
                      <span className="text-xs font-bold text-gray-medium dark:text-gray-light uppercase">Categoria</span>
                      <span className="text-xs font-black text-gray-dark dark:text-white">{selectedEquipment.category}</span>
                    </div>
                    <div className="flex justify-between items-center py-2">
                      <span className="text-xs font-bold text-gray-medium dark:text-gray-light uppercase">Número de Série</span>
                      <span className="text-xs font-black font-mono text-gray-dark dark:text-white">{selectedEquipment.serialNumber || 'N/A'}</span>
                    </div>
                    <div className="flex justify-between items-center py-2">
                      <span className="text-xs font-bold text-gray-medium dark:text-gray-light uppercase">Uso Acumulado</span>
                      <span className="text-xs font-black text-gray-dark dark:text-white">{selectedEquipment.usage.current.toLocaleString()} {selectedEquipment.usage.unit}</span>
                    </div>
                  </div>
                </section>

                <section className="space-y-4">
                  <h3 className="text-xs font-black uppercase tracking-[0.2em] text-nexus border-b border-gray-100 dark:border-white/5 pb-2">Desempenho Comercial</h3>
                  <div className="grid grid-cols-2 gap-4">
                     <div className="p-5 rounded-[28px] bg-emerald-50 dark:bg-emerald-500/5 border border-emerald-100 dark:border-emerald-500/10">
                        <p className="text-[9px] font-black text-emerald-600 dark:text-emerald-400 uppercase tracking-widest">Ocupação (30d)</p>
                        <p className="text-3xl font-black text-emerald-600 mt-1">82%</p>
                     </div>
                     <div className="p-5 rounded-[28px] bg-blue-50 dark:bg-blue-500/5 border border-blue-100 dark:border-blue-500/10">
                        <p className="text-[9px] font-black text-blue-600 dark:text-blue-400 uppercase tracking-widest">Receita Gerada</p>
                        <p className="text-xl font-black text-blue-600 mt-2 tracking-tighter">R$ 14.2k</p>
                     </div>
                  </div>
                </section>
             </div>

             <div className="p-8 border-t border-gray-100 dark:border-white/5 bg-gray-50/30 dark:bg-white/2 flex gap-4 shrink-0">
                <button onClick={() => handleAction('edit', selectedEquipment)} className="flex-1 py-4 bg-white dark:bg-background-cardDark border border-gray-200 dark:border-white/10 rounded-2xl font-black text-xs uppercase tracking-widest text-gray-dark dark:text-white hover:bg-gray-100 transition-all flex items-center justify-center gap-2 shadow-sm"><Edit3 size={16} /> Editar</button>
                <button onClick={() => { handleAction(null); onNewRental(); }} className="flex-[2] py-4 bg-nexus text-white rounded-2xl font-black text-xs uppercase tracking-widest shadow-lg shadow-orange-500/20 active:scale-95 flex items-center justify-center gap-2">Agendar Locação <ChevronRight size={18} /></button>
             </div>
          </div>
        </>
      )}

      {/* EDIT / CREATE MODAL */}
      {(activeAction === 'edit' || activeAction === 'create') && (
        <div className="fixed inset-0 z-[150] flex items-center justify-center p-4 animate-in fade-in duration-300">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-md" onClick={() => handleAction(null)}></div>
          <div className="bg-white dark:bg-background-cardDark w-full max-w-2xl rounded-[40px] shadow-2xl overflow-hidden relative z-10 flex flex-col max-h-[90vh] transition-theme">
            <div className="p-8 border-b border-gray-100 dark:border-white/5 flex items-center justify-between shrink-0">
              <div>
                <h2 className="text-2xl font-black text-gray-dark dark:text-white tracking-tight">{activeAction === 'create' ? 'Novo Equipamento' : 'Editar Equipamento'}</h2>
                <p className="text-sm text-gray-medium dark:text-gray-light mt-1">Dados técnicos e operacionais do ativo</p>
              </div>
              <button onClick={() => handleAction(null)} className="p-2 hover:bg-gray-100 dark:hover:bg-white/5 rounded-2xl text-gray-light transition-colors"><X size={24} /></button>
            </div>
            
            <div className="flex-1 overflow-y-auto p-8 space-y-6 scrollbar-hide">
               <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-black text-gray-light uppercase tracking-widest ml-2">Nome Comercial *</label>
                    <input type="text" defaultValue={selectedEquipment?.name} className="w-full px-5 py-3.5 bg-gray-50 dark:bg-white/2 border-none rounded-2xl text-sm font-bold focus:ring-2 focus:ring-nexus/20 outline-none" placeholder="Ex: Lavieen #04" />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-black text-gray-light uppercase tracking-widest ml-2">Código Interno</label>
                    <input type="text" defaultValue={selectedEquipment?.code} className="w-full px-5 py-3.5 bg-gray-50 dark:bg-white/2 border-none rounded-2xl text-sm font-bold focus:ring-2 focus:ring-nexus/20 outline-none" placeholder="Ex: LV-004" />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-black text-gray-light uppercase tracking-widest ml-2">Categoria</label>
                    <select defaultValue={selectedEquipment?.category} className="w-full px-4 py-3.5 bg-gray-50 dark:bg-white/2 border-none rounded-2xl text-sm font-bold outline-none cursor-pointer">
                      <option>Depilação a Laser</option>
                      <option>Criolipólise</option>
                      <option>Ultrassom Microfocado</option>
                      <option>Radiofrequência</option>
                    </select>
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-black text-gray-light uppercase tracking-widest ml-2">Número de Série</label>
                    <input type="text" defaultValue={selectedEquipment?.serialNumber} className="w-full px-5 py-3.5 bg-gray-50 dark:bg-white/2 border-none rounded-2xl text-sm font-bold focus:ring-2 focus:ring-nexus/20 outline-none" />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-black text-gray-light uppercase tracking-widest ml-2">Diária (R$) *</label>
                    <div className="relative">
                      <DollarSign className="absolute left-4 top-1/2 -translate-y-1/2 text-nexus" size={16} />
                      <input type="number" defaultValue={selectedEquipment?.dailyRate} className="w-full pl-10 pr-4 py-3.5 bg-gray-50 dark:bg-white/2 border-none rounded-2xl text-sm font-black focus:ring-2 focus:ring-nexus/20 outline-none" />
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-black text-gray-light uppercase tracking-widest ml-2">Depot Alocado</label>
                    <select defaultValue={selectedEquipment?.depot} className="w-full px-4 py-3.5 bg-gray-50 dark:bg-white/2 border-none rounded-2xl text-sm font-bold outline-none cursor-pointer">
                      <option>Matriz</option>
                      <option>Sul</option>
                      <option>Leste</option>
                      <option>Norte</option>
                    </select>
                  </div>
               </div>

               <div className="p-6 bg-gray-50 dark:bg-white/2 rounded-[32px] border border-gray-100 dark:border-white/5 space-y-4">
                  <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-nexus">Controle de Vida Útil</h4>
                  <div className="grid grid-cols-2 gap-4">
                     <div className="space-y-1.5">
                        <label className="text-[9px] font-black text-gray-light uppercase tracking-widest ml-1">Limite p/ Manutenção</label>
                        <input type="number" defaultValue={selectedEquipment?.usage.limit} className="w-full px-4 py-2.5 bg-white dark:bg-background-cardDark border border-gray-100 dark:border-white/5 rounded-xl text-xs font-bold" />
                     </div>
                     <div className="space-y-1.5">
                        <label className="text-[9px] font-black text-gray-light uppercase tracking-widest ml-1">Unidade</label>
                        <select defaultValue={selectedEquipment?.usage.unit} className="w-full px-4 py-2.5 bg-white dark:bg-background-cardDark border border-gray-100 dark:border-white/5 rounded-xl text-xs font-bold">
                          <option value="disparos">Disparos</option>
                          <option value="horas">Horas</option>
                        </select>
                     </div>
                  </div>
               </div>
            </div>

            <div className="p-8 border-t border-gray-100 dark:border-white/5 bg-gray-50/50 dark:bg-white/2 flex items-center justify-between shrink-0">
               {activeAction === 'edit' ? (
                 <button onClick={() => { if(confirm('Excluir equipamento permanentemente?')) handleAction(null); }} className="flex items-center gap-2 text-rose-500 font-black text-[10px] uppercase tracking-widest hover:bg-rose-50 dark:hover:bg-rose-500/10 px-4 py-2 rounded-xl transition-all"><Trash2 size={16} /> Excluir Ativo</button>
               ) : <div></div>}
               <div className="flex gap-4">
                  <button onClick={() => handleAction(null)} className="px-6 py-3.5 rounded-2xl text-xs font-black uppercase tracking-widest text-gray-medium dark:text-gray-light hover:bg-gray-100 transition-all">Cancelar</button>
                  <button onClick={() => { alert('Ativo salvo!'); handleAction(null); }} className="px-10 py-3.5 bg-nexus text-white rounded-2xl font-black text-xs uppercase tracking-widest shadow-lg shadow-orange-500/20 active:scale-95 flex items-center gap-2"><Save size={18} /> Salvar</button>
               </div>
            </div>
          </div>
        </div>
      )}

      {/* HISTORY DRAWER */}
      {activeAction === 'history' && selectedEquipment && (
        <>
          <div className="fixed inset-0 z-[100] bg-black/50 backdrop-blur-sm animate-in fade-in duration-300" onClick={() => handleAction(null)}></div>
          <div className="fixed inset-y-0 right-0 z-[110] w-full sm:w-[500px] bg-white dark:bg-background-cardDark shadow-2xl animate-in slide-in-from-right duration-500 flex flex-col transition-theme">
             <div className="p-8 border-b border-gray-100 dark:border-white/5 flex items-center justify-between shrink-0">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-gray-50 dark:bg-white/2 flex items-center justify-center text-nexus border border-gray-100 dark:border-white/5">
                    <History size={28} />
                  </div>
                  <div>
                    <h2 className="text-xl font-black text-gray-dark dark:text-white tracking-tight">Histórico</h2>
                    <p className="text-[10px] font-black text-gray-light uppercase tracking-widest mt-1 truncate max-w-[250px]">{selectedEquipment.name}</p>
                  </div>
                </div>
                <button onClick={() => handleAction(null)} className="p-2 hover:bg-gray-50 rounded-2xl text-gray-light transition-colors"><X size={24} /></button>
             </div>
             
             <div className="flex-1 overflow-y-auto p-8 space-y-6 scrollbar-hide">
                {[1, 2, 3, 4, 5].map(i => (
                  <div key={i} className="relative pl-8 group">
                    <div className="absolute left-0 w-6 h-6 rounded-full bg-white dark:bg-background-cardDark border-2 border-gray-100 dark:border-white/10 z-10 flex items-center justify-center">
                      <div className="w-1.5 h-1.5 rounded-full bg-nexus group-hover:scale-150 transition-transform" />
                    </div>
                    {i !== 5 && <div className="absolute left-[11px] top-6 bottom-[-24px] w-0.5 bg-gray-100 dark:bg-white/5" />}
                    
                    <div className="p-5 bg-gray-50 dark:bg-white/2 rounded-3xl border border-gray-100 dark:border-white/5 hover:border-nexus/30 transition-all cursor-default group-hover:shadow-lg group-hover:shadow-orange-500/5">
                       <div className="flex justify-between items-start mb-2">
                          <p className="text-xs font-black text-gray-dark dark:text-white uppercase">Locação #{8820 + i}</p>
                          <span className="text-[9px] font-black text-gray-light">12 Jan - 14 Jan</span>
                       </div>
                       <div className="flex items-center gap-2 mb-3">
                          <div className="w-6 h-6 rounded-lg bg-white dark:bg-background-cardDark flex items-center justify-center text-nexus shadow-sm"><CheckCircle2 size={14} /></div>
                          <p className="text-[11px] font-bold text-gray-medium dark:text-gray-light">Cliente: Clínica Bella Pele</p>
                       </div>
                       <div className="flex justify-between items-center text-[10px] font-black text-gray-light uppercase tracking-widest">
                          <span>Uso Registrado</span>
                          <span className="text-nexus font-black">+5.200 disparos</span>
                       </div>
                    </div>
                  </div>
                ))}
             </div>
             <div className="p-8 border-t border-gray-100 dark:border-white/5 bg-gray-50/50 dark:bg-white/2 shrink-0">
                <button className="w-full py-4 bg-white dark:bg-background-cardDark border border-gray-200 dark:border-white/10 rounded-2xl text-[10px] font-black uppercase tracking-widest text-gray-dark dark:text-white hover:bg-gray-100 transition-all shadow-sm">Baixar Relatório Completo</button>
             </div>
          </div>
        </>
      )}

      {/* MAINTENANCE MODAL */}
      {activeAction === 'maintenance' && selectedEquipment && (
        <div className="fixed inset-0 z-[150] flex items-center justify-center p-4 animate-in fade-in duration-300">
           <div className="absolute inset-0 bg-black/60 backdrop-blur-md" onClick={() => handleAction(null)}></div>
           <div className="bg-white dark:bg-background-cardDark w-full max-w-xl rounded-[40px] shadow-2xl overflow-hidden relative z-10 flex flex-col transition-theme">
              <div className="p-8 border-b border-gray-100 dark:border-white/5 flex items-center justify-between bg-rose-500/5 shrink-0">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-rose-500 text-white flex items-center justify-center font-black shadow-lg shadow-rose-500/20">
                    <Wrench size={28} />
                  </div>
                  <div>
                    <h2 className="text-2xl font-black text-gray-dark dark:text-white tracking-tight">Manutenção</h2>
                    <p className="text-sm text-gray-medium dark:text-gray-light mt-1 italic">Registro de intervenção técnica</p>
                  </div>
                </div>
                <button onClick={() => handleAction(null)} className="p-2 hover:bg-gray-100 dark:hover:bg-white/5 rounded-2xl text-gray-light transition-colors"><X size={24} /></button>
              </div>

              <div className="p-8 space-y-6 flex-1 overflow-y-auto scrollbar-hide">
                 <div className="p-6 bg-gray-50 dark:bg-white/2 rounded-[32px] border border-gray-100 dark:border-white/5 space-y-4">
                    <div className="flex items-center gap-3">
                       <AlertCircle size={18} className="text-rose-500" />
                       <p className="text-[10px] font-black text-gray-dark dark:text-white uppercase tracking-widest">Tipo de Solicitação</p>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                       <button className="py-3.5 px-4 rounded-2xl bg-white dark:bg-background-cardDark border-2 border-rose-500 text-rose-500 font-black text-[10px] uppercase tracking-widest shadow-sm">Preventiva</button>
                       <button className="py-3.5 px-4 rounded-2xl bg-gray-100 dark:bg-white/5 border-2 border-transparent text-gray-light font-black text-[10px] uppercase tracking-widest">Corretiva</button>
                    </div>
                 </div>

                 <div className="space-y-1.5">
                    <label className="text-[10px] font-black text-gray-light uppercase tracking-widest ml-2">Serviço a realizar</label>
                    <textarea rows={3} className="w-full px-5 py-4 bg-gray-50 dark:bg-white/2 border-none rounded-[24px] text-sm font-bold focus:ring-2 focus:ring-rose-500/20 outline-none resize-none transition-theme" placeholder="Descreva os problemas ou as peças a serem trocadas..."></textarea>
                 </div>

                 <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                       <label className="text-[10px] font-black text-gray-light uppercase tracking-widest ml-2">Custo Estimado (R$)</label>
                       <input type="number" className="w-full px-4 py-3.5 bg-gray-50 dark:bg-white/2 border-none rounded-2xl text-sm font-black outline-none" placeholder="0,00" />
                    </div>
                    <div className="space-y-1.5">
                       <label className="text-[10px] font-black text-gray-light uppercase tracking-widest ml-2">Previsão Retorno</label>
                       <input type="date" className="w-full px-4 py-3.5 bg-gray-50 dark:bg-white/2 border-none rounded-2xl text-sm font-bold outline-none" />
                    </div>
                 </div>

                 <button className="w-full py-4 border-2 border-dashed border-gray-200 dark:border-white/10 rounded-2xl text-[10px] font-black text-gray-medium dark:text-gray-light hover:border-nexus transition-all flex items-center justify-center gap-2 uppercase tracking-widest">
                    <Camera size={18} /> Anexar Foto da Ocorrência
                 </button>
              </div>

              <div className="p-8 border-t border-gray-100 dark:border-white/5 bg-gray-50/50 dark:bg-white/2 flex gap-4 shrink-0">
                 <button onClick={() => handleAction(null)} className="flex-1 py-4 px-6 rounded-2xl text-xs font-black uppercase tracking-widest text-gray-medium dark:text-gray-light hover:bg-gray-100 transition-all">Cancelar</button>
                 <button onClick={() => { alert('OS Aberta!'); handleAction(null); }} className="flex-[2] py-4 px-6 bg-rose-500 text-white rounded-2xl font-black text-xs uppercase tracking-widest shadow-lg shadow-rose-500/20 active:scale-95">Abrir Ordem de Serviço</button>
              </div>
           </div>
        </div>
      )}
    </div>
  );
};

export default EquipamentosPage;
