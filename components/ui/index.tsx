
import React, { useState, useEffect, useRef } from 'react';
import { 
  Loader2, 
  X, 
  ChevronDown, 
  Search, 
  Check, 
  AlertCircle, 
  CheckCircle2, 
  Info, 
  AlertTriangle,
  ChevronLeft,
  ChevronRight,
  ArrowUpDown,
  Calendar as CalendarIcon,
  Clock,
  MoreVertical,
  ArrowRightLeft
} from 'lucide-react';

/**
 * UTILS
 */
const cn = (...classes: (string | boolean | undefined)[]) => classes.filter(Boolean).join(' ');

/**
 * 1. BUTTON
 */
interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  fullWidth?: boolean;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  isLoading = false,
  leftIcon,
  rightIcon,
  fullWidth = false,
  className,
  disabled,
  ...props
}) => {
  const baseStyles = "inline-flex items-center justify-center font-bold transition-all active:scale-95 disabled:opacity-50 disabled:active:scale-100 disabled:cursor-not-allowed rounded-xl";
  
  const variants = {
    primary: "bg-nexus text-white hover:bg-nexus-hover shadow-lg shadow-orange-500/20",
    secondary: "bg-nexus-light text-nexus hover:bg-orange-100 dark:bg-nexus/10 dark:text-nexus-light",
    outline: "border-2 border-gray-200 dark:border-white/10 text-gray-dark dark:text-white hover:border-nexus hover:text-nexus",
    ghost: "text-gray-medium dark:text-gray-light hover:bg-gray-50 dark:hover:bg-white/5",
    danger: "bg-rose-500 text-white hover:bg-rose-600 shadow-lg shadow-rose-500/20",
  };

  const sizes = {
    sm: "px-3 py-1.5 text-xs gap-1.5",
    md: "px-5 py-2.5 text-sm gap-2",
    lg: "px-8 py-4 text-base gap-3 rounded-2xl",
  };

  return (
    <button
      className={cn(
        baseStyles,
        variants[variant],
        sizes[size],
        fullWidth ? "w-full" : "",
        className
      )}
      disabled={disabled || isLoading}
      {...props}
    >
      {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : leftIcon}
      {children}
      {!isLoading && rightIcon}
    </button>
  );
};

/**
 * 2. INPUT
 */
interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
  leftIcon?: React.ReactNode;
  rightAction?: React.ReactNode;
}

export const Input: React.FC<InputProps> = ({
  label,
  error,
  helperText,
  leftIcon,
  rightAction,
  className,
  id,
  ...props
}) => {
  return (
    <div className="space-y-1.5 w-full">
      {label && (
        <label htmlFor={id} className="text-[10px] font-black uppercase tracking-widest text-gray-light px-1">
          {label}
        </label>
      )}
      <div className="relative group">
        {leftIcon && (
          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-light group-focus-within:text-nexus transition-colors">
            {leftIcon}
          </div>
        )}
        <input
          id={id}
          className={cn(
            "w-full bg-gray-50 dark:bg-[#0F0F0F] border-2 border-transparent rounded-2xl px-4 py-3.5 text-sm font-medium transition-all outline-none",
            "focus:bg-white dark:focus:bg-background-cardDark focus:border-nexus/30 focus:ring-4 focus:ring-nexus/5",
            leftIcon ? "pl-10" : "",
            rightAction ? "pr-12" : "",
            error ? "border-rose-500/50 bg-rose-50/30 dark:bg-rose-500/5" : "",
            className
          )}
          {...props}
        />
        {rightAction && (
          <div className="absolute right-3 top-1/2 -translate-y-1/2">
            {rightAction}
          </div>
        )}
      </div>
      {error && <p className="text-[10px] font-bold text-rose-500 px-1">{error}</p>}
      {helperText && !error && <p className="text-[10px] font-medium text-gray-light px-1">{helperText}</p>}
    </div>
  );
};

/**
 * 3. SELECT
 */
interface SelectProps {
  label?: string;
  options: { value: string; label: string }[];
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  error?: string;
  leftIcon?: React.ReactNode;
}

export const Select: React.FC<SelectProps> = ({
  label,
  options,
  value,
  onChange,
  placeholder = "Selecione...",
  error,
  leftIcon
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState("");
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) setIsOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const filteredOptions = options.filter(o => o.label.toLowerCase().includes(search.toLowerCase()));
  const selectedLabel = options.find(o => o.value === value)?.label;

  return (
    <div className="space-y-1.5 w-full relative" ref={containerRef}>
      {label && <label className="text-[10px] font-black uppercase tracking-widest text-gray-light px-1">{label}</label>}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          "w-full flex items-center justify-between bg-gray-50 dark:bg-[#0F0F0F] border-2 border-transparent rounded-2xl px-4 py-3.5 text-sm font-bold text-left transition-all outline-none",
          isOpen ? "border-nexus/30 bg-white dark:bg-background-cardDark ring-4 ring-nexus/5" : "",
          error ? "border-rose-500/50" : ""
        )}
      >
        <div className="flex items-center gap-2 overflow-hidden">
          {leftIcon && <span className="text-gray-light shrink-0">{leftIcon}</span>}
          <span className={cn("truncate", !selectedLabel ? "text-gray-light font-medium" : "text-gray-dark dark:text-white")}>
            {selectedLabel || placeholder}
          </span>
        </div>
        <ChevronDown size={18} className={cn("text-gray-light transition-transform", isOpen ? "rotate-180 text-nexus" : "")} />
      </button>

      {isOpen && (
        <div className="absolute z-50 w-full mt-2 bg-white dark:bg-background-cardDark border border-gray-100 dark:border-white/10 rounded-2xl shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200">
          <div className="p-2 border-b border-gray-50 dark:border-white/5">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-light" size={14} />
              <input
                autoFocus
                className="w-full bg-gray-50 dark:bg-[#0F0F0F] rounded-xl pl-9 pr-3 py-2 text-xs font-medium outline-none"
                placeholder="Buscar..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>
          <div className="max-h-60 overflow-y-auto scrollbar-hide py-1">
            {filteredOptions.length > 0 ? (
              filteredOptions.map(opt => (
                <button
                  key={opt.value}
                  onClick={() => { onChange(opt.value); setIsOpen(false); setSearch(""); }}
                  className={cn(
                    "w-full px-4 py-2.5 text-sm font-bold text-left transition-colors flex items-center justify-between group",
                    value === opt.value ? "bg-nexus/5 text-nexus" : "text-gray-medium dark:text-gray-light hover:bg-gray-50 dark:hover:bg-white/5"
                  )}
                >
                  {opt.label}
                  {value === opt.value && <Check size={14} />}
                </button>
              ))
            ) : (
              <div className="px-4 py-4 text-center text-xs text-gray-light font-medium italic">Nenhum resultado encontrado</div>
            )}
          </div>
        </div>
      )}
      {error && <p className="text-[10px] font-bold text-rose-500 px-1">{error}</p>}
    </div>
  );
};

/**
 * 4. BADGE
 */
interface BadgeProps {
  variant?: 'default' | 'success' | 'warning' | 'error' | 'info' | 'nexus';
  size?: 'sm' | 'md';
  icon?: React.ReactNode;
  onClose?: () => void;
  children: React.ReactNode;
}

export const Badge: React.FC<BadgeProps> = ({
  variant = 'default',
  size = 'sm',
  icon,
  onClose,
  children
}) => {
  const variants = {
    default: "bg-gray-100 text-gray-600 dark:bg-white/5 dark:text-gray-400",
    success: "bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400",
    warning: "bg-amber-50 text-amber-600 dark:bg-amber-500/10 dark:text-amber-400",
    error: "bg-rose-50 text-rose-600 dark:bg-rose-500/10 dark:text-rose-400",
    info: "bg-blue-50 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400",
    nexus: "bg-nexus/10 text-nexus",
  };

  const sizes = {
    sm: "px-2 py-0.5 text-[9px]",
    md: "px-3 py-1 text-[11px]",
  };

  return (
    <span className={cn(
      "inline-flex items-center gap-1.5 rounded-lg font-black uppercase tracking-wider",
      variants[variant],
      sizes[size]
    )}>
      {icon}
      {children}
      {onClose && (
        <button onClick={onClose} className="hover:opacity-70 transition-opacity ml-1">
          <X size={10} />
        </button>
      )}
    </span>
  );
};

/**
 * 5. CARD
 */
interface CardProps {
  header?: React.ReactNode;
  footer?: React.ReactNode;
  children: React.ReactNode;
  hover?: boolean;
  clickable?: boolean;
  onClick?: () => void;
  className?: string;
}

export const Card: React.FC<CardProps> = ({ header, footer, children, hover, clickable, onClick, className }) => (
  <div 
    onClick={onClick}
    className={cn(
      "bg-white dark:bg-background-cardDark border border-gray-100 dark:border-white/5 rounded-[32px] overflow-hidden shadow-sm transition-all flex flex-col",
      hover ? "hover:shadow-xl hover:-translate-y-1" : "",
      clickable ? "cursor-pointer active:scale-[0.98]" : "",
      className
    )}
  >
    {header && <div className="px-6 py-5 border-b border-gray-50 dark:border-white/5 font-black text-gray-dark dark:text-white">{header}</div>}
    <div className="p-6 flex-1">{children}</div>
    {footer && <div className="px-6 py-4 bg-gray-50/50 dark:bg-white/2 border-t border-gray-50 dark:border-white/5">{footer}</div>}
  </div>
);

/**
 * 6. MODAL
 */
interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'full';
  children: React.ReactNode;
  footer?: React.ReactNode;
}

export const Modal: React.FC<ModalProps> = ({ isOpen, onClose, title, size = 'md', children, footer }) => {
  if (!isOpen) return null;

  const sizes = {
    sm: "max-w-md",
    md: "max-w-xl",
    lg: "max-w-3xl",
    xl: "max-w-5xl",
    full: "max-w-[95vw] h-[95vh]",
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 animate-in fade-in duration-300">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose}></div>
      <div className={cn(
        "bg-white dark:bg-background-cardDark w-full rounded-[40px] shadow-2xl overflow-hidden relative z-10 flex flex-col max-h-[90vh] animate-in zoom-in-95 duration-300",
        sizes[size]
      )}>
        {(title || onClose) && (
          <div className="p-8 border-b border-gray-100 dark:border-white/5 flex items-center justify-between">
            <h2 className="text-2xl font-black text-gray-dark dark:text-white tracking-tight">{title}</h2>
            <button onClick={onClose} className="p-2 hover:bg-gray-50 dark:hover:bg-white/5 rounded-2xl text-gray-light transition-colors"><X size={24} /></button>
          </div>
        )}
        <div className="flex-1 overflow-y-auto p-8 scrollbar-hide">{children}</div>
        {footer && <div className="p-8 border-t border-gray-100 dark:border-white/5 bg-gray-50/50 dark:bg-white/2">{footer}</div>}
      </div>
    </div>
  );
};

/**
 * 7. DRAWER - Mobile Optimized
 */
interface DrawerProps {
  isOpen: boolean;
  onClose: () => void;
  position?: 'left' | 'right';
  size?: 'sm' | 'md' | 'lg';
  title?: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
}

export const Drawer: React.FC<DrawerProps> = ({ isOpen, onClose, position = 'right', size = 'md', title, children, footer }) => {
  const sizes = {
    sm: "w-full md:w-[320px]",
    md: "w-full md:w-[480px]",
    lg: "w-full md:w-[640px]",
  };

  return (
    <>
      {isOpen && (
        <div className="fixed inset-0 z-[100] bg-black/50 backdrop-blur-sm animate-in fade-in duration-300" onClick={onClose}></div>
      )}
      <div className={cn(
        "fixed inset-y-0 z-[110] bg-white dark:bg-background-cardDark shadow-2xl transition-transform duration-500 flex flex-col transition-theme",
        isOpen ? "translate-x-0" : (position === 'right' ? "translate-x-full" : "-translate-x-full"),
        sizes[size],
        position === 'right' ? "right-0" : "left-0"
      )}>
        <div className="p-6 md:p-8 border-b border-gray-100 dark:border-white/5 flex items-center justify-between shrink-0">
          <h2 className="text-lg md:text-xl font-black text-gray-dark dark:text-white tracking-tight">{title}</h2>
          <button onClick={onClose} className="p-2 hover:bg-gray-50 dark:hover:bg-white/5 rounded-2xl text-gray-light transition-colors"><X size={24} /></button>
        </div>
        <div className="flex-1 overflow-y-auto p-6 md:p-8 scrollbar-hide">{children}</div>
        {footer && <div className="p-6 md:p-8 border-t border-gray-100 dark:border-white/5 bg-gray-50/50 dark:bg-white/2 shrink-0">{footer}</div>}
      </div>
    </>
  );
};

/**
 * 8. TABLE
 */
interface TableColumn<T> {
  key: keyof T;
  label: string;
  render?: (value: any, item: T) => React.ReactNode;
  sortable?: boolean;
}

interface TableProps<T> {
  columns: TableColumn<T>[];
  data: T[];
  isLoading?: boolean;
  selectable?: boolean;
  onSelect?: (items: T[]) => void;
  pagination?: { total: number; current: number; onChange: (p: number) => void };
}

export function Table<T extends { id: string }>({ 
  columns, 
  data, 
  isLoading, 
  selectable, 
  onSelect,
  pagination 
}: TableProps<T>) {
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());

  const toggleSelectAll = () => {
    const next = new Set<string>();
    if (selectedIds.size !== data.length) data.forEach(d => next.add(d.id));
    setSelectedIds(next);
    onSelect?.(data.filter(d => next.has(d.id)));
  };

  const toggleSelectOne = (id: string) => {
    const next = new Set(selectedIds);
    if (next.has(id)) next.delete(id); else next.add(id);
    setSelectedIds(next);
    onSelect?.(data.filter(d => next.has(d.id)));
  };

  return (
    <div className="bg-white dark:bg-background-cardDark rounded-[32px] border border-gray-100 dark:border-white/5 overflow-hidden transition-theme">
      <div className="overflow-x-auto scrollbar-hide">
        <table className="w-full text-left">
          <thead>
            <tr className="text-[10px] uppercase tracking-wider text-gray-light border-b border-gray-50 dark:border-white/5 bg-gray-50/30 dark:bg-white/2">
              {selectable && (
                <th className="px-6 py-4 w-12 text-center">
                  <input type="checkbox" checked={selectedIds.size === data.length && data.length > 0} onChange={toggleSelectAll} className="rounded border-gray-300 text-nexus focus:ring-nexus" />
                </th>
              )}
              {columns.map(col => (
                <th key={String(col.key)} className="px-6 py-4 font-black">
                  <div className="flex items-center gap-1">
                    {col.label}
                    {col.sortable && <ArrowUpDown size={12} className="cursor-pointer hover:text-nexus" />}
                  </div>
                </th>
              ))}
              <th className="px-6 py-4 w-12"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50 dark:divide-white/5 relative">
            {isLoading ? (
              <tr>
                <td colSpan={columns.length + (selectable ? 2 : 1)} className="p-20 text-center">
                  <Loader2 className="w-10 h-10 animate-spin text-nexus mx-auto" />
                </td>
              </tr>
            ) : data.length > 0 ? (
              data.map(item => (
                <tr key={item.id} className={cn("hover:bg-gray-50/50 dark:hover:bg-white/2 transition-colors group", selectedIds.has(item.id) ? "bg-nexus/5" : "")}>
                  {selectable && (
                    <td className="px-6 py-4 text-center">
                      <input type="checkbox" checked={selectedIds.has(item.id)} onChange={() => toggleSelectOne(item.id)} className="rounded border-gray-300 text-nexus focus:ring-nexus" />
                    </td>
                  )}
                  {columns.map(col => (
                    <td key={String(col.key)} className="px-6 py-4 text-xs font-bold text-gray-dark dark:text-white">
                      {col.render ? col.render(item[col.key], item) : String(item[col.key])}
                    </td>
                  ))}
                  <td className="px-6 py-4 text-right">
                    <button className="p-2 text-gray-light hover:text-nexus rounded-lg opacity-0 group-hover:opacity-100 transition-all"><MoreVertical size={16} /></button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={columns.length + (selectable ? 2 : 1)} className="p-20 text-center">
                  <p className="text-sm font-medium text-gray-light">Nenhum registro encontrado</p>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      {pagination && (
        <div className="p-4 border-t border-gray-50 dark:border-white/5 flex items-center justify-between">
          <p className="text-[10px] font-bold text-gray-light uppercase tracking-widest">Total: {pagination.total} registros</p>
          <div className="flex gap-1">
            <button onClick={() => pagination.onChange(pagination.current - 1)} disabled={pagination.current === 1} className="p-2 rounded-xl hover:bg-gray-50 dark:hover:bg-white/5 disabled:opacity-30"><ChevronLeft size={16} /></button>
            <span className="px-3 py-2 text-xs font-black text-nexus bg-nexus/5 rounded-xl">{pagination.current}</span>
            <button onClick={() => pagination.onChange(pagination.current + 1)} className="p-2 rounded-xl hover:bg-gray-50 dark:hover:bg-white/5"><ChevronRight size={16} /></button>
          </div>
        </div>
      )}
    </div>
  );
}

/**
 * 9. TABS
 */
interface TabsProps {
  tabs: { id: string; label: string; icon?: React.ReactNode; count?: number }[];
  activeId: string;
  onChange: (id: string) => void;
}

export const Tabs: React.FC<TabsProps> = ({ tabs, activeId, onChange }) => (
  <div className="flex items-center gap-1 border-b border-gray-100 dark:border-white/5 overflow-x-auto scrollbar-hide">
    {tabs.map(tab => (
      <button
        key={tab.id}
        onClick={() => onChange(tab.id)}
        className={cn(
          "px-6 py-4 text-xs font-black transition-all flex items-center gap-2 relative whitespace-nowrap",
          activeId === tab.id ? "text-nexus" : "text-gray-medium dark:text-gray-light hover:text-gray-dark dark:hover:text-white"
        )}
      >
        {tab.icon}
        {tab.label}
        {tab.count !== undefined && (
          <span className={cn(
            "text-[9px] px-1.5 py-0.5 rounded-full",
            activeId === tab.id ? "bg-nexus text-white" : "bg-gray-100 dark:bg-white/10 text-gray-light"
          )}>
            {tab.count}
          </span>
        )}
        {activeId === tab.id && <div className="absolute bottom-0 left-0 right-0 h-1 bg-nexus rounded-t-full shadow-[0_-2px_10px_rgba(255,115,0,0.5)]"></div>}
      </button>
    ))}
  </div>
);

/**
 * 10. AVATAR
 */
interface AvatarProps {
  src?: string;
  name: string;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  status?: 'online' | 'offline' | 'busy';
}

export const Avatar: React.FC<AvatarProps> = ({ src, name, size = 'md', status }) => {
  const sizes = {
    xs: "w-6 h-6 text-[8px]",
    sm: "w-8 h-8 text-[10px]",
    md: "w-10 h-10 text-xs",
    lg: "w-16 h-16 text-xl",
    xl: "w-24 h-24 text-3xl",
  };

  const statusColors = {
    online: "bg-emerald-500",
    offline: "bg-gray-400",
    busy: "bg-rose-500",
  };

  const initials = name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();

  return (
    <div className="relative inline-block shrink-0">
      <div className={cn(
        "rounded-2xl flex items-center justify-center font-black overflow-hidden bg-gradient-to-br from-nexus to-nexus-hover text-white shadow-sm",
        sizes[size]
      )}>
        {src ? <img src={src} alt={name} className="w-full h-full object-cover" /> : initials}
      </div>
      {status && (
        <div className={cn(
          "absolute -bottom-1 -right-1 w-3 h-3 rounded-full border-2 border-white dark:border-[#1A1A1A] z-10",
          statusColors[status]
        )}></div>
      )}
    </div>
  );
};

/**
 * 11. DATE PICKER (Simplified Wrapper)
 */
export const DatePicker: React.FC<{ label?: string; value: string; onChange: (v: string) => void }> = ({ label, value, onChange }) => (
  <div className="space-y-1.5 w-full">
    {label && <label className="text-[10px] font-black uppercase tracking-widest text-gray-light px-1">{label}</label>}
    <div className="relative group">
      <CalendarIcon size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-light group-focus-within:text-nexus transition-colors pointer-events-none" />
      <input 
        type="date" 
        value={value} 
        onChange={(e) => onChange(e.target.value)}
        className="w-full bg-gray-50 dark:bg-[#0F0F0F] border-2 border-transparent rounded-2xl pl-10 pr-4 py-3.5 text-sm font-bold transition-all outline-none focus:bg-white dark:focus:bg-background-cardDark focus:border-nexus/30 focus:ring-4 focus:ring-nexus/5"
      />
    </div>
  </div>
);

/**
 * 12. TOAST SYSTEM
 */
interface Toast {
  id: string;
  type: 'success' | 'error' | 'warning' | 'info';
  message: string;
}

export const ToastContainer: React.FC<{ toasts: Toast[]; onRemove: (id: string) => void }> = ({ toasts, onRemove }) => (
  <div className="fixed bottom-8 right-8 z-[200] flex flex-col gap-3 pointer-events-none">
    {toasts.map(t => (
      <div 
        key={t.id}
        className="min-w-[320px] bg-white dark:bg-background-cardDark border border-gray-100 dark:border-white/10 p-4 rounded-2xl shadow-2xl flex items-center gap-4 animate-in slide-in-from-right-full duration-500 pointer-events-auto group"
      >
        <div className={cn(
          "w-10 h-10 rounded-xl flex items-center justify-center shrink-0",
          t.type === 'success' ? "bg-emerald-50 text-emerald-500" :
          t.type === 'error' ? "bg-rose-50 text-rose-500" :
          t.type === 'warning' ? "bg-amber-50 text-amber-500" : "bg-blue-50 text-blue-500"
        )}>
          {t.type === 'success' && <CheckCircle2 size={24} />}
          {t.type === 'error' && <AlertCircle size={24} />}
          {t.type === 'warning' && <AlertTriangle size={24} />}
          {t.type === 'info' && <Info size={24} />}
        </div>
        <p className="flex-1 text-sm font-bold text-gray-dark dark:text-white leading-snug">{t.message}</p>
        <button onClick={() => onRemove(t.id)} className="p-2 text-gray-light hover:text-nexus transition-all opacity-0 group-hover:opacity-100"><X size={16} /></button>
      </div>
    ))}
  </div>
);

/**
 * 13. EMPTY STATE
 */
export const EmptyState: React.FC<{ icon: React.ReactNode; title: string; desc: string; action?: React.ReactNode }> = ({ icon, title, desc, action }) => (
  <div className="flex flex-col items-center justify-center p-12 text-center border-2 border-dashed border-gray-100 dark:border-white/5 rounded-[40px] animate-in fade-in duration-700">
    <div className="w-20 h-20 bg-nexus/5 text-nexus rounded-3xl flex items-center justify-center mb-6 shadow-sm">{icon}</div>
    <h3 className="text-xl font-black text-gray-dark dark:text-white tracking-tight">{title}</h3>
    <p className="text-sm text-gray-medium dark:text-gray-light mt-2 max-w-xs mx-auto font-medium">{desc}</p>
    {action && <div className="mt-8">{action}</div>}
  </div>
);

/**
 * 14. LOADING STATES
 */
export const Skeleton: React.FC<{ className?: string }> = ({ className }) => (
  <div className={cn("bg-gray-100 dark:bg-white/5 animate-pulse rounded-xl", className)} />
);

export const Progress: React.FC<{ value: number; color?: string }> = ({ value, color = "bg-nexus" }) => (
  <div className="w-full h-2 bg-gray-100 dark:bg-white/5 rounded-full overflow-hidden">
    <div className={cn("h-full transition-all duration-1000", color)} style={{ width: `${value}%` }}></div>
  </div>
);

/**
 * 15. STATUS BADGE (Domain Specific)
 */
export const StatusBadge: React.FC<{ type: 'rental' | 'payment' | 'equipment'; status: string }> = ({ type, status }) => {
  const getBadgeConfig = () => {
    if (type === 'rental') {
      switch(status) {
        case 'Confirmada': return { variant: 'success' as const };
        case 'Pendente': return { variant: 'warning' as const };
        case 'Em andamento': return { variant: 'info' as const };
        case 'Finalizada': return { variant: 'default' as const };
        case 'Cancelada': return { variant: 'error' as const };
      }
    }
    if (type === 'payment') {
      switch(status) {
        case 'Pago': return { variant: 'success' as const };
        case 'Pendente': return { variant: 'warning' as const };
        case 'Vencido': return { variant: 'error' as const };
        case 'Cancelado': return { variant: 'default' as const };
        case 'Estornado': return { variant: 'info' as const, icon: <ArrowRightLeft size={10}/> };
      }
    }
    if (type === 'equipment') {
      switch(status) {
        case 'Disponível': return { variant: 'success' as const };
        case 'Em Locação': return { variant: 'info' as const };
        case 'Em Trânsito': return { variant: 'warning' as const };
        case 'Manutenção': return { variant: 'error' as const };
        case 'Inativo': return { variant: 'default' as const };
      }
    }
    return { variant: 'default' as const };
  };

  const config = getBadgeConfig();
  return <Badge {...config}>{status}</Badge>;
};
