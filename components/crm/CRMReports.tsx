
import React, { useState } from 'react';
import { 
  Download, ChevronDown, TrendingUp, TrendingDown, Users,
  Target, DollarSign, Clock, BarChart3, PieChart, User
} from 'lucide-react';

const MOCK_REPORT_DATA = {
  period: 'Este Mês',
  funnel: [
    { stage: 'Novo Lead', count: 45, color: '#6366F1' },
    { stage: '1º Contato', count: 32, color: '#8B5CF6' },
    { stage: 'Apresentação', count: 24, color: '#EC4899' },
    { stage: 'Proposta', count: 15, color: '#F59E0B' },
    { stage: 'Negociação', count: 10, color: '#3B82F6' },
    { stage: 'Ganho', count: 8, color: '#10B981' },
    { stage: 'Perdido', count: 4, color: '#EF4444' },
  ],
  sources: [
    { source: 'WhatsApp', count: 76, percent: 52, color: '#25D366' },
    { source: 'Instagram', count: 41, percent: 28, color: '#E4405F' },
    { source: 'Site', count: 18, percent: 12, color: '#6366F1' },
    { source: 'Indicação', count: 12, percent: 8, color: '#8B5CF6' },
  ],
  team: [
    { name: 'João Silva', avatar: 'JS', leads: 18, value: 42600, conversion: 28 },
    { name: 'Pedro Lima', avatar: 'PL', leads: 12, value: 28400, conversion: 22 },
    { name: 'Maria Santos', avatar: 'MS', leads: 15, value: 18400, conversion: 18 },
  ],
  monthly: [
    { month: 'Jan', leads: 28, conversions: 6 },
    { month: 'Fev', leads: 32, conversions: 8 },
    { month: 'Mar', leads: 45, conversions: 12 },
    { month: 'Abr', leads: 38, conversions: 9 },
    { month: 'Mai', leads: 52, conversions: 14 },
    { month: 'Jun', leads: 45, conversions: 11 },
  ],
};

const CRMReports: React.FC = () => {
  const [period, setPeriod] = useState('Este Mês');
  const [responsavel, setResponsavel] = useState('Todos');

  const maxFunnelCount = Math.max(...MOCK_REPORT_DATA.funnel.map(f => f.count));

  // Chart configuration
  const chartData = MOCK_REPORT_DATA.monthly;
  const maxVal = 60;
  const chartHeight = 150;
  const chartWidth = 500;
  const xStep = chartWidth / (chartData.length - 1);
  const yScale = chartHeight / maxVal;

  const leadsPath = chartData.map((d, i) => 
    `${i === 0 ? 'M' : 'L'} ${i * xStep} ${chartHeight - (d.leads * yScale)}`
  ).join(' ');

  const convPath = chartData.map((d, i) => 
    `${i === 0 ? 'M' : 'L'} ${i * xStep} ${chartHeight - (d.conversions * yScale)}`
  ).join(' ');

  const handleIndividualExport = (reportName: string) => {
    alert(`Exportando relatório: ${reportName} (PDF)`);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500 pb-10">
      {/* Header Filters */}
      <div className="bg-white dark:bg-background-cardDark p-4 rounded-[32px] border border-gray-100 dark:border-white/5 shadow-sm transition-theme flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="relative">
             <select 
               value={period}
               onChange={(e) => setPeriod(e.target.value)}
               className="bg-gray-50 dark:bg-[#0F0F0F] px-4 py-2.5 rounded-2xl text-xs font-black uppercase tracking-widest text-gray-medium dark:text-gray-light outline-none cursor-pointer border-none transition-theme appearance-none pr-10"
             >
               <option>Este Mês</option>
               <option>Últimos 30 dias</option>
               <option>Últimos 90 dias</option>
               <option>Este Ano</option>
             </select>
             <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-light pointer-events-none" size={14} />
          </div>
          <div className="relative">
             <select 
               value={responsavel}
               onChange={(e) => setResponsavel(e.target.value)}
               className="bg-gray-50 dark:bg-[#0F0F0F] px-4 py-2.5 rounded-2xl text-xs font-black uppercase tracking-widest text-gray-medium dark:text-gray-light outline-none cursor-pointer border-none transition-theme appearance-none pr-10"
             >
               <option>Todos Responsáveis</option>
               <option>João Silva</option>
               <option>Pedro Lima</option>
               <option>Maria Santos</option>
             </select>
             <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-light pointer-events-none" size={14} />
          </div>
        </div>
        <button className="flex items-center gap-2 bg-white dark:bg-[#0F0F0F] border border-gray-100 dark:border-white/10 text-gray-dark dark:text-white px-5 py-2.5 rounded-2xl font-black text-xs transition-all hover:text-nexus active:scale-95 shadow-sm">
          <Download size={16} /> Exportar Tudo (Zip)
        </button>
      </div>

      {/* Main Grid 2x2 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Conversion Funnel */}
        <div className="bg-white dark:bg-background-cardDark p-6 rounded-[32px] border border-gray-100 dark:border-white/5 shadow-sm group">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-sm font-black text-gray-dark dark:text-white uppercase tracking-widest flex items-center gap-2">
              <Target size={18} className="text-nexus" /> Funil de Conversão
            </h3>
            <div className="flex items-center gap-3">
              <span className="text-[10px] font-bold text-gray-light">Total: 45 Leads</span>
              <button 
                onClick={() => handleIndividualExport('Funil de Conversão')}
                className="p-1.5 rounded-lg bg-gray-50 dark:bg-white/5 text-gray-light hover:text-nexus hover:bg-nexus/10 transition-all opacity-0 group-hover:opacity-100"
                title="Exportar Gráfico"
              >
                <Download size={14} />
              </button>
            </div>
          </div>
          <div className="space-y-4">
            {MOCK_REPORT_DATA.funnel.map((item, i) => (
              <div key={item.stage} className="space-y-1.5">
                <div className="flex justify-between items-center px-1">
                  <span className="text-[10px] font-black text-gray-medium dark:text-gray-light uppercase tracking-tighter">{item.stage}</span>
                  <span className="text-xs font-black text-gray-dark dark:text-white">{item.count}</span>
                </div>
                <div className="w-full h-8 bg-gray-50 dark:bg-white/2 rounded-xl overflow-hidden relative group">
                  <div 
                    className="h-full transition-all duration-1000 ease-out rounded-xl opacity-80 group-hover:opacity-100 shadow-inner"
                    style={{ 
                      width: `${(item.count / maxFunnelCount) * 100}%`, 
                      backgroundColor: item.color,
                      boxShadow: `inset -20px 0 30px -10px rgba(0,0,0,0.1)`
                    }}
                  />
                  {i > 0 && (
                    <div className="absolute top-1/2 right-2 -translate-y-1/2 text-[9px] font-bold text-white opacity-40">
                      {Math.round((item.count / MOCK_REPORT_DATA.funnel[i-1].count) * 100)}%
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Leads by Source */}
        <div className="bg-white dark:bg-background-cardDark p-6 rounded-[32px] border border-gray-100 dark:border-white/5 shadow-sm group">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-sm font-black text-gray-dark dark:text-white uppercase tracking-widest flex items-center gap-2">
              <PieChart size={18} className="text-nexus" /> Leads por Origem
            </h3>
            <div className="flex items-center gap-3">
              <span className="text-[10px] font-bold text-gray-light">Canais de Aquisição</span>
              <button 
                onClick={() => handleIndividualExport('Leads por Origem')}
                className="p-1.5 rounded-lg bg-gray-50 dark:bg-white/5 text-gray-light hover:text-nexus hover:bg-nexus/10 transition-all opacity-0 group-hover:opacity-100"
                title="Exportar Gráfico"
              >
                <Download size={14} />
              </button>
            </div>
          </div>
          <div className="space-y-8 py-2">
            {MOCK_REPORT_DATA.sources.map((src) => (
              <div key={src.source} className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-xs font-bold text-gray-dark dark:text-white">{src.source}</span>
                  <span className="text-xs font-black text-nexus">{src.percent}%</span>
                </div>
                <div className="w-full h-2.5 bg-gray-50 dark:bg-white/2 rounded-full overflow-hidden">
                  <div 
                    className="h-full rounded-full shadow-sm transition-all duration-1000"
                    style={{ width: `${src.percent}%`, backgroundColor: src.color }}
                  />
                </div>
              </div>
            ))}
          </div>
          <div className="mt-8 pt-6 border-t border-gray-50 dark:border-white/5 flex justify-around">
             <div className="text-center">
                <p className="text-[10px] font-black text-gray-light uppercase">Melhor Canal</p>
                <p className="text-sm font-black text-emerald-500 uppercase">WhatsApp</p>
             </div>
             <div className="w-px bg-gray-100 dark:bg-white/5 h-8"></div>
             <div className="text-center">
                <p className="text-[10px] font-black text-gray-light uppercase">Menor Custo</p>
                <p className="text-sm font-black text-blue-500 uppercase">Indicação</p>
             </div>
          </div>
        </div>

        {/* Performance por Vendedor */}
        <div className="bg-white dark:bg-background-cardDark p-6 rounded-[32px] border border-gray-100 dark:border-white/5 shadow-sm group">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-sm font-black text-gray-dark dark:text-white uppercase tracking-widest flex items-center gap-2">
              <Users size={18} className="text-nexus" /> Performance do Time
            </h3>
            <div className="flex items-center gap-3">
              <button className="text-[10px] font-black text-nexus uppercase hover:underline">Ver Ranking</button>
              <button 
                onClick={() => handleIndividualExport('Performance do Time')}
                className="p-1.5 rounded-lg bg-gray-50 dark:bg-white/5 text-gray-light hover:text-nexus hover:bg-nexus/10 transition-all opacity-0 group-hover:opacity-100"
                title="Exportar Dados"
              >
                <Download size={14} />
              </button>
            </div>
          </div>
          <div className="space-y-5">
            {MOCK_REPORT_DATA.team.map((user) => (
              <div key={user.name} className="p-4 rounded-2xl bg-gray-50/50 dark:bg-white/2 border border-gray-100 dark:border-white/5 hover:border-nexus/20 transition-all group/user">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-nexus text-white flex items-center justify-center font-black text-xs shadow-lg shadow-orange-500/10 group-hover/user:scale-110 transition-transform">
                    {user.avatar}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-start mb-2">
                       <h4 className="text-sm font-black text-gray-dark dark:text-white truncate">{user.name}</h4>
                       <span className="text-[10px] font-black text-emerald-500">{user.conversion}% conv.</span>
                    </div>
                    <div className="flex items-center gap-4">
                       <div className="flex items-center gap-1 text-[10px] font-bold text-gray-medium dark:text-gray-light uppercase">
                          <Target size={12} className="text-gray-light" /> {user.leads} leads
                       </div>
                       <div className="flex items-center gap-1 text-[10px] font-black text-nexus uppercase">
                          <DollarSign size={12} className="text-nexus" /> R$ {user.value.toLocaleString()}
                       </div>
                    </div>
                    <div className="mt-3 w-full h-1 bg-gray-100 dark:bg-white/5 rounded-full overflow-hidden">
                       <div className="h-full bg-nexus rounded-full" style={{ width: `${user.conversion}%` }} />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Evolução Mensal (SVG Line Chart with Dynamic Animations) */}
        <div className="bg-white dark:bg-background-cardDark p-6 rounded-[32px] border border-gray-100 dark:border-white/5 shadow-sm group overflow-hidden">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-sm font-black text-gray-dark dark:text-white uppercase tracking-widest flex items-center gap-2">
              <BarChart3 size={18} className="text-nexus" /> Evolução de Leads
            </h3>
            <div className="flex items-center gap-3">
              <div className="flex gap-2">
                <div className="flex items-center gap-1.5">
                    <div className="w-2 h-2 rounded-full bg-nexus" />
                    <span className="text-[9px] font-black text-gray-light uppercase">Leads</span>
                </div>
                <div className="flex items-center gap-1.5">
                    <div className="w-2 h-2 rounded-full bg-emerald-500" />
                    <span className="text-[9px] font-black text-gray-light uppercase">Ganhos</span>
                </div>
              </div>
              <button 
                onClick={() => handleIndividualExport('Evolução Mensal')}
                className="p-1.5 rounded-lg bg-gray-50 dark:bg-white/5 text-gray-light hover:text-nexus hover:bg-nexus/10 transition-all opacity-0 group-hover:opacity-100"
                title="Exportar Evolução"
              >
                <Download size={14} />
              </button>
            </div>
          </div>
          
          <div className="h-48 w-full relative pt-4 flex">
             <div className="flex flex-col justify-between text-[8px] font-black text-gray-medium dark:text-gray-light pr-3 pb-8 text-right shrink-0 uppercase tracking-tighter">
                <span>{maxVal}</span>
                <span>40</span>
                <span>20</span>
                <span>0</span>
             </div>
             
             <div className="flex-1 relative flex flex-col h-full">
                <svg className="w-full flex-1 overflow-visible" viewBox={`0 0 ${chartWidth} ${chartHeight}`}>
                    <style>
                      {`
                        @keyframes lineDraw {
                          from { stroke-dashoffset: 1000; }
                          to { stroke-dashoffset: 0; }
                        }
                        .animate-line {
                          stroke-dasharray: 1000;
                          stroke-dashoffset: 1000;
                          animation: lineDraw 2.5s cubic-bezier(0.4, 0, 0.2, 1) forwards;
                        }
                        @keyframes pointIn {
                          from { transform: scale(0); opacity: 0; }
                          to { transform: scale(1); opacity: 1; }
                        }
                        .animate-point {
                          animation: pointIn 0.8s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
                        }
                        .interactive-point {
                          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
                          cursor: pointer;
                          transform-box: fill-box;
                          transform-origin: center;
                        }
                        .interactive-point:hover {
                          transform: scale(1.6);
                          filter: drop-shadow(0 0 10px rgba(255,115,0,0.5));
                        }
                        .interactive-point-conv:hover {
                          filter: drop-shadow(0 0 10px rgba(16,185,129,0.5));
                        }
                      `}
                    </style>
                    {/* Grid horizontal */}
                    {[0, 50, 100, 150].map(y => (
                       <line key={y} x1="0" y1={y} x2={chartWidth} y2={y} stroke="currentColor" strokeWidth="1" className="text-gray-100 dark:text-white/5 transition-opacity duration-700" />
                    ))}
                    
                    {/* Leads Line */}
                    <path 
                      d={leadsPath} 
                      fill="none" 
                      stroke="#FF7300" 
                      strokeWidth="5" 
                      strokeLinecap="round" 
                      strokeLinejoin="round" 
                      className="animate-line drop-shadow-[0_10px_15px_rgba(255,115,0,0.3)] transition-all duration-1000"
                    />
                    
                    {/* Conversions Line */}
                    <path 
                      d={convPath} 
                      fill="none" 
                      stroke="#10B981" 
                      strokeWidth="3" 
                      strokeDasharray="8 4"
                      strokeLinecap="round" 
                      strokeLinejoin="round" 
                      className="animate-line transition-all duration-1000 opacity-60"
                      style={{ animationDelay: '0.5s' }}
                    />

                    {/* Interactive Data Points */}
                    {chartData.map((d, i) => (
                      <g key={i} className="animate-point" style={{ animationDelay: `${0.8 + (i * 0.1)}s`, opacity: 0 }}>
                         <circle 
                            cx={i * xStep} 
                            cy={chartHeight - (d.leads * yScale)} 
                            r="6" 
                            className="interactive-point fill-nexus stroke-white dark:stroke-[#121212] stroke-2 shadow-lg"
                         />
                         <circle 
                            cx={i * xStep} 
                            cy={chartHeight - (d.conversions * yScale)} 
                            r="4" 
                            className="interactive-point interactive-point-conv fill-emerald-500 stroke-white dark:stroke-[#121212] stroke-2 shadow-lg"
                         />
                      </g>
                    ))}
                </svg>
                <div className="flex justify-between mt-4 px-0 pb-2">
                    {MOCK_REPORT_DATA.monthly.map((d, i) => (
                      <span 
                        key={d.month} 
                        className="text-[10px] font-black text-gray-medium dark:text-gray-light uppercase animate-in fade-in slide-in-from-bottom-2 duration-700" 
                        style={{ animationDelay: `${1.5 + (i * 0.1)}s` }}
                      >
                        {d.month}
                      </span>
                    ))}
                </div>
             </div>
          </div>
        </div>

      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
        {[
          { label: 'Leads Novos', value: '45', change: '+12%', pos: true, icon: <Users size={16} /> },
          { label: 'Taxa Conversão', value: '24.5%', sub: 'Meta: 30%', icon: <BarChart3 size={16} /> },
          { label: 'Ticket Médio', value: 'R$ 3.2k', change: '+8%', pos: true, icon: <DollarSign size={16} /> },
          { label: 'Ciclo Médio', value: '12 dias', change: '-2 dias', pos: true, icon: <Clock size={16} /> },
          { label: 'Pipeline Valor', value: 'R$ 89.4k', change: '+15%', pos: true, icon: <TrendingUp size={16} /> },
        ].map((m, i) => (
          <div key={i} className="bg-white dark:bg-background-cardDark p-5 rounded-[32px] border border-gray-100 dark:border-white/5 shadow-sm text-center group hover:-translate-y-1 transition-all relative">
            <button 
              onClick={() => handleIndividualExport(m.label)}
              className="absolute top-4 right-4 p-1 rounded-lg bg-gray-50 dark:bg-white/5 text-gray-light hover:text-nexus opacity-0 group-hover:opacity-100 transition-all"
              title="Exportar métrica"
            >
              <Download size={12} />
            </button>
            <div className="mx-auto w-10 h-10 rounded-2xl bg-gray-50 dark:bg-white/5 flex items-center justify-center text-nexus mb-3 group-hover:bg-nexus group-hover:text-white transition-colors">
              {m.icon}
            </div>
            <p className="text-[10px] font-black text-gray-light uppercase tracking-widest mb-1">{m.label}</p>
            <h4 className="text-xl font-black text-gray-dark dark:text-white">{m.value}</h4>
            {m.change ? (
              <p className={`text-[10px] font-bold mt-1 flex items-center justify-center gap-1 ${m.pos ? 'text-emerald-500' : 'text-rose-500'}`}>
                {m.pos ? <TrendingUp size={12} /> : <TrendingDown size={12} />} {m.change}
              </p>
            ) : (
              <p className="text-[10px] font-bold text-gray-medium dark:text-gray-light mt-1">{m.sub}</p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default CRMReports;
