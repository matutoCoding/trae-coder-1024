import { NavLink } from 'react-router-dom'
import {
  LayoutDashboard,
  Route,
  TowerControl,
  ClipboardList,
  Bug,
  Plane,
  Zap,
  BarChart3,
  ChevronRight,
  ChevronDown,
} from 'lucide-react'
import { useState } from 'react'

interface SidebarProps {
  collapsed: boolean
  currentPath: string
}

interface MenuItem {
  path: string
  label: string
  icon: React.ReactNode
  children?: { path: string; label: string }[]
}

const menuItems: MenuItem[] = [
  {
    path: '/dashboard',
    label: '运行总览',
    icon: <LayoutDashboard size={20} />,
  },
  {
    path: '/line-ledger',
    label: '线路台账',
    icon: <Route size={20} />,
  },
  {
    path: '/tower-archive',
    label: '杆塔档案',
    icon: <TowerControl size={20} />,
  },
  {
    path: '/inspection',
    label: '巡检计划',
    icon: <ClipboardList size={20} />,
    children: [
      { path: '/inspection-plan', label: '巡检计划' },
      { path: '/inspection-checkin', label: '巡检打卡' },
    ],
  },
  {
    path: '/defect',
    label: '缺陷管理',
    icon: <Bug size={20} />,
    children: [
      { path: '/defect-management', label: '缺陷管理' },
      { path: '/channel-hazard', label: '通道隐患' },
    ],
  },
  {
    path: '/drone',
    label: '无人机巡检',
    icon: <Plane size={20} />,
    children: [
      { path: '/drone-inspection', label: '无人机航巡' },
      { path: '/infrared-thermometry', label: '红外测温' },
      { path: '/insulator-detection', label: '绝缘子检测' },
    ],
  },
  {
    path: '/hot-line-work',
    label: '带电作业',
    icon: <Zap size={20} />,
  },
  {
    path: '/statistics',
    label: '运行统计',
    icon: <BarChart3 size={20} />,
    children: [
      { path: '/icing-dance', label: '覆冰舞动' },
      { path: '/operation-analysis', label: '运行分析' },
    ],
  },
]

export default function Sidebar({ collapsed, currentPath }: SidebarProps) {
  const [expandedMenus, setExpandedMenus] = useState<string[]>(['/inspection', '/defect', '/drone', '/statistics'])

  const toggleMenu = (path: string) => {
    setExpandedMenus((prev) =>
      prev.includes(path) ? prev.filter((p) => p !== path) : [...prev, path]
    )
  }

  const isChildActive = (children?: { path: string; label: string }[]) => {
    if (!children) return false
    return children.some((child) => currentPath.startsWith(child.path))
  }

  const isParentActive = (item: MenuItem) => {
    if (item.children) {
      return isChildActive(item.children)
    }
    return currentPath === item.path || currentPath.startsWith(item.path)
  }

  return (
    <aside
      className={`${
        collapsed ? 'w-16' : 'w-64'
      } bg-dark-bg-800 border-r border-slate-700/50 flex flex-col transition-all duration-300 flex-shrink-0`}
    >
      <div className="h-16 flex items-center justify-center border-b border-slate-700/50">
        {!collapsed ? (
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-power-blue-600 rounded-lg flex items-center justify-center">
              <Zap size={24} className="text-white" />
            </div>
            <div>
              <h1 className="text-white font-bold text-base">输电巡检系统</h1>
              <p className="text-slate-400 text-xs">Power Line Inspection</p>
            </div>
          </div>
        ) : (
          <div className="w-10 h-10 bg-power-blue-600 rounded-lg flex items-center justify-center">
            <Zap size={24} className="text-white" />
          </div>
        )}
      </div>

      <nav className="flex-1 py-4 overflow-y-auto">
        <ul className="space-y-1 px-2">
          {menuItems.map((item) => (
            <li key={item.path}>
              {item.children ? (
                <div>
                  <button
                    onClick={() => toggleMenu(item.path)}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors ${
                      isParentActive(item)
                        ? 'bg-power-blue-600/20 text-power-blue-400'
                        : 'text-slate-300 hover:bg-dark-bg-700 hover:text-white'
                    }`}
                  >
                    <span className="flex-shrink-0">{item.icon}</span>
                    {!collapsed && (
                      <>
                        <span className="flex-1 text-left">{item.label}</span>
                        {expandedMenus.includes(item.path) ? (
                          <ChevronDown size={16} />
                        ) : (
                          <ChevronRight size={16} />
                        )}
                      </>
                    )}
                  </button>
                  {!collapsed && expandedMenus.includes(item.path) && (
                    <ul className="mt-1 ml-4 space-y-1 border-l border-slate-700 pl-4">
                      {item.children.map((child) => (
                        <li key={child.path}>
                          <NavLink
                            to={child.path}
                            className={({ isActive }) =>
                              `block px-3 py-2 text-sm rounded transition-colors ${
                                isActive
                                  ? 'text-power-blue-400 bg-power-blue-600/10'
                                  : 'text-slate-400 hover:text-white hover:bg-dark-bg-700/50'
                              }`
                            }
                          >
                            {child.label}
                          </NavLink>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ) : (
                <NavLink
                  to={item.path}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors ${
                      isActive
                        ? 'bg-power-blue-600/20 text-power-blue-400'
                        : 'text-slate-300 hover:bg-dark-bg-700 hover:text-white'
                    }`
                  }
                >
                  <span className="flex-shrink-0">{item.icon}</span>
                  {!collapsed && <span>{item.label}</span>}
                </NavLink>
              )}
            </li>
          ))}
        </ul>
      </nav>

      {!collapsed && (
        <div className="p-4 border-t border-slate-700/50">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-power-blue-600/30 rounded-full flex items-center justify-center">
              <span className="text-power-blue-400 font-medium text-sm">管</span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm text-white truncate">管理员</p>
              <p className="text-xs text-slate-400 truncate">系统管理员</p>
            </div>
          </div>
        </div>
      )}
    </aside>
  )
}
