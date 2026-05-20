
import React, { useState } from 'react';
import { 
  Search, Filter, Mail, Tag, UserPlus, Trash2, MoreVertical,
  ChevronLeft, ChevronRight, MessageCircle, Instagram, Globe,
  Users, Phone, Star, Flame, Check, MapPin, Target
} from 'lucide-react';

interface LeadsListProps {
  onOpenLead: (leadId: string) => void;
}

const MOCK_LEADS = [
  {
    id: 'l1',
    company: 'Clínica Bella Pele',
    contact: 'Maria Silva',
    phone: '(11) 99999-9999',
    email: 'maria@bellapele.com.br',
    location: 'São Paulo, SP',
    interest: 'Lavieen',
    locationType: 'Mensal',
    value: 4500,
    stage: 'proposta',
    temperature: 'hot',
    channel: 'whatsapp',
    lastContact: '2026-01-25T14:32:00',
    assignedTo: { name: 'João Silva', avatar: 'JS' },
    tags: ['VIP', 'IMCAS'],
    unreadMessages: 3,
  },
  {
    id: 'l2',
    company: 'Dra. Ana Estética',
    contact: 'Ana Luiza',
    phone: '(41) 98888-8888',
    email: 'ana@anastetica.com',
    location: 'Curitiba, PR',
    interest: 'Ultraformer',
    locationType: 'Diária',
    value: 3800,
    stage: 'primeiro_contato',
    temperature: 'warm',
    channel: 'instagram',
    lastContact: '2026-01-25T10:15:00',
    assignedTo: { name: 'Pedro Lima', avatar: 'PL' },
    tags: [],
    unreadMessages: 0,
  },
];

const stageConfig: Record<string, { label: string; color: string }> = {
  novo_lead: { label: 'Novo Lead', color: 'bg-indigo-100 text-indigo-700 dark:bg-indigo-500/20 dark:text-indigo-400' },
  primeiro_contato: { label: '1º Contato', color: 'bg-violet-100 text-violet-700 dark:bg-violet-500/20 dark:text-violet-400' },
  apresentacao: { label: 'Apresentação', color: 'bg-pink-100 text-pink-700 dark:bg-pink-500/20 dark:text-pink-400' },
  proposta: { label: 'Proposta', color: 'bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-400' },
  negociacao: { label: 'Negociação', color: 'bg-blue-100 text-blue-700 dark:bg-blue-500/20 dark:text-blue-400' },
  ganho: { label: 'Ganho', color: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-400' },
  perdido: { label: 'Perdido', color: 'bg-red-100 text-red-700 dark:bg-red-500/20 dark:text-red-400' },
};

const temperatureIcons: Record<string, string> = {
  hot: '🔥🔥🔥',
  warm: '🔥🔥',
  cold: '🔥',
};

const LeadsList: React.FC<LeadsListProps> = ({ onOpenLead }) => {
  const [selectedLeads, setSelectedLeads] = useState<string[]>([]);
  const [searchTerm, setSearchTerm] = useState('');

  const toggleSelectAll = () => {
    if (selectedLeads.length === MOCK_LEADS.length) {
      setSelectedLeads([]);
    } else {
      setSelectedLeads(MOCK_LEADS.map(l => l.id));
    }
  };

  const toggleSelectOne = (id: string) => {
    if (selectedLeads.includes(id)) {
      setSelectedLeads(selectedLeads.filter(lId => lId !== id));
    } else {
      setSelectedLeads([...selectedLeads, id]);
    }
  };

  const getChannelIcon = (channel: string) => {
    switch (channel) {
      case 'whatsapp':
        return (
          <div className="w-8 h-8 rounded-full bg-[#25D366]/10 flex items-center justify-center">
            <MessageCircle size={14} className="text-[#25D366]" fill="currentColor" />
          </div>
        );
      case 'instagram':
        return (
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-500/10 to-pink-500/10 flex items-center justify-center">
            <Instagram size={14} className="text-pink-500" />
          </div>
        );
      default:
        return (
          <div className="w-8 h-8 rounded-full bg-blue-500/10 flex items-center justify-center">
            <Globe size={14} className="text-blue-500" />
          </div>
        );
    }
  };

  return (
    <div className="space-y-4 animate-in fade-in duration-500 flex flex-col h-full">
      {/* Toolbar - Stack on mobile */}
      <div className="bg-white dark:bg-background-cardDark p-4 rounded-[24px] border border-gray-100 dark:border-white/5 shadow-sm transition-theme flex flex-col gap-4">
        <div className="flex flex-col md:flex-row md:items-center gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-light" size={18} />
            <input 
              type="text" 
              placeholder="Buscar lead..." 
              className="w-full pl-10 pr-4 py-3 bg-gray-50 dark:bg-[#0F0F0F] rounded-xl text-sm outline-none focus:ring-2 focus:ring-nexus/20 transition-theme"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <button className="p-3 bg-gray-50 dark:bg-[#0F0F0F] text-gray-medium rounded-xl border border-transparent md:border-gray-100 md:dark:border-white/5 flex items-center justify-center gap-2 font-black text-[10px] uppercase tracking-widest px-6">
            <Filter size={16} /> Filtros
          </button>
        </div>

        {/* Bulk Actions Area */}
        {selectedLeads.length > 0 && (
          <div className="flex items-center justify-between px-2 py-3 bg-nexus/5 rounded-2xl border border-nexus/10">
            <span className="text-[10px] font-black text-nexus uppercase tracking-widest pl-2">
              {selectedLeads.length} selecionados
            </span>
            <div className="flex items-center gap-2">
              <button className="p-2 bg-white dark:bg-[#1A1A1A] rounded-lg text-gray-medium hover:text-nexus shadow-sm"><Mail size={14} /></button>
              <button className="p-2 bg-rose-50 text-rose-600 rounded-lg shadow-sm"><Trash2 size={14} /></button>
            </div>
          </div>
        )}
      </div>

      {/* Table Container - Horizontal scroll restricted on mobile */}
      <div className="bg-white dark:bg-background-cardDark rounded-[32px] border border-gray-100 dark:border-white/5 overflow-hidden transition-theme flex flex-col flex-1 shadow-sm">
        <div className="overflow-x-auto scrollbar-hide flex-1">
          <table className="w-full text-left min-w-[600px] md:min-w-full">
            <thead className="bg-gray-50/50 dark:bg-white/2 sticky top-0 z-10">
              <tr className="text-[10px] uppercase tracking-wider text-gray-light border-b border-gray-100 dark:border-white/5">
                <th className="px-6 py-5 w-12 text-center">
                   <input type="checkbox" className="w-4 h-4 rounded border-gray-300 text-nexus focus:ring-nexus" />
                </th>
                <th className="px-4 py-5 font-black">Lead / Empresa</th>
                <th className="px-4 py-5 font-black hidden md:table-cell">Contato</th>
                <th className="px-4 py-5 font-black text-center">Etapa</th>
                <th className="px-4 py-5 font-black text-right hidden md:table-cell">Valor Est.</th>
                <th className="px-4 py-5 font-black text-right pr-6">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50 dark:divide-white/5">
              {MOCK_LEADS.map((lead) => (
                <tr 
                  key={lead.id} 
                  className={`group hover:bg-gray-50 dark:hover:bg-white/5 transition-colors cursor-pointer ${selectedLeads.includes(lead.id) ? 'bg-nexus/5' : ''}`}
                  onClick={() => onOpenLead(lead.id)}
                >
                  <td className="px-6 py-4 text-center" onClick={(e) => e.stopPropagation()}>
                    <input 
                      type="checkbox" 
                      className="w-4 h-4 rounded border-gray-300 text-nexus focus:ring-nexus"
                      checked={selectedLeads.includes(lead.id)}
                      onChange={() => toggleSelectOne(lead.id)}
                    />
                  </td>
                  <td className="px-4 py-4">
                    <div className="flex items-center gap-3">
                      {getChannelIcon(lead.channel)}
                      <div>
                        <p className="text-xs font-black text-gray-dark dark:text-white leading-tight">
                          {lead.company}
                        </p>
                        <p className="text-[9px] text-gray-light font-bold mt-0.5 uppercase">{lead.contact}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-4 hidden md:table-cell">
                    <p className="text-xs font-medium text-gray-dark dark:text-white leading-tight">{lead.phone}</p>
                  </td>
                  <td className="px-4 py-4 text-center">
                    <span className={`px-2 py-0.5 rounded-lg text-[8px] font-black uppercase tracking-wider ${stageConfig[lead.stage]?.color}`}>
                      {stageConfig[lead.stage]?.label}
                    </span>
                  </td>
                  <td className="px-4 py-4 text-right hidden md:table-cell">
                    <p className="text-xs font-black text-gray-dark dark:text-white">R$ {lead.value}</p>
                  </td>
                  <td className="px-4 py-4 text-right pr-6" onClick={(e) => e.stopPropagation()}>
                    <button className="p-2 text-gray-light hover:text-nexus transition-colors rounded-xl">
                      <MoreVertical size={16} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default LeadsList;
