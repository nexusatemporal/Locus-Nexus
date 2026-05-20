
import React, { useState } from 'react';
import { 
  Truck, 
  MapPin, 
  RefreshCw, 
  Package, 
  Home, 
  Search, 
  Filter, 
  Calendar, 
  Navigation, 
  CheckCircle2, 
  Clock, 
  AlertCircle, 
  MoreVertical, 
  Phone, 
  ChevronRight, 
  X,
  Camera,
  Signature,
  Maximize2
} from 'lucide-react';

type TaskStatus = 'Agendada' | 'Em rota' | 'Chegou' | 'Concluída' | 'Problema';
type TaskType = 'Entrega' | 'Coleta';

interface LogisticTask {
  id: string;
  order: number;
  type: TaskType;
  time: string;
  client: string;
  address: string;
  equipment: string;
  status: TaskStatus;
  driverId: string;
  lat: number;
  lng: number;
}

interface Driver {
  id: string;
  name: string;
  status: 'Disponível' | 'Em Rota' | 'Indisponível';
  vehicle: string;
  completedTasks: number;
  totalTasks: number;
  avatar: string;
}

const MOCK_DRIVERS: Driver[] = [
  { id: '1', name: 'Carlos Oliveira', status: 'Em Rota', vehicle: 'Van Sprinter - ABC-1234', completedTasks: 3, totalTasks: 5, avatar: 'CO' },
  { id: '2', name: 'Roberto Silva', status: 'Em Rota', vehicle: 'Fiorino - XYZ-9876', completedTasks: 1, totalTasks: 3, avatar: 'RS' },
];

const MOCK_TASKS: LogisticTask[] = [
  { id: 't1', order: 1, type: 'Entrega', time: '08:30', client: 'Clínica Bella', address: 'Av. Paulista, 1000 - Bela Vista', equipment: 'Laser Soprano Titanium', status: 'Concluída', driverId: '1', lat: 20, lng: 30 },
  { id: 't2', order: 2, type: 'Coleta', time: '10:15', client: 'Dra. Heloísa Ramos', address: 'Rua Oscar Freire, 500 - Jardins', equipment: 'Ultraformer III', status: 'Concluída', driverId: '1', lat: 25, lng: 35 },
  { id: 't3', order: 3, type: 'Entrega', time: '13:00', client: 'Estética Zen', address: 'Av. Brigadeiro, 2500 - Itaim Bibi', equipment: 'Lavieen', status: 'Em rota', driverId: '1', lat: 30, lng: 40 },
  { id: 't4', order: 4, type: 'Entrega', time: '15:30', client: 'Skin Care Center', address: 'Rua Amauri, 120 - Itaim Bibi', equipment: 'CoolSculpting', status: 'Agendada', driverId: '1', lat: 35, lng: 45 },
  { id: 't5', order: 5, type: 'Coleta', time: '17:45', client: 'Medical Spa', address: 'Av. Europa, 800 - Pinheiros', equipment: 'Ultraformer III', status: 'Agendada', driverId: '1', lat: 40, lng: 50 },
  { id: 't6', order: 1, type: 'Entrega', time: '09:00', client: 'Beleza Real', address: 'Rua Tabapuã, 600 - Itaim', equipment: 'Criofrequência', status: 'Concluída', driverId: '2', lat: 50, lng: 20 },
  { id: 't7', order: 2, type: 'Entrega', time: '11:30', client: 'Dra. Marina', address: 'Al. Campinas, 300 - Jardins', equipment: 'Laser Soprano', status: 'Chegou', driverId: '2', lat: 55, lng: 25 },
  { id: 't8', order: 3, type: 'Coleta', time: '14:00', client: 'Skin Health', address: 'Rua Pamplona, 100 - Jardins', equipment: 'Lavieen', status: 'Problema', driverId: '2', lat: 60, lng: 30 },
];

const LogisticaPage: React.FC = () => {
  const [selectedDate, setSelectedDate] = useState('2026-01-12');
  const [selectedTask, setSelectedTask] = useState<LogisticTask | null>(null);

  const getStatusBadge = (status: TaskStatus) => {
    switch (status) {
      case 'Agendada': return 'bg-gray-100 text-gray-500 dark:bg-white/5 dark:text-gray-400';
      case 'Em rota': return 'bg-amber-50 text-amber-600 dark:bg-amber-500/10 dark:text-amber-400';
      case 'Chegou': return 'bg-blue-50 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400';
      case 'Concluída': return 'bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400';
      case 'Problema': return 'bg-rose-50 text-rose-600 dark:bg-rose-500/10 dark:text-rose-400';
    }
  };

  return (
    <div className="p-4 md:p-8 space-y-8 animate-in fade-in duration-500 h-full flex flex-col">
      {/* Header Area */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="flex items-center gap-6">
          <div>
            <h1 className="text-3xl font-black text-gray-dark dark:text-white tracking-tight">Logística</h1>
            <p className="text-sm text-gray-medium dark:text-gray-light mt-1 uppercase font-bold tracking-widest flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              8 rotas em andamento
            </p>
          </div>
          <div className="flex items-center bg-white dark:bg-background-cardDark border border-gray-100 dark:border-white/5 rounded-2xl overflow-hidden shadow-sm">
            <div className="p-3 text-gray-light border-r border-gray-50 dark:border-white/5">
              <Calendar size={18} />
            </div>
            <input 
              type="date" 
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="px-4 py-2 text-sm font-bold bg-transparent outline-none text-gray-dark dark:text-white"
            />
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center bg-white dark:bg-background-cardDark rounded-2xl border border-gray-100 dark:border-white/5 p-1 shadow-sm">
            <select className="bg-transparent border-none text-xs font-bold text-gray-medium dark:text-gray-light px-4 py-2 outline-none">
              <option>Todos os Depots</option>
              <option>Matriz</option>
              <option>Sul</option>
            </select>
          </div>
          <button className="flex items-center gap-2 bg-nexus hover:bg-nexus-hover text-white px-6 py-3 rounded-2xl font-black text-sm transition-all shadow-lg shadow-orange-500/20 active:scale-95 whitespace-nowrap group">
            <Navigation size={18} className="group-hover:rotate-45 transition-transform" />
            Otimizar Rotas
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 flex-1 overflow-hidden">
        {/* Left: Map View (60%) */}
        <div className="lg:col-span-3 flex flex-col space-y-4 h-[600px] lg:h-auto">
          <div className="bg-white dark:bg-background-cardDark rounded-3xl border border-gray-100 dark:border-white/5 shadow-xl overflow-hidden relative flex-1 group transition-theme">
            {/* Map Placeholder Content */}
            <div className="absolute inset-0 bg-[#f0f0f0] dark:bg-[#0c0c0c] transition-colors">
              <div className="absolute inset-0 opacity-20 dark:opacity-10 pointer-events-none" style={{ backgroundImage: 'radial-gradient(#FF7300 0.5px, transparent 0.5px)', backgroundSize: '24px 24px' }}></div>
              
              {/* Fake Route Lines */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none">
                <path d="M 100 100 Q 250 150 400 300 T 700 450" fill="none" stroke="#FF7300" strokeWidth="3" strokeDasharray="8 4" className="opacity-40" />
                <path d="M 500 50 L 550 200 L 400 400 L 200 500" fill="none" stroke="#3b82f6" strokeWidth="2" strokeDasharray="4 4" className="opacity-40" />
              </svg>

              {/* Fake Markers */}
              {/* Depot */}
              <div className="absolute top-[10%] left-[20%] group/pin cursor-pointer">
                <div className="absolute -top-12 left-1/2 -translate-x-1/2 bg-white dark:bg-background-cardDark px-3 py-1.5 rounded-xl shadow-xl border border-gray-100 dark:border-white/10 opacity-0 group-hover/pin:opacity-100 transition-opacity whitespace-nowrap z-20">
                  <p className="text-[10px] font-black text-nexus uppercase tracking-widest">Depot Matriz</p>
                </div>
                <div className="w-10 h-10 bg-nexus text-white rounded-2xl flex items-center justify-center shadow-lg shadow-orange-500/30 transform hover:scale-110 transition-transform">
                  <Home size={20} />
                </div>
              </div>

              {/* Tasks Pins */}
              {MOCK_TASKS.map((task) => {
                const isSelected = selectedTask?.id === task.id;
                return (
                  <div 
                    key={task.id}
                    className={`absolute cursor-pointer group/task transition-all duration-500 ${isSelected ? 'z-30 scale-125' : 'z-10'}`}
                    style={{ top: `${task.lat}%`, left: `${task.lng}%` }}
                    onClick={() => setSelectedTask(task)}
                  >
                    <div className={`absolute -top-10 left-1/2 -translate-x-1/2 bg-white dark:bg-background-cardDark px-2 py-1 rounded-lg shadow-lg border border-gray-100 dark:border-white/10 transition-opacity whitespace-nowrap z-20 ${isSelected ? 'opacity-100' : 'opacity-0 group-hover/task:opacity-100'}`}>
                      <p className="text-[9px] font-bold text-gray-dark dark:text-white">{task.client}</p>
                    </div>
                    <div className={`w-8 h-8 rounded-full border-4 border-white dark:border-[#1A1A1A] flex items-center justify-center text-white shadow-xl transition-all ${task.type === 'Entrega' ? 'bg-blue-500' : 'bg-emerald-500'} ${isSelected ? 'bg-nexus ring-4 ring-nexus/30' : ''} group-hover/task:scale-125`}>
                      {task.type === 'Entrega' ? <Package size={14} /> : <RefreshCw size={14} />}
                    </div>
                    {(task.status === 'Em rota' || isSelected) && (
                      <div className={`absolute -inset-2 rounded-full animate-ping pointer-events-none ${isSelected ? 'bg-nexus/40' : 'bg-nexus/20'}`}></div>
                    )}
                  </div>
                );
              })}

              {/* Driver Current Position */}
              <div className="absolute top-[35%] left-[45%] z-20">
                <div className="w-12 h-12 bg-white dark:bg-background-cardDark rounded-2xl shadow-2xl border border-nexus/30 flex items-center justify-center text-nexus animate-bounce">
                  <Truck size={24} />
                </div>
              </div>
            </div>

            {/* Map Controls */}
            <div className="absolute bottom-6 right-6 flex flex-col gap-2">
              <button className="p-3 bg-white dark:bg-background-cardDark text-gray-medium dark:text-gray-light rounded-2xl shadow-xl border border-gray-100 dark:border-white/5 hover:text-nexus transition-colors"><Maximize2 size={18} /></button>
              <div className="bg-white dark:bg-background-cardDark rounded-2xl shadow-xl border border-gray-100 dark:border-white/5 p-1 flex flex-col">
                <button className="p-2 text-gray-medium dark:text-gray-light hover:text-nexus transition-colors text-lg font-black">+</button>
                <div className="h-px bg-gray-50 dark:bg-white/5 mx-2"></div>
                <button className="p-2 text-gray-medium dark:text-gray-light hover:text-nexus transition-colors text-lg font-black">-</button>
              </div>
            </div>

            {/* Map Legend */}
            <div className="absolute bottom-6 left-6 bg-white/90 dark:bg-[#1A1A1A]/90 backdrop-blur-md p-4 rounded-3xl shadow-xl border border-gray-100 dark:border-white/5 max-w-xs transition-theme">
              <h4 className="text-[10px] font-black uppercase tracking-widest text-gray-light mb-3">Legenda do Mapa</h4>
              <div className="grid grid-cols-2 gap-3">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded bg-nexus shadow-sm shadow-orange-500/20"></div>
                  <span className="text-[10px] font-bold text-gray-medium dark:text-gray-light">Depot Matriz</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-blue-500"></div>
                  <span className="text-[10px] font-bold text-gray-medium dark:text-gray-light">Entregas</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-emerald-500"></div>
                  <span className="text-[10px] font-bold text-gray-medium dark:text-gray-light">Coletas</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded bg-amber-500"></div>
                  <span className="text-[10px] font-bold text-gray-medium dark:text-gray-light">Em Rota</span>
                </div>
              </div>
            </div>
          </div>

          {/* Depots Summary */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {['Matriz', 'Sul'].map((depot, i) => (
              <div key={i} className="bg-white dark:bg-background-cardDark p-5 rounded-3xl border border-gray-100 dark:border-white/5 shadow-sm transition-theme group hover:border-nexus/20">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-2xl bg-nexus/10 text-nexus flex items-center justify-center">
                      <Home size={20} />
                    </div>
                    <div>
                      <h4 className="font-black text-gray-dark dark:text-white leading-tight">Depot {depot}</h4>
                      <p className="text-[10px] text-gray-light font-bold">São Paulo, SP</p>
                    </div>
                  </div>
                  <button className="text-gray-light hover:text-nexus transition-colors"><MoreVertical size={16} /></button>
                </div>
                <div className="grid grid-cols-2 gap-4 pt-2 border-t border-gray-50 dark:border-white/5">
                  <div>
                    <p className="text-[10px] font-black text-gray-light uppercase tracking-widest mb-1">Entregas</p>
                    <p className="text-lg font-black text-blue-500">05</p>
                  </div>
                  <div>
                    <p className="text-[10px] font-black text-gray-light uppercase tracking-widest mb-1">Coletas</p>
                    <p className="text-lg font-black text-emerald-500">03</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Driver Cards & Task List (40%) */}
        <div className="lg:col-span-2 space-y-6 flex flex-col h-full overflow-hidden">
          
          {/* Driver Cards Row */}
          <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide shrink-0">
            {MOCK_DRIVERS.map(driver => (
              <div key={driver.id} className="min-w-[280px] bg-white dark:bg-background-cardDark p-5 rounded-3xl border border-gray-100 dark:border-white/5 shadow-sm transition-theme flex flex-col">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-nexus to-nexus-hover text-white flex items-center justify-center font-black text-lg shadow-lg shadow-orange-500/10">
                    {driver.avatar}
                  </div>
                  <div className="flex-1">
                    <h4 className="font-black text-gray-dark dark:text-white leading-tight">{driver.name}</h4>
                    <span className={`text-[9px] font-black px-1.5 py-0.5 rounded-lg uppercase tracking-tighter ${driver.status === 'Em Rota' ? 'bg-amber-50 text-amber-600 dark:bg-amber-500/10' : 'bg-emerald-50 text-emerald-600'}`}>
                      {driver.status}
                    </span>
                  </div>
                  <button className="text-xs font-black text-nexus hover:underline">Ver Rota</button>
                </div>
                <div className="space-y-3">
                  <div className="flex justify-between items-center text-[10px] font-bold text-gray-light uppercase tracking-widest">
                    <span>Progresso do Dia</span>
                    <span className="text-gray-dark dark:text-white font-black">{driver.completedTasks} / {driver.totalTasks}</span>
                  </div>
                  <div className="w-full h-2 bg-gray-50 dark:bg-white/5 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-nexus rounded-full shadow-[0_0_8px_rgba(255,115,0,0.3)] transition-all duration-1000" 
                      style={{ width: `${(driver.completedTasks / driver.totalTasks) * 100}%` }}
                    />
                  </div>
                  <p className="text-[10px] text-gray-medium dark:text-gray-light font-medium flex items-center gap-1.5">
                    <Truck size={12} className="text-nexus" /> {driver.vehicle}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Grouped Task List */}
          <div className="flex-1 flex flex-col bg-white dark:bg-background-cardDark rounded-[32px] border border-gray-100 dark:border-white/5 shadow-sm overflow-hidden transition-theme">
            <div className="p-6 border-b border-gray-50 dark:border-white/5 flex items-center justify-between bg-gray-50/30 dark:bg-white/2">
              <h3 className="font-black text-gray-dark dark:text-white tracking-tight">Agenda de Rotas</h3>
              <div className="flex items-center gap-2">
                <button className="p-2 text-gray-light hover:text-nexus transition-colors"><Search size={18} /></button>
                <button className="p-2 text-gray-light hover:text-nexus transition-colors"><Filter size={18} /></button>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-6 scrollbar-hide">
              {MOCK_DRIVERS.map(driver => (
                <div key={driver.id} className="space-y-3">
                  <div className="flex items-center gap-2 px-2">
                    <span className="text-[10px] font-black text-gray-light uppercase tracking-widest">Rota: {driver.name}</span>
                    <div className="flex-1 h-px bg-gray-50 dark:bg-white/5"></div>
                  </div>
                  <div className="space-y-3">
                    {MOCK_TASKS.filter(t => t.driverId === driver.id).map(task => (
                      <div 
                        key={task.id} 
                        onClick={() => setSelectedTask(task)}
                        className={`group p-4 rounded-2xl border transition-all cursor-pointer ${selectedTask?.id === task.id ? 'border-nexus bg-nexus/[0.03] shadow-md shadow-orange-500/5' : 'border-gray-50 dark:border-white/5 hover:border-gray-200 dark:hover:border-white/10 bg-white dark:bg-white/2'}`}
                      >
                        <div className="flex items-start gap-3">
                          <div className={`w-10 h-10 rounded-xl flex flex-col items-center justify-center shrink-0 shadow-sm ${task.type === 'Entrega' ? 'bg-blue-50 text-blue-500' : 'bg-emerald-50 text-emerald-500'}`}>
                            <span className="text-[10px] font-black leading-none">{task.order}</span>
                            <div className="mt-0.5">
                              {task.type === 'Entrega' ? <Package size={14} /> : <RefreshCw size={14} />}
                            </div>
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between gap-2">
                              <h5 className="text-sm font-black text-gray-dark dark:text-white truncate group-hover:text-nexus transition-colors">{task.client}</h5>
                              <span className={`text-[8px] font-black px-1.5 py-0.5 rounded-md uppercase tracking-tighter whitespace-nowrap ${getStatusBadge(task.status)}`}>
                                {task.status}
                              </span>
                            </div>
                            <p className="text-[10px] text-gray-medium dark:text-gray-light font-bold mt-0.5 truncate">{task.address}</p>
                            <div className="flex items-center justify-between mt-3">
                              <p className="text-[10px] font-black text-gray-dark dark:text-white flex items-center gap-1.5">
                                <Clock size={12} className="text-gray-light" /> {task.time}
                              </p>
                              <button 
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setSelectedTask(task);
                                }}
                                className="text-[9px] font-black text-nexus uppercase flex items-center gap-1 hover:underline bg-nexus/5 px-2 py-1 rounded-lg transition-all"
                              >
                                <MapPin size={10} /> Ver no mapa
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* TASK DETAIL DRAWER */}
      {selectedTask && (
        <>
          <div className="fixed inset-0 z-[100] bg-black/50 backdrop-blur-sm animate-in fade-in duration-300" onClick={() => setSelectedTask(null)}></div>
          <div className="fixed inset-y-0 right-0 z-[110] w-full sm:w-[500px] bg-white dark:bg-background-cardDark shadow-2xl animate-in slide-in-from-right duration-500 transition-theme flex flex-col">
            <div className="p-8 border-b border-gray-100 dark:border-white/5 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shadow-lg ${selectedTask.type === 'Entrega' ? 'bg-blue-500 text-white' : 'bg-emerald-500 text-white'}`}>
                  {selectedTask.type === 'Entrega' ? <Package size={28} /> : <RefreshCw size={28} />}
                </div>
                <div>
                  <h2 className="text-xl font-black text-gray-dark dark:text-white leading-tight tracking-tight">{selectedTask.type}: {selectedTask.client}</h2>
                  <div className={`mt-1 inline-flex items-center px-2 py-0.5 rounded-lg text-[10px] font-black uppercase tracking-widest ${getStatusBadge(selectedTask.status)}`}>
                    {selectedTask.status}
                  </div>
                </div>
              </div>
              <button onClick={() => setSelectedTask(null)} className="p-2 hover:bg-gray-50 dark:hover:bg-white/5 rounded-2xl text-gray-light transition-colors">
                <X size={24} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-8 space-y-8 scrollbar-hide">
              {/* Task Core Info */}
              <section className="space-y-4">
                <h3 className="text-xs font-black uppercase tracking-widest text-nexus">Detalhes da Ordem</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-gray-50 dark:bg-[#0F0F0F] p-4 rounded-2xl border border-gray-100 dark:border-white/5">
                    <p className="text-[10px] font-bold text-gray-light uppercase tracking-widest mb-1">Horário Previsto</p>
                    <p className="text-xl font-black text-gray-dark dark:text-white">{selectedTask.time}</p>
                  </div>
                  <div className="bg-gray-50 dark:bg-[#0F0F0F] p-4 rounded-2xl border border-gray-100 dark:border-white/5">
                    <p className="text-[10px] font-bold text-gray-light uppercase tracking-widest mb-1">Posição na Rota</p>
                    <p className="text-xl font-black text-nexus">#{selectedTask.order}ª Parada</p>
                  </div>
                </div>
                <div className="bg-gray-50 dark:bg-[#0F0F0F] p-5 rounded-2xl border border-gray-100 dark:border-white/5 flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-white dark:bg-background-cardDark shadow-sm flex items-center justify-center text-gray-medium dark:text-gray-light">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-gray-light uppercase tracking-widest">Endereço de Destino</p>
                    <p className="text-sm font-bold text-gray-dark dark:text-white mt-1 leading-relaxed">{selectedTask.address}</p>
                    <button className="text-[10px] font-black text-nexus mt-2 uppercase tracking-widest hover:underline">Abrir no Waze / Maps</button>
                  </div>
                </div>
              </section>

              {/* Equipment & Checklist */}
              <section className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-black uppercase tracking-widest text-nexus">Equipamento & Checklist</h3>
                  <span className="text-[10px] font-bold text-gray-light">Cód: ST-001</span>
                </div>
                <div className="p-5 bg-white dark:bg-white/2 rounded-3xl border border-gray-100 dark:border-white/5 space-y-4 shadow-sm">
                  <p className="text-sm font-black text-gray-dark dark:text-white flex items-center gap-2">
                    <Navigation size={16} className="text-nexus" /> {selectedTask.equipment}
                  </p>
                  <div className="space-y-2">
                    {[
                      { item: 'Higienização completa', checked: true },
                      { item: 'Conferência de cabos e ponteiras', checked: true },
                      { item: 'Verificação de sensor de fluxo', checked: false },
                      { item: 'Consumíveis anexados', checked: false },
                    ].map((check, i) => (
                      <div key={i} className="flex items-center justify-between text-xs py-1">
                        <span className="text-gray-medium dark:text-gray-light font-bold">{check.item}</span>
                        <div className={`w-5 h-5 rounded-md flex items-center justify-center ${check.checked ? 'bg-emerald-500 text-white' : 'bg-gray-100 dark:bg-white/5 text-gray-light'}`}>
                          {check.checked && <CheckCircle2 size={12} />}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </section>

              {/* Status Update History */}
              <section className="space-y-4">
                <h3 className="text-xs font-black uppercase tracking-widest text-nexus">Histórico de Status</h3>
                <div className="space-y-4 relative before:absolute before:inset-y-0 before:left-[11px] before:w-px before:bg-gray-100 dark:before:bg-white/10">
                  <div className="relative pl-8 flex items-center gap-3">
                    <div className="absolute left-0 w-6 h-6 rounded-full bg-emerald-500 ring-4 ring-white dark:ring-background-cardDark z-10 flex items-center justify-center text-white">
                      <CheckCircle2 size={12} />
                    </div>
                    <div>
                      <p className="text-[11px] font-black text-gray-dark dark:text-white">Equipamento carregado no Depot</p>
                      <p className="text-[9px] text-gray-light font-bold">Hoje às 07:15</p>
                    </div>
                  </div>
                  <div className="relative pl-8 flex items-center gap-3">
                    <div className="absolute left-0 w-6 h-6 rounded-full bg-amber-500 ring-4 ring-white dark:ring-background-cardDark z-10 flex items-center justify-center text-white">
                      <Truck size={12} />
                    </div>
                    <div>
                      <p className="text-[11px] font-black text-gray-dark dark:text-white">Motorista iniciou a rota</p>
                      <p className="text-[9px] text-gray-light font-bold">Hoje às 08:00</p>
                    </div>
                  </div>
                </div>
              </section>
            </div>

            {/* Actions Footer */}
            <div className="p-8 border-t border-gray-100 dark:border-white/5 bg-gray-50/50 dark:bg-white/2 space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <button className="py-4 bg-white dark:bg-background-cardDark border border-gray-200 dark:border-white/10 rounded-2xl text-xs font-black text-gray-dark dark:text-white hover:bg-gray-50 dark:hover:bg-white/5 transition-all flex items-center justify-center gap-2">
                  <Camera size={16} /> Foto Entrega
                </button>
                <button className="py-4 bg-white dark:bg-background-cardDark border border-gray-200 dark:border-white/10 rounded-2xl text-xs font-black text-gray-dark dark:text-white hover:bg-gray-50 dark:hover:bg-white/5 transition-all flex items-center justify-center gap-2">
                  <Signature size={16} /> Assinatura
                </button>
              </div>
              <button className="w-full py-4 bg-nexus hover:bg-nexus-hover text-white rounded-2xl font-black text-sm transition-all shadow-lg shadow-orange-500/20 flex items-center justify-center gap-2">
                <Phone size={18} /> Ligar para Cliente
              </button>
              <button className="w-full py-2 text-[10px] font-black text-rose-500 hover:bg-rose-500/10 rounded-xl transition-all uppercase tracking-widest flex items-center justify-center gap-2">
                <AlertCircle size={14} /> Relatar Problema Logístico
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default LogisticaPage;
