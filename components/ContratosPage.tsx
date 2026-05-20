import React, { useState } from 'react';
import { 
  FileSignature, FileText, Search, Filter, Plus, Clock, 
  CheckCircle, AlertTriangle, XCircle, DollarSign, FileEdit,
  MoreVertical, ChevronLeft, ChevronRight, Download, Mail, 
  Eye, ExternalLink, Check
} from 'lucide-react';

const MOCK_CONTRATOS = [
  {
    id: '1',
    numero: 'CTR-0001',
    cliente: { nome: 'Clínica Bella Pele', email: 'contato@bellapele.com' },
    locacao: { codigo: 'LOC-0001', equipamento: 'Lavieen #002' },
    vigencia: { inicio: '25/01', fim: '25/01' },
    valor: 1200,
    status: 'assinado',
    assinaturas: {
      locador: { assinado: true, data: '2026-01-24T10:30:00' },
      locatario: { assinado: true, data: '2026-01-24T14:15:00' },
    },
    createdAt: '2026-01-24T09:00:00',
  },
  {
    id: '2',
    numero: 'CTR-0002',
    cliente: { nome: 'Dra. Ana Estética', email: 'ana@estetica.com' },
    locacao: { codigo: 'LOC-0002', equipamento: 'Ultraformer #001' },
    vigencia: { inicio: '26/01', fim: '27/01' },
    valor: 2400,
    status: 'aguardando',
    assinaturas: {
      locador: { assinado: true, data: '2026-01-25T08:00:00' },
      locatario: { assinado: false },
    },
    createdAt: '2026-01-25T07:30:00',
  },
  {
    id: '3',
    numero: 'CTR-0003',
    cliente: { nome: 'Instituto Face', email: 'contato@institutoface.com' },
    locacao: { codigo: 'LOC-0003', equipamento: 'Lavieen #001' },
    vigencia: { inicio: '24/01', fim: '24/01' },
    valor: 1200,
    status: 'expirado',
    assinaturas: {
      locador: { assinado: true, data: '2026-01-20T11:00:00' },
      locatario: { assinado: false },
    },
    createdAt: '2026-01-20T10:00:00',
  },
  {
    id: '4',
    numero: 'CTR-0004',
    cliente: { nome: 'Espaço Dermato', email: 'dermato@espaco.com' },
    locacao: { codigo: 'LOC-0005', equipamento: 'Ultraformer #002' },
    vigencia: { inicio: '28/01', fim: '28/01' },
    valor: 3600,
    status: 'rascunho',
    assinaturas: {
      locador: { assinado: false },
      locatario: { assinado: false },
    },
    createdAt: '2026-01-26T09:00:00',
  },
];

const metrics = [
  { label: 'Total', value: '523', sub: 'contratos', icon: FileText, color: 'bg-indigo-500/10 text-indigo-500' },
  { label: 'Aguardando', value: '12', sub: 'assinatura', icon: Clock, color: 'bg-amber-500/10 text-amber-500' },
  { label: 'Assinados', value: '486', sub: 'este ano', icon: CheckCircle, color: 'bg-emerald-500/10 text-emerald-500' },
  { label: 'A Expirar', value: '8', sub: 'próx. 7 dias', icon: AlertTriangle, color: 'bg-red-500/10 text-red-500' },
  { label: 'Valor Total', value: 'R$ 892k', sub: 'em contratos', icon: DollarSign, color: 'bg-nexus/10 text-nexus' },
];

const statusConfig: Record<string, { label: string; color: string; icon: any }> = {
  rascunho: { label: 'Rascunho', color: 'bg-gray-100 text-gray-700 dark:bg-white/10 dark:text-gray-400', icon: FileEdit },
  aguardando: { label: 'Aguardando', color: 'bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-400', icon: Clock },
  assinado: { label: 'Assinado', color: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-400', icon: CheckCircle },
  expirado: { label: 'Expirado', color: 'bg-red-100 text-red-700 dark:bg-red-500/20 dark:text-red-400', icon: AlertTriangle },
  cancelado: { label: 'Cancelado', color: 'bg-red-100 text-red-700 dark:bg-red-500/20 dark:text-red-400', icon: XCircle },
};

const ContratosPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const tabs = [
    { id: 'all', label: 'Todos', count: 523 },
    { id: 'aguardando', label: 'Aguardando', count: 12 },
    { id: 'assinado', label: 'Assinados', count: 486 },
    { id: 'expirado', label: 'Expirados', count: 18 },
    { id: 'cancelado', label: 'Cancelados', count: 7 },
  ];

  return (
    <div className="p-4 md:p-8 space-y-8 animate-in fade-in duration-500 h-full flex flex-col overflow-hidden">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div>
          <div className="flex items-center gap-3">
            <div className="p-3 bg-nexus/10 text-nexus rounded-2xl">
              <FileSignature size={24} />
            </div>
            <div>
              <h1 className="text-3xl font-black text-gray-dark dark:text-white tracking-tight flex items-center">
                Contratos
                <span className="text-[10px] font-black bg-indigo-100 text-indigo-600 dark:bg-indigo-500/20 dark:text-indigo-400 px-2 py-1 rounded-lg ml-3 tracking-widest uppercase">
                  Documeso
                </span>
              </h1>
              <p className="text-xs text-gray-medium dark:text-gray-light font-bold mt-1 uppercase tracking-widest">
                523 contratos • Gestão completa de assinaturas
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="relative flex-1 md:w-64 lg:w-80">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-light" size={18} />
            <input 
              type="text" 
              placeholder="Buscar por contrato ou cliente..." 
              className="w-full pl-10 pr-4 py-3 bg-white dark:bg-background-cardDark border border-gray-100 dark:border-white/5 rounded-2xl text-sm outline-none focus:ring-2 focus:ring-nexus/20 transition-theme shadow-sm"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <button className="p-3 bg-white dark:bg-background-cardDark border border-gray-100 dark:border-white/5 text-gray-medium dark:text-gray-light rounded-2xl hover:text-nexus transition-all shadow-sm">
            <Filter size={18} />
          </button>
          <button className="flex items-center gap-2 bg-nexus hover:bg-nexus-hover text-white px-6 py-3 rounded-2xl font-black text-sm transition-all shadow-lg shadow-orange-500/20 active:scale-95 whitespace-nowrap">
            <Plus size={20} />
            Novo Contrato
          </button>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
        {metrics.map((m, i) => (
          <div key={i} className="bg-white dark:bg-background-cardDark p-5 rounded-[32px] border border-gray-100 dark:border-white/5 shadow-sm transition-theme group relative overflow-hidden">
            <div className="flex items-center justify-between mb-4">
              <div className={`p-2.5 rounded-2xl ${m.color} shadow-sm group-hover:scale-110 transition-transform`}>
                <m.icon size={20} />
              </div>
            </div>
            <p className="text-[10px] font-black text-gray-light uppercase tracking-widest">{m.label}</p>
            <h3 className="text-2xl font-black text-gray-dark dark:text-white mt-1 leading-none">{m.value}</h3>
            <p className="text-[10px] font-bold text-gray-medium dark:text-gray-light mt-2 uppercase tracking-tighter">{m.sub}</p>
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
                <th className="px-6 py-4 font-black">Número</th>
                <th className="px-6 py-4 font-black">Cliente</th>
                <th className="px-6 py-4 font-black text-center">Locação</th>
                <th className="px-6 py-4 font-black text-center">Vigência</th>
                <th className="px-6 py-4 font-black text-right">Valor</th>
                <th className="px-6 py-4 font-black text-center">Status</th>
                <th className="px-6 py-4 font-black">Assinaturas</th>
                <th className="px-6 py-4 font-black text-right">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50 dark:divide-white/5">
              {MOCK_CONTRATOS.map((ctr) => (
                <tr 
                  key={ctr.id} 
                  className="hover:bg-gray-50 dark:hover:bg-white/5 transition-colors cursor-pointer group"
                >
                  <td className="px-6 py-5">
                    <p className="text-xs font-black text-gray-dark dark:text-white group-hover:text-nexus transition-colors">{ctr.numero}</p>
                    <p className="text-[9px] text-gray-light font-bold uppercase mt-1 tracking-tighter">Documeso ID: #8822</p>
                  </td>
                  <td className="px-6 py-5">
                    <p className="text-sm font-bold text-gray-dark dark:text-white leading-tight">{ctr.cliente.nome}</p>
                    <p className="text-[10px] text-gray-light font-medium">{ctr.cliente.email}</p>
                  </td>
                  <td className="px-6 py-5 text-center">
                    <span className="px-2 py-1 bg-gray-100 dark:bg-white/5 rounded-lg text-[10px] font-bold text-gray-medium dark:text-gray-400">
                      {ctr.locacao.codigo}
                    </span>
                  </td>
                  <td className="px-6 py-5 text-center">
                    <p className="text-xs font-black text-gray-dark dark:text-white">{ctr.vigencia.inicio} - {ctr.vigencia.fim}</p>
                    <p className="text-[9px] text-gray-light font-bold uppercase mt-1">Jan 2026</p>
                  </td>
                  <td className="px-6 py-5 text-right">
                    <p className="text-sm font-black text-gray-dark dark:text-white">R$ {ctr.valor.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</p>
                  </td>
                  <td className="px-6 py-5 text-center">
                    <span className={`px-2.5 py-1 rounded-lg text-[10px] font-black uppercase tracking-wider flex items-center justify-center gap-1.5 ${statusConfig[ctr.status].color}`}>
                      {React.createElement(statusConfig[ctr.status].icon, { size: 12 })}
                      {statusConfig[ctr.status].label}
                    </span>
                  </td>
                  <td className="px-6 py-5">
                    <div className="flex items-center gap-3">
                      <div className="flex items-center gap-1" title={ctr.assinaturas.locador.assinado ? `Assinado em ${ctr.assinaturas.locador.data}` : 'Pendente'}>
                        <div className={`w-6 h-6 rounded-full flex items-center justify-center ${ctr.assinaturas.locador.assinado ? 'bg-emerald-100 dark:bg-emerald-500/20 text-emerald-600' : 'bg-gray-100 dark:bg-white/5 text-gray-400'}`}>
                          {ctr.assinaturas.locador.assinado ? <Check size={12} /> : <Clock size={12} />}
                        </div>
                        <span className="text-[8px] font-black text-gray-light uppercase tracking-tighter">Locador</span>
                      </div>
                      <div className="flex items-center gap-1" title={ctr.assinaturas.locatario.assinado ? `Assinado em ${ctr.assinaturas.locatario.data}` : 'Pendente'}>
                        <div className={`w-6 h-6 rounded-full flex items-center justify-center ${ctr.assinaturas.locatario.assinado ? 'bg-emerald-100 dark:bg-emerald-500/20 text-emerald-600' : 'bg-amber-100 dark:bg-amber-500/20 text-amber-600'}`}>
                          {ctr.assinaturas.locatario.assinado ? <Check size={12} /> : <Clock size={12} />}
                        </div>
                        <span className="text-[8px] font-black text-gray-light uppercase tracking-tighter">Locatário</span>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-5 text-right">
                    <div className="flex items-center justify-end gap-1">
                      <button title="Ver Contrato" className="p-2 text-gray-light hover:text-nexus transition-colors rounded-xl hover:bg-nexus/5 opacity-0 group-hover:opacity-100">
                        <Eye size={16} />
                      </button>
                      <button title="Baixar PDF" className="p-2 text-gray-light hover:text-nexus transition-colors rounded-xl hover:bg-nexus/5 opacity-0 group-hover:opacity-100">
                        <Download size={16} />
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
            Mostrando 1-20 de 523 contratos
          </p>
          <div className="flex items-center gap-2">
            <button className="p-2 rounded-xl bg-white dark:bg-background-cardDark border border-gray-100 dark:border-white/5 text-gray-light hover:text-nexus transition-all shadow-sm disabled:opacity-30" disabled>
              <ChevronLeft size={18} />
            </button>
            <div className="flex items-center gap-1">
              {[1, 2, 3, '...', 27].map((p, i) => (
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
    </div>
  );
};

export default ContratosPage;