import { useState } from 'react'
import { MapPin, Clock, User, CheckCircle, Play, Map, LogIn, LogOut, Calendar } from 'lucide-react'
import PageHeader from '@/components/PageHeader'
import StatusTag from '@/components/StatusTag'
import StatCard from '@/components/StatCard'
import { inspectionPlans, inspectionRecords } from '@/data/mockData'

export default function InspectionCheckin() {
  const [selectedPlanId, setSelectedPlanId] = useState<string | null>(null)
  const [checkedIn, setCheckedIn] = useState(false)
  const [checkinTime, setCheckinTime] = useState('')
  const [records, setRecords] = useState(inspectionRecords)

  const todayPlans = inspectionPlans
  const pendingCount = todayPlans.filter((p) => p.status === '未开始').length
  const inProgressCount = todayPlans.filter((p) => p.status === '进行中').length
  const completedCount = todayPlans.filter((p) => p.status === '已完成').length

  const getStatusType = (status: string) => {
    switch (status) {
      case '进行中':
        return 'info'
      case '已完成':
        return 'success'
      case '未开始':
        return 'pending'
      default:
        return 'default'
    }
  }

  const handleCheckIn = () => {
    const now = new Date()
    const timeStr = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`
    setCheckedIn(true)
    setCheckinTime(timeStr)
  }

  const handleCheckOut = () => {
    if (selectedPlanId) {
      const now = new Date()
      const timeStr = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`
      const plan = inspectionPlans.find((p) => p.id === selectedPlanId)
      if (plan) {
        const newRecord = {
          id: `R${Date.now()}`,
          planId: plan.id,
          lineId: plan.lineId,
          lineName: plan.lineName,
          inspector: plan.inspector,
          checkinTime: timeStr,
          checkinLocation: '现场塔位',
          towerNo: plan.towerRange.split('-')[0],
          weather: '晴',
          remarks: '巡检完成',
          abnormality: false,
        }
        setRecords([newRecord, ...records])
      }
    }
    setCheckedIn(false)
    setCheckinTime('')
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="巡检打卡"
        subtitle="输电线路巡检签到签退管理，记录巡检人员作业轨迹"
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <StatCard
          title="待巡检"
          value={pendingCount}
          unit="项"
          icon={<Clock size={24} />}
          color="orange"
        />
        <StatCard
          title="巡检中"
          value={inProgressCount}
          unit="项"
          icon={<Play size={24} />}
          color="blue"
        />
        <StatCard
          title="已完成"
          value={completedCount}
          unit="项"
          icon={<CheckCircle size={24} />}
          color="green"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <div className="card">
            <div className="px-5 py-4 border-b border-slate-700/50 flex items-center justify-between">
              <h2 className="text-white font-semibold flex items-center gap-2">
                <Map size={18} className="text-power-blue-400" />
                今日巡检任务
              </h2>
              <span className="text-sm text-slate-400">共 {todayPlans.length} 项任务</span>
            </div>
            <div className="p-5 space-y-4">
              {todayPlans.map((plan) => (
                <div
                  key={plan.id}
                  className={`p-4 rounded-lg border transition-all cursor-pointer ${
                    selectedPlanId === plan.id
                      ? 'border-power-blue-500/60 bg-power-blue-500/10'
                      : 'border-slate-700/50 bg-dark-bg-700/30 hover:border-slate-600/50 hover:bg-dark-bg-700/50'
                  }`}
                  onClick={() => setSelectedPlanId(plan.id)}
                >
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="text-white font-medium">{plan.planName}</h3>
                      <p className="text-sm text-slate-400 mt-1">{plan.lineName}</p>
                    </div>
                    <StatusTag status={plan.status} type={getStatusType(plan.status)} size="sm" />
                  </div>
                  <div className="grid grid-cols-2 gap-3 text-sm">
                    <div className="flex items-center gap-2 text-slate-400">
                      <MapPin size={14} className="text-slate-500" />
                      <span>杆塔范围：{plan.towerRange}</span>
                    </div>
                    <div className="flex items-center gap-2 text-slate-400">
                      <User size={14} className="text-slate-500" />
                      <span>巡检人员：{plan.inspector}</span>
                    </div>
                    <div className="flex items-center gap-2 text-slate-400">
                      <Calendar size={14} className="text-slate-500" />
                      <span>计划日期：{plan.planDate}</span>
                    </div>
                    <div className="flex items-center gap-2 text-slate-400">
                      <Clock size={14} className="text-slate-500" />
                      <span>预计时长：4小时</span>
                    </div>
                  </div>
                  {plan.status === '进行中' && (
                    <div className="mt-3">
                      <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
                        <span>巡检进度</span>
                        <span>{plan.progress}%</span>
                      </div>
                      <div className="h-1.5 bg-dark-bg-700 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-power-blue-500 rounded-full transition-all"
                          style={{ width: `${plan.progress}%` }}
                        ></div>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="card">
            <div className="px-5 py-4 border-b border-slate-700/50">
              <h2 className="text-white font-semibold flex items-center gap-2">
                <CheckCircle size={18} className="text-green-400" />
                巡检记录
              </h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-dark-bg-700/50">
                    <th className="text-left px-5 py-3 text-sm font-medium text-slate-400">线路名称</th>
                    <th className="text-left px-5 py-3 text-sm font-medium text-slate-400">塔位</th>
                    <th className="text-left px-5 py-3 text-sm font-medium text-slate-400">巡检人员</th>
                    <th className="text-left px-5 py-3 text-sm font-medium text-slate-400">打卡时间</th>
                    <th className="text-left px-5 py-3 text-sm font-medium text-slate-400">状态</th>
                  </tr>
                </thead>
                <tbody>
                  {records.slice(0, 5).map((record) => (
                    <tr
                      key={record.id}
                      className="border-t border-slate-700/30 hover:bg-dark-bg-700/30 transition-colors"
                    >
                      <td className="px-5 py-3">
                        <span className="text-slate-300 text-sm">{record.lineName}</span>
                      </td>
                      <td className="px-5 py-3">
                        <span className="text-slate-300 text-sm">{record.towerNo}</span>
                      </td>
                      <td className="px-5 py-3">
                        <span className="text-slate-300 text-sm">{record.inspector}</span>
                      </td>
                      <td className="px-5 py-3">
                        <span className="text-slate-300 text-sm">{record.checkinTime}</span>
                      </td>
                      <td className="px-5 py-3">
                        <StatusTag
                          status={record.abnormality ? '异常' : '正常'}
                          type={record.abnormality ? 'danger' : 'success'}
                          size="sm"
                        />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="card">
            <div className="px-5 py-4 border-b border-slate-700/50">
              <h2 className="text-white font-semibold">打卡操作</h2>
            </div>
            <div className="p-5">
              {!checkedIn ? (
                <div className="text-center">
                  <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-dark-bg-700/50 flex items-center justify-center">
                    <MapPin size={36} className="text-power-blue-400" />
                  </div>
                  <p className="text-slate-300 mb-2">当前位置已定位</p>
                  <p className="text-sm text-slate-500 mb-6">请选择巡检任务后进行签到</p>
                  <button
                    className="w-full btn-primary py-3 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                    onClick={handleCheckIn}
                    disabled={!selectedPlanId}
                  >
                    <LogIn size={18} />
                    签到开始巡检
                  </button>
                </div>
              ) : (
                <div className="text-center">
                  <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-green-500/20 flex items-center justify-center">
                    <CheckCircle size={36} className="text-green-400" />
                  </div>
                  <p className="text-white font-medium mb-1">已签到</p>
                  <p className="text-sm text-slate-400 mb-4">签到时间：{checkinTime}</p>
                  {selectedPlanId && (
                    <div className="bg-dark-bg-700/50 rounded-lg p-3 mb-6 text-left">
                      <p className="text-sm text-slate-400 mb-1">当前任务</p>
                      <p className="text-white text-sm">
                        {inspectionPlans.find((p) => p.id === selectedPlanId)?.planName}
                      </p>
                    </div>
                  )}
                  <button
                    className="w-full btn-secondary py-3 flex items-center justify-center gap-2"
                    onClick={handleCheckOut}
                  >
                    <LogOut size={18} />
                    签退结束巡检
                  </button>
                </div>
              )}
            </div>
          </div>

          <div className="card">
            <div className="px-5 py-4 border-b border-slate-700/50">
              <h2 className="text-white font-semibold">今日统计</h2>
            </div>
            <div className="p-5 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-slate-400 text-sm">签到次数</span>
                <span className="text-white font-semibold">{records.length} 次</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-400 text-sm">巡检时长</span>
                <span className="text-white font-semibold">6.5 小时</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-400 text-sm">巡检杆塔</span>
                <span className="text-white font-semibold">32 基</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-400 text-sm">发现缺陷</span>
                <span className="text-orange-400 font-semibold">2 处</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
