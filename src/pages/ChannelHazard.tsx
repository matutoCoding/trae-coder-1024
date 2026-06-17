import { useState, useMemo } from 'react'
import {
  Plus,
  Search,
  Filter,
  TreePine,
  AlertTriangle,
  Eye,
  Zap,
  Mountain,
  Package,
  MoreHorizontal,
  Clock,
  Loader,
  CheckCircle,
} from 'lucide-react'
import PageHeader from '@/components/PageHeader'
import StatusTag from '@/components/StatusTag'
import StatCard from '@/components/StatCard'
import { channelHazards } from '@/data/mockData'
import type { ChannelHazard } from '@/types'

const hazardTypeIcons: Record<string, React.ReactNode> = {
  树障: <TreePine size={18} />,
  异物: <Package size={18} />,
  施工隐患: <Zap size={18} />,
  山体滑坡: <Mountain size={18} />,
  其他: <AlertTriangle size={18} />,
}

const hazardTypeColors: Record<string, string> = {
  树障: 'bg-green-600/20 text-green-400',
  异物: 'bg-purple-600/20 text-purple-400',
  施工隐患: 'bg-orange-600/20 text-orange-400',
  山体滑坡: 'bg-yellow-600/20 text-yellow-400',
  其他: 'bg-slate-600/30 text-slate-400',
}

const hazardLevelColors: Record<string, string> = {
  危急: 'bg-red-600/20 text-red-400 border-red-600/30',
  严重: 'bg-orange-600/20 text-orange-400 border-orange-600/30',
  一般: 'bg-slate-600/30 text-slate-400 border-slate-600/50',
}

const statusTypeMap: Record<string, 'warning' | 'info' | 'success'> = {
  待治理: 'warning',
  治理中: 'info',
  已消除: 'success',
}

export default function ChannelHazard() {
  const [searchKeyword, setSearchKeyword] = useState('')
  const [hazardTypeFilter, setHazardTypeFilter] = useState('')
  const [hazardLevelFilter, setHazardLevelFilter] = useState('')
  const [statusFilter, setStatusFilter] = useState('')

  const stats = useMemo(() => {
    const total = channelHazards.length
    const pending = channelHazards.filter((h) => h.status === '待治理').length
    const inProgress = channelHazards.filter((h) => h.status === '治理中').length
    const resolved = channelHazards.filter((h) => h.status === '已消除').length
    return { total, pending, inProgress, resolved }
  }, [])

  const categoryStats = useMemo(() => {
    const categories = ['树障', '异物', '施工隐患', '山体滑坡', '其他']
    return categories.map((cat) => ({
      name: cat,
      count: channelHazards.filter((h) => h.hazardType === cat).length,
    }))
  }, [])

  const filteredHazards = useMemo(() => {
    return channelHazards.filter((hazard) => {
      if (searchKeyword) {
        const keyword = searchKeyword.toLowerCase()
        const matchType = hazard.hazardType.toLowerCase().includes(keyword)
        const matchLine = hazard.lineName.toLowerCase().includes(keyword)
        const matchTower = hazard.towerNo.toLowerCase().includes(keyword)
        if (!matchType && !matchLine && !matchTower) return false
      }
      if (hazardTypeFilter && hazard.hazardType !== hazardTypeFilter) return false
      if (hazardLevelFilter && hazard.hazardLevel !== hazardLevelFilter) return false
      if (statusFilter && hazard.status !== statusFilter) return false
      return true
    })
  }, [searchKeyword, hazardTypeFilter, hazardLevelFilter, statusFilter])

  const getHazardTypeClass = (type: string) => hazardTypeColors[type] || hazardTypeColors.其他
  const getHazardLevelClass = (level: string) => hazardLevelColors[level] || hazardLevelColors.一般
  const getStatusType = (status: string) => statusTypeMap[status] || 'default'

  return (
    <div className="space-y-6">
      <PageHeader
        title="通道隐患管理"
        subtitle="管理输电线路通道隐患，保障电网安全运行"
        actions={
          <button className="flex items-center gap-2 px-4 py-2 bg-power-blue-600 hover:bg-power-blue-500 text-white rounded-lg transition-colors">
            <Plus size={18} />
            <span>新增隐患</span>
          </button>
        }
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="隐患总数"
          value={stats.total}
          unit="项"
          icon={<AlertTriangle size={24} />}
          color="blue"
        />
        <StatCard
          title="待治理"
          value={stats.pending}
          unit="项"
          icon={<Clock size={24} />}
          color="orange"
        />
        <StatCard
          title="治理中"
          value={stats.inProgress}
          unit="项"
          icon={<Loader size={24} />}
          color="purple"
        />
        <StatCard
          title="已消除"
          value={stats.resolved}
          unit="项"
          icon={<CheckCircle size={24} />}
          color="green"
        />
      </div>

      <div className="card p-5">
        <h3 className="text-white font-semibold mb-4">隐患分类统计</h3>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
          {categoryStats.map((cat) => (
            <div
              key={cat.name}
              className="flex items-center gap-3 p-3 bg-dark-bg-700/50 rounded-lg"
            >
              <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${getHazardTypeClass(cat.name)}`}>
                {hazardTypeIcons[cat.name]}
              </div>
              <div>
                <p className="text-lg font-bold text-white">{cat.count}</p>
                <p className="text-xs text-slate-400">{cat.name}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="card p-5">
        <div className="flex flex-wrap items-center gap-4 mb-4">
          <div className="flex items-center gap-2">
            <Filter size={18} className="text-slate-400" />
            <span className="text-slate-300 text-sm">筛选条件</span>
          </div>
          <div className="flex-1 flex flex-wrap items-center gap-3">
            <div className="relative">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder="搜索隐患类型、线路、杆塔..."
                value={searchKeyword}
                onChange={(e) => setSearchKeyword(e.target.value)}
                className="pl-9 pr-4 py-2 w-64 bg-dark-bg-700 border border-slate-600 rounded-lg text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:border-power-blue-500"
              />
            </div>
            <select
              value={hazardTypeFilter}
              onChange={(e) => setHazardTypeFilter(e.target.value)}
              className="px-3 py-2 bg-dark-bg-700 border border-slate-600 rounded-lg text-sm text-slate-200 focus:outline-none focus:border-power-blue-500"
            >
              <option value="">全部类型</option>
              <option value="树障">树障</option>
              <option value="异物">异物</option>
              <option value="施工隐患">施工隐患</option>
              <option value="山体滑坡">山体滑坡</option>
              <option value="其他">其他</option>
            </select>
            <select
              value={hazardLevelFilter}
              onChange={(e) => setHazardLevelFilter(e.target.value)}
              className="px-3 py-2 bg-dark-bg-700 border border-slate-600 rounded-lg text-sm text-slate-200 focus:outline-none focus:border-power-blue-500"
            >
              <option value="">全部等级</option>
              <option value="危急">危急</option>
              <option value="严重">严重</option>
              <option value="一般">一般</option>
            </select>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-3 py-2 bg-dark-bg-700 border border-slate-600 rounded-lg text-sm text-slate-200 focus:outline-none focus:border-power-blue-500"
            >
              <option value="">全部状态</option>
              <option value="待治理">待治理</option>
              <option value="治理中">治理中</option>
              <option value="已消除">已消除</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-700">
                <th className="text-left py-3 px-4 text-sm font-medium text-slate-400">隐患类型</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-slate-400">所属线路/杆塔</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-slate-400">隐患等级</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-slate-400">距离(m)</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-slate-400">发现时间</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-slate-400">状态</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-slate-400">操作</th>
              </tr>
            </thead>
            <tbody>
              {filteredHazards.map((hazard) => (
                <tr
                  key={hazard.id}
                  className="border-b border-slate-700/50 hover:bg-dark-bg-700/30 transition-colors"
                >
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-2">
                      <div className={`w-8 h-8 rounded-md flex items-center justify-center ${getHazardTypeClass(hazard.hazardType)}`}>
                        {hazardTypeIcons[hazard.hazardType]}
                      </div>
                      <span className="text-sm text-white">{hazard.hazardType}</span>
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    <p className="text-sm text-white">{hazard.lineName}</p>
                    <p className="text-xs text-slate-400">{hazard.towerNo}</p>
                  </td>
                  <td className="py-3 px-4">
                    <span className={`inline-flex items-center px-2.5 py-1 border rounded text-xs ${getHazardLevelClass(hazard.hazardLevel)}`}>
                      {hazard.hazardLevel}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-sm text-slate-300">{hazard.distance}</td>
                  <td className="py-3 px-4 text-sm text-slate-300">{hazard.discoverTime}</td>
                  <td className="py-3 px-4">
                    <StatusTag status={hazard.status} type={getStatusType(hazard.status)} size="sm" />
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-2">
                      <button className="p-1.5 text-slate-400 hover:text-power-blue-400 hover:bg-power-blue-600/10 rounded transition-colors">
                        <Eye size={16} />
                      </button>
                      <button className="p-1.5 text-slate-400 hover:text-slate-200 hover:bg-slate-600/20 rounded transition-colors">
                        <MoreHorizontal size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredHazards.length === 0 && (
          <div className="py-12 text-center">
            <p className="text-slate-500">暂无符合条件的隐患记录</p>
          </div>
        )}
      </div>
    </div>
  )
}
