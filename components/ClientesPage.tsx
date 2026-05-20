
import React, { useState } from 'react';
import { 
  Users, 
  UserPlus, 
  Search, 
  Filter, 
  MoreVertical, 
  ChevronRight, 
  Phone, 
  MapPin, 
  TrendingUp, 
  Clock, 
  Mail, 
  FileText, 
  MessageCircle, 
  Plus, 
  X,
  User,
  Building2,
  DollarSign,
  BarChart2,
  Calendar,
  CreditCard,
  Edit2
} from 'lucide-react';

type ClientTier = 'Bronze' | 'Prata' | 'Ouro' | 'Diamante';
type ClientType = 'PF' | 'PJ';

interface Client {
  id: string;
  name: string;
  type: ClientType;
  phone: string;
  email: string;
  city: string;
  uf: string;
  tier: ClientTier;
  totalRentals: number;
  lastRentalDate: string;
  status: 'Ativo' | 'Inativo';
  cnpj?: string;
  cpf?: string;
  address?: string;
}

const MOCK_CLIENTS: Client[] = [
  { id: '1', name: 'Clínica Bella', type: 'PJ', phone: '(11) 98888-7777', email: 'contato@bellaclinic.com', city: 'São Paulo', uf: 'SP', tier: 'Diamante', totalRentals: 42, lastRentalDate: '2026-01-10', status: 'Ativo', cnpj: '12.345.678/0001-90', address: 'Av. Paulista, 1000' },
  { id: '2', name: 'Dra. Heloísa Ramos', type: 'PF', phone: '(11) 97777-6666', email: 'heloisa.estetica@gmail.com', city: 'São Paulo', uf: 'SP', tier: 'Ouro', totalRentals: 28, lastRentalDate: '2026-01-12', status: 'Ativo', cpf: '123.456.789-00', address: 'Rua Oscar Freire, 500' },
  { id: '3', name: 'Estética Zen Ltda', type: 'PJ', phone: '(21) 96666-5555', email: 'adm@zenestetica.com', city: 'Rio de Janeiro', uf: 'RJ', tier: 'Prata', totalRentals: 15, lastRentalDate: '2025-12-20', status: 'Ativo', cnpj: '98.765.432/0001-11', address: 'Av. Atlântica, 200' },
  { id: '4', name: 'Skin Care Center', type: 'PJ', phone: '(31) 95555-4444', email: 'info@skincare.com', city: 'Belo Horizonte', uf: 'MG', tier: 'Bronze', totalRentals: 8, lastRentalDate: '2026-01-05', status: 'Ativo', cnpj: '45.678.901/0001-22', address: 'Rua da Bahia, 123' },
  { id: '5', name: 'Dra. Paula Oliveira', type: 'PF', phone: '(41) 94444-3333', email: 'paula.dermato@outlook.com', city: 'Curitiba', uf: 'PR', tier: 'Diamante', totalRentals: 35, lastRentalDate: '2026-01-11', status: 'Ativo', cpf: '987.654.321-11', address: 'Av. Sete de Setembro, 4500' },
  { id: '6', name: 'Medical Spa', type: 'PJ', phone: '(51) 93333-2222', email: 'recepcao@medicalspa.com.br', city: 'Porto Alegre', uf: 'RS', tier: 'Ouro', totalRentals: 22, lastRentalDate: '2025-11-15', status: 'Inativo', cnpj: '11.222.333/0001-44', address: 'Rua Mostardeiro, 150' },
  { id: '7', name: 'Clínica Flor da Pele', type: 'PJ', phone: '(62) 92222-1111', email: 'flor@pelesaudavel.com', city: 'Goiânia', uf: 'GO', tier: 'Prata', totalRentals: 12, lastRentalDate: '2026-01-08', status: 'Ativo', cnpj: '55.444.333/0001-66', address: 'Av. 85, 900' },
  { id: '8', name: 'Dr. Marcos Santos', type: 'PF', phone: '(11) 91111-0000', email: 'marcos.santos@uol.com.br', city: 'Campinas', uf: 'SP', tier: 'Bronze', totalRentals: 4, lastRentalDate: '2025-12-01', status: 'Ativo', cpf: '444.555.666-77', address: 'Rua Barão de Itatiba, 12' },
  { id: '9', name: 'Estética Avançada', type: 'PJ', phone: '(19) 90000-9999', email: 'gerencia@avancadaestetica.com', city: 'Sorocaba', uf: 'SP', tier: 'Diamante', totalRentals: 56, lastRentalDate: '2026-01-13', status: 'Ativo', cnpj: '88.777.666/0001-55', address: 'Rua 15 de Novembro, 88' },
  { id: '10', name: 'Dra. Marina Costa', type: 'PF', phone: '(27) 98989-8989', email: 'marina.dermato@terra.com.br', city: 'Vitória', uf: 'ES', tier: 'Ouro', totalRentals: 19, lastRentalDate: '2026-01-09', status: 'Ativo', cpf: '111.222.333-44', address: 'Praça do Papa, 55' },
];

const ClientesPage: React.FC<{ onNewRental: () => void }> = ({ onNewRental }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedClient, setSelectedClient] = useState<Client | null>(null);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [clientType, setClientType] = useState<ClientType>('PJ');

  const getTierBadge = (tier: ClientTier) => {
    switch (tier) {
      case 'Bronze': return 'bg-gray-100 text-gray-600 dark:bg-white/5 dark:text-gray-400';
      case 'Prata': return 'bg-slate-100 text-slate-600 dark:bg-slate-500/10 dark:text-slate-400';
      case 'Ouro': return 'bg-amber-50 text-amber-600 dark:bg-amber-500/10 dark:text-amber-400';
      case 'Diamante': return 'bg-blue-50 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400';
    }
  };

  const getDiscount = (tier: ClientTier) => {
    switch (tier) {
      case 'Bronze': return 'Preço Cheio';
      case 'Prata': return '10% OFF';
      case 'Ouro': return '20% OFF';
      case 'Diamante': return '30% OFF';
    }
  };

  const stats = [
    { label: 'Total Clientes', value: '1,248', icon: <Users size={20} />, change: '+4.5%', isPos: true },
    { label: 'Novos no Mês', value: '32', icon: <UserPlus size={20} />, change: '+12%', isPos: true },
    { label: 'Ativos (90d)', value: '856', icon: <TrendingUp size={20} />, change: '+2.1%', isPos: true },
    { label: 'Ticket Médio', value: 'R$ 2.450', icon: <DollarSign size={20} />, change: '-1.2%', isPos: false },
  ];

  return (
    <div className="p-4 md:p-8 space-y-8 animate-in fade-in duration-500">
      {/* Header Area */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-black text-gray-dark dark:text-white tracking-tight">Clientes</h1>
          <p className="text-sm text-gray-medium dark:text-gray-light mt-1">
            <span className="font-bold text-nexus">{MOCK_CLIENTS.length}</span> clientes registrados na sua base
          </p>
        </div>
        <button 
          onClick={() => setIsFormOpen(true)}
          className="flex items-center justify-center gap-2 bg-nexus hover:bg-nexus-hover text-white px-6 py-3 rounded-2xl font-bold transition-all shadow-lg shadow-orange-500/20 active:scale-95 whitespace-nowrap"
        >
          <Plus size={20} />
          Novo Cliente
        </button>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        {stats.map((stat, i) => (
          <div key={i} className="bg-white dark:bg-background-cardDark p-5 rounded-3xl border border-gray-100 dark:border-white/5 shadow-sm transition-theme">
            <div className="flex items-center justify-between mb-3">
              <div className="p-2.5 rounded-2xl bg-nexus/10 text-nexus">
                {stat.icon}
              </div>
              <span className={`text-[10px] font-black px-2 py-1 rounded-lg ${stat.isPos ? 'bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10' : 'bg-rose-50 text-rose-600 dark:bg-rose-500/10'}`}>
                {stat.change}
              </span>
            </div>
            <p className="text-[10px] font-bold text-gray-light uppercase tracking-widest">{stat.label}</p>
            <h3 className="text-2xl font-black text-gray-dark dark:text-white mt-1">{stat.value}</h3>
          </div>
        ))}
      </div>

      {/* Filters & Search */}
      <div className="bg-white dark:bg-background-cardDark p-4 rounded-3xl border border-gray-100 dark:border-white/5 shadow-sm flex flex-col md:flex-row items-center gap-4 transition-theme">
        <div className="relative flex-1 w-full">
          <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-light" />
          <input 
            type="text" 
            placeholder="Buscar por nome, documento ou telefone..." 
            className="w-full bg-gray-50 dark:bg-[#0F0F0F] border-none rounded-2xl pl-10 pr-4 py-3 text-sm focus:ring-2 focus:ring-nexus/20 outline-none transition-theme"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="flex items-center gap-3 w-full md:w-auto overflow-x-auto pb-1 md:pb-0 scrollbar-hide">
          <select className="bg-gray-50 dark:bg-[#0F0F0F] border-none rounded-2xl px-4 py-3 text-xs font-bold outline-none text-gray-medium dark:text-gray-light cursor-pointer">
            <option>Tipo: Todos</option>
            <option>Pessoa Jurídica</option>
            <option>Pessoa Física</option>
          </select>
          <select className="bg-gray-50 dark:bg-[#0F0F0F] border-none rounded-2xl px-4 py-3 text-xs font-bold outline-none text-gray-medium dark:text-gray-light cursor-pointer">
            <option>Faixa: Todas</option>
            <option>Bronze</option>
            <option>Prata</option>
            <option>Ouro</option>
            <option>Diamante</option>
          </select>
          <button className="p-3 rounded-2xl bg-gray-50 dark:bg-[#0F0F0F] text-gray-medium dark:text-gray-light hover:text-nexus transition-colors">
            <Filter size={18} />
          </button>
        </div>
      </div>

      {/* Table View */}
      <div className="bg-white dark:bg-background-cardDark rounded-3xl border border-gray-100 dark:border-white/5 shadow-sm overflow-hidden transition-theme">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="text-[10px] uppercase tracking-wider text-gray-light border-b border-gray-50 dark:border-white/5 bg-gray-50/50 dark:bg-white/2">
                <th className="px-6 py-4 font-black">Cliente</th>
                <th className="px-6 py-4 font-black">Contato</th>
                <th className="px-6 py-4 font-black">Localização</th>
                <th className="px-6 py-4 font-black text-center">Faixa</th>
                <th className="px-6 py-4 font-black text-center">Locações</th>
                <th className="px-6 py-4 font-black text-center">Status</th>
                <th className="px-6 py-4 font-black text-right">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50 dark:divide-white/5">
              {MOCK_CLIENTS.map((client) => (
                <tr 
                  key={client.id} 
                  className="hover:bg-gray-50 dark:hover:bg-white/5 transition-colors cursor-pointer group"
                  onClick={() => setSelectedClient(client)}
                >
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-nexus text-white flex items-center justify-center font-bold text-sm shadow-sm">
                        {client.name.charAt(0)}
                      </div>
                      <div>
                        <p className="text-sm font-bold text-gray-dark dark:text-white group-hover:text-nexus transition-colors">{client.name}</p>
                        <span className={`text-[8px] font-black px-1.5 py-0.5 rounded uppercase tracking-tighter ${client.type === 'PJ' ? 'bg-blue-100 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400' : 'bg-purple-100 text-purple-600 dark:bg-purple-500/10 dark:text-purple-400'}`}>
                          {client.type}
                        </span>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-xs font-medium text-gray-dark dark:text-white flex items-center gap-1.5">
                      <Phone size={12} className="text-gray-light" /> {client.phone}
                    </p>
                    <p className="text-[10px] text-gray-light mt-0.5">{client.email}</p>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-xs font-medium text-gray-dark dark:text-white">{client.city}</p>
                    <p className="text-[10px] text-gray-light font-bold">{client.uf}</p>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <div className={`inline-block px-2 py-1 rounded-lg text-[10px] font-black uppercase tracking-wider ${getTierBadge(client.tier)}`}>
                      {client.tier}
                    </div>
                    <p className="text-[8px] text-gray-light mt-1 font-bold">{getDiscount(client.tier)}</p>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <p className="text-sm font-black text-gray-dark dark:text-white">{client.totalRentals}</p>
                    <p className="text-[10px] text-gray-light font-medium">u. {client.lastRentalDate}</p>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold ${client.status === 'Ativo' ? 'text-emerald-500 bg-emerald-50 dark:bg-emerald-500/10' : 'text-gray-400 bg-gray-50 dark:bg-white/5'}`}>
                      <span className={`w-1.5 h-1.5 rounded-full ${client.status === 'Ativo' ? 'bg-emerald-500' : 'bg-gray-400'}`}></span>
                      {client.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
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

      {/* NEW CLIENT FORM MODAL */}
      {isFormOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 animate-in fade-in duration-300">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setIsFormOpen(false)}></div>
          <div className="bg-white dark:bg-background-cardDark w-full max-w-2xl rounded-[32px] shadow-2xl overflow-hidden relative z-10 flex flex-col max-h-[90vh]">
            <div className="p-8 border-b border-gray-100 dark:border-white/5 flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-black text-gray-dark dark:text-white tracking-tight">Novo Cliente</h2>
                <p className="text-sm text-gray-medium dark:text-gray-light">Cadastre um novo perfil na base LOCUS</p>
              </div>
              <button onClick={() => setIsFormOpen(false)} className="p-2 hover:bg-gray-50 dark:hover:bg-white/5 rounded-2xl text-gray-light transition-colors">
                <X size={24} />
              </button>
            </div>
            
            <div className="flex-1 overflow-y-auto p-8 space-y-6 scrollbar-hide">
              {/* Type Toggle */}
              <div className="flex bg-gray-50 dark:bg-[#0F0F0F] p-1.5 rounded-2xl w-fit">
                <button 
                  onClick={() => setClientType('PJ')}
                  className={`px-6 py-2.5 rounded-xl text-sm font-black transition-all ${clientType === 'PJ' ? 'bg-white dark:bg-background-cardDark text-nexus shadow-sm' : 'text-gray-medium dark:text-gray-light'}`}
                >
                  Pessoa Jurídica
                </button>
                <button 
                  onClick={() => setClientType('PF')}
                  className={`px-6 py-2.5 rounded-xl text-sm font-black transition-all ${clientType === 'PF' ? 'bg-white dark:bg-background-cardDark text-nexus shadow-sm' : 'text-gray-medium dark:text-gray-light'}`}
                >
                  Pessoa Física
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-black uppercase tracking-widest text-gray-light">{clientType === 'PJ' ? 'Razão Social' : 'Nome Completo'}</label>
                  <input type="text" className="w-full bg-gray-50 dark:bg-[#0F0F0F] border-none rounded-2xl px-4 py-3.5 text-sm font-medium outline-none focus:ring-2 focus:ring-nexus/20" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-black uppercase tracking-widest text-gray-light">{clientType === 'PJ' ? 'CNPJ' : 'CPF'}</label>
                  <input type="text" className="w-full bg-gray-50 dark:bg-[#0F0F0F] border-none rounded-2xl px-4 py-3.5 text-sm font-medium outline-none focus:ring-2 focus:ring-nexus/20" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-black uppercase tracking-widest text-gray-light">E-mail</label>
                  <input type="email" className="w-full bg-gray-50 dark:bg-[#0F0F0F] border-none rounded-2xl px-4 py-3.5 text-sm font-medium outline-none focus:ring-2 focus:ring-nexus/20" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-black uppercase tracking-widest text-gray-light">Telefone / WhatsApp</label>
                  <input type="text" className="w-full bg-gray-50 dark:bg-[#0F0F0F] border-none rounded-2xl px-4 py-3.5 text-sm font-medium outline-none focus:ring-2 focus:ring-nexus/20" />
                </div>
                <div className="space-y-2 md:col-span-2">
                  <label className="text-xs font-black uppercase tracking-widest text-gray-light">Endereço Completo</label>
                  <input type="text" className="w-full bg-gray-50 dark:bg-[#0F0F0F] border-none rounded-2xl px-4 py-3.5 text-sm font-medium outline-none focus:ring-2 focus:ring-nexus/20" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-black uppercase tracking-widest text-gray-light">Faixa de Preço</label>
                  <select className="w-full bg-gray-50 dark:bg-[#0F0F0F] border-none rounded-2xl px-4 py-3.5 text-sm font-bold outline-none text-gray-medium dark:text-gray-light">
                    <option>Bronze (Preço Cheio)</option>
                    <option>Prata (10% OFF)</option>
                    <option>Ouro (20% OFF)</option>
                    <option>Diamante (30% OFF)</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-black uppercase tracking-widest text-gray-light">Cidade / UF</label>
                  <div className="flex gap-3">
                    <input type="text" className="flex-1 bg-gray-50 dark:bg-[#0F0F0F] border-none rounded-2xl px-4 py-3.5 text-sm font-medium outline-none focus:ring-2 focus:ring-nexus/20" placeholder="Cidade" />
                    <input type="text" className="w-20 bg-gray-50 dark:bg-[#0F0F0F] border-none rounded-2xl px-4 py-3.5 text-sm font-medium outline-none focus:ring-2 focus:ring-nexus/20" placeholder="UF" />
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-black uppercase tracking-widest text-gray-light">Observações Internas</label>
                <textarea rows={3} className="w-full bg-gray-50 dark:bg-[#0F0F0F] border-none rounded-2xl px-4 py-3.5 text-sm font-medium outline-none focus:ring-2 focus:ring-nexus/20 resize-none"></textarea>
              </div>
            </div>

            <div className="p-8 border-t border-gray-100 dark:border-white/5 bg-gray-50/50 dark:bg-white/2 flex gap-4">
              <button onClick={() => setIsFormOpen(false)} className="flex-1 py-4 px-6 rounded-2xl text-sm font-black text-gray-medium dark:text-gray-light hover:bg-gray-100 dark:hover:bg-white/5 transition-all">
                Cancelar
              </button>
              <button onClick={() => { alert('Cliente salvo com sucesso!'); setIsFormOpen(false); }} className="flex-[2] py-4 px-6 bg-nexus hover:bg-nexus-hover text-white rounded-2xl font-black text-sm transition-all shadow-lg shadow-orange-500/20 active:scale-95">
                Salvar Cliente
              </button>
            </div>
          </div>
        </div>
      )}

      {/* CLIENT DETAILS DRAWER */}
      {selectedClient && (
        <>
          <div className="fixed inset-0 z-[100] bg-black/50 backdrop-blur-sm animate-in fade-in duration-300" onClick={() => setSelectedClient(null)}></div>
          <div className="fixed inset-y-0 right-0 z-[110] w-full sm:w-[500px] bg-white dark:bg-background-cardDark shadow-2xl animate-in slide-in-from-right duration-500 transition-theme flex flex-col">
            <div className="p-8 border-b border-gray-100 dark:border-white/5 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-nexus text-white flex items-center justify-center font-black text-xl shadow-lg shadow-orange-500/10">
                  {selectedClient.name.charAt(0)}
                </div>
                <div>
                  <h2 className="text-xl font-black text-gray-dark dark:text-white leading-tight tracking-tight">{selectedClient.name}</h2>
                  <div className={`mt-1 inline-block px-2 py-0.5 rounded-lg text-[8px] font-black uppercase tracking-widest ${getTierBadge(selectedClient.tier)}`}>
                    Faixa {selectedClient.tier}
                  </div>
                </div>
              </div>
              <button onClick={() => setSelectedClient(null)} className="p-2 hover:bg-gray-50 dark:hover:bg-white/5 rounded-2xl text-gray-light transition-colors">
                <X size={24} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-8 space-y-8 scrollbar-hide">
              {/* Quick Info Grid */}
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-gray-50 dark:bg-[#0F0F0F] p-4 rounded-2xl border border-gray-100 dark:border-white/5">
                  <p className="text-[10px] font-bold text-gray-light uppercase tracking-widest mb-1">Total Locado</p>
                  <p className="text-xl font-black text-gray-dark dark:text-white">R$ 48.590</p>
                </div>
                <div className="bg-gray-50 dark:bg-[#0F0F0F] p-4 rounded-2xl border border-gray-100 dark:border-white/5">
                  <p className="text-[10px] font-bold text-gray-light uppercase tracking-widest mb-1">Status</p>
                  <p className={`text-xl font-black ${selectedClient.status === 'Ativo' ? 'text-emerald-500' : 'text-gray-400'}`}>{selectedClient.status}</p>
                </div>
              </div>

              {/* Data Tabs Area */}
              <div className="space-y-6">
                <section className="space-y-4">
                  <h3 className="text-xs font-black uppercase tracking-widest text-nexus">Dados Cadastrais</h3>
                  <div className="grid gap-3">
                    <div className="flex justify-between items-center py-2 border-b border-gray-50 dark:border-white/2">
                      <span className="text-xs text-gray-medium dark:text-gray-light font-bold">{selectedClient.type === 'PJ' ? 'CNPJ' : 'CPF'}</span>
                      <span className="text-xs text-gray-dark dark:text-white font-black">{selectedClient.type === 'PJ' ? selectedClient.cnpj : selectedClient.cpf}</span>
                    </div>
                    <div className="flex justify-between items-center py-2 border-b border-gray-50 dark:border-white/2">
                      <span className="text-xs text-gray-medium dark:text-gray-light font-bold">Email</span>
                      <span className="text-xs text-gray-dark dark:text-white font-black">{selectedClient.email}</span>
                    </div>
                    <div className="flex justify-between items-center py-2 border-b border-gray-50 dark:border-white/2">
                      <span className="text-xs text-gray-medium dark:text-gray-light font-bold">Telefone</span>
                      <span className="text-xs text-gray-dark dark:text-white font-black">{selectedClient.phone}</span>
                    </div>
                    <div className="flex flex-col py-2 border-b border-gray-50 dark:border-white/2">
                      <span className="text-xs text-gray-medium dark:text-gray-light font-bold">Endereço</span>
                      <span className="text-xs text-gray-dark dark:text-white font-black mt-1 leading-relaxed">{selectedClient.address}, {selectedClient.city} - {selectedClient.uf}</span>
                    </div>
                  </div>
                </section>

                <section className="space-y-4">
                  <h3 className="text-xs font-black uppercase tracking-widest text-nexus">Histórico Recente</h3>
                  <div className="space-y-3">
                    {[1, 2, 3].map(i => (
                      <div key={i} className="p-4 rounded-2xl bg-white dark:bg-white/2 border border-gray-50 dark:border-white/5 flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-lg bg-gray-50 dark:bg-[#0F0F0F] flex items-center justify-center text-gray-medium dark:text-gray-light">
                            <Calendar size={16} />
                          </div>
                          <div>
                            <p className="text-[11px] font-black text-gray-dark dark:text-white">Locação #{8820 + i}</p>
                            <p className="text-[9px] text-gray-light font-bold">Jan 2026 • Soprano Titanium</p>
                          </div>
                        </div>
                        <span className="text-[11px] font-black text-nexus">R$ 1.200</span>
                      </div>
                    ))}
                  </div>
                  <button className="w-full py-2 text-[10px] font-black text-gray-light hover:text-nexus transition-colors flex items-center justify-center gap-1.5 uppercase tracking-widest">
                    Ver histórico completo <ChevronRight size={14} />
                  </button>
                </section>

                <section className="space-y-4">
                  <h3 className="text-xs font-black uppercase tracking-widest text-nexus">Estatísticas de Uso</h3>
                  <div className="p-4 rounded-2xl bg-gray-50 dark:bg-[#0F0F0F] space-y-4">
                    <div className="space-y-1">
                      <div className="flex justify-between text-[10px] font-black text-gray-medium dark:text-gray-light mb-1 uppercase">
                        <span>Frequência Mensal</span>
                        <span>Alta (85%)</span>
                      </div>
                      <div className="w-full h-1.5 bg-gray-200 dark:bg-white/5 rounded-full overflow-hidden">
                        <div className="w-[85%] h-full bg-emerald-500 rounded-full"></div>
                      </div>
                    </div>
                    <div className="flex items-center justify-between text-xs font-bold text-gray-dark dark:text-white">
                      <span className="flex items-center gap-1.5"><BarChart2 size={14} className="text-nexus" /> Equip. Favorito</span>
                      <span className="text-nexus">Ultraformer III</span>
                    </div>
                  </div>
                </section>
              </div>
            </div>

            <div className="p-8 border-t border-gray-100 dark:border-white/5 bg-gray-50/50 dark:bg-white/2 space-y-3">
              <button 
                onClick={() => { setSelectedClient(null); onNewRental(); }}
                className="w-full py-4 bg-nexus hover:bg-nexus-hover text-white rounded-2xl font-black text-sm transition-all shadow-lg shadow-orange-500/20 flex items-center justify-center gap-2"
              >
                <Plus size={18} /> Nova Locação
              </button>
              <div className="grid grid-cols-2 gap-3">
                <button className="py-3 border border-gray-200 dark:border-white/10 rounded-2xl text-xs font-black text-gray-dark dark:text-white hover:bg-white dark:hover:bg-white/5 transition-all flex items-center justify-center gap-2">
                  <Edit2 size={14} /> Editar
                </button>
                <button className="py-3 border border-gray-200 dark:border-white/10 rounded-2xl text-xs font-black text-gray-dark dark:text-white hover:bg-white dark:hover:bg-white/5 transition-all flex items-center justify-center gap-2 text-emerald-500">
                  <MessageCircle size={14} /> WhatsApp
                </button>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default ClientesPage;
