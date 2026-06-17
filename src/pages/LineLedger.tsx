import { useState, useMemo } from 'react'
import { Search, Plus, Filter, Edit, Eye, ChevronLeft, ChevronRight, Route, Zap, Activity, Wrench } from 'lucide-react'
import PageHeader from '@/components/PageHeader'
import StatusTag from '@/components/StatusTag'
import StatCard from '@/components/StatCard'
import { lines } from '@/data/mockData'

export default function LineLedger() {
  const [searchText, setSearchText] = useState('')
  const [voltageFilter, setVoltageFilter] = useState('')
  const [statusFilter, setStatusFilter] = useState('')
  const [currentPage, setCurrentPage] = useState(1)
  const pageSize = 5

  const voltageLevels = ['500kV', '220kV', '110kV', '35kV']
  const statusOptions = ['运行中', '检修中', '停运']

  const filteredLines = useMemo(() => {
    return lines.filter((line) => {
      const matchSearch =
        line.lineName.includes(searchText) ||
        line.lineCode.includes(searchText)
      const matchVoltage = !voltageFilter || line.voltageLevel === voltageFilter
      const matchStatus = !statusFilter || line.lineStatus === statusFilter
      return matchSearch && matchVoltage && matchStatus
    })
  }, [searchText, voltageFilter, statusFilter])

  const totalPages = Math.ceil(filteredLines.length / pageSize)
  const paginatedLines = filteredLines.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  )

  const stats = useMemo(() => {
    const totalLength = lines.reduce((sum, line) => sum + line.totalLength, 0)
    const runningCount = lines.filter((line) => line.lineStatus === '运行中').length
    const maintenanceCount = lines.filter((line) => line.lineStatus === '检修中').length
    return {
      total: lines.length,
      totalLength: totalLength.toFixed(1),
      running: runningCount,
      maintenance: maintenanceCount,
    }
  }, [])

  const getStatusType = (status: string) => {
    switch (status) {
      case '运行中':
        return 'success'
      case '检修中':
        return 'warning'
      case '停运':
        return 'danger'
      default:
        return 'default'
    }
  }

  const handlePrevPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1)
    }
  }

  const handleNextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1)
    }
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="线路台账"
        subtitle="管理和查询输电线路基础信息数据"
        actions={
          <button className="btn-primary flex items-center gap-2">
            <Plus size={16} />
            新增线路
          </button>
        }
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="线路总数"
          value={stats.total}
          unit="条"
          icon={<Route size={24} />}
          color="blue"
        />
        <StatCard
          title="线路总长度"
          value={stats.totalLength}
          unit="km"
          icon={<Zap size={24} />}
          color="green"
        />
        <StatCard
          title="在运线路"
          value={stats.running}
          unit="条"
          icon={<Activity size={24} />}
          color="purple"
        />
        <StatCard
          title="检修中线路"
          value={stats.maintenance}
          unit="条"
          icon={<Wrench size={24} />}
          color="orange"
        />
      </div>

      <div className="card p-5">
        <div className="flex flex-wrap items-center gap-4 mb-5">
          <div className="relative flex-1 min-w-[200px] max-w-md">
            <Search
              size={16}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              type="text"
              placeholder="搜索线路名称、编号..."
              value={searchText}
              onChange={(e) => {
                setSearchText(e.target.value)
                setCurrentPage(1)
              }}
              className="input-field pl-9"
            />
          </div>
          <div className="flex items-center gap-2">
            <Filter size={16} className="text-slate-400" />
            <select
              value={voltageFilter}
              onChange={(e) => {
                setVoltageFilter(e.target.value)
                setCurrentPage(1)
              }}
              className="input-field w-32"
            >
              <option value="">全部电压</option>
              {voltageLevels.map((level) => (
                <option key={level} value={level}>
                  {level}
                </option>
              ))}
            </select>
            <select
              value={statusFilter}
              onChange={(e) => {
                setStatusFilter(e.target.value)
                setCurrentPage(1)
              }}
              className="input-field w-32"
            >
              <option value="">全部状态</option>
              {statusOptions.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-700/50">
                <th className="text-left py-3 px-4 text-sm font-medium text-slate-400">
                  线路名称
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-slate-400">
                  线路编号
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-slate-400">
                  电压等级
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-slate-400">
                  线路长度(km)
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-slate-400">
                  杆塔数量
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-slate-400">
                  投运日期
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-slate-400">
                  运行状态
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-slate-400">
                  操作
                </th>
              </tr>
            </thead>
            <tbody>
              {paginatedLines.map((line) => (
                <tr
                  key={line.id}
                  className="border-b border-slate-700/30 hover:bg-dark-bg-700/30 transition-colors"
                >
                  <td className="py-4 px-4">
                    <span className="text-white font-medium">{line.lineName}</span>
                  </td>
                  <td className="py-4 px-4">
                    <span className="text-slate-300">{line.lineCode}</span>
                  </td>
                  <td className="py-4 px-4">
                    <span className="text-slate-300">{line.voltageLevel}</span>
                  </td>
                  <td className="py-4 px-4">
                    <span className="text-slate-300">{line.totalLength}</span>
                  </td>
                  <td className="py-4 px-4">
                    <span className="text-slate-300">{line.towerCount}</span>
                  </td>
                  <td className="py-4 px-4">
                    <span className="text-slate-300">{line.operationDate}</span>
                  </td>
                  <td className="py-4 px-4">
                    <StatusTag
                      status={line.lineStatus}
                      type={getStatusType(line.lineStatus)}
                    />
                  </td>
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-2">
                      <button className="flex items-center gap-1 text-power-blue-400 hover:text-power-blue-300 text-sm transition-colors">
                        <Eye size={14} />
                        查看
                      </button>
                      <button className="flex items-center gap-1 text-slate-400 hover:text-slate-300 text-sm transition-colors">
                        <Edit size={14} />
                        编辑
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {paginatedLines.length === 0 && (
                <tr>
                  <td
                    colSpan={8}
                    className="py-12 text-center text-slate-500"
                  >
                    暂无符合条件的数据
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="flex items-center justify-between mt-5 pt-4 border-t border-slate-700/50">
          <div className="text-sm text-slate-400">
            共 {filteredLines.length} 条记录，第 {currentPage}/{totalPages || 1} 页
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={handlePrevPage}
              disabled={currentPage === 1}
              className="btn-secondary flex items-center gap-1 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ChevronLeft size={16} />
              上一页
            </button>
            <div className="flex items-center gap-1">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                (page) => (
                  <button
                    key={page}
                    onClick={() => setCurrentPage(page)}
                    className={`w-8 h-8 rounded text-sm transition-colors ${
                      currentPage === page
                        ? 'bg-power-blue-600 text-white'
                        : 'bg-dark-bg-700 text-slate-300 hover:bg-dark-bg-600'
                    }`}
                  >
                    {page}
                  </button>
                )
              )}
            </div>
            <button
              onClick={handleNextPage}
              disabled={currentPage === totalPages || totalPages === 0}
              className="btn-secondary flex items-center gap-1 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              下一页
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
