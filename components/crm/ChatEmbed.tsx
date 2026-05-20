
import React, { useState } from 'react';
import { 
  MessageCircle, Instagram, Globe, Send, Paperclip, 
  Smile, Image as ImageIcon, Mic, MoreVertical, CheckCheck,
  Search, Bookmark, Zap, Calendar
} from 'lucide-react';

interface Message {
  id: string;
  sender: 'lead' | 'user';
  text: string;
  time: string;
  status?: 'sent' | 'delivered' | 'read';
  channel: 'whatsapp' | 'instagram' | 'webchat';
}

const MOCK_MESSAGES: Message[] = [
  { id: '1', sender: 'lead', text: 'Boa tarde! Gostaria de saber mais sobre a locação do Lavieen. Vocês atendem em São Paulo?', time: '14:30', channel: 'whatsapp' },
  { id: '2', sender: 'user', text: 'Olá Maria! Tudo bem? Sim, atendemos toda a região de SP! O Lavieen está disponível para locação diária, semanal ou mensal.', time: '14:32', status: 'read', channel: 'whatsapp' },
  { id: '3', sender: 'lead', text: 'Quanto fica a locação mensal? E vocês entregam e buscam o equipamento?', time: '14:35', channel: 'whatsapp' },
];

const ChatEmbed: React.FC = () => {
  const [activeChannel, setActiveChannel] = useState<'whatsapp' | 'instagram' | 'webchat'>('whatsapp');
  const [messageText, setMessageText] = useState('');

  return (
    <div className="flex flex-col h-full overflow-hidden animate-in fade-in duration-500">
      
      {/* Channel Switcher */}
      <div className="p-3 bg-gray-50/50 dark:bg-white/2 border-b border-gray-100 dark:border-white/5 flex items-center gap-3 shrink-0">
         <button 
           onClick={() => setActiveChannel('whatsapp')}
           className={`flex-1 py-2 px-3 rounded-xl flex items-center justify-center gap-2 text-[10px] font-black uppercase tracking-tighter transition-all ${activeChannel === 'whatsapp' ? 'bg-[#25D366] text-white shadow-lg shadow-emerald-500/20' : 'bg-white dark:bg-white/5 text-gray-medium dark:text-gray-light hover:bg-gray-100'}`}
         >
           <MessageCircle size={14} fill="currentColor" /> WhatsApp <span className="bg-white/20 px-1.5 py-0.5 rounded-full text-[8px]">12</span>
         </button>
         <button 
           onClick={() => setActiveChannel('instagram')}
           className={`flex-1 py-2 px-3 rounded-xl flex items-center justify-center gap-2 text-[10px] font-black uppercase tracking-tighter transition-all ${activeChannel === 'instagram' ? 'bg-gradient-to-tr from-amber-400 via-rose-500 to-purple-600 text-white shadow-lg shadow-rose-500/20' : 'bg-white dark:bg-white/5 text-gray-medium dark:text-gray-light hover:bg-gray-100'}`}
         >
           <Instagram size={14} /> Instagram <span className="bg-white/20 px-1.5 py-0.5 rounded-full text-[8px]">3</span>
         </button>
         <button 
           onClick={() => setActiveChannel('webchat')}
           className={`flex-1 py-2 px-3 rounded-xl flex items-center justify-center gap-2 text-[10px] font-black uppercase tracking-tighter transition-all ${activeChannel === 'webchat' ? 'bg-blue-500 text-white shadow-lg shadow-blue-500/20' : 'bg-white dark:bg-white/5 text-gray-medium dark:text-gray-light hover:bg-gray-100'}`}
         >
           <Globe size={14} /> Webchat
         </button>
      </div>

      {/* Messages View */}
      <div className="flex-1 overflow-y-auto p-6 space-y-6 scrollbar-hide bg-gray-50/20 dark:bg-transparent">
         <div className="flex flex-col items-center">
            <div className="px-3 py-1 bg-white dark:bg-background-cardDark border border-gray-100 dark:border-white/10 rounded-full shadow-sm text-[9px] font-black text-gray-light uppercase tracking-widest mb-4">Hoje, 28 Jan</div>
         </div>

         {MOCK_MESSAGES.map(msg => (
           <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'} animate-in fade-in slide-in-from-bottom-2 duration-300`}>
              <div className={`max-w-[80%] p-4 rounded-[24px] shadow-sm relative group ${msg.sender === 'user' ? 'bg-nexus text-white rounded-tr-none' : 'bg-white dark:bg-background-cardDark text-gray-dark dark:text-white border border-gray-100 dark:border-white/5 rounded-tl-none'}`}>
                 <p className="text-sm font-medium leading-relaxed">{msg.text}</p>
                 <div className={`flex items-center gap-1.5 mt-2 justify-end opacity-60 text-[9px] font-bold ${msg.sender === 'user' ? 'text-white' : 'text-gray-light'}`}>
                    {msg.time}
                    {msg.sender === 'user' && <CheckCheck size={12} className={msg.status === 'read' ? 'text-blue-200' : 'text-white'} />}
                 </div>
              </div>
           </div>
         ))}

         <div className="flex items-center gap-2 animate-pulse pl-4">
            <div className="w-1.5 h-1.5 rounded-full bg-gray-300" />
            <div className="w-1.5 h-1.5 rounded-full bg-gray-300" />
            <div className="w-1.5 h-1.5 rounded-full bg-gray-300" />
            <span className="text-[9px] font-black text-gray-light uppercase tracking-widest ml-2 italic">Maria está digitando...</span>
         </div>
      </div>

      {/* Quick Templates */}
      <div className="px-4 py-2 border-t border-gray-100 dark:border-white/5 flex gap-2 overflow-x-auto scrollbar-hide bg-white dark:bg-background-cardDark shrink-0">
         {[
           { icon: <Zap size={12} />, label: 'Preços' },
           { icon: <Bookmark size={12} />, label: 'Catálogo' },
           { icon: <Calendar size={12} />, label: 'Agendar' },
           { icon: <Smile size={12} />, label: 'Boas-vindas' },
         ].map(tmp => (
           <button key={tmp.label} className="flex items-center gap-1.5 px-3 py-1.5 bg-gray-50 dark:bg-white/5 rounded-xl text-[10px] font-black uppercase text-gray-medium dark:text-gray-light hover:text-nexus hover:bg-nexus/5 transition-all whitespace-nowrap">
              {tmp.icon} {tmp.label}
           </button>
         ))}
      </div>

      {/* Input Area */}
      <div className="p-4 bg-white dark:bg-background-cardDark border-t border-gray-100 dark:border-white/5 shrink-0">
         <div className="flex items-center gap-3">
            <button className="p-2.5 text-gray-light hover:text-nexus transition-all"><Paperclip size={20} /></button>
            <div className="flex-1 relative">
               <input 
                 type="text" 
                 placeholder="Digite sua mensagem..."
                 className="w-full pl-5 pr-12 py-3.5 bg-gray-50 dark:bg-white/2 border-none rounded-2xl text-sm font-medium focus:ring-2 focus:ring-nexus/20 outline-none transition-all"
                 value={messageText}
                 onChange={(e) => setMessageText(e.target.value)}
               />
               <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-1 text-gray-light">
                  <button className="p-1 hover:text-nexus transition-colors"><Smile size={18} /></button>
                  <button className="p-1 hover:text-nexus transition-colors"><ImageIcon size={18} /></button>
               </div>
            </div>
            {messageText.length > 0 ? (
              <button className="p-3.5 bg-nexus text-white rounded-2xl shadow-lg shadow-orange-500/20 active:scale-95 transition-all"><Send size={20} /></button>
            ) : (
              <button className="p-3.5 bg-gray-100 dark:bg-white/5 text-gray-light rounded-2xl transition-all"><Mic size={20} /></button>
            )}
         </div>
      </div>
    </div>
  );
};

export default ChatEmbed;
