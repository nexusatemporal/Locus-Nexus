
import React, { useState } from 'react';
import { 
  Mail, 
  Lock, 
  Eye, 
  EyeOff, 
  Sun, 
  Moon, 
  ArrowRight,
  ShieldCheck
} from 'lucide-react';

interface LoginPageProps {
  isDarkMode: boolean;
  toggleTheme: () => void;
  onLogin: () => void;
}

const LoginPage: React.FC<LoginPageProps> = ({ isDarkMode, toggleTheme, onLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      onLogin();
    }, 1000);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen px-4 py-8 sm:px-6 lg:px-8 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-10 dark:opacity-20">
        <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-[#FF7300] blur-[100px]"></div>
        <div className="absolute -bottom-24 -right-24 w-96 h-96 rounded-full bg-[#FF7300] blur-[100px]"></div>
      </div>

      <button
        onClick={toggleTheme}
        className="absolute top-6 right-6 p-2 rounded-full bg-gray-100 dark:bg-[#1A1A1A] text-gray-medium dark:text-gray-light hover:bg-nexus-light dark:hover:bg-nexus/10 transition-colors"
        aria-label="Toggle Theme"
      >
        {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
      </button>

      <div className="text-center mb-10 relative z-10">
        <div className="inline-flex items-center justify-center p-4 mb-4 rounded-2xl bg-gradient-to-br from-[#FF7300] to-[#E56700] shadow-lg shadow-orange-500/20">
          <ShieldCheck className="text-white w-10 h-10" />
        </div>
        <h1 className="text-5xl font-black tracking-tighter text-[#4B4B4D] dark:text-white sm:text-7xl">
          LOCUS<span className="text-[#FF7300]">.</span>
        </h1>
        <p className="mt-2 text-sm sm:text-base text-[#6B6B6D] dark:text-gray-light font-medium max-w-xs mx-auto">
          Sistema de Locação de Equipamentos Estéticos
        </p>
      </div>

      <div className="w-full max-w-md relative z-10">
        <div className="bg-[#F9FAFB] dark:bg-[#1A1A1A] rounded-3xl shadow-2xl border border-gray-200 dark:border-white/5 overflow-hidden transition-theme">
          <div className="p-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-1">
                <label className="text-sm font-semibold text-[#4B4B4D] dark:text-gray-light">
                  E-mail institucional
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-[#9CA3AF]">
                    <Mail size={18} />
                  </div>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="block w-full pl-10 pr-3 py-3 border border-gray-200 dark:border-white/10 rounded-xl bg-white dark:bg-[#0F0F0F] text-[#4B4B4D] dark:text-white placeholder-[#9CA3AF] focus:ring-2 focus:ring-[#FF7300] focus:border-transparent transition-all outline-none"
                    placeholder="exemplo@locus.com"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <div className="flex items-center justify-between">
                  <label className="text-sm font-semibold text-[#4B4B4D] dark:text-gray-light">
                    Sua senha
                  </label>
                  <a href="#" className="text-xs font-semibold text-[#FF7300] hover:text-[#E56700] transition-colors">
                    Esqueceu a senha?
                  </a>
                </div>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-[#9CA3AF]">
                    <Lock size={18} />
                  </div>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="block w-full pl-10 pr-10 py-3 border border-gray-200 dark:border-white/10 rounded-xl bg-white dark:bg-[#0F0F0F] text-[#4B4B4D] dark:text-white placeholder-[#9CA3AF] focus:ring-2 focus:ring-[#FF7300] focus:border-transparent transition-all outline-none"
                    placeholder="••••••••"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-0 pr-3 flex items-center text-[#9CA3AF] hover:text-[#4B4B4D] dark:hover:text-white transition-colors"
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              <div className="flex items-center">
                <input
                  id="remember-me"
                  name="remember-me"
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="h-4 w-4 text-[#FF7300] focus:ring-[#FF7300] border-gray-300 dark:border-white/10 rounded cursor-pointer"
                />
                <label htmlFor="remember-me" className="ml-2 block text-sm text-[#6B6B6D] dark:text-gray-light cursor-pointer select-none">
                  Lembrar de mim por 30 dias
                </label>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className={`w-full flex items-center justify-center py-3.5 px-4 border border-transparent rounded-xl text-white font-bold bg-gradient-to-r from-[#FF7300] to-[#E56700] hover:shadow-lg hover:shadow-orange-500/30 transition-all transform active:scale-[0.98] ${isLoading ? 'opacity-70 cursor-not-allowed' : ''}`}
              >
                {isLoading ? (
                  <div className="h-5 w-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                ) : (
                  <>
                    Acessar Painel
                    <ArrowRight size={18} className="ml-2" />
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>

      <footer className="mt-auto pt-10 text-center relative z-10">
        <p className="text-xs text-[#9CA3AF] font-medium tracking-widest uppercase">
          &copy; 2026 Nexus Atemporal
        </p>
      </footer>
    </div>
  );
};

export default LoginPage;
