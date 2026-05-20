
import React, { useState } from 'react';
import { 
  Package, 
  AlertTriangle, 
  Plus, 
  ArrowUpRight, 
  ArrowDownRight, 
  Search, 
  Filter, 
  ChevronDown, 
  MoreVertical, 
  Cpu, 
  Layers, 
  History, 
  ShoppingBag, 
  X,
  CheckCircle2,
  DollarSign,
  TrendingUp,
  Image as ImageIcon,
  ChevronRight,
  ArrowRightLeft,
  FileText
} from 'lucide-react';

type ConsumableCategory = 'Ponteiras/Aplicadores' | 'Géis e Condutores' | 'Descartáveis' | 'Peças de Reposição' | 'Acessórios' | 'Outros';

interface Consumable {
  id: string;
  sku: string;
  name: string;
  category: ConsumableCategory;
  relatedEquipment: string[];
  unit: string;
  currentStock: number;
  minStock: number;
  unitPrice: number;
  salePrice: number;
  depot: string;
}

const MOCK_CONSUMABLES: Consumable[] = [
  { id: '1', sku: 'PTR-UF-15', name: 'Ponteira Ultraformer 1.5mm', category: 'Ponteiras/Aplicadores', relatedEquipment: ['Ultraformer III', 'Ultraformer MPT'], unit: 'un', currentStock: 2, minStock: 10, unitPrice: 850, salePrice: 1200, depot: 'Matriz' },
  { id: '2', sku: 'GEL-CON-5', name: 'Gel Condutor Incolor 5kg', category: 'Géis e Condutores', relatedEquipment: ['Criolipólise', 'Ultraformer III', 'Criofrequência Body Health'], unit: 'gl', currentStock: 45, minStock: 100, unitPrice: 28, salePrice: 45, depot: 'Matriz' },
  { id: '3', sku: 'KIT-DESC-01', name: 'Kit Descartável Higiene (C/ 50)', category: 'Descartáveis', relatedEquipment: ['Todos'], unit: 'cx', currentStock: 120, minStock: 50, unitPrice: 15, salePrice: 35, depot: 'Sul' },
  { id: '4', sku: 'PTR-ST-TIT', name: 'Ponteira Soprano Titanium 2cm²', category: 'Ponteiras/Aplicadores', relatedEquipment: ['Soprano Titanium'], unit: 'un', currentStock: 1, minStock: 2, unitPrice: 4200, salePrice: 5800, depot: 'Matriz' },
  { id: '5', sku: 'MEM-CRIO-M', name: 'Membrana Anti-congelamento (M)', category: 'Descartáveis', relatedEquipment: ['CoolSculpting', 'Criolipólise'], unit: 'un', currentStock: 8, minStock: 30, unitPrice: 12, salePrice: 25, depot: 'Matriz' },
  { id: '6', sku: 'FIL-LV-04', name: 'Filtro de Ar Lavieen', category: 'Peças de Reposição', relatedEquipment: ['Lavieen'], unit: 'un', currentStock: 4, minStock: 5, unitPrice: 180, salePrice: 320, depot: 'Leste' },
  { id: '7', sku: 'PON-CRIO-P', name: 'Ponteira Criofrequência Facial', category: 'Ponteiras/Aplicadores', relatedEquipment: ['Criofrequência Body Health'], unit: 'un', currentStock: 5, minStock: 5, unitPrice: 1200, salePrice: 1800, depot: 'Matriz' },
  { id: '8', sku: 'OCU-LAS-01', name: 'Óculos de Proteção Operador', category: 'Acessórios', relatedEquipment: ['Soprano Titanium', 'Lavieen'], unit: 'un', currentStock: 12, minStock: 10, unitPrice: 250, salePrice: 450, depot: 'Sul' },
  { id: '9', sku: 'PPL-PTR-01', name: 'Papel Toalha Extra Luxo (Rolo)', category: 'Descartáveis', relatedEquipment: ['Todos'], unit: 'fd', currentStock: 200, minStock: 100, unitPrice: 45, salePrice: 0, depot: 'Matriz' },
  { id: '10', sku: 'GEL-GLY-01', name: 'Glicerina Líquida 1L', category: 'Géis e Condutores', relatedEquipment: ['Radiofrequência'], unit: 'fr', currentStock: 15, minStock: 20, unitPrice: 18, salePrice: 32, depot: 'Matriz' },
  { id: '11', sku: 'LMP-LV-01', name: 'Lâmpada Laser Reposição', category: 'Peças de Reposição', relatedEquipment: ['Lavieen'], unit: 'un', currentStock: 0, minStock: 2, unitPrice: 2800, salePrice: 4500, depot: 'Matriz' },
  { id: '12', sku: 'CAB-UF-MPT', name: 'Cabo Conector MPT', category: 'Peças de Reposição', relatedEquipment: ['Ultraformer MPT'], unit: 'un', currentStock: 3, minStock: 3, unitPrice: 1100, salePrice: 1600, depot: 'Sul' },
];

const ConsumiveisPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>('Todos os Itens');
  const [searchTerm, setSearchTerm] = useState('');
  const [isEntryModalOpen, setIsEntryModalOpen] = useState(false);
  const [selectedConsumable, setSelectedConsumable] = useState<Consumable | null>(null);
  const [openAccordion, setOpenAccordion] = useState<string | null>(null);

  const getStockStatus = (item: Consumable) => {
    const ratio = item.currentStock / item.minStock;
    if (item.currentStock === 0) return { label: 'Esgotado', color: 'bg-rose-500', text: 'text-rose-500', bar: 'bg-rose-500' };
    if (ratio < 0.25) return { label: 'Crítico', color: 'bg-rose-500', text: 'text-rose-500', bar: 'bg-rose-500' };
    if (ratio < 0.5) return { label: 'Baixo', color: 'bg-amber-500', text: 'text-amber-500', bar: 'bg-amber-500' };
    return { label: 'Normal', color: 'bg-emerald-500', text: 'text-emerald-500', bar: 'bg-emerald-500' };
  };

  const stats = [
    { label: 'Estoque Crítico', value: '3 itens', icon: <AlertTriangle size={18} />, color: 'text-rose-500', bg: 'bg-rose-500/10', pulse: true },
    { label: 'Estoque Baixo', value: '5 itens', icon: <Package size={18} />, color: 'text-amber-500', bg: 'bg-amber-500/10', pulse: false },
    { label: 'Pedidos Pendentes', value: '2 ordens', icon: <ShoppingBag size={18} />, color: 'text-blue-500', bg: 'bg-blue-500/10', pulse: false },
    { label: 'Valor Total', value: 'R$ 85.420', icon: <DollarSign size={18} />, color: 'text-nexus', bg: 'bg-nexus/10', pulse: false },
  ];

  // Logic to get all unique equipments from consumables
  const getAllEquipments = () => {
    const equipmentSet = new Set<string>();
    MOCK_CONSUMABLES.forEach(c => {
      c.relatedEquipment.forEach(eq => {
        if (eq !== 'Todos') equipmentSet.add(eq);
      });
    });
    return Array.from(equipmentSet).sort();
  };

  const equipmentsList = getAllEquipments();

  return (
    <div className="p-4 md:p-8 space-y-8 animate-in fade-in duration-500">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-black text-gray-dark dark:text-white tracking-tight">Consumíveis</h1>
          <p className="text-sm text-gray-medium dark:text-gray-light mt-1 uppercase font-bold tracking-widest">Gestão de estoque e insumos operacionais</p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <button 
            onClick={() => setIsEntryModalOpen(true)}
            className="flex items-center justify-center gap-2 bg-white dark:bg-background-cardDark border border-gray-100 dark:border-white/5 text-gray-dark dark:text-white px-6 py-3 rounded-2xl font-black text-sm transition-all hover:border-nexus shadow-sm active:scale-95"
          >
            <ArrowUpRight size={18} className="text-emerald-500" />
            Entrada de Estoque
          </button>
          <button className="flex items-center justify-center gap-2 bg-nexus hover:bg-nexus-hover text-white px-6 py-3 rounded-2xl font-black text-sm transition-all shadow-lg shadow-orange-500/20 active:scale-95 whitespace-nowrap">
            <Plus size={20} />
            Novo Consumível
          </button>
        </div>
      </div>

      {/* KPI Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, i) => (
          <div key={i} className="bg-white dark:bg-background-cardDark p-5 rounded-3xl border border-gray-100 dark:border-white/5 shadow-sm transition-theme relative overflow-hidden group">
            <div className={`w-10 h-10 rounded-2xl ${stat.bg} ${stat.color} flex items-center justify-center mb-4 relative z-10`}>
              {stat.icon}
              {stat.pulse && <span className="absolute inset-0 rounded-2xl bg-rose-500 animate-ping opacity-20"></span>}
            </div>
            <p className="text-[10px] font-bold text-gray-light uppercase tracking-widest relative z-10">{stat.label}</p>
            <h3 className={`text-2xl font-black ${stat.pulse ? 'text-rose-600 dark:text-rose-500' : 'text-gray-dark dark:text-white'} mt-0.5 relative z-10`}>{stat.value}</h3>
            <div className="absolute top-0 right-0 w-32 h-32 bg-nexus/5 rounded-full -mr-16 -mt-16 group-hover:scale-110 transition-transform"></div>
          </div>
        ))}
      </div>

      {/* Tabs & Search Area */}
      <div className="bg-white dark:bg-background-cardDark rounded-[32px] border border-gray-100 dark:border-white/5 shadow-sm overflow-hidden transition-theme">
        <div className="p-6 border-b border-gray-50 dark:border-white/5 flex flex-col md:flex-row items-center justify-between gap-6 bg-gray-50/30 dark:bg-white/2">
          <div className="flex items-center gap-1 overflow-x-auto scrollbar-hide w-full md:w-auto">
            {['Todos os Itens', 'Por Equipamento', 'Movimentações', 'Pedidos'].map(t => (
              <button 
                key={t}
                onClick={() => setActiveTab(t)}
                className={`px-5 py-2.5 rounded-xl text-xs font-black transition-all whitespace-nowrap ${activeTab === t ? 'bg-nexus text-white shadow-md' : 'text-gray-medium dark:text-gray-light hover:bg-gray-100 dark:hover:bg-white/5'}`}
              >
                {t}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-3 w-full md:w-auto">
            <div className="relative flex-1 md:w-72">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-light" size={16} />
              <input 
                type="text" 
                placeholder="SKU ou nome do item..." 
                className="w-full bg-white dark:bg-[#0F0F0F] border border-gray-200 dark:border-white/5 rounded-2xl pl-10 pr-4 py-2.5 text-xs outline-none focus:ring-2 focus:ring-nexus/20"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <button className="p-2.5 rounded-xl border border-gray-200 dark:border-white/10 text-gray-medium dark:text-gray-light hover:text-nexus transition-all"><Filter size={18} /></button>
          </div>
        </div>

        {activeTab === 'Todos os Itens' && (
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="text-[10px] uppercase tracking-wider text-gray-light border-b border-gray-50 dark:border-white/5">
                  <th className="px-6 py-4 font-black w-20">Item</th>
                  <th className="px-6 py-4 font-black">Consumível</th>
                  <th className="px-6 py-4 font-black">Categoria</th>
                  <th className="px-6 py-4 font-black">Relacionado</th>
                  <th className="px-6 py-4 font-black text-center">Estoque</th>
                  <th className="px-6 py-4 font-black text-right">Preço Venda</th>
                  <th className="px-6 py-4 font-black text-center">Status</th>
                  <th className="px-6 py-4 font-black text-right">Ações</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50 dark:divide-white/5">
                {MOCK_CONSUMABLES.map((item) => {
                  const status = getStockStatus(item);
                  return (
                    <tr 
                      key={item.id} 
                      className="hover:bg-gray-50 dark:hover:bg-white/5 transition-colors cursor-pointer group"
                      onClick={() => setSelectedConsumable(item)}
                    >
                      <td className="px-6 py-4">
                        <div className="w-12 h-12 rounded-xl bg-gray-100 dark:bg-[#0F0F0F] flex items-center justify-center text-gray-light group-hover:scale-105 transition-transform">
                          <ImageIcon size={20} />
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <p className="text-xs font-black text-gray-dark dark:text-white group-hover:text-nexus transition-colors">{item.name}</p>
                        <p className="text-[9px] text-gray-light font-bold">SKU: {item.sku}</p>
                      </td>
                      <td className="px-6 py-4">
                        <span className="text-[10px] font-black text-gray-medium dark:text-gray-light bg-gray-50 dark:bg-white/5 px-2 py-1 rounded-lg border border-gray-100 dark:border-white/5">{item.category}</span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex flex-wrap gap-1 max-w-[150px]">
                          {item.relatedEquipment.slice(0, 1).map((eq, i) => (
                            <span key={i} className="text-[9px] font-bold text-nexus">{eq}</span>
                          ))}
                          {item.relatedEquipment.length > 1 && <span className="text-[9px] text-gray-light font-bold">+{item.relatedEquipment.length - 1}</span>}
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="space-y-1.5 min-w-[100px]">
                          <div className="flex justify-between items-center text-[9px] font-black">
                            <span className={status.text}>{item.currentStock} / {item.minStock} {item.unit}</span>
                          </div>
                          <div className="w-full h-1.5 bg-gray-100 dark:bg-white/5 rounded-full overflow-hidden">
                            <div 
                              className={`h-full rounded-full transition-all duration-1000 ${status.bar}`} 
                              style={{ width: `${Math.min((item.currentStock / item.minStock) * 100, 100)}%` }}
                            />
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <p className="text-sm font-black text-gray-dark dark:text-white">R$ {item.salePrice.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</p>
                      </td>
                      <td className="px-6 py-4 text-center">
                        <span className={`px-2 py-0.5 rounded-lg text-[9px] font-black uppercase tracking-wider ${status.color} text-white`}>
                          {status.label}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right" onClick={(e) => e.stopPropagation()}>
                        <button className="p-2 text-gray-light hover:text-nexus transition-colors rounded-xl hover:bg-nexus/5">
                          <MoreVertical size={18} />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

        {activeTab === 'Por Equipamento' && (
          <div className="p-6 space-y-4">
            {equipmentsList.map(machine => {
              const relatedConsumables = MOCK_CONSUMABLES.filter(c => 
                c.relatedEquipment.includes(machine) || c.relatedEquipment.includes('Todos')
              );
              const isOpen = openAccordion === machine;

              return (
                <div key={machine} className={`border border-gray-100 dark:border-white/5 rounded-[24px] overflow-hidden group transition-all duration-300 ${isOpen ? 'shadow-lg shadow-nexus/5 ring-1 ring-nexus/10' : ''}`}>
                  <button 
                    onClick={() => setOpenAccordion(isOpen ? null : machine)}
                    className={`w-full p-5 flex items-center justify-between transition-colors ${isOpen ? 'bg-nexus/[0.03]' : 'bg-gray-50/50 dark:bg-white/2 hover:bg-gray-100 dark:hover:bg-white/5'}`}
                  >
                    <div className="flex items-center gap-4 text-left">
                      <div className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all ${isOpen ? 'bg-nexus text-white shadow-lg shadow-orange-500/20' : 'bg-white dark:bg-background-cardDark text-gray-light'}`}>
                        <Cpu size={24} />
                      </div>
                      <div>
                        <h4 className="font-black text-gray-dark dark:text-white tracking-tight">{machine}</h4>
                        <p className="text-[10px] text-gray-light font-bold uppercase tracking-widest mt-0.5">{relatedConsumables.length} consumíveis relacionados</p>
                      </div>
                    </div>
                    <ChevronDown size={20} className={`text-gray-light transition-all duration-300 ${isOpen ? 'rotate-180 text-nexus' : 'group-hover:text-nexus'}`} />
                  </button>
                  
                  {isOpen && (
                    <div className="bg-white dark:bg-background-cardDark border-t border-gray-100 dark:border-white/5 animate-in slide-in-from-top-2 duration-300">
                      <div className="p-6 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                        {relatedConsumables.map(item => {
                          const status = getStockStatus(item);
                          return (
                            <div 
                              key={item.id} 
                              onClick={() => setSelectedConsumable(item)}
                              className="p-5 rounded-[24px] bg-gray-50 dark:bg-[#0F0F0F] border border-gray-100 dark:border-white/5 flex flex-col gap-4 hover:border-nexus transition-all cursor-pointer group/card"
                            >
                              <div className="flex items-start justify-between gap-3">
                                <div className="flex items-center gap-3">
                                  <div className="w-10 h-10 rounded-xl bg-white dark:bg-background-cardDark flex items-center justify-center text-nexus shadow-sm group-hover/card:scale-110 transition-transform">
                                    <Package size={20} />
                                  </div>
                                  <div className="min-w-0">
                                    <p className="text-[11px] font-black text-gray-dark dark:text-white truncate uppercase tracking-tight">{item.name}</p>
                                    <p className="text-[9px] text-gray-light font-bold">SKU: {item.sku}</p>
                                  </div>
                                </div>
                                <span className={`px-2 py-0.5 rounded-lg text-[8px] font-black uppercase tracking-wider ${status.color} text-white whitespace-nowrap`}>
                                  {status.label}
                                </span>
                              </div>

                              <div className="space-y-1.5">
                                <div className="flex justify-between items-center text-[10px] font-black">
                                  <span className="text-gray-medium dark:text-gray-light">Estoque</span>
                                  <span className={status.text}>{item.currentStock} / {item.minStock} {item.unit}</span>
                                </div>
                                <div className="w-full h-1.5 bg-white dark:bg-white/5 rounded-full overflow-hidden">
                                  <div 
                                    className={`h-full rounded-full transition-all duration-1000 ${status.bar}`} 
                                    style={{ width: `${Math.min((item.currentStock / item.minStock) * 100, 100)}%` }}
                                  />
                                </div>
                              </div>

                              <div className="flex items-center justify-between pt-2 border-t border-white dark:border-white/5">
                                <p className="text-[10px] font-bold text-gray-light uppercase tracking-widest">Preço Sugerido</p>
                                <p className="text-sm font-black text-gray-dark dark:text-white">R$ {item.salePrice.toLocaleString('pt-BR')}</p>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {activeTab === 'Movimentações' && (
          <div className="overflow-x-auto">
             <table className="w-full text-left">
              <thead>
                <tr className="text-[10px] uppercase tracking-wider text-gray-light border-b border-gray-50 dark:border-white/5">
                  <th className="px-6 py-4 font-black">Data</th>
                  <th className="px-6 py-4 font-black">Tipo</th>
                  <th className="px-6 py-4 font-black">Item</th>
                  <th className="px-6 py-4 font-black text-center">Quant.</th>
                  <th className="px-6 py-4 font-black">Motivo</th>
                  <th className="px-6 py-4 font-black">Usuário</th>
                  <th className="px-6 py-4 font-black text-right">Ações</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50 dark:divide-white/5">
                {[1, 2, 3, 4, 5].map(i => (
                  <tr key={i} className="hover:bg-gray-50 dark:hover:bg-white/5 transition-colors">
                    <td className="px-6 py-4 text-[11px] font-bold text-gray-dark dark:text-white">12/01/2026 14:20</td>
                    <td className="px-6 py-4">
                      <div className={`inline-flex items-center gap-1.5 px-2 py-1 rounded-lg text-[9px] font-black uppercase ${i % 2 === 0 ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600'}`}>
                        {i % 2 === 0 ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}
                        {i % 2 === 0 ? 'Entrada' : 'Saída'}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-xs font-bold text-gray-dark dark:text-white">Ponteira Ultraformer 1.5mm</td>
                    <td className="px-6 py-4 text-center text-xs font-black">{i * 2} un</td>
                    <td className="px-6 py-4 text-xs text-gray-medium dark:text-gray-light">{i % 2 === 0 ? 'Compra NF #882' : 'Locação #LOC-442'}</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <div className="w-6 h-6 rounded-full bg-nexus text-white flex items-center justify-center text-[10px] font-black">AD</div>
                        <span className="text-[11px] font-bold text-gray-medium dark:text-gray-light">Admin</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-right"><button className="p-1.5 text-gray-light hover:text-nexus"><FileText size={16} /></button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* STOCK ENTRY MODAL */}
      {isEntryModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 animate-in fade-in duration-300">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setIsEntryModalOpen(false)}></div>
          <div className="bg-white dark:bg-background-cardDark w-full max-w-xl rounded-[40px] shadow-2xl overflow-hidden relative z-10 flex flex-col max-h-[90vh]">
            <div className="p-8 border-b border-gray-100 dark:border-white/5 flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-black text-gray-dark dark:text-white tracking-tight flex items-center gap-3">
                  <div className="p-2 rounded-2xl bg-emerald-500/10 text-emerald-500"><ArrowUpRight size={24} /></div>
                  Entrada de Estoque
                </h2>
                <p className="text-sm text-gray-medium dark:text-gray-light mt-1">Registrar novos insumos na base de dados</p>
              </div>
              <button onClick={() => setIsEntryModalOpen(false)} className="p-2 hover:bg-gray-50 dark:hover:bg-white/5 rounded-2xl text-gray-light transition-colors"><X size={24} /></button>
            </div>
            
            <div className="flex-1 overflow-y-auto p-8 space-y-6 scrollbar-hide">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-xs font-black uppercase tracking-widest text-gray-light">Depot Destino</label>
                  <select className="w-full bg-gray-50 dark:bg-[#0F0F0F] border-none rounded-2xl px-4 py-4 text-sm font-bold outline-none text-gray-medium dark:text-gray-light transition-theme">
                    <option>Depot Matriz</option>
                    <option>Depot Sul</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-black uppercase tracking-widest text-gray-light">Tipo de Entrada</label>
                  <select className="w-full bg-gray-50 dark:bg-[#0F0F0F] border-none rounded-2xl px-4 py-4 text-sm font-bold outline-none text-gray-medium dark:text-gray-light transition-theme">
                    <option>Compra Direta</option>
                    <option>Transferência</option>
                    <option>Devolução Locação</option>
                    <option>Ajuste Manual</option>
                  </select>
                </div>
              </div>

              <div className="space-y-4">
                <label className="text-xs font-black uppercase tracking-widest text-gray-light">Itens da Entrada</label>
                <div className="p-5 rounded-3xl bg-gray-50 dark:bg-[#0F0F0F] space-y-4">
                   <div className="flex items-center gap-4">
                    <div className="flex-1 bg-white dark:bg-background-cardDark rounded-xl px-4 py-3 text-sm font-bold border border-gray-100 dark:border-white/5">
                      Ponteira Ultraformer 1.5mm
                    </div>
                    <input type="number" className="w-20 bg-white dark:bg-background-cardDark rounded-xl px-4 py-3 text-sm font-black outline-none focus:ring-2 focus:ring-nexus/20" placeholder="Qtd" />
                    <button className="p-3 text-rose-500 hover:bg-rose-500/10 rounded-xl transition-colors"><X size={18} /></button>
                  </div>
                  <button className="w-full py-3 border-2 border-dashed border-gray-200 dark:border-white/10 rounded-2xl text-xs font-black text-nexus hover:bg-nexus/5 transition-all flex items-center justify-center gap-2">
                    <Plus size={16} /> Adicionar outro item
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-xs font-black uppercase tracking-widest text-gray-light">Fornecedor</label>
                  <input type="text" placeholder="Nome da empresa..." className="w-full bg-gray-50 dark:bg-[#0F0F0F] border-none rounded-2xl px-4 py-4 text-sm font-medium outline-none focus:ring-2 focus:ring-nexus/20 transition-all" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-black uppercase tracking-widest text-gray-light">Número da NF</label>
                  <input type="text" placeholder="000.000.000" className="w-full bg-gray-50 dark:bg-[#0F0F0F] border-none rounded-2xl px-4 py-4 text-sm font-medium outline-none focus:ring-2 focus:ring-nexus/20 transition-all" />
                </div>
              </div>
            </div>

            <div className="p-8 border-t border-gray-100 dark:border-white/5 bg-gray-50/50 dark:bg-white/2 flex gap-4">
              <button onClick={() => setIsEntryModalOpen(false)} className="flex-1 py-4 px-6 rounded-2xl text-sm font-black text-gray-medium dark:text-gray-light hover:bg-gray-100 dark:hover:bg-white/5 transition-all">Cancelar</button>
              <button onClick={() => { alert('Estoque atualizado!'); setIsEntryModalOpen(false); }} className="flex-[2] py-4 px-6 bg-nexus hover:bg-nexus-hover text-white rounded-2xl font-black text-sm transition-all shadow-lg shadow-orange-500/20 active:scale-95">Confirmar Entrada</button>
            </div>
          </div>
        </div>
      )}

      {/* CONSUMABLE DETAIL DRAWER */}
      {selectedConsumable && (
        <>
          <div className="fixed inset-0 z-[100] bg-black/50 backdrop-blur-sm animate-in fade-in duration-300" onClick={() => setSelectedConsumable(null)}></div>
          <div className="fixed inset-y-0 right-0 z-[110] w-full sm:w-[500px] bg-white dark:bg-background-cardDark shadow-2xl animate-in slide-in-from-right duration-500 transition-theme flex flex-col">
            <div className="p-8 border-b border-gray-100 dark:border-white/5 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-[24px] bg-gray-50 dark:bg-[#0F0F0F] flex items-center justify-center text-nexus shadow-lg shadow-orange-500/5">
                  <Package size={32} />
                </div>
                <div>
                  <h2 className="text-xl font-black text-gray-dark dark:text-white leading-tight tracking-tight">{selectedConsumable.name}</h2>
                  <p className="text-[10px] font-black text-gray-light uppercase tracking-widest mt-1">SKU: {selectedConsumable.sku}</p>
                </div>
              </div>
              <button onClick={() => setSelectedConsumable(null)} className="p-2 hover:bg-gray-50 dark:hover:bg-white/5 rounded-2xl text-gray-light transition-colors"><X size={24} /></button>
            </div>

            <div className="flex-1 overflow-y-auto p-8 space-y-8 scrollbar-hide">
              {/* Quick Stock Indicator */}
              <div className="bg-gray-50 dark:bg-[#0F0F0F] p-6 rounded-[32px] border border-gray-100 dark:border-white/5 flex items-center justify-between">
                <div className="space-y-1">
                  <p className="text-[10px] font-bold text-gray-light uppercase tracking-widest">Nível de Estoque</p>
                  <p className={`text-2xl font-black ${getStockStatus(selectedConsumable).text}`}>{selectedConsumable.currentStock} {selectedConsumable.unit}</p>
                </div>
                <div className="text-right">
                  <p className="text-[10px] font-bold text-gray-light uppercase tracking-widest">Mínimo Ideal</p>
                  <p className="text-lg font-black text-gray-dark dark:text-white">{selectedConsumable.minStock} {selectedConsumable.unit}</p>
                </div>
              </div>

              {/* Related Equipment Section */}
              <section className="space-y-4">
                <h3 className="text-xs font-black uppercase tracking-widest text-nexus">Equipamentos que utilizam</h3>
                <div className="flex flex-wrap gap-2">
                  {selectedConsumable.relatedEquipment.map((eq, i) => (
                    <div key={i} className="px-4 py-2 rounded-xl bg-white dark:bg-white/2 border border-gray-100 dark:border-white/5 flex items-center gap-2">
                      <Cpu size={14} className="text-nexus" />
                      <span className="text-xs font-bold text-gray-medium dark:text-gray-light">{eq}</span>
                    </div>
                  ))}
                </div>
              </section>

              {/* Mini History Chart Placeholder */}
              <section className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-black uppercase tracking-widest text-nexus">Fluxo (Últimos 30 dias)</h3>
                  <span className="text-[10px] font-bold text-emerald-500">+12 entradas / -8 saídas</span>
                </div>
                <div className="h-32 bg-gray-50 dark:bg-[#0F0F0F] rounded-3xl border border-gray-100 dark:border-white/5 relative flex items-end justify-between p-4 gap-2">
                  {[20, 35, 25, 45, 30, 55, 40].map((h, i) => (
                    <div key={i} className="flex-1 bg-nexus/20 dark:bg-nexus/10 rounded-t-lg relative" style={{ height: `${h}%` }}>
                      <div className="absolute bottom-0 w-full bg-nexus rounded-t-lg" style={{ height: '70%' }}></div>
                    </div>
                  ))}
                </div>
              </section>

              {/* Price Info */}
              <section className="space-y-4">
                <h3 className="text-xs font-black uppercase tracking-widest text-nexus">Precificação</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 rounded-2xl bg-white dark:bg-white/2 border border-gray-100 dark:border-white/5">
                    <p className="text-[10px] font-bold text-gray-light uppercase tracking-widest mb-1">Custo Médio</p>
                    <p className="text-lg font-black text-gray-dark dark:text-white">R$ {selectedConsumable.unitPrice.toLocaleString()}</p>
                  </div>
                   <div className="p-4 rounded-2xl bg-white dark:bg-white/2 border border-gray-100 dark:border-white/5">
                    <p className="text-[10px] font-bold text-gray-light uppercase tracking-widest mb-1">Venda Sugerida</p>
                    <p className="text-lg font-black text-nexus">R$ {selectedConsumable.salePrice.toLocaleString()}</p>
                  </div>
                </div>
              </section>
            </div>

            <div className="p-8 border-t border-gray-100 dark:border-white/5 bg-gray-50/50 dark:bg-white/2 space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <button className="py-4 bg-emerald-500 hover:bg-emerald-600 text-white rounded-2xl font-black text-sm transition-all shadow-lg shadow-emerald-500/20 flex items-center justify-center gap-2">
                  <ArrowUpRight size={18} /> Entrada
                </button>
                <button className="py-4 bg-rose-500 hover:bg-rose-600 text-white rounded-2xl font-black text-sm transition-all shadow-lg shadow-rose-500/20 flex items-center justify-center gap-2">
                  <ArrowDownRight size={18} /> Saída Manual
                </button>
              </div>
              <button className="w-full py-4 border border-gray-200 dark:border-white/10 rounded-2xl text-xs font-black text-gray-dark dark:text-white hover:bg-white dark:hover:bg-white/5 transition-all flex items-center justify-center gap-2 uppercase tracking-widest">
                <Layers size={16} /> Editar Cadastro
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default ConsumiveisPage;
