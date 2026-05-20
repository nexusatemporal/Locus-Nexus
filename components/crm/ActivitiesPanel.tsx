import React, { useState } from 'react';
import { 
  Plus, Phone, Video, Mail, MessageCircle, CheckSquare, Bell,
  Calendar, Clock, ChevronLeft, ChevronRight, Check, X, Edit2,
  MoreVertical, ExternalLink, MapPin, RefreshCw, User,
  // Fix: Add missing AlertTriangle icon
  AlertTriangle
} from 'lucide-react';

interface ActivitiesPanelProps {
  onOpenLead?: (leadId: string) => void;
}

const MOCK_ACTIVITIES = [
  {
    id: 'a1',
    type: 'call',
    title: 'Ligação follow-up',
    lead: { id: 'l1', name: 'Clínica Bella Pele' },
    scheduledAt: '2026-01-24T15:00:00', // ontem - atrasada
    status: 'overdue',
    assignedTo: { name: 'João Silva', avatar: 'JS' },
    notes: 'Verificar interesse na proposta mensal',
  },
  {
    id: 'a2',
    type: 'meeting',
    title: 'Reunião demonstração Ultraformer',
    lead: { id: 'l2', name: 'Dra. Ana Estética' },
    scheduledAt: '2026-01-25T14:00:00', // hoje
    status: 'today',
    assignedTo: { name: 'João Silva', avatar: 'JS' },
    notes: 'Demonstração online via Zoom',
    meetingLink: 'https://zoom.us/j/123456',
  },
  {
    id: 'a3',
    type: 'call',
    title: 'Ligação retorno',
    lead: { id: 'l3', name: 'Instituto Face' },
    scheduledAt: '2026-01-25T16:30:00', // hoje
    status: 'today',
    assignedTo: { name: 'Pedro Lima', avatar: 'PL' },
  },
  {
    id: 'a4',
    type: 'email',
    title: 'Enviar proposta comercial',
    lead: { id: 'l4', name: 'Clínica Dermato+' },
    scheduledAt: '2026-01-25T18:00:00', // hoje
    status: 'today',
    assignedTo: { name: 'João Silva', avatar: 'JS' },
    notes: 'Proposta mensal Lavieen + Ultraformer',
  },
  {
    id: 'a5',
    type: 'task',
    title: 'Preparar apresentação',
    lead: { id: 'l3', name: 'Instituto Face' },
    scheduledAt: '2026-01-26T10:00:00', // amanhã
    status: 'upcoming',
    assignedTo: { name: 'Pedro Lima', avatar: 'PL' },
  },
  {
    id: 'a6',
    type: 'whatsapp',
    title: 'Enviar catálogo',
    lead: { id: 'l5', name: 'Espaço Beleza' },
    scheduledAt: '2026-01-26T11:00:00', // amanhã
    status: 'upcoming',
    assignedTo: { name: 'João Silva', avatar: 'JS' },
  },
  {
    id: 'a7',
    type: 'meeting',
    title: 'Visita técnica',
    lead: { id: 'l4', name: 'Clínica Dermato+' },
    scheduledAt: '2026-01-27T15:00:00',
    status: 'upcoming',
    assignedTo: { name: 'João Silva', avatar: 'JS' },
    location: 'Belo Horizonte, MG',
  },
];

const activityTypes: Record<string, { label: string; icon: any; color: string }> = {
  call: { label: 'Ligação', icon: Phone, color: 'bg-blue-500/10 text-blue-500' },
  meeting: { label: 'Reunião', icon: Video, color: 'bg-violet-500/10 text-violet-500' },
  email: { label: 'Email', icon: Mail, color: 'bg-emerald-500/10 text-emerald-500' },
  whatsapp: { label: 'WhatsApp', icon: MessageCircle, color: 'bg-[#25D366]/10 text-[#25D366]' },
  task: { label: 'Tarefa', icon: CheckSquare, color: 'bg-amber-500/10 text-amber-500' },
  reminder: { label: 'Lembrete', icon: Bell, color: 'bg-pink-500/10 text-pink-500' },
};

const ActivityCard: React.FC<{ 
  activity: any; 
  onOpenLead?: (id: string) => void;
}> = ({ activity, onOpenLead }) => {
  const type = activityTypes[activity.type] || activityTypes.task;
  const Icon = type.icon;
  const date = new Date(activity.scheduledAt);
  const timeStr = date.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });

  return (
    <div className={`bg-white dark:bg-background-cardDark p-4 rounded-2xl border border-gray-100 dark:border-white/5 hover:border-nexus/30 transition-all group flex gap-4 ${activity.status === 'overdue' ? 'border-l-4 border-l-rose-500' : ''}`}>
      <div className={`w-12 h-12 rounded-xl shrink-0 flex items-center justify-center ${type.color}`}>
        <Icon size={22} />
      </div>
      
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <h4 className="text-sm font-black text-gray-dark dark:text-white truncate tracking-tight">{activity.title}</h4>
            <button 
              onClick={() => onOpenLead?.(activity.lead.id)}
              className="text-xs font-bold text-nexus hover:underline transition-all flex items-center gap-1"
            >
              {activity.lead.name}
            </button>
          </div>
          <div className="flex items-center gap-1 shrink-0">
            <button className="p-1.5 text-gray-light hover:text-nexus transition-all opacity-0 group-hover:opacity-100"><Edit2 size={14} /></button>
            <button className="p-1.5 text-gray-light hover:text-nexus transition-all"><MoreVertical size={16} /></button>
          </div>
        </div>

        <div className="flex items-center gap-4 mt-3">
          <div className="flex items-center gap-1.5 text-[10px] font-black text-gray-medium dark:text-gray-light uppercase tracking-tighter">
            <Clock size={12} className={activity.status === 'overdue' ? 'text-rose-500' : 'text-gray-light'} />
            <span className={activity.status === 'overdue' ? 'text-rose-500' : ''}>
              {activity.status === 'overdue' ? 'Atrasado: ' : ''}
              {activity.status === 'today' ? `Hoje • ${timeStr}` : 
               activity.status === 'overdue' ? 'Ontem' : 
               date.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' }) + ` • ${timeStr}`}
            </span>
          </div>
          <div className="flex items-center gap-1.5 text-[10px] font-black text-gray-medium dark:text-gray-light uppercase tracking-tighter">
            <User size={12} className="text-gray-light" />
            {activity.assignedTo.name}
          </div>
        </div>

        {activity.notes && (
          <p className="text-[11px] text-gray-medium dark:text-gray-light mt-2 italic line-clamp-1">"{activity.notes}"</p>
        )}

        <div className="flex items-center gap-2 mt-4 pt-4 border-t border-gray-50 dark:border-white/5 opacity-0 group-hover:opacity-100 transition-all">
          <button className="px-3 py-1.5 bg-emerald-500 text-white rounded-lg text-[10px] font-black uppercase flex items-center gap-1 hover:bg-emerald-600 shadow-sm shadow-emerald-500/10">
            <Check size={12} /> Concluir
          </button>
          <button className="px-3 py-1.5 bg-white dark:bg-background-cardDark border border-gray-100 dark:border-white/10 rounded-lg text-[10px] font-black uppercase text-gray-medium dark:text-gray-light hover:text-nexus">
            Reagendar
          </button>
          {activity.meetingLink && (
            <button className="px-3 py-1.5 bg-blue-500 text-white rounded-lg text-[10px] font-black uppercase flex items-center gap-1 hover:bg-blue-600 shadow-sm shadow-blue-500/10 ml-auto">
              <ExternalLink size={12} /> Iniciar Reunião
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

const ActivitiesPanel: React.FC<ActivitiesPanelProps> = ({ onOpenLead }) => {
  const [view, setView] = useState<'today' | 'week' | 'month'>('today');

  const overdue = MOCK_ACTIVITIES.filter(a => a.status === 'overdue');
  const today = MOCK_ACTIVITIES.filter(a => a.status === 'today');
  const upcoming = MOCK_ACTIVITIES.filter(a => a.status === 'upcoming');

  return (
    <div className="animate-in fade-in duration-500 flex flex-col h-full space-y-6">
      {/* Header Toolbar */}
      <div className="bg-white dark:bg-background-cardDark p-4 rounded-[32px] border border-gray-100 dark:border-white/5 shadow-sm transition-theme flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <button className="flex items-center gap-2 bg-nexus hover:bg-nexus-hover text-white px-5 py-2.5 rounded-2xl font-black text-xs transition-all shadow-lg shadow-orange-500/20 active:scale-95 whitespace-nowrap">
            <Plus size={18} /> Nova Atividade
          </button>
          <div className="h-8 w-px bg-gray-100 dark:bg-white/5" />
          <div className="flex bg-gray-50 dark:bg-[#0F0F0F] p-1 rounded-xl">
            {(['today', 'week', 'month'] as const).map(v => (
              <button 
                key={v}
                onClick={() => setView(v)}
                className={`px-4 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all ${view === v ? 'bg-white dark:bg-background-cardDark text-nexus shadow-sm' : 'text-gray-medium dark:text-gray-light hover:text-gray-dark dark:hover:text-white'}`}
              >
                {v === 'today' ? 'Hoje' : v === 'week' ? 'Semana' : 'Mês'}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button className="p-2.5 bg-gray-50 dark:bg-[#0F0F0F] rounded-xl text-gray-medium dark:text-gray-light hover:text-nexus transition-all shadow-sm flex items-center gap-2 font-black text-[10px] uppercase tracking-widest px-4">
            <Calendar size={16} /> Ver Calendário
          </button>
          <button className="p-2.5 bg-gray-50 dark:bg-[#0F0F0F] rounded-xl text-gray-medium dark:text-gray-light hover:text-nexus transition-all shadow-sm">
            <RefreshCw size={16} />
          </button>
        </div>
      </div>

      <div className="flex gap-6 h-full min-h-0">
        {/* Left: Activity List */}
        <div className="flex-1 space-y-8 overflow-y-auto pr-2 scrollbar-hide">
          {/* Overdue Section */}
          {overdue.length > 0 && (
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-rose-500 text-[10px] font-black uppercase tracking-[0.2em] px-2">
                <AlertTriangle size={14} /> Atrasadas ({overdue.length})
              </div>
              <div className="space-y-3">
                {overdue.map(activity => (
                  <ActivityCard key={activity.id} activity={activity} onOpenLead={onOpenLead} />
                ))}
              </div>
            </div>
          )}

          {/* Today Section */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-nexus text-[10px] font-black uppercase tracking-[0.2em] px-2">
              <Calendar size={14} /> Atividades de Hoje ({today.length})
            </div>
            <div className="space-y-3">
              {today.length > 0 ? (
                today.map(activity => (
                  <ActivityCard key={activity.id} activity={activity} onOpenLead={onOpenLead} />
                ))
              ) : (
                <div className="p-8 text-center bg-gray-50/50 dark:bg-white/2 border border-dashed border-gray-100 dark:border-white/5 rounded-2xl italic text-xs text-gray-medium">
                  Nenhuma atividade agendada para hoje.
                </div>
              )}
            </div>
          </div>

          {/* Upcoming Section */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-blue-500 text-[10px] font-black uppercase tracking-[0.2em] px-2">
              <Clock size={14} /> Próximas Atividades ({upcoming.length})
            </div>
            <div className="space-y-3">
              {upcoming.map(activity => (
                <ActivityCard key={activity.id} activity={activity} onOpenLead={onOpenLead} />
              ))}
            </div>
          </div>
        </div>

        {/* Right: Mini Calendar & Daily List */}
        <div className="w-80 space-y-6 shrink-0 hidden xl:block overflow-y-auto scrollbar-hide">
          {/* Mini Calendar Card */}
          <div className="bg-white dark:bg-background-cardDark rounded-[32px] border border-gray-100 dark:border-white/5 p-6 shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xs font-black uppercase tracking-widest text-gray-dark dark:text-white">Janeiro 2026</h3>
              <div className="flex gap-1">
                <button className="p-1 text-gray-light hover:text-nexus"><ChevronLeft size={16} /></button>
                <button className="p-1 text-gray-light hover:text-nexus"><ChevronRight size={16} /></button>
              </div>
            </div>
            
            <div className="grid grid-cols-7 gap-1 text-center mb-2">
              {['D', 'S', 'T', 'Q', 'Q', 'S', 'S'].map(d => (
                <span key={d} className="text-[10px] font-black text-gray-light uppercase">{d}</span>
              ))}
            </div>
            <div className="grid grid-cols-7 gap-1">
              {Array.from({ length: 31 }, (_, i) => {
                const day = i + 1;
                const hasActivity = [24, 25, 26, 27].includes(day);
                const isToday = day === 25;
                return (
                  <button 
                    key={day} 
                    className={`w-8 h-8 rounded-full flex flex-col items-center justify-center text-xs font-bold transition-all relative ${isToday ? 'bg-nexus text-white shadow-lg shadow-orange-500/20' : 'text-gray-medium dark:text-gray-light hover:bg-gray-50 dark:hover:bg-white/5'} ${day === 25 ? 'ring-2 ring-nexus ring-offset-2 dark:ring-offset-[#0F0F0F]' : ''}`}
                  >
                    {day}
                    {hasActivity && !isToday && (
                      <div className="w-1 h-1 bg-nexus rounded-full absolute bottom-1" />
                    )}
                  </button>
                );
              })}
            </div>

            <div className="mt-8 pt-8 border-t border-gray-50 dark:border-white/5 space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-black text-nexus uppercase tracking-widest">Agenda de Hoje</span>
                  <span className="text-[9px] font-bold text-gray-light">3 Atividades</span>
                </div>
                <div className="space-y-3">
                  {today.map(a => (
                    <div key={a.id} className="flex items-center gap-3 group cursor-pointer" onClick={() => onOpenLead?.(a.lead.id)}>
                      <div className="text-[10px] font-black text-gray-light group-hover:text-nexus transition-colors whitespace-nowrap">
                        {new Date(a.scheduledAt).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}
                      </div>
                      <div className="h-px flex-1 bg-gray-50 dark:bg-white/5 group-hover:bg-nexus/20" />
                      <div className="text-[11px] font-bold text-gray-dark dark:text-white truncate max-w-[140px] group-hover:text-nexus">
                        {a.title}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-black text-gray-medium dark:text-gray-light uppercase tracking-widest">Amanhã</span>
                  <span className="text-[9px] font-bold text-gray-light">2 Atividades</span>
                </div>
                <div className="space-y-3">
                  {upcoming.slice(0, 2).map(a => (
                    <div key={a.id} className="flex items-center gap-3 group cursor-pointer" onClick={() => onOpenLead?.(a.lead.id)}>
                      <div className="text-[10px] font-black text-gray-light whitespace-nowrap">
                        {new Date(a.scheduledAt).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}
                      </div>
                      <div className="h-px flex-1 bg-gray-50 dark:bg-white/5" />
                      <div className="text-[11px] font-bold text-gray-medium dark:text-gray-light truncate max-w-[140px]">
                        {a.title}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Quick Help Card */}
          <div className="p-6 bg-nexus/5 rounded-[32px] border border-nexus/10">
             <h4 className="text-xs font-black text-nexus uppercase tracking-widest flex items-center gap-2">
                <Bell size={14} /> Atividades Pendentes
             </h4>
             <p className="text-[11px] text-nexus/80 mt-2 font-medium leading-relaxed">
               Você tem <span className="font-black underline">2 ligações atrasadas</span>. 
               O follow-up em menos de 24h aumenta em 3x a chance de fechamento.
             </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ActivitiesPanel;