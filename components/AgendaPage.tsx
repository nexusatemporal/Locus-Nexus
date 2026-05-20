
import React, { useState } from 'react';
import { 
  ChevronLeft, 
  ChevronRight, 
  Search, 
  Filter, 
  Plus, 
  Calendar as CalendarIcon,
  Clock,
  User,
  Cpu,
  FileText,
  X,
  MoreVertical,
  CheckCircle2,
  AlertCircle,
  Truck,
  DollarSign
} from 'lucide-react';

type ViewMode = 'day' | 'week' | 'month';
type RentalStatus = 'Confirmada' | 'Pendente' | 'Em andamento' | 'Finalizada';

interface Rental {
  id: string;
  equipment: string;
  client: string;
  date: string; // ISO format
  startTime: string;
  endTime: string;
  status: RentalStatus;
  value: string;
  depot: string;
}

const MOCK_RENTALS: Rental[] = [
  { id: '1', equipment: 'Laser Soprano Titanium', client: 'Clínica Bella', date: '2026-01-12', startTime: '08:00', endTime: '18:00', status: 'Confirmada', value: 'R$ 1.200,00', depot: 'Matriz' },
  { id: '2', equipment: 'Ultraformer III', client: 'Dra. Heloísa', date: '2026-01-12', startTime: '09:30', endTime: '17:00', status: 'Em andamento', value: 'R$ 1.850,00', depot: 'Sul' },
  { id: '3', equipment: 'Criofrequência Body Health', client: 'Estética Zen', date: '2026-01-13', startTime: '10:00', endTime: '19:00', status: 'Pendente', value: 'R$ 950,00', depot: 'Matriz' },
  { id: '4', equipment: 'Lavieen', client: 'Skin Care Center', date: '2026-01-14', startTime: '08:00', endTime: '18:00', status: 'Confirmada', value: 'R$ 2.100,00', depot: 'Leste' },
  { id: '5', equipment: 'CoolSculpting Elite', client: 'Medical Spa', date: '2026-01-15', startTime: '07:00', endTime: '20:00', status: 'Confirmada', value: 'R$ 3.500,00', depot: 'Norte' },
  { id: '6', equipment: 'Laser Soprano Titanium', client: 'Dra. Marina', date: '2026-01-15', startTime: '09:00', endTime: '16:00', status: 'Pendente', value: 'R$ 1.200,00', depot: 'Matriz' },
  { id: '7', equipment: 'Ultraformer III', client: 'Beleza Real', date: '2026-01-16', startTime: '08:30', endTime: '17:30', status: 'Finalizada', value: 'R$ 1.850,00', depot: 'Sul' },
  { id: '8', equipment: 'Lavieen', client: 'Dermato Pro', date: '2026-01-19', startTime: '08:00', endTime: '18:00', status: 'Confirmada', value: 'R$ 2.100,00', depot: 'Leste' },
  { id: '9', equipment: 'Criofrequência Body Health', client: 'Clínica Flor', date: '2026-01-20', startTime: '11:00', endTime: '15:00', status: 'Pendente', value: 'R$ 950,00', depot: 'Matriz' },
  { id: '10', equipment: 'Ultraformer III', client: 'Dra. Paula', date: '2026-01-22', startTime: '09:00', endTime: '18:00', status: 'Confirmada', value: 'R$ 1.850,00', depot: 'Sul' },
];

interface AgendaPageProps {
  onNewRental: () => void;
}

const AgendaPage: React.FC<AgendaPageProps> = ({ onNewRental }) => {
  const [viewMode, setViewMode] = useState<ViewMode>('month');
  const [currentDate, setCurrentDate] = useState(new Date(2026, 0, 12));
  const [selectedRental, setSelectedRental] = useState<Rental | null>(null);

  const getStatusColor = (status: RentalStatus) => {
    switch (status) {
      case 'Confirmada': return 'bg-emerald-500';
      case 'Pendente': return 'bg-amber-500';
      case 'Em andamento': return 'bg-blue-500';
      case 'Finalizada': return 'bg-gray-400';
      default: return 'bg-nexus';
    }
  };

  const getStatusBadge = (status: RentalStatus) => {
    switch (status) {
      case 'Confirmada': return 'bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400';
      case 'Pendente': return 'bg-amber-50 text-amber-600 dark:bg-amber-500/10 dark:text-amber-400';
      case 'Em andamento': return 'bg-blue-50 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400';
      case 'Finalizada': return 'bg-gray-50 text-gray-600 dark:bg-gray-500/10 dark:text-gray-400';
    }
  };

  const daysInMonth = (month: number, year: number) => new Date(year, month + 1, 0).getDate();
  const firstDayOfMonth = (month: number, year: number) => new Date(year, month, 1).getDay();

  const renderMonthView = () => {
    const month = currentDate.getMonth();
    const year = currentDate.getFullYear();
    const totalDays = daysInMonth(month, year);
    const startDay = firstDayOfMonth(month, year);
    const days = [];

    for (let i = 0; i < startDay; i++) {
      days.push(<div key={`empty-${i}`} className="h-24 sm:h-32 border-b border-r border-gray-100 dark:border-white/5 bg-gray-50/30 dark:bg-white/2"></div>);
    }

    for (let d = 1; d <= totalDays; d++) {
      const dateStr = `2026-01-${d.toString().padStart(2, '0')}`;
      const dayRentals = MOCK_RENTALS.filter(r => r.date === dateStr);
      const isToday = d === 12;

      days.push(
        <div key={d} className={`h-24 sm:h-32 border-b border-r border-gray-100 dark:border-white/5 p-2 transition-colors hover:bg-gray-50 dark:hover:bg-white/5 cursor-pointer relative group ${isToday ? 'bg-nexus/5 ring-1 ring-nexus inset-0 z-10' : ''}`}>
          <div className="flex justify-between items-center">
            <span className={`text-sm font-bold ${isToday ? 'text-nexus' : 'text-gray-dark dark:text-white'}`}>{d}</span>
            {dayRentals.length > 0 && (
              <span className="text-[10px] bg-gray-100 dark:bg-white/10 text-gray-medium dark:text-gray-light px-1.5 py-0.5 rounded-md font-bold">
                {dayRentals.length}
              </span>
            )}
          </div>
          <div className="mt-1 flex flex-wrap gap-1">
            {dayRentals.slice(0, 3).map(r => (
              <div 
                key={r.id} 
                className={`w-1.5 h-1.5 rounded-full ${getStatusColor(r.status)}`}
                title={`${r.equipment} - ${r.client}`}
              ></div>
            ))}
          </div>
          <div className="hidden group-hover:block absolute bottom-0 left-0 right-0 p-2 bg-white dark:bg-[#1A1A1A] border border-gray-100 dark:border-white/10 shadow-xl z-20 rounded-b-xl animate-in fade-in slide-in-from-bottom-2">
            {dayRentals.slice(0, 2).map(r => (
              <p key={r.id} className="text-[10px] truncate font-medium text-gray-medium dark:text-gray-light">
                • {r.equipment.split(' ')[0]}...
              </p>
            ))}
          </div>
        </div>
      );
    }

    return (
      <div className="grid grid-cols-7 border-t border-l border-gray-100 dark:border-white/5 rounded-xl overflow-hidden shadow-sm bg-white dark:bg-background-cardDark">
        {['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'].map(day => (
          <div key={day} className="py-3 text-center text-[10px] font-bold uppercase tracking-widest text-gray-light border-b border-r border-gray-100 dark:border-white/5 bg-gray-50/50 dark:bg-white/5">
            {day}
          </div>
        ))}
        {days}
      </div>
    );
  };

  const renderWeekView = () => {
    const hours = Array.from({ length: 13 }, (_, i) => i + 8);
    const weekDays = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
    
    return (
      <div className="flex flex-col bg-white dark:bg-background-cardDark rounded-xl border border-gray-100 dark:border-white/5 shadow-sm overflow-hidden h-[600px]">
        <div className="grid grid-cols-[80px_1fr] border-b border-gray-100 dark:border-white/5">
          <div className="p-4 bg-gray-50/50 dark:bg-white/5 border-r border-gray-100 dark:border-white/5"></div>
          <div className="grid grid-cols-7">
            {weekDays.map((day, i) => {
              const dayDate = 11 + i;
              return (
                <div key={day} className={`p-4 text-center border-r border-gray-100 dark:border-white/5 ${dayDate === 12 ? 'bg-nexus/5' : ''}`}>
                  <p className="text-[10px] font-bold uppercase text-gray-light">{day}</p>
                  <p className={`text-lg font-bold ${dayDate === 12 ? 'text-nexus' : 'text-gray-dark dark:text-white'}`}>{dayDate}</p>
                </div>
              );
            })}
          </div>
        </div>
        
        <div className="flex-1 overflow-y-auto relative">
          <div className="grid grid-cols-[80px_1fr]">
            <div className="flex flex-col">
              {hours.map(h => (
                <div key={h} className="h-20 p-2 text-right border-b border-r border-gray-100 dark:border-white/5 text-[10px] font-bold text-gray-light">
                  {h}:00
                </div>
              ))}
            </div>
            
            <div className="grid grid-cols-7 relative">
              {weekDays.map((_, i) => (
                <div key={i} className="flex flex-col border-r border-gray-100 dark:border-white/5 relative">
                  {hours.map(h => (
                    <div key={h} className="h-20 border-b border-gray-100 dark:border-white/5 group hover:bg-gray-50 dark:hover:bg-white/2 transition-colors"></div>
                  ))}
                  
                  {MOCK_RENTALS.filter(r => r.date === `2026-01-${(11 + i).toString().padStart(2, '0')}`).map(rental => {
                    const startHour = parseInt(rental.startTime.split(':')[0]);
                    const startMin = parseInt(rental.startTime.split(':')[1]);
                    const endHour = parseInt(rental.endTime.split(':')[0]);
                    const endMin = parseInt(rental.endTime.split(':')[1]);
                    
                    const top = (startHour - 8) * 80 + (startMin / 60) * 80;
                    const height = (endHour - startHour) * 80 + ((endMin - startMin) / 60) * 80;

                    return (
                      <div 
                        key={rental.id}
                        onClick={() => setSelectedRental(rental)}
                        className={`absolute left-1 right-1 rounded-lg p-2 cursor-pointer shadow-sm border-l-4 transition-transform hover:scale-[1.02] z-10 flex flex-col justify-between ${
                          rental.status === 'Confirmada' ? 'bg-emerald-50 border-emerald-500 dark:bg-emerald-500/20' :
                          rental.status === 'Pendente' ? 'bg-amber-50 border-amber-500 dark:bg-amber-500/20' :
                          rental.status === 'Em andamento' ? 'bg-blue-50 border-blue-500 dark:bg-blue-500/20' :
                          'bg-gray-50 border-gray-500 dark:bg-gray-500/20'
                        }`}
                        style={{ top: `${top}px`, height: `${height}px` }}
                      >
                        <div>
                          <p className="text-[10px] font-bold opacity-70 mb-0.5">{rental.startTime} - {rental.endTime}</p>
                          <p className="text-[11px] font-extrabold truncate dark:text-white leading-tight">{rental.equipment}</p>
                        </div>
                        <p className="text-[10px] font-medium truncate opacity-90 italic">@{rental.client}</p>
                      </div>
                    );
                  })}
                </div>
              ))}
              <div className="absolute inset-0 pointer-events-none border-2 border-dashed border-nexus/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="p-4 md:p-8 space-y-6 flex flex-col h-full overflow-hidden animate-in fade-in duration-500">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="flex items-center gap-6">
          <h1 className="text-2xl font-bold text-gray-dark dark:text-white whitespace-nowrap">Agenda de Locações</h1>
          <div className="flex items-center gap-2 bg-white dark:bg-background-cardDark p-1 rounded-xl border border-gray-100 dark:border-white/5">
            <button 
              onClick={() => setViewMode('month')}
              className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${viewMode === 'month' ? 'bg-nexus text-white shadow-md' : 'text-gray-medium dark:text-gray-light hover:bg-gray-50 dark:hover:bg-white/5'}`}
            >
              Mês
            </button>
            <button 
              onClick={() => setViewMode('week')}
              className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${viewMode === 'week' ? 'bg-nexus text-white shadow-md' : 'text-gray-medium dark:text-gray-light hover:bg-gray-50 dark:hover:bg-white/5'}`}
            >
              Semana
            </button>
            <button 
              onClick={() => setViewMode('day')}
              className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${viewMode === 'day' ? 'bg-nexus text-white shadow-md' : 'text-gray-medium dark:text-gray-light hover:bg-gray-50 dark:hover:bg-white/5'}`}
            >
              Dia
            </button>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center bg-white dark:bg-background-cardDark rounded-xl border border-gray-100 dark:border-white/5 overflow-hidden">
            <button className="p-2.5 hover:bg-gray-50 dark:hover:bg-white/5 transition-colors border-r border-gray-100 dark:border-white/5 text-gray-medium dark:text-gray-light">
              <ChevronLeft size={18} />
            </button>
            <div className="px-6 py-2.5 text-sm font-bold text-gray-dark dark:text-white">
              Janeiro 2026
            </div>
            <button className="p-2.5 hover:bg-gray-50 dark:hover:bg-white/5 transition-colors border-l border-gray-100 dark:border-white/5 text-gray-medium dark:text-gray-light">
              <ChevronRight size={18} />
            </button>
          </div>
          <button 
            onClick={onNewRental}
            className="flex items-center gap-2 bg-nexus hover:bg-nexus-hover text-white px-5 py-2.5 rounded-xl font-bold transition-all shadow-lg shadow-orange-500/20 active:scale-95 whitespace-nowrap"
          >
            <Plus size={18} />
            Nova Locação
          </button>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-4 py-2">
        <div className="relative flex-1 max-w-xs">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-light" />
          <input 
            type="text" 
            placeholder="Buscar equipamento..." 
            className="w-full bg-white dark:bg-background-cardDark border border-gray-100 dark:border-white/5 rounded-xl pl-10 pr-4 py-2 text-xs outline-none focus:ring-2 focus:ring-nexus/20 transition-all"
          />
        </div>
        <select className="bg-white dark:bg-background-cardDark border border-gray-100 dark:border-white/5 rounded-xl px-4 py-2 text-xs font-medium outline-none text-gray-medium dark:text-gray-light">
          <option>Todos os Depots</option>
          <option>Matriz</option>
          <option>Sul</option>
          <option>Leste</option>
        </select>
        <select className="bg-white dark:bg-background-cardDark border border-gray-100 dark:border-white/5 rounded-xl px-4 py-2 text-xs font-medium outline-none text-gray-medium dark:text-gray-light">
          <option>Todos os Status</option>
          <option>Confirmada</option>
          <option>Pendente</option>
          <option>Em andamento</option>
        </select>
        <button className="p-2 rounded-xl border border-gray-100 dark:border-white/5 text-gray-medium dark:text-gray-light hover:bg-gray-50 dark:hover:bg-white/5">
          <Filter size={18} />
        </button>
      </div>

      <div className="flex-1 flex flex-col lg:flex-row gap-8 overflow-hidden">
        <div className="flex-1 overflow-y-auto pr-2 scrollbar-hide">
          {viewMode === 'month' && renderMonthView()}
          {viewMode === 'week' && renderWeekView()}
          {viewMode === 'day' && (
            <div className="flex items-center justify-center h-full text-gray-light italic border-2 border-dashed border-gray-100 dark:border-white/5 rounded-2xl">
              Visualização diária em construção...
            </div>
          )}
        </div>

        <div className={`w-full lg:w-80 shrink-0 space-y-6 ${selectedRental ? 'block animate-in slide-in-from-right duration-300' : 'hidden lg:block'}`}>
          {!selectedRental ? (
            <div className="h-full bg-gray-50/50 dark:bg-white/2 border border-dashed border-gray-200 dark:border-white/5 rounded-2xl flex flex-col items-center justify-center p-8 text-center">
              <div className="w-16 h-16 bg-white dark:bg-background-cardDark rounded-full flex items-center justify-center mb-4 text-gray-light shadow-sm">
                <CalendarIcon size={32} />
              </div>
              <h3 className="font-bold text-gray-dark dark:text-white">Detalhes da Locação</h3>
              <p className="text-xs text-gray-medium dark:text-gray-light mt-2">Selecione uma locação na agenda para visualizar os detalhes completos.</p>
            </div>
          ) : (
            <div className="bg-white dark:bg-background-cardDark rounded-2xl border border-gray-100 dark:border-white/5 shadow-lg overflow-hidden flex flex-col h-full transition-theme">
              <div className="p-6 border-b border-gray-50 dark:border-white/5 flex items-center justify-between">
                <span className={`px-2 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider ${getStatusBadge(selectedRental.status)}`}>
                  {selectedRental.status}
                </span>
                <button onClick={() => setSelectedRental(null)} className="p-1 hover:bg-gray-50 dark:hover:bg-white/10 rounded-lg text-gray-light">
                  <X size={18} />
                </button>
              </div>
              
              <div className="p-6 space-y-6 flex-1 overflow-y-auto">
                <div className="space-y-1">
                  <h3 className="text-xl font-bold text-gray-dark dark:text-white leading-tight">
                    {selectedRental.equipment}
                  </h3>
                  <div className="flex items-center gap-1.5 text-nexus font-bold text-sm">
                    <DollarSign size={14} />
                    {selectedRental.value}
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="p-2 bg-gray-50 dark:bg-white/5 rounded-lg text-gray-medium dark:text-gray-light">
                      <User size={18} />
                    </div>
                    <div>
                      <p className="text-[10px] uppercase font-bold text-gray-light tracking-widest">Cliente</p>
                      <p className="text-sm font-bold text-gray-dark dark:text-white">{selectedRental.client}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="p-2 bg-gray-50 dark:bg-white/5 rounded-lg text-gray-medium dark:text-gray-light">
                      <Clock size={18} />
                    </div>
                    <div>
                      <p className="text-[10px] uppercase font-bold text-gray-light tracking-widest">Agendamento</p>
                      <p className="text-sm font-bold text-gray-dark dark:text-white">Seg, 12 Jan 2026</p>
                      <p className="text-xs text-gray-medium dark:text-gray-light">{selectedRental.startTime} até {selectedRental.endTime}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="p-2 bg-gray-50 dark:bg-white/5 rounded-lg text-gray-medium dark:text-gray-light">
                      <Cpu size={18} />
                    </div>
                    <div>
                      <p className="text-[10px] uppercase font-bold text-gray-light tracking-widest">Depot de Origem</p>
                      <p className="text-sm font-bold text-gray-dark dark:text-white">{selectedRental.depot}</p>
                    </div>
                  </div>
                </div>

                <div className="bg-gray-50 dark:bg-white/5 rounded-xl p-4 border border-gray-100 dark:border-white/5 space-y-3">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-gray-medium dark:text-gray-light flex items-center gap-2">
                      <FileText size={14} /> Contrato Nexus
                    </span>
                    <span className="font-bold text-emerald-500">Assinado</span>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-gray-medium dark:text-gray-light flex items-center gap-2">
                      <Truck size={14} /> Logística
                    </span>
                    <span className="font-bold text-nexus">Agendada</span>
                  </div>
                </div>
              </div>

              <div className="p-6 bg-gray-50/50 dark:bg-white/2 border-t border-gray-50 dark:border-white/5 space-y-3">
                <button className="w-full py-2.5 bg-white dark:bg-[#0F0F0F] border border-gray-200 dark:border-white/10 rounded-xl text-xs font-bold text-gray-dark dark:text-white hover:bg-gray-50 dark:hover:bg-white/5 transition-all">
                  Editar Detalhes
                </button>
                <div className="grid grid-cols-2 gap-3">
                  <button className="py-2.5 bg-error/10 hover:bg-error/20 text-error rounded-xl text-xs font-bold transition-all">
                    Cancelar
                  </button>
                  <button className="py-2.5 bg-nexus text-white rounded-xl text-xs font-bold hover:bg-nexus-hover transition-all shadow-md shadow-orange-500/10">
                    Documentos
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AgendaPage;
