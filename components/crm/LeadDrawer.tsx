
import React, { useState } from 'react';
import { 
  X, ChevronLeft, MoreVertical, MessageCircle, Phone, Mail, 
  FileText, Paperclip, Edit2, MapPin, Building2, User, Globe, 
  Instagram, Flame, Target, Calendar, Clock, Plus, CheckCircle,
  TrendingUp, Trash2, Archive, Send, Image as ImageIcon, Mic, Smile
} from 'lucide-react';
import ChatEmbed from './ChatEmbed';

interface LeadDrawerProps {
  leadId: string | null;
  onClose: () => void;
}

const LeadDrawer: React.FC<LeadDrawerProps> = ({ leadId, onClose }) => {
  const [activeTab, setActiveTab] = useState<'chat' | 'info' | 'activities' | 'proposals'>('chat');

  if (!leadId) return null;

  return (
    <>
      <div 
        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[100] animate-in fade-in duration-300" 
        onClick={onClose}
      />
      <div className="fixed top-0 right-0 h-full w-full lg:w-[600px] bg-white dark:bg-[#121212] z-[110] shadow-2xl transition-transform duration-500 transform animate-in slide-in-from-right flex flex-col transition-theme overflow-hidden">
        
        {/* Header Navigation */}
        <div className="p-4 border-b border-gray-100 dark:border-white/5 flex items-center justify-between bg-gray-50/50 dark:bg-white/2 shrink-0">
          <button onClick={onClose} className="p-2 hover:bg-gray-100 dark:hover:bg-white/10 rounded-2xl text-gray-medium dark:text-gray-light flex items-center gap-2 font-black text-xs uppercase tracking-widest transition-all">
            <ChevronLeft size={18} /> Voltar
          </button>
          <div className="flex items-center gap-2">
            <button className="p-2.5 text-gray-light hover:text-nexus transition-all"><Archive size={18} /></button>
            <button className="p-2.5 text-gray-light hover:text-rose-500 transition-all"><Trash2 size={18} /></button>
            <button className="p-2.5 text-gray-light hover:text-nexus transition-all"><MoreVertical size={18} /></button>
          </div>
        </div>

        {/* Lead Identity Summary */}
        <div className="p-6 border-b border-gray-100 dark:border-white/5 shrink-0 bg-white dark:bg-background-cardDark">
           <div className="flex items-start justify-between">
              <div className="flex gap-4">
                 <div className="w-16 h-16 rounded-[24px] bg-gradient-to-br from-nexus to-nexus-hover text-white flex items-center justify-center font-black text-2xl shadow-xl shadow-orange-500/20 ring-4 ring-white dark:ring-[#121212]">
                   CB
                 </div>
                 <div className="min-w-0">
                   <h2 className="text-xl font-black text-gray-dark dark:text-white leading-tight">Clínica Bella Pele</h2>
                   <p className="text-sm font-bold text-gray-medium dark:text-gray-light">Maria Silva - Proprietária</p>
                   <div className="flex items-center gap-3 mt-2">
                      <span className="flex items-center gap-1 text-[10px] font-black text-gray-light uppercase tracking-widest bg-gray-50 dark:bg-white/5 px-2 py-0.5 rounded-lg border border-gray-100 dark:border-white/5">
                        <MapPin size={10} className="text-nexus" /> São Paulo, SP
                      </span>
                      <div className="flex items-center gap-0.5 text-amber-500">
                         <Flame size={14} fill="currentColor" />
                         <Flame size={14} fill="currentColor" />
                         <Flame size={14} fill="currentColor" />
                         <span className="text-[10px] font-black ml-1 text-emerald-500">QUENTE</span>
                      </div>
                   </div>
                 </div>
              </div>
           </div>

           <div className="grid grid-cols-2 gap-3 mt-6">
              <div className="flex items-center gap-2 px-3 py-2 bg-gray-50 dark:bg-white/5 rounded-xl border border-gray-100 dark:border-white/5">
                 <Phone size={14} className="text-gray-light" />
                 <p className="text-xs font-bold text-gray-dark dark:text-white">(11) 99999-9999</p>
              </div>
              <div className="flex items-center gap-2 px-3 py-2 bg-gray-50 dark:bg-white/5 rounded-xl border border-gray-100 dark:border-white/5">
                 <Mail size={14} className="text-gray-light" />
                 <p className="text-xs font-bold text-gray-dark dark:text-white truncate">maria@bellapele.com.br</p>
              </div>
           </div>

           <div className="flex flex-wrap gap-2 mt-4">
              {['VIP', 'IMCAS 2026', 'Lavieen', 'Urgente'].map(tag => (
                <span key={tag} className="text-[9px] font-black uppercase tracking-widest px-2 py-1 bg-nexus/5 text-nexus rounded-md border border-nexus/10">{tag}</span>
              ))}
           </div>
        </div>

        {/* Tabs */}
        <div className="flex bg-gray-50/50 dark:bg-white/2 border-b border-gray-100 dark:border-white/5 overflow-x-auto scrollbar-hide shrink-0">
          <button onClick={() => setActiveTab('chat')} className={`px-5 py-4 text-[10px] font-black uppercase tracking-widest relative whitespace-nowrap ${activeTab === 'chat' ? 'text-nexus' : 'text-gray-medium dark:text-gray-light'}`}>
            <div className="flex items-center gap-2">
              <MessageCircle size={14} /> Conversas <span className="w-1.5 h-1.5 rounded-full bg-nexus animate-ping" />
            </div>
            {activeTab === 'chat' && <div className="absolute bottom-0 left-0 right-0 h-1 bg-nexus" />}
          </button>
          <button onClick={() => setActiveTab('info')} className={`px-5 py-4 text-[10px] font-black uppercase tracking-widest relative whitespace-nowrap ${activeTab === 'info' ? 'text-nexus' : 'text-gray-medium dark:text-gray-light'}`}>
            <div className="flex items-center gap-2">
              <Target size={14} /> Informações
            </div>
            {activeTab === 'info' && <div className="absolute bottom-0 left-0 right-0 h-1 bg-nexus" />}
          </button>
          <button onClick={() => setActiveTab('activities')} className={`px-5 py-4 text-[10px] font-black uppercase tracking-widest relative whitespace-nowrap ${activeTab === 'activities' ? 'text-nexus' : 'text-gray-medium dark:text-gray-light'}`}>
            <div className="flex items-center gap-2">
              <Calendar size={14} /> Atividades <span className="bg-rose-500 text-white text-[8px] px-1 rounded-md ml-1">2</span>
            </div>
            {activeTab === 'activities' && <div className="absolute bottom-0 left-0 right-0 h-1 bg-nexus" />}
          </button>
          <button onClick={() => setActiveTab('proposals')} className={`px-5 py-4 text-[10px] font-black uppercase tracking-widest relative whitespace-nowrap ${activeTab === 'proposals' ? 'text-nexus' : 'text-gray-medium dark:text-gray-light'}`}>
            <div className="flex items-center gap-2">
              <FileText size={14} /> Propostas
            </div>
            {activeTab === 'proposals' && <div className="absolute bottom-0 left-0 right-0 h-1 bg-nexus" />}
          </button>
        </div>

        {/* Dynamic Content Body */}
        <div className="flex-1 overflow-y-auto scrollbar-hide flex flex-col min-h-0 bg-white dark:bg-[#121212]">
          {activeTab === 'chat' && <ChatEmbed />}
          
          {activeTab === 'info' && (
            <div className="p-8 space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <section className="space-y-4">
                 <div className="flex items-center justify-between">
                   <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-nexus">Qualificação BANT</h4>
                   <button className="text-[9px] font-black uppercase text-gray-light hover:text-nexus underline">Editar Score</button>
                 </div>
                 <div className="grid gap-6 p-6 bg-gray-50 dark:bg-white/2 border border-gray-100 dark:border-white/5 rounded-[32px]">
                    {[
                      { label: 'Budget (Orçamento)', value: 80, desc: 'Tem verba aprovada de até R$ 5k/mês' },
                      { label: 'Authority (Autoridade)', value: 100, desc: 'Proprietária, decide sozinha' },
                      { label: 'Need (Necessidade)', value: 60, desc: 'Quer expandir serviços em estética' },
                      { label: 'Timeline (Urgência)', value: 50, desc: 'Decisão em 30-60 dias' },
                    ].map(bant => (
                      <div key={bant.label} className="space-y-2">
                        <div className="flex justify-between items-center text-[10px] font-bold text-gray-dark dark:text-white uppercase tracking-tighter">
                          <span>{bant.label}</span>
                          <span className="text-nexus">{bant.value}%</span>
                        </div>
                        <div className="w-full h-1.5 bg-gray-200 dark:bg-white/5 rounded-full overflow-hidden">
                          <div className="h-full bg-nexus rounded-full" style={{ width: `${bant.value}%` }} />
                        </div>
                        <p className="text-[10px] italic text-gray-light">{bant.desc}</p>
                      </div>
                    ))}
                    <div className="pt-4 border-t border-gray-100 dark:border-white/5 flex items-center justify-between">
                       <p className="text-xs font-black text-gray-dark dark:text-white uppercase">Score Geral de Qualificação</p>
                       <p className="text-2xl font-black text-emerald-500 tracking-tighter">72/100</p>
                    </div>
                 </div>
              </section>

              <section className="space-y-4">
                 <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-nexus">Atribuição & Origem</h4>
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="p-4 bg-gray-50 dark:bg-white/2 rounded-2xl border border-gray-100 dark:border-white/5">
                       <p className="text-[9px] font-black text-gray-light uppercase tracking-widest mb-1">Origem</p>
                       <p className="text-xs font-bold text-gray-dark dark:text-white">WhatsApp (Campanha IMCAS)</p>
                    </div>
                    <div className="p-4 bg-gray-50 dark:bg-white/2 rounded-2xl border border-gray-100 dark:border-white/5">
                       <p className="text-[9px] font-black text-gray-light uppercase tracking-widest mb-1">Responsável</p>
                       <p className="text-xs font-bold text-gray-dark dark:text-white">João Silva</p>
                    </div>
                 </div>
              </section>
            </div>
          )}

          {activeTab === 'activities' && (
            <div className="p-8 space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-300 flex flex-col">
               <button className="w-full py-4 border-2 border-dashed border-gray-100 dark:border-white/5 rounded-2xl text-xs font-black text-nexus hover:bg-nexus/5 transition-all flex items-center justify-center gap-2">
                 <Plus size={16} /> Agendar Nova Atividade
               </button>

               <div className="space-y-6">
                  <h5 className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-light">Próximas Atividades</h5>
                  <div className="p-5 bg-rose-50 dark:bg-rose-500/5 rounded-[28px] border border-rose-100 dark:border-rose-500/20 relative group">
                     <div className="flex gap-4">
                        <div className="w-10 h-10 rounded-2xl bg-white dark:bg-background-cardDark text-rose-500 flex items-center justify-center shadow-sm">
                           <Phone size={20} />
                        </div>
                        <div className="flex-1">
                           <div className="flex items-center justify-between">
                              <p className="text-sm font-black text-gray-dark dark:text-white">Ligação: Follow-up Proposta</p>
                              <span className="text-[10px] font-black text-rose-500">Hoje às 16:30</span>
                           </div>
                           <p className="text-xs text-gray-medium dark:text-gray-light mt-1">Ligar para Maria e confirmar se recebeu o orçamento do Lavieen.</p>
                        </div>
                     </div>
                  </div>
               </div>

               <div className="space-y-6">
                  <h5 className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-light">Histórico Completo</h5>
                  <div className="space-y-4 relative before:absolute before:inset-y-0 before:left-[11px] before:w-px before:bg-gray-100 dark:before:bg-white/10 pb-10">
                     {[
                       { type: 'msg', title: 'Mensagem WhatsApp', time: '24/01 14:32', user: 'João Silva', desc: 'Enviou tabela de preços completa via PDF.' },
                       { type: 'prop', title: 'Proposta Gerada', time: '23/01 11:00', user: 'Sistema', desc: 'Orçamento #8812 - R$ 4.500,00' },
                       { type: 'call', title: 'Chamada Telefônica', time: '22/01 16:45', user: 'João Silva', desc: 'Duração: 8min. Interessada no plano mensal.' },
                       { type: 'lead', title: 'Lead Criado', time: '20/01 10:32', user: 'Omnichannel', desc: 'Primeiro contato via anúncio Instagram.' },
                     ].map((h, i) => (
                       <div key={i} className="relative pl-8 group">
                          <div className="absolute left-0 w-6 h-6 rounded-full bg-white dark:bg-background-cardDark border-2 border-gray-100 dark:border-white/10 z-10 flex items-center justify-center">
                             <div className="w-1.5 h-1.5 rounded-full bg-nexus" />
                          </div>
                          <div className="p-4 bg-gray-50 dark:bg-white/2 rounded-2xl border border-gray-100 dark:border-white/5 group-hover:border-nexus/20 transition-all">
                             <div className="flex items-center justify-between mb-1">
                                <p className="text-xs font-black text-gray-dark dark:text-white uppercase tracking-tighter">{h.title}</p>
                                <span className="text-[9px] font-bold text-gray-light">{h.time}</span>
                             </div>
                             <p className="text-[11px] text-gray-medium dark:text-gray-light leading-relaxed">{h.desc}</p>
                             <div className="mt-2 flex items-center gap-1.5 text-[9px] font-black text-gray-light uppercase">
                                <User size={10} /> {h.user || 'Desconhecido'}
                             </div>
                          </div>
                       </div>
                     ))}
                  </div>
               </div>
            </div>
          )}
        </div>

        {/* Global Footer Actions */}
        <div className="p-6 border-t border-gray-100 dark:border-white/5 bg-gray-50/50 dark:bg-white/2 shrink-0">
           <div className="grid grid-cols-2 gap-4">
              <button className="py-4 bg-white dark:bg-background-cardDark border border-gray-200 dark:border-white/10 rounded-2xl text-xs font-black text-gray-dark dark:text-white hover:bg-gray-50 dark:hover:bg-white/5 transition-all shadow-sm flex items-center justify-center gap-2">
                <FileText size={16} className="text-blue-500" /> Nova Proposta
              </button>
              <button className="py-4 bg-nexus text-white rounded-2xl text-xs font-black hover:bg-nexus-hover transition-all shadow-lg shadow-orange-500/20 flex items-center justify-center gap-2 active:scale-95">
                <CheckCircle size={16} /> Mover de Etapa
              </button>
           </div>
        </div>
      </div>
    </>
  );
};

export default LeadDrawer;
