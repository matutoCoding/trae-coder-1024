import { useState } from 'react'
import { Plus, Filter, Calendar, Eye, Edit, Trash2, ClipboardList, Play, CheckCircle, Clock } from 'lucide-react'
import PageHeader from '@/components/PageHeader'
import StatusTag from '@/components/StatusTag'
import StatCard from '@/components/StatCard'
import { inspectionPlans } from '@/data/mockData'

export default function InspectionPlan() {
  const [activeTab, setActiveTab] = useState<'list' | 'calendar'>('list')
  const [filterStatus, setFilterStatus] = useState<string>('全部')

  const totalCount = inspectionPlans.length
  const inProgressCount = inspectionPlans.filter((p) => p.status === '进行中').length
  const completedCount = inspectionPlans.filter((p) => p.status === '已完成').length
  const notStartedCount = inspectionPlans.filter((p) => p.status === '未开始').length

  const filteredPlans =
    filterStatus === '全部'
      ? inspectionPlans
      : inspectionPlans.filter((p) => p.status === filterStatus)

  const getStatusType = (status: string) => {
    switch (status) {
      case '进行中':
        return 'info'
      case '已完成':
        return 'success'
      case '未开始':
        return 'default'
      default:
        return 'default'
    }
  }

  const getProgressColor = (status: string) => {
    switch (status) {
      case '进行中':
        return 'bg-power-blue-500'
      case '已完成':
        return 'bg-green-500'
      default:
        return 'bg-slate-500'
    }
  }

  const calendarDays = Array.from({ length: 30 }, (_, i) => i + 1)

  return (
    <div className="space-y-6">
      <PageHeader
        title="巡检计划管理"
        subtitle="制定和管理输电线路巡检计划，确保设备安全稳定运行"
        actions={
          <button className="btn-primary flex items-center gap-2">
            <Plus size={18} />
            新增计划
          </button>
        }
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="总计划数"
          value={totalCount}
          unit="个"
          icon={<ClipboardList size={24} />}
          color="blue"
        />
        <StatCard
          title="进行中"
          value={inProgressCount}
          unit="个"
          icon={<Play size={24} />}
          color="orange"
        />
        <StatCard
          title="已完成"
          value={completedCount}
          unit="个"
          icon={<CheckCircle size={24} />}
          color="green"
        />
        <StatCard
          title="未开始"
          value={notStartedCount}
          unit="个"
          icon={<Clock size={24} />}
          color="purple"
        />
      </div>

      <div className="card">
        <div className="flex items-center justify-between border-b border-slate-700/50 px-5 py-4">
          <div className="flex items-center gap-1">
            <button
              className={`px-4 py-2 text-sm font-medium rounded-t-lg transition-colors ${
                activeTab === 'list'
                  ? 'bg-dark-bg-700 text-power-blue-400'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
              onClick={() => setActiveTab('list')}
            >
              计划列表
            </button>
            <button
              className={`px-4 py-2 text-sm font-medium rounded-t-lg transition-colors ${
                activeTab === 'calendar'
                  ? 'bg-dark-bg-700 text-power-blue-400'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
              onClick={() => setActiveTab('calendar')}
            >
              日历视图
            </button>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2">
              <Filter size={16} className="text-slate-400" />
              <select
                className="bg-dark-bg-700 border border-slate-600 rounded px-3 py-1.5 text-sm text-slate-300 focus:outline-none focus:border-power-blue-500"
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
              >
                <option value="全部">全部状态</option>
                <option value="未开始">未开始</option>
                <option value="进行中">进行中</option>
                <option value="已完成">已完成</option>
              </select>
            </div>
            <button className="btn-secondary flex items-center gap-2">
              <Calendar size={16} />
              选择日期
            </button>
          </div>
        </div>

        {activeTab === 'list' && (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-dark-bg-700/50">
                  <th className="text-left px-5 py-3 text-sm font-medium text-slate-400">计划名称</th>
                  <th className="text-left px-5 py-3 text-sm font-medium text-slate-400">所属线路</th>
                  <th className="text-left px-5 py-3 text-sm font-medium text-slate-400">巡检类型</th>
                  <th className="text-left px-5 py-3 text-sm font-medium text-slate-400">计划日期</th>
                  <th className="text-left px-5 py-3 text-sm font-medium text-slate-400">巡检人员</th>
                  <th className="text-left px-5 py-3 text-sm font-medium text-slate-400">状态</th>
                  <th className="text-left px-5 py-3 text-sm font-medium text-slate-400 w-40">进度</th>
                  <th className="text-left px-5 py-3 text-sm font-medium text-slate-400">操作</th>
                </tr>
              </thead>
              <tbody>
                {filteredPlans.map((plan) => (
                  <tr
                    key={plan.id}
                    className="border-t border-slate-700/30 hover:bg-dark-bg-700/30 transition-colors"
                  >
                    <td className="px-5 py-4">
                      <p className="text-white font-medium">{plan.planName}</p>
                      <p className="text-xs text-slate-500 mt-0.5">{plan.towerRange}</p>
                    </td>
                    <td className="px-5 py-4">
                      <span className="text-slate-300 text-sm">{plan.lineName}</span>
                    </td>
                    <td className="px-5 py-4">
                      <span className="text-slate-300 text-sm">{plan.inspectionType}</span>
                    </td>
                    <td className="px-5 py-4">
                      <span className="text-slate-300 text-sm">{plan.planDate}</span>
                    </td>
                    <td className="px-5 py-4">
                      <span className="text-slate-300 text-sm">{plan.inspector}</span>
                    </td>
                    <td className="px-5 py-4">
                      <StatusTag status={plan.status} type={getStatusType(plan.status)} size="sm" />
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2">
                        <div className="flex-1 h-2 bg-dark-bg-700 rounded-full overflow-hidden">
                          <div
                            className={`h-full rounded-full transition-all ${getProgressColor(plan.status)}`}
                            style={{ width: `${plan.progress}%` }}
                          ></div>
                        </div>
                        <span className="text-xs text-slate-400 w-10 text-right">{plan.progress}%</span>
                      </div>
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-1">
                        <button className="p-1.5 rounded hover:bg-dark-bg-700 text-slate-400 hover:text-power-blue-400 transition-colors">
                          <Eye size={16} />
                        </button>
                        <button className="p-1.5 rounded hover:bg-dark-bg-700 text-slate-400 hover:text-green-400 transition-colors">
                          <Edit size={16} />
                        </button>
                        <button className="p-1.5 rounded hover:bg-dark-bg-700 text-slate-400 hover:text-red-400 transition-colors">
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {activeTab === 'calendar' && (
          <div className="p-5">
            <div className="grid grid-cols-7 gap-2 mb-3">
              {['日', '一', '二', '三', '四', '五', '六'].map((day) => (
                <div key={day} className="text-center text-sm text-slate-400 py-2">
                  {day}
                </div>
              ))}
            </div>
            <div className="grid grid-cols-7 gap-2">
              {calendarDays.map((day) => {
                const plan = inspectionPlans.find((p) => {
                  const planDay = parseInt(p.planDate.split('-')[2])
                  return planDay === day
                })
                return (
                  <div
                    key={day}
                    className={`min-h-24 p-2 rounded-lg border transition-colors ${
                      plan
                        ? 'border-power-blue-500/50 bg-power-blue-500/10 hover:bg-power-blue-500/20'
                        : 'border-slate-700/50 bg-dark-bg-700/30 hover:bg-dark-bg-700/50'
                    }`}
                  >
                    <span className={`text-sm ${plan ? 'text-power-blue-400 font-medium' : 'text-slate-500'}`}>
                      {day}
                    </span>
                    {plan && (
                      <div className="mt-1">
                        <p className="text-xs text-white truncate">{plan.planName}</p>
                        <p className="text-xs text-slate-400 mt-0.5">{plan.inspectionType}</p>
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
