
import React, { useState, useRef } from 'react';
import { MoreVertical, ChevronDown, CheckCircle, XCircle, Plus, GripVertical, Flame } from 'lucide-react';
import LeadCard from './LeadCard';

interface Stage {
  id: string;
  title: string;
  color: string;
  leads: any[];
}

const INITIAL_STAGES: Stage[] = [
  { id: 'novo', title: 'Novo Lead', color: 'bg-indigo-500', leads: [
    { id: 'l1', company: 'Clínica Bella Pele', contact: 'Maria Silva', location: 'São Paulo, SP', interest: 'Lavieen (Mensal)', value: 4500, score: 3, temp: 'hot', channel: 'whatsapp', lastContact: 'Há 5 min', unread: 3, user: 'João Silva' },
    { id: 'l2', company: 'Dra. Ana Estética', contact: 'Ana Luiza', location: 'Curitiba, PR', interest: 'Ultraformer III', value: 3800, score: 2, temp: 'warm', channel: 'instagram', lastContact: 'Há 1 hora', unread: 0, user: 'Pedro Lima' },
  ]},
  { id: 'primeiro', title: '1º Contato', color: 'bg-violet-500', leads: [
    { id: 'l4', company: 'Renovare Clinic', contact: 'Dra. Beatriz', location: 'Goiânia, GO', interest: 'Criofrequência', value: 2900, score: 4, temp: 'hot', channel: 'indication', lastContact: 'Ontem', unread: 0, user: 'Maria Santos' },
  ]},
  { id: 'apresentacao', title: 'Apresentação', color: 'bg-pink-500', leads: [
    { id: 'l6', company: 'Harmony MedSpa', contact: 'Lúcia Ferreira', location: 'Campinas, SP', interest: 'Ultraformer MPT', value: 6500, score: 5, temp: 'hot', channel: 'event', lastContact: 'Hoje, 14:15', unread: 0, user: 'João Silva' },
  ]},
  { id: 'proposta', title: 'Proposta', color: 'bg-amber-500', leads: [
    { id: 'l7', company: 'Pele de Ouro', contact: 'Dr. Ricardo', location: 'Salvador, BA', interest: 'Titanium', value: 4800, score: 4, temp: 'warm', channel: 'whatsapp', lastContact: '3 dias atrás', alerted: true, user: 'Pedro Lima' },
  ]},
  { id: 'ganho', title: 'Fechado', color: 'bg-emerald-500', leads: [
    { id: 'l9', company: 'Estética Alpha', contact: 'Paulo Costa', location: 'São Paulo, SP', interest: 'Lavieen', value: 4500, score: 5, temp: 'hot', channel: 'phone', lastContact: 'Finalizado', unread: 0, user: 'João Silva' },
  ]},
];

interface KanbanBoardProps {
  onOpenLead: (id: string) => void;
}

const KanbanBoard: React.FC<KanbanBoardProps> = ({ onOpenLead }) => {
  const [stages, setStages] = useState<Stage[]>(INITIAL_STAGES);
  const [draggedOverStageId, setDraggedOverStageId] = useState<string | null>(null);
  const [draggedStageId, setDraggedStageId] = useState<string | null>(null);
  const [isLeadDragging, setIsLeadDragging] = useState(false);
  
  const containerRef = useRef<HTMLDivElement>(null);

  const handleDragOver = (e: React.DragEvent, stageId: string) => {
    e.preventDefault();
    if (draggedOverStageId !== stageId) {
      setDraggedOverStageId(stageId);
    }
    
    // Use Array.from to ensure compatibility with DOMStringList in some environments
    const types = Array.from(e.dataTransfer.types);
    if (!types.includes('stageid')) {
      setIsLeadDragging(true);
    }
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    // Only clear if the leave event is actually leaving the stage container, 
    // not just moving over a lead card child
    const rect = e.currentTarget.getBoundingClientRect();
    if (
      e.clientX <= rect.left ||
      e.clientX >= rect.right ||
      e.clientY <= rect.top ||
      e.clientY >= rect.bottom
    ) {
      setDraggedOverStageId(null);
      setIsLeadDragging(false);
    }
  };

  const handleStageDragStart = (e: React.DragEvent, stageId: string) => {
    e.dataTransfer.setData('stageId', stageId);
    setDraggedStageId(stageId);
  };

  const handleDrop = (e: React.DragEvent, toStageId: string) => {
    e.preventDefault();
    setDraggedOverStageId(null);
    setDraggedStageId(null);
    setIsLeadDragging(false);
    
    const leadId = e.dataTransfer.getData('leadId');
    const fromStageId = e.dataTransfer.getData('fromStageId');

    if (leadId && fromStageId && fromStageId !== toStageId) {
      setStages(prevStages => {
        const newStages = prevStages.map(stage => ({ ...stage, leads: [...stage.leads] }));
        const fromStage = newStages.find(s => s.id === fromStageId);
        const toStage = newStages.find(s => s.id === toStageId);
        if (!fromStage || !toStage) return prevStages;
        const leadIndex = fromStage.leads.findIndex(l => l.id === leadId);
        if (leadIndex === -1) return prevStages;
        const [lead] = fromStage.leads.splice(leadIndex, 1);
        toStage.leads.unshift({ ...lead, recentlyMoved: true });
        return newStages;
      });
    }
  };

  return (
    <div className="h-full flex flex-col bg-white dark:bg-[#0A0A0A] rounded-t-[32px] md:rounded-[44px]">
      <div 
        ref={containerRef}
        className="flex-1 flex gap-4 md:gap-6 overflow-x-auto pb-10 scrollbar-hide px-4 md:px-6 pt-4 snap-x snap-mandatory"
      >
        {stages.map(stage => (
          <div 
            key={stage.id}
            draggable
            onDragStart={(e) => handleStageDragStart(e, stage.id)}
            onDragOver={(e) => handleDragOver(e, stage.id)}
            onDragLeave={handleDragLeave}
            onDrop={(e) => handleDrop(e, stage.id)}
            className={`
              min-w-[85vw] md:min-w-[340px] max-w-[85vw] md:max-w-[340px] flex flex-col h-full rounded-[32px] md:rounded-[44px] border transition-all duration-700 relative snap-center md:snap-align-none
              ${draggedOverStageId === stage.id 
                ? 'bg-nexus/[0.08] border-nexus/40 shadow-2xl scale-[1.01]' 
                : 'bg-[#F9FAFB] dark:bg-gradient-to-b dark:from-[#161616] dark:to-[#0D0D0D] border-gray-100 dark:border-white/[0.05]'
              } 
              ${draggedStageId === stage.id ? 'opacity-20 grayscale' : 'opacity-100'}
            `}
          >
            {/* Stage Header */}
            <div className="p-6 md:p-7 flex items-center justify-between cursor-move shrink-0 relative z-10">
              <div className="flex items-center gap-3">
                <div className={`w-3 h-3 rounded-full ${stage.color} ring-4 ring-white dark:ring-[#161616]`} />
                <h4 className="font-black text-[10px] md:text-xs text-gray-dark dark:text-white uppercase tracking-widest">{stage.title}</h4>
                <div className="px-2 py-0.5 rounded-lg bg-[#F3F4F6] dark:bg-[#1F1F1F] border border-gray-200 dark:border-white/10">
                  <span className="text-[10px] font-black text-nexus">{stage.leads.length}</span>
                </div>
              </div>
              <button className="p-1.5 hover:bg-gray-200 dark:hover:bg-white/10 rounded-xl text-gray-light transition-all">
                <MoreVertical size={16} />
              </button>
            </div>

            {/* Leads Area */}
            <div className="flex-1 overflow-y-auto px-3 md:px-4 space-y-4 md:space-y-5 pb-12 scrollbar-hide relative z-10">
              {stage.leads.map(lead => (
                <LeadCard 
                  key={lead.id}
                  lead={lead} 
                  stageId={stage.id}
                  onClick={() => onOpenLead(lead.id)} 
                />
              ))}
            </div>

            {/* Bottom Insight (Desktop Only for Space) */}
            <div className="hidden md:block px-8 py-5 border-t border-gray-100 dark:border-white/[0.03] bg-gray-50 dark:bg-[#0A0A0A]/50 rounded-b-[44px]">
               <div className="flex items-center justify-between text-[10px] font-black text-gray-light uppercase tracking-widest mb-2.5 opacity-60">
                  <span>Conversão</span>
                  <span className="text-nexus">68%</span>
               </div>
               <div className="w-full h-1.5 bg-gray-200 dark:bg-white/5 rounded-full overflow-hidden">
                  <div className="h-full bg-nexus rounded-full" style={{ width: '68%' }} />
               </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default KanbanBoard;
