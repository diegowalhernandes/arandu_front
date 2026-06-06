import { Moon, Sun, User, Clock } from 'lucide-react'
import { useTheme } from '../../context/ThemeContext'

interface HeaderProps {
  lastUpdate: string
}

export function Header({ lastUpdate }: HeaderProps) {
  const { theme, toggleTheme } = useTheme()

  return (
    <header className="sticky top-0 z-50 flex h-16 items-center border-b border-arandu-border bg-arandu-sidebar px-4 light:bg-white light:border-slate-200">
      <div className="flex flex-1 items-center gap-3">
        <img src="/logo.svg" alt="ARANDU" className="h-10 w-10" />
        <div>
          <h1 className="text-lg font-bold tracking-wide text-slate-100 light:text-slate-900">ARANDU</h1>
          <p className="hidden text-xs text-arandu-muted sm:block light:text-slate-500">
            Plataforma Brasileira de Monitoramento e Inteligência Territorial
          </p>
        </div>
      </div>
      <div className="hidden items-center gap-2 text-xs text-arandu-muted md:flex light:text-slate-500">
        <Clock size={14} />
        <span>Última atualização: {lastUpdate}</span>
      </div>
      <div className="flex items-center gap-2">
        <button
          onClick={toggleTheme}
          className="rounded-lg border border-arandu-border p-2 text-slate-200 hover:bg-arandu-card light:border-slate-300 light:text-slate-700"
          aria-label="Alternar tema"
        >
          {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
        </button>
        <button className="flex items-center gap-1 rounded-lg border border-arandu-border px-3 py-2 text-sm text-slate-200 light:border-slate-300 light:text-slate-700">
          <User size={16} />
          <span className="hidden sm:inline">Admin</span>
        </button>
      </div>
    </header>
  )
}
