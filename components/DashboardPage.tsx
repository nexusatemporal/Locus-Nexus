
import React from 'react';
import { 
  DollarSign, 
  Calendar, 
  Truck, 
  AlertTriangle, 
  Plus, 
  MapPin, 
  CheckCircle, 
  Clock, 
  TrendingUp,
  Package,
  Info,
  ChevronRight,
  TrendingDown
} from 'lucide-react';

interface DashboardPageProps {
  onNewRental: () => void;
}

const DashboardPage: React.FC<DashboardPageProps> = ({ onNewRental }) => {
  const currentHour = new Date().getHours();
  const greeting = currentHour < 12 ? 'Bom dia' : currentHour < 18 ? 'Boa tarde' : 'Boa noite';
  
  const formatDate = () => {
    const options: Intl.DateTimeFormatOptions = { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    };
    return new Date().toLocaleDateString('pt-BR', options);
  };

  const kpis = [
    { 
      label: 'Receita Hoje', 
      value: 'R$ 4.850', 
      change: '+12%', 
      isPositive: true, 
      icon: <DollarSign size={18} />, 
      color: 'bg-emerald-500' 
    },
    { 
      label: 'Locações', 
      value: '8 ativas', 
      change: '+2', 
      isPositive: true, 
      icon: <Calendar size={18} />, 
      color: 'bg-nexus' 
    },
    { 
      label: 'Logística', 
      value: '3 rotas', 
      change: 'Normal', 
      isPositive: true, 
      icon: <Truck size={18} />, 
      color: 'bg-blue-500' 
    },
    { 
      label: 'Alertas', 
      value: '2 itens', 
      change: '+1', 
      isPositive: false, 
      icon: <AlertTriangle size={18} />, 
      color: 'bg-amber-500' 
    },
  ];

  const upcomingRentals = [
    { id: 1, time: '09:00', equip: 'Soprano Titanium', client: 'Clínica Bella', status: 'Confirmada' },
    { id: 2, time: '11:30', equip: 'Ultraformer III', client: 'Dra. Heloísa', status: 'Pendente' },
    { id: 3, time: '14:00', equip: 'Criofrequência', client: 'Estética Zen', status: 'Confirmada' },
    { id: 4, time: '15:45', equip: 'Lavieen', client: 'Skin Care', status: 'Pendente' },
  ];

  const recentActivities = [
    { id: 1, type: 'rental', title: 'Nova locação', desc: 'Soprano p/ Clínica Bella', time: '5m', icon: <Plus size={12} />, color: 'bg-nexus' },
    { id: 2, type: 'payment', title: 'Pagamento', desc: 'Fatura #8829 - Dra. Heloísa', time: '42m', icon: <CheckCircle size={12} />, color: 'bg-emerald-500' },
    { id: 3, type: 'delivery', title: 'Entregue', desc: 'Ultraformer III em Trânsito', time: '1h', icon: <Truck size={12} />, color: 'bg-blue-500' },
  ];

  return (
    <div className="p-0 md:p-8 space-y-6 md:space-y-8 animate-in fade-in duration-500">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 py-4 md:py-0">
        <div>
          <h1 className="text-xl md:text-3xl font-black text-gray-dark dark:text-white leading-tight">
            {greeting}, <br className="md:hidden" /> <span className="text-nexus">Admin Nexus</span>!
          </h1>
          <p className="text-xs text-gray-medium dark:text-gray-light mt-1 capitalize font-bold">
            {formatDate()}
          </p>
        </div>
        <button 
          onClick={onNewRental}
          className="flex items-center justify-center gap-2 bg-nexus hover:bg-nexus-hover text-white px-6 py-4 rounded-2xl font-black text-sm transition-all shadow-lg shadow-orange-500/20 active:scale-95 whitespace-nowrap w-full md:w-auto"
        >
          <Plus size={20} />
          Nova Locação
        </button>
      </div>

      {/* KPI Grid - Mobile optimized (2 columns) */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-6">
        {kpis.map((kpi, idx) => (
          <div key={idx} className="bg-white dark:bg-background-cardDark p-4 md:p-5 rounded-[24px] border border-gray-100 dark:border-white/5 shadow-sm transition-theme group hover:border-nexus/20">
            <div className="flex items-center justify-between mb-3">
              <div className={`p-2 rounded-xl ${kpi.color} text-white shadow-sm group-hover:scale-110 transition-transform`}>
                {kpi.icon}
              </div>
              <div className={`flex items-center text-[10px] font-black px-1.5 py-0.5 rounded-lg ${kpi.isPositive ? 'text-emerald-500 bg-emerald-50 dark:bg-emerald-500/10' : 'text-amber-500 bg-amber-50 dark:bg-amber-500/10'}`}>
                {kpi.change}
              </div>
            </div>
            <p className="text-gray-light text-[10px] font-black uppercase tracking-widest">{kpi.label}</p>
            <h3 className="text-sm md:text-xl font-black text-gray-dark dark:text-white mt-0.5">{kpi.value}</h3>
          </div>
        ))}
      </div>

      {/* Map and Upcoming Section */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 md:gap-8">
        {/* Equipment Map Placeholder */}
        <div className="bg-white dark:bg-background-cardDark rounded-[32px] border border-gray-100 dark:border-white/5 shadow-sm overflow-hidden flex flex-col">
          <div className="p-6 border-b border-gray-50 dark:border-white/5 flex items-center justify-between bg-gray-50/30 dark:bg-white/2">
            <h2 className="font-black text-xs md:text-sm uppercase tracking-widest text-gray-dark dark:text-white flex items-center gap-2">
              <MapPin size={16} className="text-nexus" />
              Equipamentos Ativos
            </h2>
          </div>
          <div className="flex-1 min-h-[200px] md:min-h-[300px] bg-gray-100 dark:bg-[#0F0F0F] relative m-4 md:m-6 rounded-[24px] overflow-hidden group">
            <div className="absolute inset-0 bg-[url('https://api.placeholder.com/600/400')] bg-cover opacity-10 grayscale"></div>
            <div className="absolute inset-0 flex items-center justify-center">
              <MapPin size={32} className="text-nexus animate-bounce opacity-40" />
            </div>
          </div>
          <div className="p-4 md:p-6 bg-gray-50/50 dark:bg-white/2 grid grid-cols-2 sm:grid-cols-4 gap-4 border-t border-gray-50 dark:border-white/5">
            {[
              { label: 'Em uso', color: 'bg-blue-500', count: 42 },
              { label: 'Livre', color: 'bg-emerald-500', count: 18 },
            ].map((st, i) => (
              <div key={i} className="flex flex-col items-center">
                <div className="flex items-center gap-1.5 mb-1">
                  <span className={`w-1.5 h-1.5 rounded-full ${st.color}`}></span>
                  <span className="text-[9px] font-black text-gray-light uppercase">{st.label}</span>
                </div>
                <span className="text-base font-black text-gray-dark dark:text-white">{st.count}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Upcoming Rentals - Scrollable on Mobile */}
        <div className="bg-white dark:bg-background-cardDark rounded-[32px] border border-gray-100 dark:border-white/5 shadow-sm overflow-hidden flex flex-col">
          <div className="p-6 border-b border-gray-50 dark:border-white/5 flex items-center justify-between bg-gray-50/30 dark:bg-white/2">
            <h2 className="font-black text-xs md:text-sm uppercase tracking-widest text-gray-dark dark:text-white flex items-center gap-2">
              <Calendar size={16} className="text-nexus" />
              Próximas Agendas
            </h2>
          </div>
          <div className="flex-1 overflow-x-auto scrollbar-hide">
            <table className="w-full text-left min-w-[400px]">
              <thead>
                <tr className="text-[9px] font-black uppercase tracking-widest text-gray-light border-b border-gray-50 dark:border-white/5">
                  <th className="px-6 py-4">Horário</th>
                  <th className="px-6 py-4">Item / Cliente</th>
                  <th className="px-6 py-4 text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50 dark:divide-white/5">
                {upcomingRentals.map((item) => (
                  <tr key={item.id} className="hover:bg-gray-50 dark:hover:bg-white/5 transition-colors group">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2 text-xs font-black text-gray-dark dark:text-white">
                        <Clock size={12} className="text-gray-light" />
                        {item.time}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <p className="text-xs font-black text-gray-dark dark:text-white">{item.equip}</p>
                      <p className="text-[10px] text-gray-medium dark:text-gray-light font-bold">{item.client}</p>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <span className={`inline-flex items-center px-2 py-0.5 rounded-lg text-[9px] font-black uppercase tracking-tighter ${
                        item.status === 'Confirmada' 
                        ? 'bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10' 
                        : 'bg-amber-50 text-amber-600 dark:bg-amber-500/10'
                      }`}>
                        {item.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="p-4 border-t border-gray-50 dark:border-white/5">
            <button className="w-full py-3 text-xs font-black text-nexus hover:bg-nexus/5 rounded-xl transition-all flex items-center justify-center gap-2 group uppercase tracking-widest">
              Ver agenda completa
              <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
