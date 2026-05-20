
import React, { useState, useEffect } from 'react';
import { 
  X, 
  User, 
  Cpu, 
  Calendar, 
  DollarSign, 
  CheckCircle, 
  Search, 
  Plus, 
  ChevronRight, 
  ChevronLeft, 
  Clock, 
  MapPin, 
  Truck, 
  MessageCircle, 
  FileText,
  AlertTriangle,
  Package,
  CreditCard,
  QrCode
} from 'lucide-react';

interface NovaLocacaoDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

type Step = 1 | 2 | 3 | 4 | 5;

const NovaLocacaoDrawer: React.FC<NovaLocacaoDrawerProps> = ({ isOpen, onClose }) => {
  const [step, setStep] = useState<Step>(1);
  const [clientSearch, setClientSearch] = useState('');
  const [selectedClient, setSelectedClient] = useState<any>(null);
  const [selectedDepot, setSelectedDepot] = useState('Matriz');
  const [selectedEquipment, setSelectedEquipment] = useState<any>(null);
  const [startDate, setStartDate] = useState('');
  const [startTime, setStartTime] = useState('08:00');
  const [endDate, setEndDate] = useState('');
  const [endTime, setEndTime] = useState('18:00');
  const [shippingValue, setShippingValue] = useState(150);
  const [discount, setDiscount] = useState(0);
  const [paymentMethod, setPaymentMethod] = useState('PIX');
  const [generateContract, setGenerateContract] = useState(true);
  const [sendWhatsApp, setSendWhatsApp] = useState(true);

  // Mock Data
  const clients = [
    { id: 1, name: 'Clínica Bella', phone: '(11) 98888-7777', address: 'Av. Paulista, 1000 - SP', tier: 'Vip' },
    { id: 2, name: 'Dra. Heloísa', phone: '(11) 97777-6666', address: 'Rua Oscar Freire, 500 - SP', tier: 'Gold' },
    { id: 3, name: 'Estética Zen', phone: '(21) 96666-5555', address: 'Av. Atlântica, 200 - RJ', tier: 'Standard' },
  ];

  const equipments = [
    { id: 1, name: 'Laser Soprano Titanium', category: 'Depilação', rate: 1200, depot: 'Matriz' },
    { id: 2, name: 'Ultraformer III', category: 'HIFU', rate: 1850, depot: 'Matriz' },
    { id: 3, name: 'Lavieen', category: 'Laser', rate: 2100, depot: 'Sul' },
  ];

  const consumables = [
    { id: 1, name: 'Gel Condutor 5kg', price: 45 },
    { id: 2, name: 'Kit Descartável', price: 25 },
  ];

  const [selectedConsumables, setSelectedConsumables] = useState<number[]>([]);

  // Calculations
  const calculateDays = () => {
    if (!startDate || !endDate) return 1;
    const start = new Date(startDate);
    const end = new Date(endDate);
    const diff = Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
    return Math.max(diff, 1);
  };

  const days = calculateDays();
  const baseValue = selectedEquipment ? selectedEquipment.rate * days : 0;
  const consumablesTotal = selectedConsumables.reduce((acc, id) => {
    const item = consumables.find(c => c.id === id);
    return acc + (item ? item.price : 0);
  }, 0);
  const subtotal = baseValue + consumablesTotal + shippingValue;
  const total = subtotal - discount;

  const handleNext = () => setStep(prev => (prev < 5 ? (prev + 1) as Step : prev));
  const handleBack = () => setStep(prev => (prev > 1 ? (prev - 1) as Step : prev));

  const filteredClients = clients.filter(c => 
    c.name.toLowerCase().includes(clientSearch.toLowerCase())
  );

  return (
    <>
      {/* Backdrop */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[60] animate-in fade-in duration-300"
          onClick={onClose}
        />
      )}

      {/* Drawer */}
      <div className={`fixed top-0 right-0 h-full w-full sm:w-[500px] bg-white dark:bg-[#1A1A1A] z-[70] shadow-2xl transition-transform duration-500 transform ${isOpen ? 'translate-x-0' : 'translate-x-full'} flex flex-col font-inter`}>
        {/* Header */}
        <div className="p-6 border-b border-gray-100 dark:border-white/5 flex items-center justify-between bg-gray-50/50 dark:bg-white/2">
          <div>
            <h2 className="text-xl font-bold text-gray-dark dark:text-white flex items-center gap-2">
              <div className="p-1.5 rounded-lg bg-nexus/10 text-nexus">
                <Plus size={20} />
              </div>
              Nova Locação
            </h2>
            <div className="flex items-center gap-1 mt-2">
              {[1, 2, 3, 4, 5].map(s => (
                <div 
                  key={s} 
                  className={`h-1 rounded-full transition-all duration-300 ${step >= s ? 'w-8 bg-nexus' : 'w-4 bg-gray-200 dark:bg-white/5'}`}
                />
              ))}
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-2 hover:bg-gray-100 dark:hover:bg-white/5 rounded-full text-gray-light transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-8 scrollbar-hide">
          
          {/* STEP 1: CLIENTE */}
          {step === 1 && (
            <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-gray-light">Selecionar Cliente</label>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-light" size={18} />
                  <input 
                    type="text" 
                    placeholder="Buscar por nome ou telefone..."
                    className="w-full pl-10 pr-4 py-3 bg-gray-50 dark:bg-[#0F0F0F] rounded-xl outline-none focus:ring-2 focus:ring-nexus/20 text-sm transition-theme"
                    value={clientSearch}
                    onChange={(e) => setClientSearch(e.target.value)}
                  />
                </div>
              </div>

              {!selectedClient ? (
                <div className="space-y-3 max-h-[300px] overflow-y-auto pr-2">
                  {filteredClients.map(c => (
                    <button 
                      key={c.id}
                      onClick={() => setSelectedClient(c)}
                      className="w-full p-4 rounded-xl border border-gray-100 dark:border-white/5 hover:border-nexus transition-all flex items-center justify-between text-left group bg-white dark:bg-white/2"
                    >
                      <div>
                        <p className="font-bold text-gray-dark dark:text-white">{c.name}</p>
                        <p className="text-xs text-gray-medium dark:text-gray-light">{c.phone}</p>
                      </div>
                      <ChevronRight size={18} className="text-gray-light group-hover:text-nexus transition-colors" />
                    </button>
                  ))}
                  <button className="w-full p-4 rounded-xl border-2 border-dashed border-gray-100 dark:border-white/5 hover:border-nexus text-nexus font-bold text-sm flex items-center justify-center gap-2 transition-all">
                    <Plus size={18} /> Cadastrar Novo Cliente
                  </button>
                </div>
              ) : (
                <div className="bg-nexus/5 p-5 rounded-2xl border border-nexus/20 relative group">
                  <button 
                    onClick={() => setSelectedClient(null)}
                    className="absolute top-2 right-2 p-1.5 text-nexus hover:bg-nexus/10 rounded-lg transition-colors"
                  >
                    <X size={16} />
                  </button>
                  <div className="flex items-start gap-3">
                    <div className="w-12 h-12 rounded-xl bg-nexus text-white flex items-center justify-center font-bold text-lg">
                      {selectedClient.name.charAt(0)}
                    </div>
                    <div>
                      <p className="font-black text-gray-dark dark:text-white">{selectedClient.name}</p>
                      <p className="text-xs text-nexus font-bold">{selectedClient.tier} Member</p>
                      <div className="mt-2 space-y-1">
                        <p className="text-xs text-gray-medium dark:text-gray-light flex items-center gap-1.5">
                          <MapPin size={12} /> {selectedClient.address}
                        </p>
                        <p className="text-xs text-gray-medium dark:text-gray-light flex items-center gap-1.5">
                          <Truck size={12} /> Entrega no mesmo endereço
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* STEP 2: EQUIPAMENTO */}
          {step === 2 && (
            <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-gray-light">Depot de Origem</label>
                <div className="grid grid-cols-3 gap-2">
                  {['Matriz', 'Sul', 'Leste'].map(d => (
                    <button 
                      key={d}
                      onClick={() => setSelectedDepot(d)}
                      className={`py-2 rounded-xl text-xs font-bold border transition-all ${selectedDepot === d ? 'bg-nexus text-white border-nexus shadow-md' : 'bg-gray-50 dark:bg-white/5 text-gray-medium dark:text-gray-light border-transparent'}`}
                    >
                      {d}
                    </button>
                  ))}
                </div>
              </div>

              {!selectedEquipment ? (
                <div className="space-y-3">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-light" size={16} />
                    <input 
                      type="text" 
                      placeholder="Filtrar por nome ou categoria..."
                      className="w-full pl-9 pr-4 py-2 bg-gray-50 dark:bg-[#0F0F0F] rounded-xl outline-none text-xs transition-theme"
                    />
                  </div>
                  <div className="space-y-2 max-h-[300px] overflow-y-auto pr-1">
                    {equipments.map(e => (
                      <button 
                        key={e.id}
                        onClick={() => setSelectedEquipment(e)}
                        className="w-full p-4 rounded-xl border border-gray-100 dark:border-white/5 hover:border-nexus transition-all flex items-center justify-between text-left bg-white dark:bg-white/2"
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-lg bg-nexus/10 text-nexus flex items-center justify-center">
                            <Cpu size={18} />
                          </div>
                          <div>
                            <p className="font-bold text-sm text-gray-dark dark:text-white">{e.name}</p>
                            <p className="text-[10px] text-gray-light font-bold uppercase tracking-tighter">{e.category} • Depot {e.depot}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-xs font-black text-nexus">R$ {e.rate}/dia</p>
                          <span className="text-[10px] text-emerald-500 font-bold">Disponível</span>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="space-y-6">
                  <div className="bg-gray-50 dark:bg-[#0F0F0F] p-4 rounded-2xl border border-gray-100 dark:border-white/10 relative">
                    <button 
                      onClick={() => setSelectedEquipment(null)}
                      className="absolute top-2 right-2 p-1 text-gray-light hover:text-nexus rounded-lg transition-colors"
                    >
                      <X size={16} />
                    </button>
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-xl bg-nexus text-white flex items-center justify-center">
                        <Cpu size={24} />
                      </div>
                      <div>
                        <p className="font-black text-gray-dark dark:text-white">{selectedEquipment.name}</p>
                        <p className="text-xs text-gray-medium dark:text-gray-light">Taxa: R$ {selectedEquipment.rate}/dia</p>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-gray-light">Consumíveis Sugeridos</label>
                    {consumables.map(c => (
                      <div key={c.id} className="flex items-center justify-between p-3 rounded-xl border border-gray-100 dark:border-white/5 bg-white dark:bg-white/2">
                        <div className="flex items-center gap-3">
                          <input 
                            type="checkbox" 
                            className="rounded border-gray-300 text-nexus focus:ring-nexus"
                            checked={selectedConsumables.includes(c.id)}
                            onChange={(e) => {
                              if (e.target.checked) setSelectedConsumables([...selectedConsumables, c.id]);
                              else setSelectedConsumables(selectedConsumables.filter(id => id !== c.id));
                            }}
                          />
                          <span className="text-sm font-medium text-gray-dark dark:text-white">{c.name}</span>
                        </div>
                        <span className="text-xs font-bold text-gray-medium dark:text-gray-light">R$ {c.price}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* STEP 3: PERÍODO */}
          {step === 3 && (
            <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-300">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-gray-light flex items-center gap-1.5">
                    <Calendar size={12} /> Início
                  </label>
                  <input 
                    type="date" 
                    className="w-full p-3 bg-gray-50 dark:bg-[#0F0F0F] border-none rounded-xl outline-none text-sm font-bold text-gray-dark dark:text-white focus:ring-2 focus:ring-nexus/20"
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                  />
                  <input 
                    type="time" 
                    className="w-full p-3 bg-gray-50 dark:bg-[#0F0F0F] border-none rounded-xl outline-none text-sm font-bold text-gray-dark dark:text-white focus:ring-2 focus:ring-nexus/20"
                    value={startTime}
                    onChange={(e) => setStartTime(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-gray-light flex items-center gap-1.5">
                    <Calendar size={12} /> Término
                  </label>
                  <input 
                    type="date" 
                    className="w-full p-3 bg-gray-50 dark:bg-[#0F0F0F] border-none rounded-xl outline-none text-sm font-bold text-gray-dark dark:text-white focus:ring-2 focus:ring-nexus/20"
                    value={endDate}
                    onChange={(e) => setEndDate(e.target.value)}
                  />
                  <input 
                    type="time" 
                    className="w-full p-3 bg-gray-50 dark:bg-[#0F0F0F] border-none rounded-xl outline-none text-sm font-bold text-gray-dark dark:text-white focus:ring-2 focus:ring-nexus/20"
                    value={endTime}
                    onChange={(e) => setEndTime(e.target.value)}
                  />
                </div>
              </div>

              <div className="bg-nexus/5 p-4 rounded-2xl border border-nexus/10 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-nexus text-white flex items-center justify-center">
                    <Clock size={20} />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-gray-medium dark:text-gray-light uppercase tracking-widest">Duração Total</p>
                    <p className="text-lg font-black text-nexus">{days} {days === 1 ? 'Dia' : 'Dias'}</p>
                  </div>
                </div>
                <div className="text-right">
                  <span className="px-2 py-1 bg-emerald-500/10 text-emerald-500 rounded-lg text-[10px] font-bold uppercase tracking-wider">Livre para Locação</span>
                </div>
              </div>

              <div className="flex items-start gap-3 p-4 bg-amber-500/5 rounded-xl border border-amber-500/20">
                <AlertTriangle className="text-amber-500 shrink-0" size={18} />
                <p className="text-xs text-gray-medium dark:text-gray-light leading-relaxed">
                  Lembre-se de considerar o tempo de higienização e transporte entre locações para evitar atrasos na entrega.
                </p>
              </div>
            </div>
          )}

          {/* STEP 4: VALORES */}
          {step === 4 && (
            <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-gray-medium dark:text-gray-light">Locação Base ({days}d)</span>
                  <span className="text-sm font-bold text-gray-dark dark:text-white">R$ {baseValue.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-gray-medium dark:text-gray-light">Consumíveis ({selectedConsumables.length})</span>
                  <span className="text-sm font-bold text-gray-dark dark:text-white">R$ {consumablesTotal.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</span>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <span className="text-sm font-medium text-gray-medium dark:text-gray-light flex items-center gap-1.5">
                    Frete / Logística
                  </span>
                  <input 
                    type="number" 
                    className="w-24 p-1.5 bg-gray-50 dark:bg-[#0F0F0F] rounded-lg text-right text-sm font-bold outline-none"
                    value={shippingValue}
                    onChange={(e) => setShippingValue(Number(e.target.value))}
                  />
                </div>
                <div className="flex items-center justify-between gap-4">
                  <span className="text-sm font-medium text-gray-medium dark:text-gray-light">Desconto Manual</span>
                  <input 
                    type="number" 
                    className="w-24 p-1.5 bg-gray-50 dark:bg-[#0F0F0F] rounded-lg text-right text-sm font-bold outline-none text-error"
                    value={discount}
                    onChange={(e) => setDiscount(Number(e.target.value))}
                  />
                </div>

                <div className="pt-4 border-t border-gray-100 dark:border-white/5 flex items-center justify-between">
                  <span className="text-lg font-black text-gray-dark dark:text-white uppercase tracking-tighter">Total Geral</span>
                  <span className="text-2xl font-black text-nexus">R$ {total.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</span>
                </div>
              </div>

              <div className="space-y-3 pt-4">
                <label className="text-[10px] font-bold uppercase tracking-widest text-gray-light">Forma de Pagamento</label>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { id: 'PIX', icon: <QrCode size={16} /> },
                    { id: 'Boleto', icon: <FileText size={16} /> },
                    { id: 'Cartão', icon: <CreditCard size={16} /> },
                    { id: 'Faturado', icon: <DollarSign size={16} /> },
                  ].map(m => (
                    <button 
                      key={m.id}
                      onClick={() => setPaymentMethod(m.id)}
                      className={`flex items-center justify-center gap-2 p-3 rounded-xl border font-bold text-xs transition-all ${paymentMethod === m.id ? 'bg-nexus text-white border-nexus' : 'bg-gray-50 dark:bg-white/5 text-gray-medium dark:text-gray-light border-transparent'}`}
                    >
                      {m.icon} {m.id}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* STEP 5: CONFIRMAÇÃO */}
          {step === 5 && (
            <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
              <div className="p-6 bg-gray-50 dark:bg-[#0F0F0F] rounded-2xl border border-gray-100 dark:border-white/10 space-y-4">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-[10px] uppercase font-bold text-gray-light tracking-widest">Cliente</p>
                    <p className="text-sm font-bold text-gray-dark dark:text-white">{selectedClient?.name}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] uppercase font-bold text-gray-light tracking-widest">Total</p>
                    <p className="text-sm font-black text-nexus">R$ {total.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</p>
                  </div>
                </div>
                <div className="h-px bg-gray-200 dark:bg-white/5" />
                <div>
                  <p className="text-[10px] uppercase font-bold text-gray-light tracking-widest">Equipamento</p>
                  <p className="text-sm font-bold text-gray-dark dark:text-white">{selectedEquipment?.name}</p>
                  <p className="text-xs text-gray-medium dark:text-gray-light">De {startDate} até {endDate}</p>
                </div>
              </div>

              <div className="space-y-3">
                <label className="flex items-center gap-3 p-4 rounded-xl border border-gray-100 dark:border-white/5 cursor-pointer bg-white dark:bg-white/2">
                  <input 
                    type="checkbox" 
                    className="rounded border-gray-300 text-nexus focus:ring-nexus w-5 h-5"
                    checked={generateContract}
                    onChange={(e) => setGenerateContract(e.target.checked)}
                  />
                  <div>
                    <p className="text-sm font-bold text-gray-dark dark:text-white">Gerar Contrato Digital</p>
                    <p className="text-[10px] text-gray-medium dark:text-gray-light">O cliente receberá o link por e-mail para assinatura.</p>
                  </div>
                </label>
                <label className="flex items-center gap-3 p-4 rounded-xl border border-gray-100 dark:border-white/5 cursor-pointer bg-white dark:bg-white/2">
                  <input 
                    type="checkbox" 
                    className="rounded border-gray-300 text-nexus focus:ring-nexus w-5 h-5"
                    checked={sendWhatsApp}
                    onChange={(e) => setSendWhatsApp(e.target.checked)}
                  />
                  <div>
                    <p className="text-sm font-bold text-gray-dark dark:text-white">Notificar WhatsApp</p>
                    <p className="text-[10px] text-gray-medium dark:text-gray-light">Envio automático de confirmação e detalhes da logística.</p>
                  </div>
                </label>
              </div>

              <div className="flex items-center gap-3 p-4 bg-emerald-500/10 rounded-xl border border-emerald-500/20">
                <CheckCircle className="text-emerald-500 shrink-0" size={18} />
                <p className="text-[10px] font-medium text-emerald-600 dark:text-emerald-400">
                  Resumo verificado. Os dados estão consistentes e o equipamento está liberado para o período solicitado.
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="p-6 border-t border-gray-100 dark:border-white/5 bg-gray-50/50 dark:bg-white/2 flex flex-col gap-3">
          <div className="flex gap-3">
            {step > 1 && (
              <button 
                onClick={handleBack}
                className="flex-1 py-3 px-4 border border-gray-200 dark:border-white/10 rounded-xl text-gray-dark dark:text-white font-bold text-sm hover:bg-gray-100 dark:hover:bg-white/5 transition-all flex items-center justify-center gap-2"
              >
                <ChevronLeft size={18} /> Voltar
              </button>
            )}
            {step < 5 ? (
              <button 
                onClick={handleNext}
                disabled={step === 1 && !selectedClient || step === 2 && !selectedEquipment}
                className="flex-[2] py-3 px-4 bg-nexus text-white rounded-xl font-bold text-sm hover:bg-nexus-hover transition-all shadow-lg shadow-orange-500/20 flex items-center justify-center gap-2 disabled:opacity-50 disabled:shadow-none"
              >
                Próximo Passo <ChevronRight size={18} />
              </button>
            ) : (
              <button 
                onClick={() => {
                  alert('Locação confirmada com sucesso!');
                  onClose();
                  setStep(1);
                }}
                className="flex-[2] py-3 px-4 bg-gradient-to-r from-emerald-500 to-emerald-600 text-white rounded-xl font-bold text-sm hover:shadow-lg hover:shadow-emerald-500/20 transition-all flex items-center justify-center gap-2"
              >
                <CheckCircle size={18} /> Confirmar Locação
              </button>
            )}
          </div>
          {step < 5 && (
            <button className="w-full py-2 text-xs font-bold text-gray-light hover:text-gray-medium transition-colors">
              Salvar como Rascunho
            </button>
          )}
        </div>
      </div>
    </>
  );
};

export default NovaLocacaoDrawer;
