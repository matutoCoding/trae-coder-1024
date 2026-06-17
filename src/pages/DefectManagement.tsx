import { useState, useMemo } from 'react'
import { Plus, Search, Filter, ChevronDown, ChevronRight, Eye, Edit, AlertTriangle, AlertCircle, Info } from 'lucide-react'
import PageHeader from '@/components/PageHeader'
import StatusTag from '@/components/StatusTag'
import StatCard from '@/components/StatCard'
import { defects } from '@/data/mockData'
import type { Defect } from '@/types'

export default function DefectManagement() {
  const [searchKeyword, setSearchKeyword] = useState('')
  const [levelFilter, setLevelFilter] = useState('')
  const [statusFilter, setStatusFilter] = useState('')
  const [categoryFilter, setCategoryFilter] = useState('')
  const [expandedRows, setExpandedRows] = useState<string[]>([])

  const filteredDefects = useMemo(() => {
    return defects.filter((defect) => {
      if (searchKeyword && !defect.defectType.includes(searchKeyword) && !defect.lineName.includes(searchKeyword)) {
        return false
      }
      if (levelFilter && defect.defectLevel !== levelFilter) {
        return false
      }
      if (statusFilter && defect.status !== statusFilter) {
        return false
      }
      if (categoryFilter && defect.defectCategory !== categoryFilter) {
        return false
      }
      return true
    })
  }, [searchKeyword, levelFilter, statusFilter, categoryFilter])

  const stats = useMemo(() => {
    const total = defects.length
    const pending = defects.filter((d) => d.status === '待处理').length
    const processing = defects.filter((d) => d.status === '处理中').length
    const resolved = defects.filter((d) => d.status === '已消缺' || d.status === '已验收').length
    const critical = defects.filter((d) => d.defectLevel === '危急').length
    const serious = defects.filter((d) => d.defectLevel === '严重').length
    const general = defects.filter((d) => d.defectLevel === '一般').length
    return { total, pending, processing, resolved, critical, serious, general }
  }, [])

  const categories = useMemo(() => {
    return [...new Set(defects.map((d) => d.defectCategory))]
  }, [])

  const toggleRow = (id: string) => {
    setExpandedRows((prev) =>
      prev.includes(id) ? prev.filter((rowId) => rowId !== id) : [...prev, id]
    )
  }

  const getLevelTag = (level: Defect['defectLevel']) => {
    const levelConfig = {
      危急: { bg: 'bg-red-600/20', text: 'text-red-400', border: 'border-red-600/30', icon: AlertTriangle },
      严重: { bg: 'bg-orange-600/20', text: 'text-orange-400', border: 'border-orange-600/30', icon: AlertCircle },
      一般: { bg: 'bg-slate-600/30', text: 'text-slate-400', border: 'border-slate-600/50', icon: Info },
    }
    const config = levelConfig[level]
    const Icon = config.icon
    return (
      <span className={`inline-flex items-center gap-1 px-2 py-1 border rounded text-xs ${config.bg} ${config.text} ${config.border}`}>
        <Icon size={12} />
        {level}
      </span>
    )
  }

  const getStatusType = (status: Defect['status']) => {
    switch (status) {
      case '待处理':
        return 'warning'
      case '处理中':
        return 'info'
      case '已消缺':
      case '已验收':
        return 'success'
      default:
        return 'default'
    }
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="缺陷管理"
        subtitle="管理输电线路缺陷信息，跟踪缺陷处理进度"
        actions={
          <button className="flex items-center gap-2 px-4 py-2 bg-power-blue-600 hover:bg-power-blue-500 text-white rounded-lg transition-colors">
            <Plus size={18} />
            新增缺陷
          </button>
        }
      />

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatCard
          title="总缺陷数"
          value={stats.total}
          unit="项"
          icon={<AlertCircle size={24} />}
          color="blue"
        />
        <StatCard
          title="待处理"
          value={stats.pending}
          unit="项"
          icon={<AlertTriangle size={24} />}
          color="orange"
        />
        <StatCard
          title="处理中"
          value={stats.processing}
          unit="项"
          icon={<Info size={24} />}
          color="purple"
        />
        <StatCard
          title="已消缺"
          value={stats.resolved}
          unit="项"
          icon={<Eye size={24} />}
          color="green"
        />
      </div>

      <div className="grid grid-cols-3 gap-4">
        <div className="card p-4 flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-red-600/20 flex items-center justify-center text-red-400">
            <AlertTriangle size={24} />
          </div>
          <div>
            <p className="text-2xl font-bold text-white">{stats.critical}</p>
            <p className="text-sm text-slate-400">危急缺陷</p>
          </div>
        </div>
        <div className="card p-4 flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-orange-600/20 flex items-center justify-center text-orange-400">
            <AlertCircle size={24} />
          </div>
          <div>
            <p className="text-2xl font-bold text-white">{stats.serious}</p>
            <p className="text-sm text-slate-400">严重缺陷</p>
          </div>
        </div>
        <div className="card p-4 flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-slate-600/30 flex items-center justify-center text-slate-400">
            <Info size={24} />
          </div>
          <div>
            <p className="text-2xl font-bold text-white">{stats.general}</p>
            <p className="text-sm text-slate-400">一般缺陷</p>
          </div>
        </div>
      </div>

      <div className="card p-4">
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-2">
            <Filter size={18} className="text-slate-400" />
            <span className="text-sm text-slate-400">筛选条件：</span>
          </div>
          <div className="relative flex-1 min-w-[200px] max-w-[300px]">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
            <input
              type="text"
              placeholder="搜索缺陷类型或线路名称..."
              value={searchKeyword}
              onChange={(e) => setSearchKeyword(e.target.value)}
              className="w-full pl-9 pr-4 py-2 bg-dark-bg-700 border border-slate-600 rounded-lg text-sm text-white placeholder-slate-500 focus:outline-none focus:border-power-blue-500 transition-colors"
            />
          </div>
          <select
            value={levelFilter}
            onChange={(e) => setLevelFilter(e.target.value)}
            className="px-3 py-2 bg-dark-bg-700 border border-slate-600 rounded-lg text-sm text-slate-300 focus:outline-none focus:border-power-blue-500 transition-colors"
          >
            <option value="">全部等级</option>
            <option value="危急">危急</option>
            <option value="严重">严重</option>
            <option value="一般">一般</option>
          </select>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3 py-2 bg-dark-bg-700 border border-slate-600 rounded-lg text-sm text-slate-300 focus:outline-none focus:border-power-blue-500 transition-colors"
          >
            <option value="">全部状态</option>
            <option value="待处理">待处理</option>
            <option value="处理中">处理中</option>
            <option value="已消缺">已消缺</option>
            <option value="已验收">已验收</option>
          </select>
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="px-3 py-2 bg-dark-bg-700 border border-slate-600 rounded-lg text-sm text-slate-300 focus:outline-none focus:border-power-blue-500 transition-colors"
          >
            <option value="">全部分类</option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-700">
                <th className="w-10 px-4 py-3"></th>
                <th className="px-4 py-3 text-left text-sm font-medium text-slate-400">缺陷编号/类型</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-slate-400">所属线路/杆塔</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-slate-400">缺陷等级</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-slate-400">缺陷分类</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-slate-400">发现时间</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-slate-400">发现人</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-slate-400">状态</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-slate-400">操作</th>
              </tr>
            </thead>
            <tbody>
              {filteredDefects.map((defect) => (
                <>
                  <tr
                    key={defect.id}
                    className="border-b border-slate-700/50 hover:bg-dark-bg-700/30 transition-colors"
                  >
                    <td className="px-4 py-3">
                      <button
                        onClick={() => toggleRow(defect.id)}
                        className="text-slate-400 hover:text-white transition-colors"
                      >
                        {expandedRows.includes(defect.id) ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
                      </button>
                    </td>
                    <td className="px-4 py-3">
                      <div>
                        <p className="text-sm font-medium text-white">{defect.defectType}</p>
                        <p className="text-xs text-slate-500">{defect.id}</p>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <div>
                        <p className="text-sm text-white">{defect.lineName}</p>
                        <p className="text-xs text-slate-500">{defect.towerNo}</p>
                      </div>
                    </td>
                    <td className="px-4 py-3">{getLevelTag(defect.defectLevel)}</td>
                    <td className="px-4 py-3 text-sm text-slate-300">{defect.defectCategory}</td>
                    <td className="px-4 py-3 text-sm text-slate-300">{defect.discoverTime}</td>
                    <td className="px-4 py-3 text-sm text-slate-300">{defect.discoverer}</td>
                    <td className="px-4 py-3">
                      <StatusTag status={defect.status} type={getStatusType(defect.status)} size="sm" />
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <button className="p-1.5 text-slate-400 hover:text-power-blue-400 hover:bg-power-blue-600/20 rounded transition-colors">
                          <Eye size={16} />
                        </button>
                        <button className="p-1.5 text-slate-400 hover:text-power-blue-400 hover:bg-power-blue-600/20 rounded transition-colors">
                          <Edit size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                  {expandedRows.includes(defect.id) && (
                    <tr className="border-b border-slate-700/50 bg-dark-bg-700/30">
                      <td colSpan={9} className="px-4 py-4">
                        <div className="pl-8">
                          <h4 className="text-sm font-medium text-white mb-2">缺陷描述</h4>
                          <p className="text-sm text-slate-400 leading-relaxed">{defect.description}</p>
                        </div>
                      </td>
                    </tr>
                  )}
                </>
              ))}
            </tbody>
          </table>
        </div>
        {filteredDefects.length === 0 && (
          <div className="py-16 text-center">
            <p className="text-slate-500">暂无符合条件的缺陷记录</p>
          </div>
        )}
      </div>
    </div>
  )
}
