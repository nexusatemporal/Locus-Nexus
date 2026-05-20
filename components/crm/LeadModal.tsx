
import React, { useState } from 'react';
import { 
  X, Plus, User, Phone, Mail, Instagram, Building2, MapPin, 
  Target, UserCheck, MessageSquare, ChevronDown, ChevronUp,
  Globe, LayoutGrid, CheckCircle
} from 'lucide-react';

interface LeadModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const LeadModal: React.FC<LeadModalProps> = ({ isOpen, onClose }) => {
  const [expandCompany, setExpandCompany] = useState(false);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[150] flex items-center justify-center p-4 animate-in fade-in duration-300">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-md" onClick={onClose} />
      <div className="bg-white dark:bg-[#121212] w-full max-w-2xl rounded-[40px] shadow-2xl overflow-hidden relative z-10 flex flex-col max-h-[90vh] transition-theme">
        
        {/* Header */}
        <div className="p-8 border-b border-gray-100 dark:border-white/5 flex items-center justify-between bg-gray-50/50 dark:bg-white/2">
          <div>
            <h2 className="text-2xl font-black text-gray-dark dark:text-white tracking-tight">Novo Lead</h2>
            <p className="text-sm text-gray-medium dark:text-gray-light mt-1 italic">Entrada manual de oportunidade</p>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 dark:hover:bg-white/5 rounded-2xl text-gray-light transition-colors">
            <X size={24} />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-8 space-y-8 scrollbar-hide">
          
          {/* Contact Data */}
          <div className="space-y-4">
            <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-nexus">Dados do Contato</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
               <div className="space-y-1">
                 <label className="text-[10px] font-black text-gray-light uppercase ml-2">Nome Completo *</label>
                 <div className="relative">
                   <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-light" size={16} />
                   <input type="text" placeholder="Ex: Maria Santos" className="w-full pl-11 pr-4 py-3.5 bg-gray-50 dark:bg-white/2 border-none rounded-2xl text-sm font-bold focus:ring-2 focus:ring-nexus/20 outline-none transition-all" />
                 </div>
               </div>
               <div className="space-y-1">
                 <label className="text-[10px] font-black text-gray-light uppercase ml-2">WhatsApp / Tel *</label>
                 <div className="relative">
                   <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-light" size={16} />
                   <input type="text" placeholder="(11) 99999-9999" className="w-full pl-11 pr-4 py-3.5 bg-gray-50 dark:bg-white/2 border-none rounded-2xl text-sm font-bold focus:ring-2 focus:ring-nexus/20 outline-none transition-all" />
                 </div>
               </div>
               <div className="space-y-1">
                 <label className="text-[10px] font-black text-gray-light uppercase ml-2">E-mail</label>
                 <div className="relative">
                   <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-light" size={16} />
                   <input type="email" placeholder="contato@empresa.com" className="w-full pl-11 pr-4 py-3.5 bg-gray-50 dark:bg-white/2 border-none rounded-2xl text-sm font-bold focus:ring-2 focus:ring-nexus/20 outline-none transition-all" />
                 </div>
               </div>
               <div className="space-y-1">
                 <label className="text-[10px] font-black text-gray-light uppercase ml-2">Instagram</label>
                 <div className="relative">
                   <Instagram className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-light" size={16} />
                   <input type="text" placeholder="@usuario" className="w-full pl-11 pr-4 py-3.5 bg-gray-50 dark:bg-white/2 border-none rounded-2xl text-sm font-bold focus:ring-2 focus:ring-nexus/20 outline-none transition-all" />
                 </div>
               </div>
            </div>
          </div>

          {/* Company Data - Accordion */}
          <div className="space-y-4">
             <button 
               onClick={() => setExpandCompany(!expandCompany)}
               className="flex items-center justify-between w-full p-4 bg-gray-50 dark:bg-white/2 rounded-2xl hover:bg-gray-100 dark:hover:bg-white/5 transition-all group"
             >
                <div className="flex items-center gap-3">
                   <Building2 size={18} className="text-gray-light group-hover:text-nexus" />
                   <span className="text-xs font-black uppercase tracking-widest text-gray-dark dark:text-white">Dados da Empresa (Opcional)</span>
                </div>
                {expandCompany ? <ChevronUp size={18} className="text-gray-light" /> : <ChevronDown size={18} className="text-gray-light" />}
             </button>

             {expandCompany && (
               <div className="grid grid-cols-1 md:grid-cols-2 gap-4 animate-in slide-in-from-top-2 duration-300">
                  <input type="text" placeholder="Nome da Clínica" className="w-full px-5 py-3.5 bg-gray-50 dark:bg-white/2 border-none rounded-2xl text-sm font-bold focus:ring-2 focus:ring-nexus/20 outline-none" />
                  <input type="text" placeholder="CNPJ" className="w-full px-5 py-3.5 bg-gray-50 dark:bg-white/2 border-none rounded-2xl text-sm font-bold focus:ring-2 focus:ring-nexus/20 outline-none" />
                  <input type="text" placeholder="Cidade" className="w-full px-5 py-3.5 bg-gray-50 dark:bg-white/2 border-none rounded-2xl text-sm font-bold focus:ring-2 focus:ring-nexus/20 outline-none" />
                  <select className="w-full px-5 py-3.5 bg-gray-50 dark:bg-white/2 border-none rounded-2xl text-sm font-bold focus:ring-2 focus:ring-nexus/20 outline-none text-gray-medium">
                    <option value="">Estado (UF)</option>
                    <option value="SP">São Paulo</option>
                    <option value="RJ">Rio de Janeiro</option>
                  </select>
               </div>
             )}
          </div>

          {/* Qualification */}
          <div className="space-y-4">
            <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-nexus">Qualificação & Atribuição</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
               <div className="space-y-1">
                 <label className="text-[10px] font-black text-gray-light uppercase ml-2">Origem *</label>
                 <select className="w-full px-4 py-3.5 bg-gray-50 dark:bg-white/2 border-none rounded-2xl text-sm font-bold focus:ring-2 focus:ring-nexus/20 outline-none">
                    <option>Indicação</option>
                    <option>WhatsApp</option>
                    <option>Instagram</option>
                    <option>Site / Webchat</option>
                    <option>Evento</option>
                 </select>
               </div>
               <div className="space-y-1">
                 <label className="text-[10px] font-black text-gray-light uppercase ml-2">Interesse</label>
                 <select className="w-full px-4 py-3.5 bg-gray-50 dark:bg-white/2 border-none rounded-2xl text-sm font-bold focus:ring-2 focus:ring-nexus/20 outline-none">
                    <option>Lavieen</option>
                    <option>Ultraformer III</option>
                    <option>Soprano Titanium</option>
                    <option>Outros / Combo</option>
                 </select>
               </div>
               <div className="space-y-1">
                 <label className="text-[10px] font-black text-gray-light uppercase ml-2">Responsável</label>
                 <select className="w-full px-4 py-3.5 bg-gray-50 dark:bg-white/2 border-none rounded-2xl text-sm font-bold focus:ring-2 focus:ring-nexus/20 outline-none">
                    <option>João Silva</option>
                    <option>Pedro Lima</option>
                    <option>Maria Santos</option>
                 </select>
               </div>
            </div>
          </div>

          {/* Observations */}
          <div className="space-y-2">
            <label className="text-[10px] font-black uppercase tracking-[0.2em] text-nexus ml-2">Observações Iniciais</label>
            <textarea 
              rows={3} 
              placeholder="Descreva detalhes importantes da conversa ou interesse..."
              className="w-full px-5 py-4 bg-gray-50 dark:bg-white/2 border-none rounded-3xl text-sm font-bold focus:ring-2 focus:ring-nexus/20 outline-none resize-none transition-theme"
            />
          </div>

          {/* Automatic Actions */}
          <div className="space-y-4 pt-4 border-t border-gray-100 dark:border-white/5">
             <div className="flex items-center justify-between p-4 bg-emerald-500/5 rounded-2xl border border-emerald-500/10">
                <div className="flex items-center gap-3">
                   <div className="w-8 h-8 rounded-lg bg-emerald-500 text-white flex items-center justify-center">
                      <MessageSquare size={16} />
                   </div>
                   <p className="text-xs font-black text-gray-dark dark:text-white uppercase tracking-tighter">Enviar Boas-vindas no WhatsApp</p>
                </div>
                <input type="checkbox" defaultChecked className="w-5 h-5 rounded border-gray-300 text-nexus focus:ring-nexus" />
             </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-8 border-t border-gray-100 dark:border-white/5 bg-gray-50/50 dark:bg-white/2 flex items-center justify-end gap-4">
           <button onClick={onClose} className="px-6 py-3.5 rounded-2xl text-sm font-black text-gray-medium dark:text-gray-light hover:bg-gray-100 dark:hover:bg-white/5 transition-all">Cancelar</button>
           <button 
             onClick={() => { alert('Lead criado com sucesso!'); onClose(); }}
             className="px-10 py-3.5 bg-nexus hover:bg-nexus-hover text-white rounded-2xl font-black text-sm transition-all shadow-lg shadow-orange-500/20 active:scale-95 flex items-center gap-2"
           >
             <CheckCircle size={18} /> Criar Lead
           </button>
        </div>
      </div>
    </div>
  );
};

export default LeadModal;
