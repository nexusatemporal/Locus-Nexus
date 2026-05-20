
import React, { useState } from 'react';
import { 
  BarChart3, 
  TrendingUp, 
  Users, 
  Truck, 
  Wrench, 
  DollarSign, 
  Calendar, 
  Download, 
  Mail, 
  Star, 
  ChevronRight, 
  Maximize2, 
  Share2, 
  Filter, 
  X,
  Clock,
  ArrowUpRight,
  ArrowDownRight,
  PieChart,
  FileText,
  PlayCircle,
  MapPin,
  CheckCircle2
} from 'lucide-react';

type ReportCategory = 'OPERACIONAIS' | 'FINANCEIROS' | 'CLIENTES' | 'LOGÍSTICA' | 'MANUTENÇÃO';

interface ReportDefinition {
  id: string;
  title: string;
  category: ReportCategory;
  icon: React.ReactNode;
}

const REPORTS: ReportDefinition[] = [
  { id: 'occ-rate', title: 'Taxa de Ocupação', category: 'OPERACIONAIS', icon: <BarChart3 size={18} /> },
  { id: 'rentals-period', title: 'Locações por Período', category: 'OPERACIONAIS', icon: <Calendar size={18} /> },
  { id: 'rev-period', title: 'Receita por Período', category: 'FINANCEIROS', icon: <TrendingUp size={18} /> },
  { id: 'top-clients', title: 'Top Clientes', category: 'CLIENTES', icon: <Users size={18} /> },
  { id: 'dre', title: 'DRE Simplificado', category: 'FINANCEIROS', icon: <FileText size={18} /> },
  { id: 'deliv-driver', title: 'Entregas por Motorista', category: 'LOGÍSTICA', icon: <Truck size={18} /> },
  { id: 'maint-cost', title: 'Custo de Manutenção', category: 'MANUTENÇÃO', icon: <Wrench size={18} /> },
];

const RelatoriosPage: React.FC = () => {
  const [activeReportId, setActiveReportId] = useState<string>('occ-rate');
  const [period, setPeriod] = useState<string>('30 dias');
  const [isScheduleModalOpen, setIsScheduleModalOpen] = useState(false);
  const [favorites, setFavorites] = useState<string[]>(['occ-rate', 'rev-period']);
  const [selectedDetail, setSelectedDetail] = useState<{ type: 'equipment' | 'revenue', name: string, data: any } | null>(null);

  const toggleFavorite = (id: string) => {
    setFavorites(prev => 
      prev.includes(id) ? prev.filter(f => f !== id) : [...prev, id]
    );
  };

  const activeReport = REPORTS.find(r => r.id === activeReportId) || REPORTS[0];

  const renderActiveReport = () => {
    switch (activeReportId) {
      case 'occ-rate':
        return <OccupationRateReport onOpenDetail={(name) => setSelectedDetail({ type: 'equipment', name, data: null })} />;
      case 'rev-period':
        return <RevenueReport onOpenDetail={(name) => setSelectedDetail({ type: 'revenue', name, data: null })} />;
      case 'top-clients':
        return <TopClientsReport />;
      case 'dre':
        return <DREReport />;
      default:
        return (
          <div className="h-full flex flex-col items-center justify-center p-12 text-center border-2 border-dashed border-gray-100 dark:border-white/5 rounded-[40px]">
            <div className="w-20 h-20 bg-nexus/5 text-nexus rounded-3xl flex items-center justify-center mb-6">
              <BarChart3 size={40} />
            </div>
            <h3 className="text-xl font-black text-gray-dark dark:text-white">Relatório em Construção</h3>
            <p className="text-sm text-gray-medium dark:text-gray-light mt-2 max-w-xs mx-auto">Esta visualização está sendo processada pela nossa engine de analytics e estará disponível em breve.</p>
          </div>
        );
    }
  };

  return (
    <div className="p-4 md:p-8 space-y-8 animate-in fade-in duration-500 min-h-screen flex flex-col">
      {/* Header Area */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-black text-gray-dark dark:text-white tracking-tight">Relatórios</h1>
          <div className="flex items-center gap-3 mt-2">
            <div className="flex bg-white dark:bg-background-cardDark border border-gray-100 dark:border-white/5 rounded-xl p-1 shadow-sm">
              {['7 dias', '30 dias', '90 dias', 'Este ano'].map(p => (
                <button 
                  key={p} 
                  onClick={() => setPeriod(p)}
                  className={`px-4 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-wider transition-all ${period === p ? 'bg-nexus text-white shadow-md' : 'text-gray-medium dark:text-gray-light hover:bg-gray-50 dark:hover:bg-white/5'}`}
                >
                  {p}
                </button>
              ))}
            </div>
            <button className="p-2.5 rounded-xl bg-white dark:bg-background-cardDark border border-gray-100 dark:border-white/5 text-gray-medium dark:text-gray-light hover:text-nexus transition-colors shadow-sm">
              <Filter size={18} />
            </button>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button 
            onClick={() => setIsScheduleModalOpen(true)}
            className="flex items-center justify-center gap-2 bg-white dark:bg-background-cardDark border border-gray-100 dark:border-white/5 text-gray-dark dark:text-white px-6 py-3 rounded-2xl font-black text-sm transition-all hover:border-nexus shadow-sm"
          >
            <Mail size={18} className="text-nexus" />
            Agendar Envio
          </button>
          <button className="flex items-center justify-center gap-2 bg-nexus hover:bg-nexus-hover text-white px-6 py-3 rounded-2xl font-black text-sm transition-all shadow-lg shadow-orange-500/20 active:scale-95 whitespace-nowrap">
            <Download size={18} />
            Exportar Tudo (PDF)
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 flex-1">
        {/* Sidebar Navigation */}
        <div className="lg:col-span-3 space-y-6">
          <div className="bg-white dark:bg-background-cardDark rounded-[32px] border border-gray-100 dark:border-white/5 shadow-sm p-6 space-y-8 sticky top-8">
            
            {/* Favorites Section */}
            {favorites.length > 0 && (
              <div className="space-y-3">
                <div className="flex items-center gap-2 px-2">
                  <Star size={12} className="text-amber-400 fill-current" />
                  <h3 className="text-[10px] font-black text-gray-light uppercase tracking-[0.2em]">Favoritos</h3>
                </div>
                <div className="space-y-1">
                  {REPORTS.filter(r => favorites.includes(r.id)).map(report => (
                    <ReportNavItem 
                      key={report.id} 
                      report={report} 
                      active={activeReportId === report.id} 
                      onClick={setActiveReportId} 
                      onToggleFavorite={toggleFavorite}
                      isFavorite={true}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Categories */}
            {(['OPERACIONAIS', 'FINANCEIROS', 'CLIENTES', 'LOGÍSTICA', 'MANUTENÇÃO'] as ReportCategory[]).map(cat => {
              const catReports = REPORTS.filter(r => r.category === cat && !favorites.includes(r.id));
              if (catReports.length === 0) return null;
              return (
                <div key={cat} className="space-y-3">
                  <h3 className="text-[10px] font-black text-gray-light uppercase tracking-[0.2em] px-2">{cat}</h3>
                  <div className="space-y-1">
                    {catReports.map(report => (
                      <ReportNavItem 
                        key={report.id} 
                        report={report} 
                        active={activeReportId === report.id} 
                        onClick={setActiveReportId} 
                        onToggleFavorite={toggleFavorite}
                        isFavorite={false}
                      />
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Content View */}
        <div className="lg:col-span-9 flex flex-col space-y-6">
          <div className="bg-white dark:bg-background-cardDark rounded-[40px] border border-gray-100 dark:border-white/5 shadow-xl transition-theme overflow-hidden flex flex-col flex-1">
            <div className="p-8 border-b border-gray-100 dark:border-white/5 flex items-center justify-between bg-gray-50/30 dark:bg-white/2">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-nexus/10 text-nexus rounded-2xl">
                  {activeReport.icon}
                </div>
                <div>
                  <h2 className="text-2xl font-black text-gray-dark dark:text-white leading-tight tracking-tight">{activeReport.title}</h2>
                  <p className="text-xs text-gray-medium dark:text-gray-light font-bold">Base de dados atualizada há 5 minutos</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button className="p-3 bg-white dark:bg-[#0F0F0F] border border-gray-200 dark:border-white/5 rounded-2xl text-gray-light hover:text-nexus transition-all shadow-sm"><Share2 size={18} /></button>
                <button className="p-3 bg-white dark:bg-[#0F0F0F] border border-gray-200 dark:border-white/5 rounded-2xl text-gray-light hover:text-nexus transition-all shadow-sm"><Maximize2 size={18} /></button>
              </div>
            </div>

            <div className="p-8 flex-1 overflow-y-auto scrollbar-hide">
              {renderActiveReport()}
            </div>
          </div>
        </div>
      </div>

      {/* DRILL DOWN MODAL */}
      {selectedDetail && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 animate-in fade-in duration-300">
           <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setSelectedDetail(null)}></div>
           <div className="bg-white dark:bg-background-cardDark w-full max-w-2xl rounded-[40px] shadow-2xl overflow-hidden relative z-10 flex flex-col max-h-[85vh]">
              <div className="p-8 border-b border-gray-100 dark:border-white/5 flex items-center justify-between bg-gray-50/30 dark:bg-white/2">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-nexus text-white rounded-2xl shadow-lg shadow-orange-500/20">
                    {selectedDetail.type === 'equipment' ? <BarChart3 size={24} /> : <TrendingUp size={24} />}
                  </div>
                  <div>
                    <h2 className="text-xl font-black text-gray-dark dark:text-white tracking-tight leading-none">{selectedDetail.name}</h2>
                    <p className="text-xs text-gray-light font-bold mt-2 uppercase tracking-widest">Detalhamento Analítico</p>
                  </div>
                </div>
                <button onClick={() => setSelectedDetail(null)} className="p-2 hover:bg-gray-100 dark:hover:bg-white/5 rounded-2xl text-gray-light transition-colors"><X size={24} /></button>
              </div>
              
              <div className="flex-1 overflow-y-auto p-8 space-y-8 scrollbar-hide">
                 <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {[
                      { label: 'Conversão', val: '88%' },
                      { label: 'Ticket Médio', val: 'R$ 2.4k' },
                      { label: 'Frequência', val: 'Alta' },
                      { label: 'Ocorrências', val: 'Zero' },
                    ].map((stat, idx) => (
                      <div key={idx} className="p-4 rounded-2xl bg-gray-50 dark:bg-[#0F0F0F] border border-gray-100 dark:border-white/5">
                        <p className="text-[9px] font-black text-gray-light uppercase tracking-widest mb-1">{stat.label}</p>
                        <p className="text-sm font-black text-gray-dark dark:text-white">{stat.val}</p>
                      </div>
                    ))}
                 </div>

                 <div className="space-y-4">
                    <h3 className="text-xs font-black uppercase tracking-[0.2em] text-nexus">Atividades Recentes</h3>
                    <div className="space-y-3">
                       {[
                         { client: 'Clínica Bella', date: 'Hoje, 09:30', val: 'R$ 1.200', status: 'Concluído' },
                         { client: 'Dra. Heloísa', date: '24 Jan 2026', val: 'R$ 1.200', status: 'Concluído' },
                         { client: 'Skin Care Center', date: '22 Jan 2026', val: 'R$ 1.200', status: 'Concluído' },
                         { client: 'Estética Zen', date: '20 Jan 2026', val: 'R$ 1.200', status: 'Concluído' },
                       ].map((item, i) => (
                         <div key={i} className="flex items-center justify-between p-4 bg-white dark:bg-white/2 border border-gray-100 dark:border-white/5 rounded-2xl hover:border-nexus/20 transition-all cursor-default">
                           <div className="flex items-center gap-3">
                              <div className="w-8 h-8 rounded-lg bg-gray-50 dark:bg-[#0F0F0F] flex items-center justify-center text-nexus">
                                <PlayCircle size={16} />
                              </div>
                              <div>
                                <p className="text-xs font-black text-gray-dark dark:text-white">{item.client}</p>
                                <p className="text-[10px] text-gray-light font-bold uppercase">{item.date}</p>
                              </div>
                           </div>
                           <div className="text-right">
                              <p className="text-xs font-black text-gray-dark dark:text-white">{item.val}</p>
                              <p className="text-[9px] text-emerald-500 font-black uppercase">{item.status}</p>
                           </div>
                         </div>
                       ))}
                    </div>
                 </div>
              </div>

              <div className="p-8 border-t border-gray-100 dark:border-white/5 bg-gray-50/50 dark:bg-white/2 flex gap-4">
                <button className="flex-1 py-4 px-6 rounded-2xl text-sm font-black text-gray-medium dark:text-gray-light border border-gray-200 dark:border-white/10 hover:bg-white dark:hover:bg-white/5 transition-all">Ver Histórico Completo</button>
                <button className="flex-1 py-4 px-6 bg-nexus text-white rounded-2xl font-black text-sm shadow-lg shadow-orange-500/20 active:scale-95">Gerar Relatório PDF</button>
              </div>
           </div>
        </div>
      )}

      {/* SCHEDULE MODAL */}
      {isScheduleModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 animate-in fade-in duration-300">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setIsScheduleModalOpen(false)}></div>
          <div className="bg-white dark:bg-background-cardDark w-full max-w-xl rounded-[40px] shadow-2xl overflow-hidden relative z-10 flex flex-col">
            <div className="p-8 border-b border-gray-100 dark:border-white/5 flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-black text-gray-dark dark:text-white tracking-tight">Agendar Relatório</h2>
                <p className="text-sm text-gray-medium dark:text-gray-light mt-1">Configure o envio automático por e-mail</p>
              </div>
              <button onClick={() => setIsScheduleModalOpen(false)} className="p-2 hover:bg-gray-50 dark:hover:bg-white/5 rounded-2xl text-gray-light transition-colors"><X size={24} /></button>
            </div>
            <div className="p-8 space-y-6">
              <div className="space-y-2">
                <label className="text-xs font-black uppercase tracking-widest text-gray-light">Destinatários (separados por vírgula)</label>
                <input type="text" placeholder="diretoria@nexus.com, admin@nexus.com" className="w-full bg-gray-50 dark:bg-[#0F0F0F] border-none rounded-2xl px-5 py-4 text-sm font-medium outline-none focus:ring-2 focus:ring-nexus/20" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-xs font-black uppercase tracking-widest text-gray-light">Frequência</label>
                  <select className="w-full bg-gray-50 dark:bg-[#0F0F0F] border-none rounded-2xl px-5 py-4 text-sm font-bold outline-none text-gray-medium dark:text-gray-light">
                    <option>Diário</option>
                    <option>Semanal (Segundas)</option>
                    <option>Mensal (Dia 01)</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-black uppercase tracking-widest text-gray-light">Formato</label>
                  <select className="w-full bg-gray-50 dark:bg-[#0F0F0F] border-none rounded-2xl px-5 py-4 text-sm font-bold outline-none text-gray-medium dark:text-gray-light">
                    <option>PDF (Completo)</option>
                    <option>Excel (.xlsx)</option>
                    <option>CSV</option>
                  </select>
                </div>
              </div>
              <div className="flex items-center gap-3 p-5 bg-nexus/5 rounded-3xl border border-nexus/10">
                <div className="w-10 h-10 bg-nexus text-white rounded-2xl flex items-center justify-center shrink-0 shadow-lg shadow-orange-500/10">
                  <Clock size={20} />
                </div>
                <p className="text-xs font-bold text-gray-dark dark:text-white leading-relaxed">
                  Este agendamento enviará o relatório <span className="text-nexus">"{activeReport.title}"</span> toda segunda-feira às 08:00 AM.
                </p>
              </div>
            </div>
            <div className="p-8 border-t border-gray-100 dark:border-white/5 bg-gray-50/50 dark:bg-white/2 flex gap-4">
              <button onClick={() => setIsScheduleModalOpen(false)} className="flex-1 py-4 rounded-2xl text-sm font-black text-gray-medium dark:text-gray-light hover:bg-gray-100 dark:hover:bg-white/5 transition-all">Cancelar</button>
              <button onClick={() => { alert('Envio agendado com sucesso!'); setIsScheduleModalOpen(false); }} className="flex-[2] py-4 bg-nexus hover:bg-nexus-hover text-white rounded-2xl font-black text-sm transition-all shadow-lg shadow-orange-500/20 active:scale-95">Salvar Agendamento</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

/* --- SUB-COMPONENTS --- */

const ReportNavItem: React.FC<{ 
  report: ReportDefinition; 
  active: boolean; 
  onClick: (id: string) => void; 
  onToggleFavorite: (id: string) => void; 
  isFavorite: boolean 
}> = ({ report, active, onClick, onToggleFavorite, isFavorite }) => (
  <div 
    onClick={() => onClick(report.id)}
    className={`group w-full flex items-center justify-between p-3 rounded-2xl cursor-pointer transition-all ${active ? 'bg-nexus text-white shadow-lg shadow-orange-500/20' : 'hover:bg-gray-50 dark:hover:bg-white/5 text-gray-medium dark:text-gray-light'}`}
  >
    <div className="flex items-center gap-3">
      <div className={`shrink-0 transition-colors ${active ? 'text-white' : 'group-hover:text-nexus'}`}>{report.icon}</div>
      <span className="text-xs font-bold truncate">{report.title}</span>
    </div>
    <button 
      onClick={(e) => { e.stopPropagation(); onToggleFavorite(report.id); }}
      className={`p-1.5 rounded-lg transition-colors ${active ? 'hover:bg-white/20' : 'hover:bg-gray-100 dark:hover:bg-white/10'}`}
      title={isFavorite ? "Remover dos favoritos" : "Adicionar aos favoritos"}
    >
      <Star 
        size={14} 
        className={`${isFavorite ? 'fill-current text-amber-400' : 'text-gray-light group-hover:text-amber-400'} transition-colors`} 
      />
    </button>
  </div>
);

const OccupationRateReport: React.FC<{ onOpenDetail: (name: string) => void }> = ({ onOpenDetail }) => (
  <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-500">
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div className="p-6 rounded-[32px] bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-100 dark:border-emerald-500/10">
        <p className="text-[10px] font-black text-emerald-600 dark:text-emerald-400 uppercase tracking-widest">Ocupação Média</p>
        <h3 className="text-3xl font-black text-emerald-700 dark:text-emerald-300 mt-1">78.5%</h3>
        <p className="text-[10px] text-emerald-600 dark:text-emerald-400 font-bold mt-2 flex items-center gap-1"><ArrowUpRight size={14} /> +4.2% vs mês anterior</p>
      </div>
      <div className="p-6 rounded-[32px] bg-white dark:bg-white/2 border border-gray-100 dark:border-white/5">
        <p className="text-[10px] font-black text-gray-light uppercase tracking-widest">Duração Média</p>
        <h3 className="text-3xl font-black text-gray-dark dark:text-white mt-1">1.8 Dias</h3>
      </div>
      <div className="p-6 rounded-[32px] bg-white dark:bg-white/2 border border-gray-100 dark:border-white/5">
        <p className="text-[10px] font-black text-gray-light uppercase tracking-widest">Aproveitamento</p>
        <h3 className="text-3xl font-black text-gray-dark dark:text-white mt-1">28/30 Dias</h3>
      </div>
    </div>

    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-xs font-black uppercase tracking-widest text-nexus">Ranking de Ocupação por Máquina</h3>
        <button className="text-[10px] font-black text-gray-light uppercase tracking-widest hover:text-nexus transition-colors">Filtrar por Categoria</button>
      </div>
      <div className="space-y-6">
        {[
          { name: 'Ultraformer III #01', perc: 92, color: 'bg-emerald-500' },
          { name: 'Soprano Titanium #04', perc: 88, color: 'bg-emerald-500' },
          { name: 'Lavieen #02', perc: 75, color: 'bg-emerald-500' },
          { name: 'CoolSculpting #01', perc: 58, color: 'bg-amber-500' },
          { name: 'Criofrequência #03', perc: 42, color: 'bg-amber-500' },
          { name: 'Laser Soprano #08', perc: 25, color: 'bg-rose-500' },
        ].map((item, i) => (
          <div key={i} className="space-y-2 group cursor-pointer" onClick={() => onOpenDetail(item.name)}>
            <div className="flex justify-between items-end px-1">
              <span className="text-xs font-black text-gray-dark dark:text-white group-hover:text-nexus transition-colors">{item.name}</span>
              <span className="text-xs font-black text-gray-medium dark:text-gray-light">{item.perc}%</span>
            </div>
            <div className="w-full h-3 bg-gray-100 dark:bg-white/5 rounded-full overflow-hidden shadow-inner">
              <div className={`h-full rounded-full transition-all duration-1000 group-hover:brightness-110 ${item.color}`} style={{ width: `${item.perc}%` }}></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>
);

const RevenueReport: React.FC<{ onOpenDetail: (name: string) => void }> = ({ onOpenDetail }) => (
  <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-500">
    <div className="flex items-center justify-between">
      <div className="space-y-1">
        <h3 className="text-3xl font-black text-gray-dark dark:text-white tracking-tighter">R$ 142.500,00</h3>
        <p className="text-xs text-gray-medium dark:text-gray-light font-bold flex items-center gap-1 uppercase tracking-widest">
          <span className="text-emerald-500">+18%</span> Crescimento no Período
        </p>
      </div>
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-nexus"></div>
          <span className="text-[10px] font-black text-gray-light uppercase">Atual</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-gray-200 dark:bg-white/10 border border-dashed border-gray-400"></div>
          <span className="text-[10px] font-black text-gray-light uppercase">Anterior</span>
        </div>
      </div>
    </div>

    <div className="h-64 w-full relative group">
      <svg viewBox="0 0 1000 200" className="w-full h-full preserve-3d overflow-visible">
        {[0, 1, 2, 3, 4].map(i => (
          <line key={i} x1="0" y1={i * 50} x2="1000" y2={i * 50} stroke="currentColor" strokeWidth="1" className="text-gray-100 dark:text-white/5" />
        ))}
        <path d="M 0 150 Q 150 160 300 130 T 600 140 T 1000 100" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="8 4" className="text-gray-300 dark:text-white/20" />
        <path d="M 0 160 Q 150 140 300 80 T 600 60 T 1000 20" fill="none" stroke="#FF7300" strokeWidth="5" strokeLinecap="round" className="drop-shadow-lg" />
        <path d="M 0 160 Q 150 140 300 80 T 600 60 T 1000 20 V 200 H 0 Z" fill="url(#revGrad)" className="opacity-10" />
        <defs>
          <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FF7300" />
            <stop offset="100%" stopColor="transparent" />
          </linearGradient>
        </defs>
        
        {/* Interactive Points on Graph */}
        {[300, 600, 1000].map((x, i) => (
           <circle 
            key={i} 
            cx={x} 
            cy={i === 0 ? 80 : i === 1 ? 60 : 20} 
            r="8" 
            className="fill-nexus stroke-white dark:stroke-background-cardDark stroke-[4px] cursor-pointer hover:r-[12] transition-all opacity-0 group-hover:opacity-100" 
            onClick={() => onOpenDetail(`Semana ${i+2}`)}
           />
        ))}
      </svg>
      <div className="flex justify-between mt-4 px-2">
        {['S1', 'S2', 'S3', 'S4'].map((s, i) => <span key={s} className="text-[10px] font-black text-gray-light uppercase cursor-pointer hover:text-nexus" onClick={() => onOpenDetail(`Resumo Semana ${i+1}`)}>{s}</span>)}
      </div>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6">
      {[
        { label: 'Locações', value: 'R$ 110.000', perc: 77, color: 'bg-nexus' },
        { label: 'Consumíveis', value: 'R$ 22.500', perc: 16, color: 'bg-blue-500' },
        { label: 'Logística', value: 'R$ 10.000', perc: 7, color: 'bg-emerald-500' },
      ].map((item, i) => (
        <div key={i} onClick={() => onOpenDetail(item.label)} className="p-5 rounded-3xl bg-gray-50 dark:bg-[#0F0F0F] border border-gray-100 dark:border-white/5 space-y-3 cursor-pointer hover:border-nexus transition-all shadow-sm active:scale-95 group">
          <div className="flex justify-between items-center">
            <span className="text-[10px] font-black text-gray-light uppercase tracking-widest group-hover:text-nexus transition-colors">{item.label}</span>
            <span className="text-[10px] font-black text-nexus">{item.perc}%</span>
          </div>
          <p className="text-xl font-black text-gray-dark dark:text-white leading-none">R$ {item.value}</p>
          <div className="w-full h-1.5 bg-gray-200 dark:bg-white/5 rounded-full overflow-hidden">
            <div className={`h-full ${item.color}`} style={{ width: `${item.perc}%` }}></div>
          </div>
        </div>
      ))}
    </div>
  </div>
);

const TopClientsReport: React.FC = () => (
  <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
    <div className="bg-gray-50/50 dark:bg-white/2 rounded-[32px] overflow-hidden border border-gray-100 dark:border-white/5">
      <table className="w-full text-left">
        <thead>
          <tr className="text-[10px] uppercase tracking-wider text-gray-light border-b border-gray-100 dark:border-white/5">
            <th className="px-8 py-5 font-black">Ranking</th>
            <th className="px-8 py-5 font-black">Cliente</th>
            <th className="px-8 py-5 font-black text-center">Nº Locações</th>
            <th className="px-8 py-5 font-black text-right">Total Investido</th>
            <th className="px-8 py-5 font-black text-right">Performance</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100 dark:divide-white/5">
          {[
            { name: 'Clínica Bella', count: 42, total: 'R$ 88.420', perc: '+15%', status: 'up' },
            { name: 'Dra. Heloísa Ramos', count: 28, total: 'R$ 62.150', perc: '+8%', status: 'up' },
            { name: 'Estética Zen Ltda', count: 25, total: 'R$ 45.300', perc: '-2%', status: 'down' },
            { name: 'Skin Care Center', count: 18, total: 'R$ 38.900', perc: '+12%', status: 'up' },
            { name: 'Dra. Paula Oliveira', count: 15, total: 'R$ 32.400', perc: '+20%', status: 'up' },
          ].map((client, i) => (
            <tr key={i} className="hover:bg-gray-50 dark:hover:bg-white/5 transition-colors group">
              <td className="px-8 py-5">
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center font-black text-sm ${i === 0 ? 'bg-amber-400 text-white shadow-lg shadow-amber-400/20' : i === 1 ? 'bg-slate-300 text-white shadow-lg shadow-slate-300/20' : i === 2 ? 'bg-orange-400 text-white shadow-lg shadow-orange-400/20' : 'text-gray-light'}`}>
                  #{i + 1}
                </div>
              </td>
              <td className="px-8 py-5">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-nexus text-white flex items-center justify-center font-black">
                    {client.name.charAt(0)}
                  </div>
                  <p className="text-sm font-black text-gray-dark dark:text-white group-hover:text-nexus transition-colors">{client.name}</p>
                </div>
              </td>
              <td className="px-8 py-5 text-center text-sm font-black text-gray-dark dark:text-white">{client.count}</td>
              <td className="px-8 py-5 text-right text-sm font-black text-nexus">{client.total}</td>
              <td className="px-8 py-5 text-right">
                <span className={`inline-flex items-center gap-1 text-[10px] font-black ${client.status === 'up' ? 'text-emerald-500' : 'text-rose-500'}`}>
                  {client.status === 'up' ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
                  {client.perc}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);

const DREReport: React.FC = () => (
  <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-4xl mx-auto">
    <div className="space-y-4">
      <DREItem label="Receita Bruta Operacional" value="R$ 158.420,00" bold primary />
      <DREItem label="(-) Impostos e Deduções" value="- R$ 12.670,00" indent />
      <div className="h-px bg-gray-100 dark:bg-white/5 my-2"></div>
      <DREItem label="Receita Líquida" value="R$ 145.750,00" bold />
      <DREItem label="(-) Custos de Manutenção" value="- R$ 8.420,00" indent />
      <DREItem label="(-) Custos de Consumíveis" value="- R$ 15.200,00" indent />
      <DREItem label="(-) Logística e Frete" value="- R$ 4.850,00" indent />
      <div className="h-px bg-gray-100 dark:bg-white/5 my-2"></div>
      <DREItem label="Margem de Contribuição" value="R$ 117.280,00" bold />
      <DREItem label="(-) Despesas Operacionais" value="- R$ 32.400,00" indent />
      <DREItem label="(-) Comissões e Vendas" value="- R$ 12.800,00" indent />
      <div className="h-px bg-gray-100 dark:bg-white/10 my-4 border-2 border-nexus/20"></div>
      <div className="p-8 rounded-[40px] bg-nexus text-white shadow-xl shadow-orange-500/20 flex items-center justify-between group overflow-hidden relative">
        <div className="relative z-10">
          <p className="text-xs font-black uppercase tracking-[0.2em] opacity-80">Resultado Líquido do Período</p>
          <h3 className="text-5xl font-black mt-2 tracking-tighter">R$ 72.080,00</h3>
          <p className="text-xs font-bold mt-4 bg-white/20 inline-block px-3 py-1 rounded-full backdrop-blur-sm">Lucratividade: 45.5%</p>
        </div>
        <div className="absolute top-1/2 -right-12 -translate-y-1/2 opacity-20 group-hover:scale-110 transition-transform duration-700">
          <TrendingUp size={180} />
        </div>
      </div>
    </div>
  </div>
);

const DREItem: React.FC<{ label: string; value: string; bold?: boolean; indent?: boolean; primary?: boolean }> = ({ label, value, bold, indent, primary }) => (
  <div className={`flex items-center justify-between py-2 ${indent ? 'pl-6' : ''} ${primary ? 'text-nexus' : ''}`}>
    <span className={`text-sm ${bold ? 'font-black' : 'font-bold text-gray-medium dark:text-gray-light'}`}>{label}</span>
    <span className={`text-sm ${bold ? 'font-black' : 'font-bold text-gray-dark dark:text-white'}`}>{value}</span>
  </div>
);

export default RelatoriosPage;
