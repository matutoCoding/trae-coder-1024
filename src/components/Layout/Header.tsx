import { Menu, Bell, Search, Settings, ChevronDown } from 'lucide-react'

interface HeaderProps {
  onToggleSidebar: () => void
  sidebarCollapsed: boolean
}

export default function Header({ onToggleSidebar }: HeaderProps) {
  return (
    <header className="h-16 bg-dark-bg-800 border-b border-slate-700/50 flex items-center justify-between px-6 flex-shrink-0">
      <div className="flex items-center gap-4">
        <button
          onClick={onToggleSidebar}
          className="p-2 rounded-lg hover:bg-dark-bg-700 text-slate-400 hover:text-white transition-colors"
        >
          <Menu size={20} />
        </button>
        <div className="relative">
          <Search
            size={18}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500"
          />
          <input
            type="text"
            placeholder="搜索线路、杆塔、缺陷..."
            className="w-72 bg-dark-bg-700 border border-slate-600/50 rounded-lg pl-10 pr-4 py-2 text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:border-power-blue-500/50 focus:ring-1 focus:ring-power-blue-500/30"
          />
        </div>
      </div>

      <div className="flex items-center gap-2">
        <button className="relative p-2 rounded-lg hover:bg-dark-bg-700 text-slate-400 hover:text-white transition-colors">
          <Bell size={20} />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full"></span>
        </button>
        <button className="p-2 rounded-lg hover:bg-dark-bg-700 text-slate-400 hover:text-white transition-colors">
          <Settings size={20} />
        </button>
        <div className="h-6 w-px bg-slate-700 mx-2"></div>
        <button className="flex items-center gap-2 px-3 py-1.5 rounded-lg hover:bg-dark-bg-700 transition-colors">
          <div className="w-8 h-8 bg-power-blue-600/30 rounded-full flex items-center justify-center">
            <span className="text-power-blue-400 font-medium text-sm">管</span>
          </div>
          <span className="text-sm text-slate-300">管理员</span>
          <ChevronDown size={16} className="text-slate-500" />
        </button>
      </div>
    </header>
  )
}
