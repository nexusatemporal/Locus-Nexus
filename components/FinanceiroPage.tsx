
import React, { useState } from 'react';
import { 
  DollarSign, 
  TrendingUp, 
  Clock, 
  CheckCircle, 
  AlertCircle, 
  XCircle, 
  Filter, 
  Download, 
  Plus, 
  Search, 
  MoreVertical, 
  QrCode, 
  CreditCard, 
  FileText, 
  MessageCircle, 
  Mail, 
  Paperclip, 
  ChevronRight, 
  X,
  PieChart,
  BarChart3,
  Calendar,
  ChevronDown,
  ExternalLink,
  Receipt
} from 'lucide-react';

type BillingStatus = 'Pago' | 'Pendente' | 'Vencido' | 'Cancelado' | 'Estornado';
type PaymentMethod = 'PIX' | 'Boleto' | 'Cartão' | 'Faturado';

interface Billing {
  id: string;
  code: string;
  issueDate: string;
  dueDate: string;
  client: string;
  description: string;
  value: number;
  status: BillingStatus;
  paymentMethod: PaymentMethod;
}

const MOCK_BILLINGS: Billing[] = [
  { id: '1', code: 'LOC-00123', issueDate: '2026-01-01', dueDate: '2026-01-10', client: 'Clínica Bella', description: 'Locação Soprano Titanium #01', value: 1200, status: 'Pago', paymentMethod: 'PIX' },
  { id: '2', code: 'LOC-00124', issueDate: '2026-01-02', dueDate: '2026-01-12', client: 'Dra. Heloísa Ramos', description: 'Locação Ultraformer III', value: 1850, status: 'Pago', paymentMethod: 'Cartão' },
  { id: '3', code: 'CON-00451', issueDate: '2026-01-03', dueDate: '2026-01-05', client: 'Estética Zen', description: 'Kit Descartáveis x10', value: 250, status: 'Pago', paymentMethod: 'PIX' },
  { id: '4', code: 'LOC-00125', issueDate: '2026-01-05', dueDate: '2026-01-08', client: 'Skin Care Center', description: 'Locação Lavieen', value: 2100, status: 'Vencido', paymentMethod: 'Boleto' },
  { id: '5', code: 'LOC-00126', issueDate: '2026-01-06', dueDate: '2026-01-15', client: 'Dra. Paula Oliveira', description: 'Locação CoolSculpting Elite', value: 3500, status: 'Pendente', paymentMethod: 'PIX' },
  { id: '6', code: 'FRE-00102', issueDate: '2026-01-07', dueDate: '2026-01-07', client: 'Medical Spa', description: 'Taxa de Entrega Urgente', value: 150, status: 'Pago', paymentMethod: 'Faturado' },
  { id: '7', code: 'LOC-00127', issueDate: '2026-01-08', dueDate: '2026-01-18', client: 'Clínica Flor da Pele', description: 'Locação Criofrequência', value: 950, status: 'Pendente', paymentMethod: 'Boleto' },
  { id: '8', code: 'LOC-00128', issueDate: '2026-01-10', dueDate: '2026-01-20', client: 'Estética Avançada', description: 'Locação Ultraformer III', value: 1850, status: 'Pendente', paymentMethod: 'Cartão' },
  { id: '9', code: 'LOC-00129', issueDate: '2026-01-11', dueDate: '2026-01-11', client: 'Dra. Marina Costa', description: 'Locação Soprano Titanium', value: 1200, status: 'Cancelado', paymentMethod: 'PIX' },
  { id: '10', code: 'LOC-00130', issueDate: '2026-01-12', dueDate: '2026-01-22', client: 'Clínica Bella', description: 'Locação Lavieen', value: 2100, status: 'Pendente', paymentMethod: 'PIX' },
  { id: '11', code: 'LOC-00131', issueDate: '2026-01-13', dueDate: '2026-01-23', client: 'Skin Health', description: 'Locação Criofrequência', value: 950, status: 'Pendente', paymentMethod: 'PIX' },
  { id: '12', code: 'LOC-00132', issueDate: '2026-01-02', dueDate: '2026-01-05', client: 'Dr. Marcos Santos', description: 'Locação Soprano Titanium', value: 1200, status: 'Estornado', paymentMethod: 'Cartão' },
  { id: '13', code: 'CON-00452', issueDate: '2026-01-05', dueDate: '2026-01-10', client: 'Clínica Bella', description: 'Gel Condutor 5kg x5', value: 225, status: 'Pago', paymentMethod: 'PIX' },
  { id: '14', code: 'LOC-00133', issueDate: '2026-01-06', dueDate: '2026-01-16', client: 'Beleza Real', description: 'Locação Ultraformer III', value: 1850, status: 'Pago', paymentMethod: 'Boleto' },
  { id: '15', code: 'LOC-00134', issueDate: '2026-01-07', dueDate: '2026-01-09', client: 'Dra. Heloísa Ramos', description: 'Locação Lavieen', value: 2100, status: 'Vencido', paymentMethod: 'Boleto' },
];

const FinanceiroPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>('Todas');
  const [selectedBill, setSelectedBill] = useState<Billing | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedItems, setSelectedItems] = useState<string[]>([]);
  const [chartMode, setChartMode] = useState<'7d' | '12m'>('7d');

  const getStatusBadge = (status: BillingStatus) => {
    switch (status) {
      case 'Pago': return 'bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400';
      case 'Pendente': return 'bg-amber-50 text-amber-600 dark:bg-amber-500/10 dark:text-amber-400';
      case 'Vencido': return 'bg-rose-50 text-rose-600 dark:bg-rose-500/10 dark:text-rose-400';
      case 'Cancelado': return 'bg-gray-100 text-gray-500 dark:bg-white/5 dark:text-gray-400';
      case 'Estornado': return 'bg-purple-50 text-purple-600 dark:bg-purple-500/10 dark:text-purple-400';
    }
  };

  const getPaymentIcon = (method: PaymentMethod) => {
    switch (method) {
      case 'PIX': return <QrCode size={14} className="text-nexus" />;
      case 'Boleto': return <FileText size={14} className="text-blue-500" />;
      case 'Cartão': return <CreditCard size={14} className="text-emerald-500" />;
      case 'Faturado': return <DollarSign size={14} className="text-gray-medium" />;
    }
  };

  const toggleSelectAll = () => {
    if (selectedItems.length === MOCK_BILLINGS.length) setSelectedItems([]);
    else setSelectedItems(MOCK_BILLINGS.map(b => b.id));
  };

  const toggleSelectItem = (id: string) => {
    if (selectedItems.includes(id)) setSelectedItems(selectedItems.filter(i => i !== id));
    else setSelectedItems([...selectedItems, id]);
  };

  const filteredBillings = MOCK_BILLINGS.filter(b => {
    if (activeTab === 'Todas') return true;
    if (activeTab === 'A Receber') return b.status === 'Pendente';
    if (activeTab === 'Recebidas') return b.status === 'Pago';
    if (activeTab === 'Vencidas') return b.status === 'Vencido';
    if (activeTab === 'Canceladas') return b.status === 'Cancelado';
    return true;
  });

  return (
    <div className="p-4 md:p-8 space-y-8 animate-in fade-in duration-500">
      {/* Header Area */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-black text-gray-dark dark:text-white tracking-tight">Financeiro</h1>
          <div className="flex items-center gap-3 mt-2">
            <div className="flex bg-white dark:bg-background-cardDark border border-gray-100 dark:border-white/5 rounded-xl p-1 shadow-sm transition-theme">
              {['Hoje', 'Esta Semana', 'Este Mês'].map(p => (
                <button key={p} className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${p === 'Este Mês' ? 'bg-nexus text-white shadow-md' : 'text-gray-medium dark:text-gray-light hover:bg-gray-50 dark:hover:bg-white/5'}`}>
                  {p}
                </button>
              ))}
            </div>
            <button className="flex items-center gap-2 p-2.5 rounded-xl bg-white dark:bg-background-cardDark border border-gray-100 dark:border-white/5 text-gray-medium dark:text-gray-light hover:text-nexus transition-colors shadow-sm">
              <Calendar size={18} />
            </button>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="relative inline-block text-left group">
            <button className="flex items-center gap-2 bg-white dark:bg-background-cardDark border border-gray-100 dark:border-white/5 px-5 py-3 rounded-2xl font-bold text-sm text-gray-medium dark:text-gray-light hover:text-nexus transition-all shadow-sm">
              <Download size={18} /> Exportar <ChevronDown size={14} />
            </button>
            <div className="absolute right-0 mt-2 w-40 bg-white dark:bg-background-cardDark border border-gray-100 dark:border-white/10 rounded-xl shadow-xl p-2 hidden group-hover:block z-50">
              <button className="w-full text-left px-3 py-2 text-xs font-bold hover:bg-gray-50 dark:hover:bg-white/5 rounded-lg">Excel (.xlsx)</button>
              <button className="w-full text-left px-3 py-2 text-xs font-bold hover:bg-gray-50 dark:hover:bg-white/5 rounded-lg">PDF (.pdf)</button>
            </div>
          </div>
          <button 
            onClick={() => setIsModalOpen(true)}
            className="flex items-center justify-center gap-2 bg-nexus hover:bg-nexus-hover text-white px-6 py-3 rounded-2xl font-black text-sm transition-all shadow-lg shadow-orange-500/20 active:scale-95 whitespace-nowrap"
          >
            <Plus size={20} />
            Nova Cobrança
          </button>
        </div>
      </div>

      {/* KPI Row */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
        {[
          { label: 'Receita Período', value: 'R$ 45.230', icon: <TrendingUp size={18} />, color: 'text-emerald-500', bg: 'bg-emerald-500/10' },
          { label: 'A Receber', value: 'R$ 12.450', icon: <Clock size={18} />, color: 'text-blue-500', bg: 'bg-blue-500/10' },
          { label: 'Recebido', value: 'R$ 32.780', icon: <CheckCircle size={18} />, color: 'text-emerald-500', bg: 'bg-emerald-500/10' },
          { label: 'Vencido', value: 'R$ 3.200', icon: <AlertCircle size={18} />, color: 'text-rose-500', bg: 'bg-rose-500/10' },
          { label: 'Cancelado', value: 'R$ 1.500', icon: <XCircle size={18} />, color: 'text-gray-400', bg: 'bg-gray-400/10' },
        ].map((kpi, i) => (
          <div key={i} className="bg-white dark:bg-background-cardDark p-5 rounded-3xl border border-gray-100 dark:border-white/5 shadow-sm transition-theme flex flex-col justify-between">
            <div className={`w-9 h-9 rounded-xl ${kpi.bg} ${kpi.color} flex items-center justify-center mb-4`}>
              {kpi.icon}
            </div>
            <div>
              <p className="text-[10px] font-bold text-gray-light uppercase tracking-widest">{kpi.label}</p>
              <h3 className="text-xl font-black text-gray-dark dark:text-white mt-0.5">{kpi.value}</h3>
            </div>
          </div>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Chart 1: Cash Flow Placeholder SVG */}
        <div className="bg-white dark:bg-background-cardDark p-6 rounded-[32px] border border-gray-100 dark:border-white/5 shadow-sm transition-theme flex flex-col">
          <div className="flex items-center justify-between mb-8">
            <h3 className="font-black text-gray-dark dark:text-white flex items-center gap-2">
              <BarChart3 size={18} className="text-nexus" /> Fluxo de Caixa
            </h3>
            <div className="flex bg-gray-50 dark:bg-[#0F0F0F] rounded-xl p-1">
              <button onClick={() => setChartMode('7d')} className={`px-3 py-1 text-[10px] font-black rounded-lg transition-all ${chartMode === '7d' ? 'bg-white dark:bg-background-cardDark shadow-sm text-nexus' : 'text-gray-light'}`}>7 Dias</button>
              <button onClick={() => setChartMode('12m')} className={`px-3 py-1 text-[10px] font-black rounded-lg transition-all ${chartMode === '12m' ? 'bg-white dark:bg-background-cardDark shadow-sm text-nexus' : 'text-gray-light'}`}>12 Meses</button>
            </div>
          </div>
          <div className="flex-1 min-h-[240px] relative flex items-end justify-between gap-4 px-4 pt-4">
            {[45, 78, 56, 92, 63, 48, 85].map((val, i) => (
              <div key={i} className="flex-1 group relative h-full flex items-end justify-center">
                <div className="absolute -top-6 text-[8px] font-black text-nexus opacity-0 group-hover:opacity-100 transition-opacity">R$ {val*10}</div>
                <div className="w-full bg-emerald-500/20 dark:bg-emerald-500/10 rounded-t-lg relative" style={{ height: `${val}%` }}>
                  <div className="absolute bottom-0 w-full bg-emerald-500 rounded-t-lg" style={{ height: `${val * 0.7}%` }}></div>
                </div>
                <div className="w-1/2 bg-rose-500/40 rounded-t-lg ml-[-10%]" style={{ height: `${val * 0.3}%` }}></div>
              </div>
            ))}
          </div>
          <div className="flex justify-between mt-6 px-4">
            {['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'].map(d => (
              <span key={d} className="text-[10px] font-black text-gray-light uppercase">{d}</span>
            ))}
          </div>
        </div>

        {/* Chart 2: Revenue by Category SVG Donut */}
        <div className="bg-white dark:bg-background-cardDark p-6 rounded-[32px] border border-gray-100 dark:border-white/5 shadow-sm transition-theme flex flex-col">
          <h3 className="font-black text-gray-dark dark:text-white flex items-center gap-2 mb-8">
            <PieChart size={18} className="text-nexus" /> Receita por Categoria
          </h3>
          <div className="flex flex-col md:flex-row items-center gap-8 justify-center flex-1">
            <div className="relative w-48 h-48">
              <svg viewBox="0 0 36 36" className="w-full h-full transform -rotate-90">
                <circle cx="18" cy="18" r="15.9" fill="transparent" stroke="#E2E8F0" strokeWidth="3" className="dark:stroke-white/5"></circle>
                <circle cx="18" cy="18" r="15.9" fill="transparent" stroke="#FF7300" strokeWidth="3" strokeDasharray="65 100" strokeDashoffset="0"></circle>
                <circle cx="18" cy="18" r="15.9" fill="transparent" stroke="#3b82f6" strokeWidth="3" strokeDasharray="20 100" strokeDashoffset="-65"></circle>
                <circle cx="18" cy="18" r="15.9" fill="transparent" stroke="#10b981" strokeWidth="3" strokeDasharray="10 100" strokeDashoffset="-85"></circle>
                <circle cx="18" cy="18" r="15.9" fill="transparent" stroke="#f59e0b" strokeWidth="3" strokeDasharray="5 100" strokeDashoffset="-95"></circle>
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <p className="text-xs font-bold text-gray-light uppercase tracking-tighter">Total</p>
                <p className="text-xl font-black text-gray-dark dark:text-white leading-none">R$ 45.2k</p>
              </div>
            </div>
            <div className="space-y-4 flex-1">
              {[
                { label: 'Locações', val: 'R$ 29.380', perc: 65, color: 'bg-nexus' },
                { label: 'Consumíveis', val: 'R$ 9.040', perc: 20, color: 'bg-blue-500' },
                { label: 'Fretes', val: 'R$ 4.520', perc: 10, color: 'bg-emerald-500' },
                { label: 'Multas', val: 'R$ 2.260', perc: 5, color: 'bg-amber-500' },
              ].map((cat, i) => (
                <div key={i} className="flex items-center justify-between group cursor-default">
                  <div className="flex items-center gap-2">
                    <div className={`w-2.5 h-2.5 rounded-full ${cat.color} group-hover:scale-125 transition-transform`}></div>
                    <span className="text-xs font-bold text-gray-medium dark:text-gray-light">{cat.label}</span>
                  </div>
                  <div className="text-right">
                    <p className="text-xs font-black text-gray-dark dark:text-white leading-none">{cat.val}</p>
                    <p className="text-[10px] text-gray-light font-bold">{cat.perc}%</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Transaction Table Section */}
      <div className="bg-white dark:bg-background-cardDark rounded-[32px] border border-gray-100 dark:border-white/5 shadow-sm overflow-hidden transition-theme flex flex-col">
        {/* Tabs & Search Header */}
        <div className="p-6 border-b border-gray-50 dark:border-white/5 flex flex-col md:flex-row items-center justify-between gap-6 bg-gray-50/30 dark:bg-white/2">
          <div className="flex items-center gap-1 overflow-x-auto scrollbar-hide w-full md:w-auto">
            {['Todas', 'A Receber', 'Recebidas', 'Vencidas', 'Canceladas'].map(t => (
              <button 
                key={t}
                onClick={() => setActiveTab(t)}
                className={`px-4 py-2 rounded-xl text-xs font-black transition-all whitespace-nowrap ${activeTab === t ? 'bg-nexus text-white shadow-md' : 'text-gray-medium dark:text-gray-light hover:bg-gray-100 dark:hover:bg-white/5'}`}
              >
                {t}
              </button>
            ))}
          </div>
          <div className="relative w-full md:w-72">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-light" size={16} />
            <input 
              type="text" 
              placeholder="Nº cobrança ou cliente..." 
              className="w-full bg-white dark:bg-[#0F0F0F] border border-gray-200 dark:border-white/5 rounded-2xl pl-10 pr-4 py-2.5 text-xs outline-none focus:ring-2 focus:ring-nexus/20"
            />
          </div>
        </div>

        {/* Bulk Actions Bar */}
        {selectedItems.length > 0 && (
          <div className="bg-nexus/10 px-6 py-3 border-b border-nexus/20 flex items-center justify-between animate-in slide-in-from-top-2">
            <p className="text-xs font-black text-nexus">{selectedItems.length} selecionados</p>
            <div className="flex items-center gap-2">
              <button className="px-3 py-1.5 bg-white dark:bg-background-cardDark rounded-lg text-[10px] font-black text-gray-dark dark:text-white shadow-sm hover:text-nexus">Enviar Lembrete</button>
              <button className="px-3 py-1.5 bg-white dark:bg-background-cardDark rounded-lg text-[10px] font-black text-gray-dark dark:text-white shadow-sm hover:text-nexus">Gerar Boletos</button>
              <button className="px-3 py-1.5 bg-emerald-500 text-white rounded-lg text-[10px] font-black shadow-lg shadow-emerald-500/20">Marcar como Pago</button>
            </div>
          </div>
        )}

        {/* Table Body */}
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="text-[10px] uppercase tracking-wider text-gray-light border-b border-gray-50 dark:border-white/5">
                <th className="px-6 py-4 w-12"><input type="checkbox" checked={selectedItems.length === MOCK_BILLINGS.length} onChange={toggleSelectAll} className="rounded border-gray-300 text-nexus focus:ring-nexus" /></th>
                <th className="px-6 py-4 font-black">Cobrança</th>
                <th className="px-6 py-4 font-black">Vencimento</th>
                <th className="px-6 py-4 font-black">Cliente</th>
                <th className="px-6 py-4 font-black">Descrição</th>
                <th className="px-6 py-4 font-black text-right">Valor</th>
                <th className="px-6 py-4 font-black text-center">Forma</th>
                <th className="px-6 py-4 font-black text-center">Status</th>
                <th className="px-6 py-4 font-black text-right">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50 dark:divide-white/5">
              {filteredBillings.map((bill) => (
                <tr 
                  key={bill.id} 
                  className={`hover:bg-gray-50 dark:hover:bg-white/5 transition-colors cursor-pointer group ${selectedItems.includes(bill.id) ? 'bg-nexus/5' : ''}`}
                  onClick={() => setSelectedBill(bill)}
                >
                  <td className="px-6 py-4" onClick={(e) => e.stopPropagation()}>
                    <input 
                      type="checkbox" 
                      checked={selectedItems.includes(bill.id)} 
                      onChange={() => toggleSelectItem(bill.id)}
                      className="rounded border-gray-300 text-nexus focus:ring-nexus" 
                    />
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-xs font-black text-gray-dark dark:text-white group-hover:text-nexus transition-colors">{bill.code}</p>
                    <p className="text-[9px] text-gray-light font-bold">Emissão {bill.issueDate}</p>
                  </td>
                  <td className="px-6 py-4">
                    <p className={`text-xs font-black ${bill.status === 'Vencido' ? 'text-rose-500' : 'text-gray-dark dark:text-white'}`}>{bill.dueDate}</p>
                  </td>
                  <td className="px-6 py-4 text-xs font-bold text-gray-dark dark:text-white">{bill.client}</td>
                  <td className="px-6 py-4 text-xs text-gray-medium dark:text-gray-light truncate max-w-[150px]">{bill.description}</td>
                  <td className="px-6 py-4 text-right">
                    <p className="text-sm font-black text-nexus">R$ {bill.value.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</p>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <div className="flex justify-center">{getPaymentIcon(bill.paymentMethod)}</div>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <span className={`px-2 py-0.5 rounded-lg text-[9px] font-black uppercase tracking-wider ${getStatusBadge(bill.status)}`}>
                      {bill.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right" onClick={(e) => e.stopPropagation()}>
                    <button className="p-2 text-gray-light hover:text-nexus transition-colors rounded-xl hover:bg-nexus/5">
                      <MoreVertical size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* BILLING DETAIL DRAWER */}
      {selectedBill && (
        <>
          <div className="fixed inset-0 z-[100] bg-black/50 backdrop-blur-sm animate-in fade-in duration-300" onClick={() => setSelectedBill(null)}></div>
          <div className="fixed inset-y-0 right-0 z-[110] w-full sm:w-[500px] bg-white dark:bg-background-cardDark shadow-2xl animate-in slide-in-from-right duration-500 transition-theme flex flex-col">
            <div className="p-8 border-b border-gray-100 dark:border-white/5 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shadow-lg ${selectedBill.status === 'Pago' ? 'bg-emerald-500 text-white' : 'bg-nexus text-white'}`}>
                  <Receipt size={28} />
                </div>
                <div>
                  <h2 className="text-xl font-black text-gray-dark dark:text-white leading-tight tracking-tight">{selectedBill.code}</h2>
                  <div className={`mt-1 inline-block px-2 py-0.5 rounded-lg text-[10px] font-black uppercase tracking-widest ${getStatusBadge(selectedBill.status)}`}>
                    {selectedBill.status}
                  </div>
                </div>
              </div>
              <button onClick={() => setSelectedBill(null)} className="p-2 hover:bg-gray-50 dark:hover:bg-white/5 rounded-2xl text-gray-light transition-colors">
                <X size={24} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-8 space-y-8 scrollbar-hide">
              <section className="space-y-4">
                <div className="flex justify-between items-end">
                  <h3 className="text-xs font-black uppercase tracking-widest text-nexus">Resumo Financeiro</h3>
                  <p className="text-3xl font-black text-gray-dark dark:text-white tracking-tighter">R$ {selectedBill.value.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</p>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-gray-50 dark:bg-[#0F0F0F] p-4 rounded-2xl border border-gray-100 dark:border-white/5">
                    <p className="text-[10px] font-bold text-gray-light uppercase tracking-widest mb-1">Vencimento</p>
                    <p className="text-lg font-black text-gray-dark dark:text-white">{selectedBill.dueDate}</p>
                  </div>
                  <div className="bg-gray-50 dark:bg-[#0F0F0F] p-4 rounded-2xl border border-gray-100 dark:border-white/5">
                    <p className="text-[10px] font-bold text-gray-light uppercase tracking-widest mb-1">Método</p>
                    <p className="text-lg font-black text-gray-dark dark:text-white flex items-center gap-2">
                      {getPaymentIcon(selectedBill.paymentMethod)} {selectedBill.paymentMethod}
                    </p>
                  </div>
                </div>
              </section>

              <section className="space-y-4">
                <h3 className="text-xs font-black uppercase tracking-widest text-nexus">Detalhes do Cliente</h3>
                <div className="p-5 rounded-[24px] bg-white dark:bg-white/2 border border-gray-100 dark:border-white/5 shadow-sm space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-nexus/10 text-nexus flex items-center justify-center font-black">
                      {selectedBill.client.charAt(0)}
                    </div>
                    <div>
                      <p className="text-sm font-black text-gray-dark dark:text-white">{selectedBill.client}</p>
                      <p className="text-[10px] text-gray-light font-bold">Bronze Member • São Paulo, SP</p>
                    </div>
                  </div>
                  <div className="h-px bg-gray-50 dark:bg-white/5"></div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-xs">
                      <span className="text-gray-medium dark:text-gray-light font-bold">E-mail para faturamento</span>
                      <span className="text-gray-dark dark:text-white font-black">contato@bella.com</span>
                    </div>
                  </div>
                </div>
              </section>

              <section className="space-y-4">
                <h3 className="text-xs font-black uppercase tracking-widest text-nexus">Histórico da Fatura</h3>
                <div className="space-y-6 relative before:absolute before:inset-y-0 before:left-[11px] before:w-px before:bg-gray-100 dark:before:bg-white/10">
                  <div className="relative pl-8 flex items-center gap-3">
                    <div className="absolute left-0 w-6 h-6 rounded-full bg-emerald-500 ring-4 ring-white dark:ring-background-cardDark z-10 flex items-center justify-center text-white shadow-lg">
                      <CheckCircle size={12} />
                    </div>
                    <div>
                      <p className="text-[11px] font-black text-gray-dark dark:text-white">Fatura Gerada</p>
                      <p className="text-[9px] text-gray-light font-bold">Emitido em {selectedBill.issueDate}</p>
                    </div>
                  </div>
                  {selectedBill.status === 'Pago' && (
                    <div className="relative pl-8 flex items-center gap-3">
                      <div className="absolute left-0 w-6 h-6 rounded-full bg-emerald-500 ring-4 ring-white dark:ring-background-cardDark z-10 flex items-center justify-center text-white shadow-lg">
                        <DollarSign size={12} />
                      </div>
                      <div>
                        <p className="text-[11px] font-black text-gray-dark dark:text-white">Pagamento Confirmado</p>
                        <p className="text-[9px] text-gray-light font-bold">Via {selectedBill.paymentMethod} • Conciliação Bancária</p>
                      </div>
                    </div>
                  )}
                </div>
              </section>

              <section className="space-y-4">
                <h3 className="text-xs font-black uppercase tracking-widest text-nexus">Documentos & Links</h3>
                <div className="grid grid-cols-2 gap-3">
                  <button className="p-4 rounded-2xl bg-gray-50 dark:bg-[#0F0F0F] border border-gray-100 dark:border-white/5 hover:border-nexus transition-all flex flex-col items-center justify-center gap-2 group">
                    <FileText size={24} className="text-blue-500 group-hover:scale-110 transition-transform" />
                    <span className="text-[10px] font-black uppercase tracking-widest text-gray-medium dark:text-gray-light">Boleto PDF</span>
                  </button>
                  <button className="p-4 rounded-2xl bg-gray-50 dark:bg-[#0F0F0F] border border-gray-100 dark:border-white/5 hover:border-nexus transition-all flex flex-col items-center justify-center gap-2 group">
                    <QrCode size={24} className="text-nexus group-hover:scale-110 transition-transform" />
                    <span className="text-[10px] font-black uppercase tracking-widest text-gray-medium dark:text-gray-light">Copia e Cola</span>
                  </button>
                </div>
              </section>
            </div>

            <div className="p-8 border-t border-gray-100 dark:border-white/5 bg-gray-50/50 dark:bg-white/2 space-y-3">
              {selectedBill.status !== 'Pago' && (
                <button className="w-full py-4 bg-emerald-500 hover:bg-emerald-600 text-white rounded-2xl font-black text-sm transition-all shadow-lg shadow-emerald-500/20 flex items-center justify-center gap-2">
                  <DollarSign size={18} /> Registrar Pagamento Manual
                </button>
              )}
              <div className="grid grid-cols-2 gap-3">
                <button className="py-4 border border-gray-200 dark:border-white/10 rounded-2xl text-xs font-black text-gray-dark dark:text-white hover:bg-white dark:hover:bg-white/5 transition-all flex items-center justify-center gap-2">
                  <MessageCircle size={16} className="text-emerald-500" /> WhatsApp
                </button>
                <button className="py-4 border border-gray-200 dark:border-white/10 rounded-2xl text-xs font-black text-gray-dark dark:text-white hover:bg-white dark:hover:bg-white/5 transition-all flex items-center justify-center gap-2">
                  <Mail size={16} className="text-blue-500" /> E-mail
                </button>
              </div>
              <button className="w-full py-3 border border-dashed border-gray-200 dark:border-white/10 rounded-2xl text-xs font-black text-gray-light hover:text-nexus transition-all flex items-center justify-center gap-2">
                <Paperclip size={14} /> Anexar Comprovante
              </button>
            </div>
          </div>
        </>
      )}

      {/* NEW BILLING MODAL */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 animate-in fade-in duration-300">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setIsModalOpen(false)}></div>
          <div className="bg-white dark:bg-background-cardDark w-full max-w-xl rounded-[40px] shadow-2xl overflow-hidden relative z-10 flex flex-col max-h-[90vh]">
            <div className="p-8 border-b border-gray-100 dark:border-white/5 flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-black text-gray-dark dark:text-white tracking-tight">Nova Cobrança</h2>
                <p className="text-sm text-gray-medium dark:text-gray-light">Gere boletos, PIX ou fatura de cartão</p>
              </div>
              <button onClick={() => setIsModalOpen(false)} className="p-2 hover:bg-gray-50 dark:hover:bg-white/5 rounded-2xl text-gray-light transition-colors">
                <X size={24} />
              </button>
            </div>
            
            <div className="flex-1 overflow-y-auto p-8 space-y-6 scrollbar-hide">
              <div className="space-y-2">
                <label className="text-xs font-black uppercase tracking-widest text-gray-light">Cliente Beneficiário</label>
                <div className="relative">
                  <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-light" />
                  <input type="text" placeholder="Nome do cliente ou CPF/CNPJ..." className="w-full bg-gray-50 dark:bg-[#0F0F0F] border-none rounded-2xl pl-10 pr-4 py-4 text-sm font-medium outline-none focus:ring-2 focus:ring-nexus/20 transition-all" />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-xs font-black uppercase tracking-widest text-gray-light">Tipo</label>
                  <select className="w-full bg-gray-50 dark:bg-[#0F0F0F] border-none rounded-2xl px-4 py-4 text-sm font-bold outline-none text-gray-medium dark:text-gray-light">
                    <option>Locação</option>
                    <option>Consumíveis</option>
                    <option>Frete</option>
                    <option>Avulso / Outros</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-black uppercase tracking-widest text-gray-light">Valor (R$)</label>
                  <input type="number" step="0.01" className="w-full bg-gray-50 dark:bg-[#0F0F0F] border-none rounded-2xl px-4 py-4 text-sm font-black text-nexus outline-none focus:ring-2 focus:ring-nexus/20" placeholder="0,00" />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-black uppercase tracking-widest text-gray-light">Descrição Detalhada</label>
                <textarea rows={2} className="w-full bg-gray-50 dark:bg-[#0F0F0F] border-none rounded-2xl px-4 py-4 text-sm font-medium outline-none focus:ring-2 focus:ring-nexus/20 resize-none" placeholder="Ex: Locação Soprano Titanium referente ao dia 12/01"></textarea>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-xs font-black uppercase tracking-widest text-gray-light">Vencimento</label>
                  <input type="date" className="w-full bg-gray-50 dark:bg-[#0F0F0F] border-none rounded-2xl px-4 py-4 text-sm font-bold outline-none text-gray-dark dark:text-white" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-black uppercase tracking-widest text-gray-light">Forma Pagamento</label>
                  <select className="w-full bg-gray-50 dark:bg-[#0F0F0F] border-none rounded-2xl px-4 py-4 text-sm font-bold outline-none text-gray-medium dark:text-gray-light">
                    <option>PIX (Imediato)</option>
                    <option>Boleto Bancário</option>
                    <option>Cartão de Crédito</option>
                    <option>Faturado / Interno</option>
                  </select>
                </div>
              </div>

              <div className="bg-nexus/5 p-4 rounded-2xl border border-nexus/10 flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-nexus text-white flex items-center justify-center">
                  <ExternalLink size={20} />
                </div>
                <div>
                  <p className="text-xs font-bold text-gray-dark dark:text-white">Gerar link de pagamento</p>
                  <p className="text-[10px] text-gray-medium dark:text-gray-light">O cliente poderá pagar por qualquer método online.</p>
                </div>
                <div className="ml-auto">
                  <input type="checkbox" defaultChecked className="rounded border-gray-300 text-nexus focus:ring-nexus w-5 h-5" />
                </div>
              </div>
            </div>

            <div className="p-8 border-t border-gray-100 dark:border-white/5 bg-gray-50/50 dark:bg-white/2 flex gap-4">
              <button onClick={() => setIsModalOpen(false)} className="flex-1 py-4 px-6 rounded-2xl text-sm font-black text-gray-medium dark:text-gray-light hover:bg-gray-100 dark:hover:bg-white/5 transition-all">
                Cancelar
              </button>
              <button onClick={() => { alert('Cobrança gerada com sucesso!'); setIsModalOpen(false); }} className="flex-[2] py-4 px-6 bg-nexus hover:bg-nexus-hover text-white rounded-2xl font-black text-sm transition-all shadow-lg shadow-orange-500/20 active:scale-95">
                Emitir Cobrança
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default FinanceiroPage;
