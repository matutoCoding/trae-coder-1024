import { useState, useMemo } from 'react'
import { Plus, Search, Filter, Eye, Edit, FileText, Clock, User, Zap, X, Calendar } from 'lucide-react'
import PageHeader from '@/components/PageHeader'
import StatusTag from '@/components/StatusTag'
import StatCard from '@/components/StatCard'
import { hotLineWorkOrders } from '@/data/mockData'
import type { HotLineWorkOrder } from '@/types'

export default function HotLineWork() {
  const [searchKeyword, setSearchKeyword] = useState('')
  const [statusFilter, setStatusFilter] = useState('')
  const [workTypeFilter, setWorkTypeFilter] = useState('')
  const [dateFilter, setDateFilter] = useState('')
  const [selectedOrder, setSelectedOrder] = useState<HotLineWorkOrder | null>(null)
  const [showDetail, setShowDetail] = useState(false)

  const filteredOrders = useMemo(() => {
    return hotLineWorkOrders.filter((order) => {
      if (searchKeyword && !order.workOrderNo.includes(searchKeyword) && !order.lineName.includes(searchKeyword) && !order.workContent.includes(searchKeyword)) {
        return false
      }
      if (statusFilter && order.status !== statusFilter) {
        return false
      }
      if (workTypeFilter && order.workType !== workTypeFilter) {
        return false
      }
      if (dateFilter && !order.planStartTime.startsWith(dateFilter)) {
        return false
      }
      return true
    })
  }, [searchKeyword, statusFilter, workTypeFilter, dateFilter])

  const stats = useMemo(() => {
    const total = hotLineWorkOrders.length
    const pending = hotLineWorkOrders.filter((o) => o.status === '待审批').length
    const working = hotLineWorkOrders.filter((o) => o.status === '作业中').length
    const completed = hotLineWorkOrders.filter((o) => o.status === '已完成').length
    return { total, pending, working, completed }
  }, [])

  const workTypes = useMemo(() => {
    return [...new Set(hotLineWorkOrders.map((o) => o.workType))]
  }, [])

  const getStatusType = (status: HotLineWorkOrder['status']) => {
    switch (status) {
      case '待审批':
        return 'pending'
      case '已批准':
        return 'info'
      case '作业中':
        return 'warning'
      case '已完成':
        return 'success'
      case '已驳回':
        return 'danger'
      default:
        return 'default'
    }
  }

  const handleViewDetail = (order: HotLineWorkOrder) => {
    setSelectedOrder(order)
    setShowDetail(true)
  }

  const closeDetail = () => {
    setShowDetail(false)
    setSelectedOrder(null)
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="带电作业管理"
        subtitle="管理输电线路带电作业工作票，确保作业安全有序进行"
        actions={
          <button className="flex items-center gap-2 px-4 py-2 bg-power-blue-600 hover:bg-power-blue-500 text-white rounded-lg transition-colors">
            <Plus size={18} />
            新建工作票
          </button>
        }
      />

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatCard
          title="本月作业次数"
          value={stats.total}
          unit="次"
          icon={<Zap size={24} />}
          color="blue"
        />
        <StatCard
          title="待审批"
          value={stats.pending}
          unit="张"
          icon={<Clock size={24} />}
          color="orange"
        />
        <StatCard
          title="作业中"
          value={stats.working}
          unit="张"
          icon={<FileText size={24} />}
          color="purple"
        />
        <StatCard
          title="已完成"
          value={stats.completed}
          unit="张"
          icon={<Eye size={24} />}
          color="green"
        />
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
              placeholder="搜索工作票编号、线路或工作内容..."
              value={searchKeyword}
              onChange={(e) => setSearchKeyword(e.target.value)}
              className="w-full pl-9 pr-4 py-2 bg-dark-bg-700 border border-slate-600 rounded-lg text-sm text-white placeholder-slate-500 focus:outline-none focus:border-power-blue-500 transition-colors"
            />
          </div>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3 py-2 bg-dark-bg-700 border border-slate-600 rounded-lg text-sm text-slate-300 focus:outline-none focus:border-power-blue-500 transition-colors"
          >
            <option value="">全部状态</option>
            <option value="待审批">待审批</option>
            <option value="已批准">已批准</option>
            <option value="作业中">作业中</option>
            <option value="已完成">已完成</option>
            <option value="已驳回">已驳回</option>
          </select>
          <select
            value={workTypeFilter}
            onChange={(e) => setWorkTypeFilter(e.target.value)}
            className="px-3 py-2 bg-dark-bg-700 border border-slate-600 rounded-lg text-sm text-slate-300 focus:outline-none focus:border-power-blue-500 transition-colors"
          >
            <option value="">全部作业类型</option>
            {workTypes.map((type) => (
              <option key={type} value={type}>{type}</option>
            ))}
          </select>
          <div className="relative">
            <Calendar size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
            <input
              type="date"
              value={dateFilter}
              onChange={(e) => setDateFilter(e.target.value)}
              className="pl-9 pr-4 py-2 bg-dark-bg-700 border border-slate-600 rounded-lg text-sm text-slate-300 focus:outline-none focus:border-power-blue-500 transition-colors"
            />
          </div>
        </div>
      </div>

      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-700">
                <th className="px-4 py-3 text-left text-sm font-medium text-slate-400">工作票编号</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-slate-400">线路/杆塔</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-slate-400">工作内容</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-slate-400">作业类型</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-slate-400">申请人</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-slate-400">计划时间</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-slate-400">状态</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-slate-400">操作</th>
              </tr>
            </thead>
            <tbody>
              {filteredOrders.map((order) => (
                <tr
                  key={order.id}
                  className="border-b border-slate-700/50 hover:bg-dark-bg-700/30 transition-colors"
                >
                  <td className="px-4 py-3">
                    <div>
                      <p className="text-sm font-medium text-white">{order.workOrderNo}</p>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <div>
                      <p className="text-sm text-white">{order.lineName}</p>
                      <p className="text-xs text-slate-500">{order.towerNo}</p>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <p className="text-sm text-slate-300 max-w-xs truncate">{order.workContent}</p>
                  </td>
                  <td className="px-4 py-3">
                    <span className="inline-flex items-center px-2 py-1 bg-slate-600/30 text-slate-300 border border-slate-600/50 rounded text-xs">
                      {order.workType}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 rounded-full bg-power-blue-600/30 flex items-center justify-center">
                        <User size={12} className="text-power-blue-400" />
                      </div>
                      <span className="text-sm text-slate-300">{order.applicant}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <div>
                      <p className="text-sm text-slate-300">{order.planStartTime}</p>
                      <p className="text-xs text-slate-500">至 {order.planEndTime?.split(' ')[1]}</p>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <StatusTag status={order.status} type={getStatusType(order.status)} size="sm" />
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleViewDetail(order)}
                        className="p-1.5 text-slate-400 hover:text-power-blue-400 hover:bg-power-blue-600/20 rounded transition-colors"
                        title="查看详情"
                      >
                        <Eye size={16} />
                      </button>
                      <button
                        className="p-1.5 text-slate-400 hover:text-power-blue-400 hover:bg-power-blue-600/20 rounded transition-colors"
                        title="编辑"
                      >
                        <Edit size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {filteredOrders.length === 0 && (
          <div className="py-16 text-center">
            <p className="text-slate-500">暂无符合条件的工作票记录</p>
          </div>
        )}
      </div>

      {showDetail && selectedOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div className="absolute inset-0 bg-black/60" onClick={closeDetail}></div>
          <div className="relative w-full max-w-2xl mx-4 bg-dark-bg-600 border border-slate-700 rounded-xl shadow-2xl max-h-[80vh] overflow-hidden">
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-700">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-power-blue-600/20 flex items-center justify-center">
                  <FileText size={20} className="text-power-blue-400" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white">工作票详情</h3>
                  <p className="text-sm text-slate-400">{selectedOrder.workOrderNo}</p>
                </div>
              </div>
              <button
                onClick={closeDetail}
                className="p-2 text-slate-400 hover:text-white hover:bg-slate-700 rounded-lg transition-colors"
              >
                <X size={20} />
              </button>
            </div>
            <div className="px-6 py-4 overflow-y-auto max-h-[calc(80vh-64px)]">
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="space-y-1">
                  <p className="text-xs text-slate-500">所属线路</p>
                  <p className="text-sm text-white">{selectedOrder.lineName}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-xs text-slate-500">杆塔编号</p>
                  <p className="text-sm text-white">{selectedOrder.towerNo}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-xs text-slate-500">作业类型</p>
                  <p className="text-sm text-white">{selectedOrder.workType}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-xs text-slate-500">当前状态</p>
                  <StatusTag status={selectedOrder.status} type={getStatusType(selectedOrder.status)} size="sm" />
                </div>
                <div className="space-y-1">
                  <p className="text-xs text-slate-500">申请人</p>
                  <p className="text-sm text-white">{selectedOrder.applicant}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-xs text-slate-500">审批人</p>
                  <p className="text-sm text-white">{selectedOrder.approver || '待审批'}</p>
                </div>
              </div>

              <div className="mb-6">
                <p className="text-xs text-slate-500 mb-2">工作内容</p>
                <div className="p-3 bg-dark-bg-700/50 rounded-lg">
                  <p className="text-sm text-slate-300 leading-relaxed">{selectedOrder.workContent}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="space-y-1">
                  <p className="text-xs text-slate-500">计划开始时间</p>
                  <p className="text-sm text-white">{selectedOrder.planStartTime}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-xs text-slate-500">计划结束时间</p>
                  <p className="text-sm text-white">{selectedOrder.planEndTime}</p>
                </div>
                {selectedOrder.actualStartTime && (
                  <div className="space-y-1">
                    <p className="text-xs text-slate-500">实际开始时间</p>
                    <p className="text-sm text-green-400">{selectedOrder.actualStartTime}</p>
                  </div>
                )}
                {selectedOrder.actualEndTime && (
                  <div className="space-y-1">
                    <p className="text-xs text-slate-500">实际结束时间</p>
                    <p className="text-sm text-green-400">{selectedOrder.actualEndTime}</p>
                  </div>
                )}
              </div>

              <div className="mb-6">
                <p className="text-xs text-slate-500 mb-2">安全措施</p>
                <ul className="space-y-2">
                  {selectedOrder.safetyMeasures.map((measure, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-power-blue-400 mt-2 flex-shrink-0"></span>
                      <span className="text-sm text-slate-300">{measure}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <p className="text-xs text-slate-500 mb-2">工作班成员</p>
                <div className="flex flex-wrap gap-2">
                  {selectedOrder.workCrew.map((member, index) => (
                    <span
                      key={index}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-slate-600/30 text-slate-300 border border-slate-600/50 rounded-full text-xs"
                    >
                      <User size={12} />
                      {member}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
