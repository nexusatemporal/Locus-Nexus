
import React, { useState } from 'react';
import { 
  MessageCircle, Instagram, Globe, Phone, MoreVertical, 
  Star, Flame, Mail, MapPin, Target, Clock, AlertCircle,
  TrendingUp
} from 'lucide-react';

interface LeadCardProps {
  lead: any;
  stageId: string;
  onClick: () => void;
}

const LeadCard: React.FC<LeadCardProps> = ({ lead, stageId, onClick }) => {
  const [isDragging, setIsDragging] = useState(false);

  const getChannelIcon = () => {
    switch (lead.channel) {
      case 'whatsapp': return <div className="w-9 h-9 rounded-2xl bg-[#25D366] text-white flex items-center justify-center shadow-lg shadow-emerald-500/20 group-hover:scale-110 transition-transform"><MessageCircle size={16} fill="currentColor" /></div>;
      case 'instagram': return <div className="w-9 h-9 rounded-2xl bg-gradient-to-tr from-amber-400 via-rose-500 to-purple-600 text-white flex items-center justify-center shadow-lg shadow-rose-500/20 group-hover:scale-110 transition-transform"><Instagram size={16} /></div>;
      case 'site': return <div className="w-9 h-9 rounded-2xl bg-blue-500 text-white flex items-center justify-center shadow-lg shadow-blue-500/20 group-hover:scale-110 transition-transform"><Globe size={16} /></div>;
      case 'indication': return <div className="w-9 h-9 rounded-2xl bg-amber-500 text-white flex items-center justify-center shadow-lg shadow-amber-500/20 group-hover:scale-110 transition-transform"><Star size={16} fill="currentColor" /></div>;
      case 'event': return <div className="w-9 h-9 rounded-2xl bg-violet-500 text-white flex items-center justify-center shadow-lg shadow-violet-500/20 group-hover:scale-110 transition-transform"><Target size={16} /></div>;
      default: return <div className="w-9 h-9 rounded-2xl bg-gray-500 text-white flex items-center justify-center shadow-lg shadow-gray-500/20 group-hover:scale-110 transition-transform"><Phone size={16} /></div>;
    }
  };

  const getTempStyles = () => {
    switch (lead.temp) {
      case 'hot': return 'border-emerald-500/50 shadow-emerald-500/5';
      case 'warm': return 'border-amber-500/50 shadow-amber-500/5';
      case 'cold': return 'border-blue-500/50 shadow-blue-500/5';
      default: return 'border-gray-200';
    }
  };

  const handleDragStart = (e: React.DragEvent) => {
    e.stopPropagation(); // Avoid triggering stage drag
    e.dataTransfer.setData('leadId', lead.id);
    e.dataTransfer.setData('fromStageId', stageId);
    e.dataTransfer.effectAllowed = 'move';
    
    setTimeout(() => {
      setIsDragging(true);
    }, 0);
  };

  const handleDragEnd = (e: React.DragEvent) => {
    setIsDragging(false);
  };

  return (
    <div 
      onClick={onClick}
      draggable
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
      className={`
        relative bg-white dark:bg-[#1A1A1A] border-l-[6px] rounded-[28px] 
        transition-all duration-500 cursor-grab active:cursor-grabbing 
        border border-gray-100 dark:border-white/[0.08] overflow-hidden
        hover:shadow-[0_30px_60px_-15px_rgba(0,0,0,0.3)] hover:-translate-y-2 hover:border-nexus/30
        ${getTempStyles()}
        ${lead.alerted ? 'ring-2 ring-rose-500/20 bg-rose-50/30 dark:bg-rose-500/5' : ''}
        ${isDragging ? 'opacity-20 scale-95 blur-sm grayscale' : 'opacity-100 scale-100'}
        group
      `}
    >
      {/* Premium Glossy Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent dark:from-white/5 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
      
      <div className="p-5 space-y-4 relative z-10">
        {/* Header */}
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            {getChannelIcon()}
            <div className="min-w-0">
              <h5 className="text-sm font-black text-gray-dark dark:text-white truncate tracking-tight group-hover:text-nexus transition-colors duration-300">{lead.company}</h5>
              <p className="text-[10px] font-black text-gray-light uppercase tracking-widest leading-none mt-1 opacity-70 group-hover:opacity-100 transition-opacity">{lead.contact}</p>
            </div>
          </div>
          <button className="p-1.5 hover:bg-gray-100 dark:hover:bg-white/10 rounded-xl text-gray-light transition-all">
            <MoreVertical size={16} />
          </button>
        </div>

        {/* Info Body */}
        <div className="space-y-3.5">
          <div className="flex items-center justify-between">
            <p className="text-[10px] text-gray-medium dark:text-gray-light/60 font-bold flex items-center gap-1.5 bg-gray-50 dark:bg-white/5 px-2.5 py-1.5 rounded-xl border border-transparent group-hover:border-white/5 transition-all">
              <MapPin size={10} className="text-nexus" /> {lead.location}
            </p>
            <div className="flex items-center gap-0.5">
               {Array.from({length: 5}).map((_, i) => (
                 <Flame 
                   key={i} 
                   size={12} 
                   className={`${i < (lead.score || 0) ? 'text-amber-500 drop-shadow-[0_0_5px_rgba(245,158,11,0.4)]' : 'text-gray-200 dark:text-white/5'} transition-all duration-500`}
                   fill={i < (lead.score || 0) ? "currentColor" : "none"} 
                 />
               ))}
            </div>
          </div>

          <div className="flex items-center justify-between">
            <div className="px-3 py-1.5 bg-nexus/10 text-nexus rounded-xl border border-nexus/10 group-hover:bg-nexus group-hover:text-white transition-all duration-500">
              <span className="text-[10px] font-black uppercase tracking-widest truncate max-w-[130px] flex items-center gap-1.5">
                <Target size={12} /> {lead.interest}
              </span>
            </div>
            <div className="text-right">
              <p className="text-xs font-black text-gray-dark dark:text-white leading-none group-hover:text-nexus transition-colors">R$ {lead.value.toLocaleString()}</p>
              <p className="text-[8px] font-black text-gray-light uppercase tracking-tighter mt-1 opacity-50">Estimado</p>
            </div>
          </div>
        </div>

        {/* Timeline Indicator */}
        <div className="pt-4 border-t border-gray-100 dark:border-white/5 flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className={`p-1.5 rounded-lg transition-all duration-500 ${lead.alerted ? 'bg-rose-500 text-white animate-pulse' : 'bg-gray-100 dark:bg-white/5 text-gray-light group-hover:text-nexus'}`}>
                <Clock size={12} />
              </div>
              <p className={`text-[10px] font-black uppercase tracking-tight transition-colors ${lead.alerted ? 'text-rose-500' : 'text-gray-medium dark:text-gray-light/60 group-hover:text-gray-dark dark:group-hover:text-white'}`}>
                {lead.lastContact}
              </p>
            </div>
            {lead.unread > 0 && (
              <div className="flex items-center gap-1 bg-emerald-500 text-white text-[9px] font-black px-2.5 py-1 rounded-full shadow-lg shadow-emerald-500/20 animate-bounce">
                <MessageCircle size={10} fill="currentColor" /> {lead.unread}
              </div>
            )}
          </div>
        </div>

        {/* Footer Actions */}
        <div className="flex items-center justify-between pt-1">
          <div className="flex items-center gap-2 group/user cursor-default">
             <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-gray-100 to-gray-200 dark:from-white/10 dark:to-white/5 text-gray-medium dark:text-gray-light flex items-center justify-center font-black text-[10px] border border-white dark:border-white/5 shadow-sm group-hover/user:border-nexus transition-all group-hover/user:scale-110">
               {lead.user?.charAt(0) || '?'}
             </div>
             <p className="text-[10px] font-black text-gray-medium dark:text-gray-light uppercase tracking-tighter opacity-60 group-hover/user:opacity-100 transition-all">{lead.user || 'Não atribuído'}</p>
          </div>
          <div className="flex gap-2">
             <button title="Abrir Chat" className="p-2.5 bg-gray-50 dark:bg-white/5 text-gray-medium dark:text-gray-light rounded-xl hover:bg-[#25D366] hover:text-white hover:shadow-lg hover:shadow-emerald-500/20 transition-all active:scale-90"><MessageCircle size={14} fill="currentColor" /></button>
             <button title="Gerar Proposta" className="p-2.5 bg-gray-50 dark:bg-white/5 text-gray-medium dark:text-gray-light rounded-xl hover:bg-nexus hover:text-white hover:shadow-lg hover:shadow-orange-500/20 transition-all active:scale-90"><TrendingUp size={14} /></button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LeadCard;
