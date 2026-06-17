import { useState } from 'react'
import { Plane, Plus, Filter, Search, Clock, Camera, Eye, Play, Zap, MapPin } from 'lucide-react'
import PageHeader from '@/components/PageHeader'
import StatusTag from '@/components/StatusTag'
import StatCard from '@/components/StatCard'
import { droneMissions, lines } from '@/data/mockData'

export default function DroneInspection() {
  const [filterStatus, setFilterStatus] = useState<string>('全部')
  const [filterLine, setFilterLine] = useState<string>('全部线路')
  const [searchText, setSearchText] = useState<string>('')

  const totalMissions = droneMissions.length
  const totalFlightTime = droneMissions.reduce((sum, m) => sum + m.flightTime, 0)
  const totalPhotos = droneMissions.reduce((sum, m) => sum + m.photoCount, 0)
  const abnormalCount = 3

  const filteredMissions = droneMissions.filter((mission) => {
    const statusMatch = filterStatus === '全部' || mission.status === filterStatus
    const lineMatch = filterLine === '全部线路' || mission.lineName === filterLine
    const searchMatch =
      searchText === '' ||
      mission.missionName.includes(searchText) ||
      mission.pilot.includes(searchText)
    return statusMatch && lineMatch && searchMatch
  })

  const getStatusType = (status: string) => {
    switch (status) {
      case '执行中':
        return 'info'
      case '已完成':
        return 'success'
      case '待执行':
        return 'default'
      default:
        return 'default'
    }
  }

  const getProgress = (mission: (typeof droneMissions)[0]) => {
    if (mission.status === '已完成') return 100
    if (mission.status === '执行中') return 45
    return 0
  }

  const getProgressColor = (status: string) => {
    switch (status) {
      case '执行中':
        return 'bg-power-blue-500'
      case '已完成':
        return 'bg-green-500'
      default:
        return 'bg-slate-600'
    }
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="无人机航巡管理"
        subtitle="智能无人机巡检任务管理，高效完成输电线路航巡作业"
        actions={
          <button className="btn-primary flex items-center gap-2">
            <Plus size={18} />
            新建任务
          </button>
        }
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="本月任务数"
          value={totalMissions}
          unit="个"
          icon={<Plane size={24} />}
          color="blue"
          trend={{ value: 12, isUp: true }}
        />
        <StatCard
          title="总飞行时长"
          value={totalFlightTime}
          unit="分钟"
          icon={<Clock size={24} />}
          color="green"
          trend={{ value: 8, isUp: true }}
        />
        <StatCard
          title="拍摄照片数"
          value={totalPhotos}
          unit="张"
          icon={<Camera size={24} />}
          color="orange"
          trend={{ value: 15, isUp: true }}
        />
        <StatCard
          title="异常发现数"
          value={abnormalCount}
          unit="处"
          icon={<Zap size={24} />}
          color="red"
          trend={{ value: 5, isUp: false }}
        />
      </div>

      <div className="card">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-700/50 px-5 py-4">
          <div className="flex items-center gap-2">
            <h2 className="text-white font-medium">任务列表</h2>
            <span className="text-xs text-slate-500 bg-dark-bg-700 px-2 py-0.5 rounded">
              共 {filteredMissions.length} 条
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <div className="relative">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder="搜索任务名称/飞手..."
                className="bg-dark-bg-700 border border-slate-600 rounded-lg pl-9 pr-3 py-2 text-sm text-slate-300 w-52 focus:outline-none focus:border-power-blue-500 placeholder:text-slate-500"
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
              />
            </div>
            <div className="flex items-center gap-2">
              <Filter size={16} className="text-slate-400" />
              <select
                className="bg-dark-bg-700 border border-slate-600 rounded-lg px-3 py-2 text-sm text-slate-300 focus:outline-none focus:border-power-blue-500"
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
              >
                <option value="全部">全部状态</option>
                <option value="待执行">待执行</option>
                <option value="执行中">执行中</option>
                <option value="已完成">已完成</option>
              </select>
            </div>
            <select
              className="bg-dark-bg-700 border border-slate-600 rounded-lg px-3 py-2 text-sm text-slate-300 focus:outline-none focus:border-power-blue-500"
              value={filterLine}
              onChange={(e) => setFilterLine(e.target.value)}
            >
              <option value="全部线路">全部线路</option>
              {lines.map((line) => (
                <option key={line.id} value={line.lineName}>
                  {line.lineName}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="p-5">
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {filteredMissions.map((mission) => {
              const progress = getProgress(mission)
              return (
                <div
                  key={mission.id}
                  className="bg-dark-bg-700/50 border border-slate-700/50 rounded-xl p-5 hover:border-power-blue-500/30 hover:shadow-lg transition-all"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <h3 className="text-white font-medium mb-1">{mission.missionName}</h3>
                      <div className="flex items-center gap-1 text-xs text-slate-400">
                        <MapPin size={12} />
                        <span>{mission.lineName}</span>
                      </div>
                    </div>
                    <StatusTag status={mission.status} type={getStatusType(mission.status)} size="sm" />
                  </div>

                  <div className="space-y-3 mb-4">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-slate-400">任务日期</span>
                      <span className="text-slate-300">{mission.missionDate}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-slate-400">无人机型号</span>
                      <span className="text-slate-300">{mission.droneType}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-slate-400">飞手</span>
                      <span className="text-slate-300">{mission.pilot}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-slate-400">航点数量</span>
                      <span className="text-slate-300">{mission.waypoints} 个</span>
                    </div>
                  </div>

                  {mission.status !== '待执行' && (
                    <div className="mb-4">
                      <div className="flex items-center justify-between text-xs text-slate-400 mb-1.5">
                        <span>航线进度</span>
                        <span>{progress}%</span>
                      </div>
                      <div className="h-2 bg-dark-bg-800 rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-all ${getProgressColor(mission.status)}`}
                          style={{ width: `${progress}%` }}
                        ></div>
                      </div>
                    </div>
                  )}

                  <div className="flex items-center justify-between pt-4 border-t border-slate-700/50">
                    <div className="flex items-center gap-4 text-sm">
                      <div className="flex items-center gap-1 text-slate-400">
                        <Clock size={14} />
                        <span>{mission.flightTime}分钟</span>
                      </div>
                      <div className="flex items-center gap-1 text-slate-400">
                        <Camera size={14} />
                        <span>{mission.photoCount}张</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-1">
                      {mission.status === '待执行' && (
                        <button className="p-1.5 rounded-lg bg-power-blue-600/20 text-power-blue-400 hover:bg-power-blue-600/30 transition-colors">
                          <Play size={14} />
                        </button>
                      )}
                      <button className="p-1.5 rounded-lg hover:bg-dark-bg-600 text-slate-400 hover:text-white transition-colors">
                        <Eye size={14} />
                      </button>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}
