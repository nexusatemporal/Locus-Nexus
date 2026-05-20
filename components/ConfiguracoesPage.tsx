
import React, { useState } from 'react';
import { 
  Building2, 
  Users, 
  CreditCard, 
  FileSignature, 
  Cpu, 
  Bell, 
  Palette, 
  Link2, 
  Database, 
  Plus, 
  Search, 
  MoreVertical, 
  X, 
  Eye, 
  EyeOff, 
  Copy, 
  CheckCircle2, 
  AlertCircle, 
  Image as ImageIcon,
  Save,
  ChevronRight,
  UserPlus,
  ArrowRightLeft,
  Smartphone,
  Globe,
  Mail
} from 'lucide-react';

type SettingsSection = 
  | 'empresa' | 'depositos' | 'horarios'
  | 'equipe' | 'perfis'
  | 'financeiro' | 'asaas'
  | 'contratos' | 'documeso'
  | 'equipamentos' | 'precos'
  | 'notificacoes'
  | 'tema' | 'backup';

const ConfiguracoesPage: React.FC = () => {
  const [activeSection, setActiveSection] = useState<SettingsSection>('empresa');
  const [showApiKey, setShowApiKey] = useState(false);
  const [isInviteModalOpen, setIsInviteModalOpen] = useState(false);

  const menu = [
    { group: 'EMPRESA', items: [
      { id: 'empresa', label: 'Dados da Empresa', icon: <Building2 size={18} /> },
      { id: 'depositos', label: 'Depósitos', icon: <Database size={18} /> },
      { id: 'horarios', label: 'Horários', icon: <Smartphone size={18} /> },
    ]},
    { group: 'USUÁRIOS', items: [
      { id: 'equipe', label: 'Equipe', icon: <Users size={18} /> },
      { id: 'perfis', label: 'Perfis de Acesso', icon: <Globe size={18} /> },
    ]},
    { group: 'FINANCEIRO', items: [
      { id: 'financeiro', label: 'Formas de Pagamento', icon: <CreditCard size={18} /> },
      { id: 'asaas', label: 'Integração Asaas', icon: <Link2 size={18} /> },
    ]},
    { group: 'CONTRATOS', items: [
      { id: 'documeso', label: 'Integração Documeso', icon: <FileSignature size={18} /> },
    ]},
    { group: 'COMUNICAÇÃO', items: [
      { id: 'notificacoes', label: 'Notificações', icon: <Bell size={18} /> },
    ]},
    { group: 'SISTEMA', items: [
      { id: 'tema', label: 'Tema e Cores', icon: <Palette size={18} /> },
      { id: 'backup', label: 'Backup e Dados', icon: <Database size={18} /> },
    ]},
  ];

  const renderContent = () => {
    switch (activeSection) {
      case 'empresa': return <SectionEmpresa />;
      case 'equipe': return <SectionEquipe onInvite={() => setIsInviteModalOpen(true)} />;
      case 'asaas': return <SectionAsaas showKey={showApiKey} onToggleKey={() => setShowApiKey(!showApiKey)} />;
      case 'notificacoes': return <SectionNotificacoes />;
      default: return (
        <div className="flex flex-col items-center justify-center p-12 text-center h-full opacity-50">
          <div className="p-4 bg-gray-100 dark:bg-white/5 rounded-full mb-4">
            <Cpu size={48} />
          </div>
          <h3 className="text-xl font-black text-gray-dark dark:text-white uppercase tracking-widest">Em Breve</h3>
          <p className="text-sm text-gray-medium dark:text-gray-light max-w-xs mt-2">Esta seção de configuração está sendo preparada e estará disponível na próxima atualização.</p>
        </div>
      );
    }
  };

  return (
    <div className="p-4 md:p-8 flex flex-col lg:flex-row gap-8 animate-in fade-in duration-500 min-h-screen">
      {/* Settings Navigation Sidebar */}
      <aside className="w-full lg:w-72 shrink-0 space-y-6">
        <div className="bg-white dark:bg-background-cardDark border border-gray-100 dark:border-white/5 rounded-[32px] shadow-sm p-4 sticky top-8">
          <h1 className="text-2xl font-black text-gray-dark dark:text-white px-4 mb-8 tracking-tight">Ajustes</h1>
          <nav className="space-y-6 max-h-[calc(100vh-200px)] overflow-y-auto scrollbar-hide">
            {menu.map((group, idx) => (
              <div key={idx} className="space-y-1">
                <h3 className="text-[10px] font-black text-gray-light uppercase tracking-[0.15em] px-4 mb-2">{group.group}</h3>
                {group.items.map(item => (
                  <button
                    key={item.id}
                    onClick={() => setActiveSection(item.id as SettingsSection)}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-xs font-bold transition-all ${activeSection === item.id ? 'bg-nexus text-white shadow-lg shadow-orange-500/20' : 'text-gray-medium dark:text-gray-light hover:bg-gray-50 dark:hover:bg-white/5'}`}
                  >
                    <span className={activeSection === item.id ? 'text-white' : 'text-gray-light group-hover:text-nexus transition-colors'}>{item.icon}</span>
                    {item.label}
                  </button>
                ))}
              </div>
            ))}
          </nav>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 space-y-8 bg-white dark:bg-background-cardDark border border-gray-100 dark:border-white/5 rounded-[40px] shadow-xl p-8 lg:p-12 relative transition-theme flex flex-col">
        {renderContent()}
        
        {/* Sticky Footer Save - Only for some sections */}
        {(['empresa', 'asaas', 'tema', 'notificacoes'].includes(activeSection)) && (
          <div className="mt-auto pt-12 border-t border-gray-100 dark:border-white/5 flex items-center justify-end">
            <button className="flex items-center gap-2 bg-nexus hover:bg-nexus-hover text-white px-8 py-4 rounded-2xl font-black text-sm transition-all shadow-lg shadow-orange-500/20 active:scale-95">
              <Save size={18} />
              Salvar Alterações
            </button>
          </div>
        )}
      </main>

      {/* Invite Modal Placeholder */}
      {isInviteModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 animate-in fade-in duration-300">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setIsInviteModalOpen(false)}></div>
          <div className="bg-white dark:bg-background-cardDark w-full max-w-md rounded-[40px] shadow-2xl overflow-hidden relative z-10 p-8 space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-black text-gray-dark dark:text-white">Convidar para Time</h2>
              <button onClick={() => setIsInviteModalOpen(false)} className="p-2 text-gray-light hover:text-nexus"><X size={24} /></button>
            </div>
            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-xs font-black uppercase tracking-widest text-gray-light">E-mail do convidado</label>
                <input type="email" placeholder="usuario@loc.com" className="w-full bg-gray-50 dark:bg-[#0F0F0F] border-none rounded-2xl px-5 py-4 text-sm outline-none focus:ring-2 focus:ring-nexus/20" />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-black uppercase tracking-widest text-gray-light">Perfil de Acesso</label>
                <select className="w-full bg-gray-50 dark:bg-[#0F0F0F] border-none rounded-2xl px-5 py-4 text-sm font-bold outline-none text-gray-medium dark:text-gray-light">
                  <option>Operador de Sistema</option>
                  <option>Gerente Operacional</option>
                  <option>Financeiro</option>
                  <option>Motorista / Logística</option>
                </select>
              </div>
            </div>
            <button onClick={() => { alert('Convite enviado!'); setIsInviteModalOpen(false); }} className="w-full py-4 bg-nexus hover:bg-nexus-hover text-white rounded-2xl font-black transition-all shadow-lg shadow-orange-500/20 active:scale-95">Enviar Convite</button>
          </div>
        </div>
      )}
    </div>
  );
};

/* --- SECTIONS --- */

const SectionEmpresa = () => (
  <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-500">
    <header>
      <h2 className="text-3xl font-black text-gray-dark dark:text-white tracking-tight">Dados da Empresa</h2>
      <p className="text-sm text-gray-medium dark:text-gray-light mt-1">Configure a identidade visual e dados legais da sua conta</p>
    </header>

    <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
      <div className="md:col-span-1 space-y-4">
        <label className="text-xs font-black uppercase tracking-widest text-gray-light">Logotipo Principal</label>
        <div className="w-full aspect-square bg-gray-50 dark:bg-[#0F0F0F] rounded-[40px] border-2 border-dashed border-gray-200 dark:border-white/5 flex flex-col items-center justify-center group cursor-pointer hover:border-nexus transition-all relative overflow-hidden">
          <div className="p-4 rounded-3xl bg-white dark:bg-background-cardDark shadow-xl text-nexus mb-2 group-hover:scale-110 transition-transform">
            <ImageIcon size={32} />
          </div>
          <p className="text-[10px] font-black text-gray-medium dark:text-gray-light uppercase tracking-widest">Alterar Logo</p>
          <input type="file" className="absolute inset-0 opacity-0 cursor-pointer" />
        </div>
        <p className="text-[10px] text-gray-light italic text-center">PNG ou SVG recomendado, fundo transparente.</p>
      </div>

      <div className="md:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-6">
        <Input label="Nome Fantasia" placeholder="LOCUS Locações Estéticas" />
        <Input label="Razão Social" placeholder="Nexus Locações e Servicos LTDA" />
        <Input label="CNPJ" placeholder="00.000.000/0001-00" />
        <Input label="E-mail Administrativo" placeholder="admin@locus.com" />
        <Input label="Telefone / WhatsApp" placeholder="(11) 98888-7777" />
        <Input label="Site Oficial" placeholder="www.locus.com.br" />
      </div>
    </div>

    <div className="space-y-6">
      <h3 className="text-xs font-black uppercase tracking-widest text-nexus border-b border-gray-100 dark:border-white/5 pb-2">Endereço Sede</h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2">
          <Input label="Rua / Avenida" placeholder="Av. Paulista, 1000 - 15º Andar" />
        </div>
        <Input label="CEP" placeholder="01310-100" />
        <Input label="Cidade" placeholder="São Paulo" />
        <Input label="UF" placeholder="SP" />
        <Input label="Bairro" placeholder="Bela Vista" />
      </div>
    </div>
  </div>
);

const SectionEquipe = ({ onInvite }: { onInvite: () => void }) => (
  <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
    <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
      <div>
        <h2 className="text-3xl font-black text-gray-dark dark:text-white tracking-tight">Equipe</h2>
        <p className="text-sm text-gray-medium dark:text-gray-light mt-1">Gerencie os colaboradores e seus respectivos acessos</p>
      </div>
      <button onClick={onInvite} className="flex items-center gap-2 bg-nexus hover:bg-nexus-hover text-white px-6 py-3 rounded-2xl font-black text-sm transition-all shadow-lg shadow-orange-500/20 active:scale-95">
        <UserPlus size={18} />
        Convidar Usuário
      </button>
    </div>

    <div className="bg-gray-50/50 dark:bg-white/2 rounded-[32px] border border-gray-100 dark:border-white/5 overflow-hidden">
      <table className="w-full text-left">
        <thead>
          <tr className="text-[10px] uppercase tracking-wider text-gray-light border-b border-gray-100 dark:border-white/5">
            <th className="px-8 py-5 font-black">Usuário</th>
            <th className="px-8 py-5 font-black">Perfil</th>
            <th className="px-8 py-5 font-black">Status</th>
            <th className="px-8 py-5 font-black">Último Acesso</th>
            <th className="px-8 py-5 font-black text-right">Ações</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100 dark:divide-white/5">
          {[
            { name: 'Admin Nexus', email: 'admin@locus.com', role: 'Administrador', status: 'Ativo', last: 'Agora', initial: 'AN' },
            { name: 'Ricardo Silva', email: 'ricardo.log@locus.com', role: 'Logística', status: 'Ativo', last: 'Há 2 horas', initial: 'RS' },
            { name: 'Ana Paula Ferreira', email: 'ana.fin@locus.com', role: 'Financeiro', status: 'Inativo', last: 'Há 2 dias', initial: 'AP' },
            { name: 'Marcos Oliveira', email: 'marcos.op@locus.com', role: 'Operador', status: 'Ativo', last: 'Há 5 min', initial: 'MO' },
          ].map((u, i) => (
            <tr key={i} className="hover:bg-white dark:hover:bg-white/2 transition-colors">
              <td className="px-8 py-5">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-nexus text-white flex items-center justify-center font-black text-sm">
                    {u.initial}
                  </div>
                  <div>
                    <p className="text-sm font-black text-gray-dark dark:text-white leading-none">{u.name}</p>
                    <p className="text-[10px] text-gray-light font-bold mt-1.5 uppercase tracking-widest">{u.email}</p>
                  </div>
                </div>
              </td>
              <td className="px-8 py-5">
                <span className="text-[11px] font-bold text-gray-medium dark:text-gray-light bg-gray-100 dark:bg-white/5 px-2 py-1 rounded-lg">
                  {u.role}
                </span>
              </td>
              <td className="px-8 py-5">
                <span className={`inline-flex items-center gap-1.5 px-2 py-1 rounded-full text-[10px] font-black uppercase tracking-wider ${u.status === 'Ativo' ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600'}`}>
                  <span className={`w-1.5 h-1.5 rounded-full ${u.status === 'Ativo' ? 'bg-emerald-500' : 'bg-rose-500'}`}></span>
                  {u.status}
                </span>
              </td>
              <td className="px-8 py-5 text-xs text-gray-light font-bold">{u.last}</td>
              <td className="px-8 py-5 text-right">
                <button className="p-2 text-gray-light hover:text-nexus transition-all"><MoreVertical size={18} /></button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);

const SectionAsaas = ({ showKey, onToggleKey }: { showKey: boolean, onToggleKey: () => void }) => (
  <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-500">
    <header className="flex items-center justify-between">
      <div>
        <h2 className="text-3xl font-black text-gray-dark dark:text-white tracking-tight flex items-center gap-3">
          Integração Asaas
          <span className="px-2 py-1 bg-emerald-500/10 text-emerald-500 rounded-lg text-[10px] font-black uppercase tracking-widest">Conectado</span>
        </h2>
        <p className="text-sm text-gray-medium dark:text-gray-light mt-1">Automação de cobranças, boletos e PIX</p>
      </div>
      <button className="p-3 bg-nexus/5 text-nexus hover:bg-nexus/10 rounded-2xl font-black text-xs transition-all uppercase tracking-widest">Testar Conexão</button>
    </header>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      <div className="space-y-6">
        <div className="space-y-2">
          <div className="flex justify-between items-center">
            <label className="text-xs font-black uppercase tracking-widest text-gray-light">API Access Key</label>
            <button onClick={onToggleKey} className="text-nexus hover:underline text-[10px] font-black uppercase">
              {showKey ? <EyeOff size={14} className="inline mr-1" /> : <Eye size={14} className="inline mr-1" />}
              {showKey ? 'Ocultar' : 'Revelar'}
            </button>
          </div>
          <div className="relative">
            <input 
              type={showKey ? 'text' : 'password'} 
              value="$a7k9_882jHn19920199Lpp_0029XkZ" 
              readOnly 
              className="w-full bg-gray-50 dark:bg-[#0F0F0F] border-none rounded-2xl px-5 py-4 text-sm font-mono text-gray-dark dark:text-white outline-none" 
            />
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-xs font-black uppercase tracking-widest text-gray-light">Ambiente</label>
          <div className="flex bg-gray-100 dark:bg-[#0F0F0F] p-1 rounded-2xl w-fit">
            <button className="px-6 py-2 rounded-xl text-xs font-black transition-all bg-white dark:bg-background-cardDark text-nexus shadow-sm">Sandbox</button>
            <button className="px-6 py-2 rounded-xl text-xs font-black text-gray-medium dark:text-gray-light">Produção</button>
          </div>
        </div>
      </div>

      <div className="space-y-6">
        <div className="space-y-2">
          <label className="text-xs font-black uppercase tracking-widest text-gray-light">Webhook URL (Readonly)</label>
          <div className="flex gap-2">
            <input 
              type="text" 
              value="https://api.locus.com/v1/webhooks/asaas" 
              readOnly 
              className="flex-1 bg-gray-50 dark:bg-[#0F0F0F] border-none rounded-2xl px-5 py-4 text-xs font-medium text-gray-medium dark:text-gray-light outline-none" 
            />
            <button className="p-4 bg-gray-100 dark:bg-[#0F0F0F] text-gray-light hover:text-nexus rounded-2xl transition-colors">
              <Copy size={18} />
            </button>
          </div>
        </div>

        <div className="p-6 bg-blue-500/5 rounded-3xl border border-blue-500/20 flex items-start gap-4">
          <div className="p-3 bg-blue-500/10 text-blue-500 rounded-2xl">
            <AlertCircle size={20} />
          </div>
          <div>
            <p className="text-xs font-black text-blue-600 dark:text-blue-400 uppercase tracking-widest mb-1">Dica de Configuração</p>
            <p className="text-xs text-blue-500/80 leading-relaxed font-medium">Configure seu Webhook no painel do Asaas para receber notificações automáticas de pagamento e atualizar as ordens de locação em tempo real.</p>
          </div>
        </div>
      </div>
    </div>

    <div className="space-y-6">
      <h3 className="text-[10px] font-black text-gray-light uppercase tracking-[0.2em]">Logs de Webhooks Recentes</h3>
      <div className="space-y-3">
        {[
          { event: 'PAYMENT_RECEIVED', time: '12/01/2026 14:22', status: 'ok' },
          { event: 'PAYMENT_CREATED', time: '12/01/2026 14:15', status: 'ok' },
          { event: 'PAYMENT_OVERDUE', time: '11/01/2026 09:00', status: 'error' },
        ].map((log, i) => (
          <div key={i} className="flex items-center justify-between p-4 bg-gray-50/50 dark:bg-[#0F0F0F] rounded-2xl border border-gray-100 dark:border-white/5">
            <div className="flex items-center gap-3">
              <div className={`w-2 h-2 rounded-full ${log.status === 'ok' ? 'bg-emerald-500' : 'bg-rose-500'}`}></div>
              <span className="text-xs font-mono font-bold text-gray-dark dark:text-white uppercase">{log.event}</span>
            </div>
            <span className="text-[10px] font-bold text-gray-light">{log.time}</span>
          </div>
        ))}
      </div>
    </div>
  </div>
);

const SectionNotificacoes = () => (
  <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-500">
    <header>
      <h2 className="text-3xl font-black text-gray-dark dark:text-white tracking-tight">Notificações</h2>
      <p className="text-sm text-gray-medium dark:text-gray-light mt-1">Configure o fluxo de comunicação automatizado com seus clientes</p>
    </header>

    <div className="space-y-12">
      <div className="space-y-6">
        <h3 className="text-xs font-black uppercase tracking-widest text-nexus flex items-center gap-2">
          <Mail size={16} /> Fluxo Comercial & Locação
        </h3>
        <div className="grid gap-4">
          <ToggleItem label="Locação Confirmada" desc="Envia resumo da locação ao cliente assim que aprovado." />
          <ToggleItem label="Lembrete Pré-entrega" desc="Notifica o cliente 24h antes da entrega do equipamento." />
          <ToggleItem label="Motorista em Rota" desc="Envia link de rastreamento quando o motorista sai do depot." />
          <ToggleItem label="Equipamento Entregue" desc="Confirma o recebimento e anexa o checklist digital." />
          <ToggleItem label="Lembrete de Coleta" desc="Notifica o cliente sobre o término da locação e horário de busca." />
        </div>
      </div>

      <div className="space-y-6">
        <h3 className="text-xs font-black uppercase tracking-widest text-nexus flex items-center gap-2">
          <CreditCard size={16} /> Financeiro & Cobrança
        </h3>
        <div className="grid gap-4">
          <ToggleItem label="Cobrança Gerada" desc="Envia boleto e chave PIX imediatamente após emissão." />
          <ToggleItem label="Pagamento Confirmado" desc="Envia recibo e mensagem de agradecimento." />
          <ToggleItem label="Cobrança Vencida" desc="Notifica o cliente sobre o atraso (D+1, D+3, D+7)." />
        </div>
      </div>
    </div>

    <div className="p-8 bg-nexus/5 rounded-[40px] border border-nexus/10 space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-black text-gray-dark dark:text-white">Template: Locação Confirmada</h3>
        <div className="flex items-center gap-2">
          <button className="px-3 py-1.5 bg-white dark:bg-background-cardDark rounded-xl text-[10px] font-black uppercase tracking-widest text-nexus shadow-sm">Preview</button>
        </div>
      </div>
      <div className="bg-white dark:bg-[#0F0F0F] p-6 rounded-3xl border border-gray-100 dark:border-white/5">
        <textarea 
          className="w-full bg-transparent border-none text-sm font-medium text-gray-dark dark:text-white outline-none resize-none leading-relaxed" 
          rows={6}
          defaultValue={`Olá, {{cliente}}! 🌟\nSua locação do equipamento {{equipamento}} para o dia {{data}} foi confirmada com sucesso.\n\nNosso motorista chegará por volta de {{horario}}. \n\nAté logo,\nTime LOCUS.`}
        ></textarea>
      </div>
      <div className="flex flex-wrap gap-2">
        {['{{cliente}}', '{{equipamento}}', '{{data}}', '{{horario}}', '{{valor}}'].map(v => (
          <span key={v} className="px-2 py-1 bg-gray-100 dark:bg-white/5 rounded-lg text-[10px] font-black font-mono text-gray-medium dark:text-gray-light cursor-pointer hover:text-nexus transition-colors">{v}</span>
        ))}
      </div>
    </div>
  </div>
);

/* --- HELPERS --- */

const Input = ({ label, placeholder }: { label: string, placeholder: string }) => (
  <div className="space-y-2">
    <label className="text-[10px] font-black uppercase tracking-widest text-gray-light">{label}</label>
    <input type="text" placeholder={placeholder} className="w-full bg-gray-50 dark:bg-[#0F0F0F] border-none rounded-2xl px-5 py-4 text-sm font-medium text-gray-dark dark:text-white outline-none focus:ring-2 focus:ring-nexus/20 transition-all" />
  </div>
);

const ToggleItem = ({ label, desc }: { label: string, desc: string }) => {
  const [enabled, setEnabled] = useState(true);
  return (
    <div className="flex items-center justify-between p-5 bg-white dark:bg-white/2 rounded-3xl border border-gray-100 dark:border-white/5 transition-all group">
      <div className="flex-1 pr-8">
        <p className="text-sm font-black text-gray-dark dark:text-white group-hover:text-nexus transition-colors">{label}</p>
        <p className="text-[11px] text-gray-light font-medium mt-1 leading-relaxed">{desc}</p>
      </div>
      <button 
        onClick={() => setEnabled(!enabled)}
        className={`w-12 h-6 rounded-full transition-all relative ${enabled ? 'bg-nexus' : 'bg-gray-200 dark:bg-white/10'}`}
      >
        <div className={`absolute top-1 w-4 h-4 rounded-full bg-white shadow-sm transition-all ${enabled ? 'left-7' : 'left-1'}`}></div>
      </button>
    </div>
  );
};

export default ConfiguracoesPage;
