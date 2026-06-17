import { useState, useMemo } from 'react'
import { Thermometer, Search, Filter, Eye, AlertTriangle, TrendingUp } from 'lucide-react'
import PageHeader from '@/components/PageHeader'
import StatusTag from '@/components/StatusTag'
import StatCard from '@/components/StatCard'
import { infraredRecords, lines } from '@/data/mockData'
import type { InfraredRecord } from '@/types'

export default function InfraredThermometry() {
  const [searchKeyword, setSearchKeyword] = useState('')
  const [lineFilter, setLineFilter] = useState('')
  const [abnormalFilter, setAbnormalFilter] = useState('')
  const [dateFilter, setDateFilter] = useState('')
  const [selectedRecord, setSelectedRecord] = useState<InfraredRecord | null>(null)

  const filteredRecords = useMemo(() => {
    return infraredRecords.filter((record) => {
      if (searchKeyword && !record.equipmentName.includes(searchKeyword) && !record.lineName.includes(searchKeyword)) {
        return false
      }
      if (lineFilter && record.lineId !== lineFilter) {
        return false
      }
      if (abnormalFilter) {
        const isAbnormal = abnormalFilter === 'abnormal'
        if (record.abnormal !== isAbnormal) {
          return false
        }
      }
      if (dateFilter && !record.testTime.startsWith(dateFilter)) {
        return false
      }
      return true
    })
  }, [searchKeyword, lineFilter, abnormalFilter, dateFilter])

  const stats = useMemo(() => {
    const total = infraredRecords.length
    const abnormalCount = infraredRecords.filter((r) => r.abnormal).length
    const maxTemp = Math.max(...infraredRecords.map((r) => r.maxTemperature))
    const avgDiff = infraredRecords.reduce((sum, r) => sum + r.temperatureDifference, 0) / total
    return { total, abnormalCount, maxTemp: maxTemp.toFixed(1), avgDiff: avgDiff.toFixed(1) }
  }, [])

  const handleViewDetail = (record: InfraredRecord) => {
    setSelectedRecord(record)
  }

  const closeDetail = () => {
    setSelectedRecord(null)
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="红外测温"
        subtitle="电力设备红外测温检测记录与分析"
      />

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatCard
          title="测温记录数"
          value={stats.total}
          unit="条"
          icon={<Thermometer size={24} />}
          color="blue"
        />
        <StatCard
          title="异常设备数"
          value={stats.abnormalCount}
          unit="台"
          icon={<AlertTriangle size={24} />}
          color="red"
        />
        <StatCard
          title="最高温度"
          value={stats.maxTemp}
          unit="℃"
          icon={<TrendingUp size={24} />}
          color="orange"
        />
        <StatCard
          title="平均温差"
          value={stats.avgDiff}
          unit="℃"
          icon={<Thermometer size={24} />}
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
              placeholder="搜索设备名称或线路..."
              value={searchKeyword}
              onChange={(e) => setSearchKeyword(e.target.value)}
              className="w-full pl-9 pr-4 py-2 bg-dark-bg-700 border border-slate-600 rounded-lg text-sm text-white placeholder-slate-500 focus:outline-none focus:border-power-blue-500 transition-colors"
            />
          </div>
          <select
            value={lineFilter}
            onChange={(e) => setLineFilter(e.target.value)}
            className="px-3 py-2 bg-dark-bg-700 border border-slate-600 rounded-lg text-sm text-slate-300 focus:outline-none focus:border-power-blue-500 transition-colors"
          >
            <option value="">全部线路</option>
            {lines.map((line) => (
              <option key={line.id} value={line.id}>{line.lineName}</option>
            ))}
          </select>
          <select
            value={abnormalFilter}
            onChange={(e) => setAbnormalFilter(e.target.value)}
            className="px-3 py-2 bg-dark-bg-700 border border-slate-600 rounded-lg text-sm text-slate-300 focus:outline-none focus:border-power-blue-500 transition-colors"
          >
            <option value="">全部状态</option>
            <option value="normal">正常</option>
            <option value="abnormal">异常</option>
          </select>
          <input
            type="date"
            value={dateFilter}
            onChange={(e) => setDateFilter(e.target.value)}
            className="px-3 py-2 bg-dark-bg-700 border border-slate-600 rounded-lg text-sm text-slate-300 focus:outline-none focus:border-power-blue-500 transition-colors"
          />
        </div>
      </div>

      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-700">
                <th className="px-4 py-3 text-left text-sm font-medium text-slate-400">设备名称</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-slate-400">所属线路/杆塔</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-slate-400">最高温度(℃)</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-slate-400">最低温度(℃)</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-slate-400">环境温度(℃)</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-slate-400">温差(℃)</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-slate-400">是否异常</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-slate-400">检测时间</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-slate-400">操作</th>
              </tr>
            </thead>
            <tbody>
              {filteredRecords.map((record) => (
                <tr
                  key={record.id}
                  className={`border-b border-slate-700/50 hover:bg-dark-bg-700/30 transition-colors ${record.abnormal ? 'bg-red-900/10' : ''}`}
                >
                  <td className="px-4 py-3">
                    <p className="text-sm font-medium text-white">{record.equipmentName}</p>
                  </td>
                  <td className="px-4 py-3">
                    <div>
                      <p className="text-sm text-white">{record.lineName}</p>
                      <p className="text-xs text-slate-500">{record.towerNo}</p>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <span className={`text-sm font-medium ${record.abnormal ? 'text-red-400' : 'text-green-400'}`}>
                      {record.maxTemperature.toFixed(1)}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <span className="text-sm text-slate-300">
                      {record.minTemperature.toFixed(1)}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <span className="text-sm text-slate-300">
                      {record.ambientTemp}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <span className={`text-sm font-medium ${record.temperatureDifference > 10 ? 'text-red-400' : 'text-slate-300'}`}>
                      {record.temperatureDifference.toFixed(1)}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <StatusTag
                      status={record.abnormal ? '异常' : '正常'}
                      type={record.abnormal ? 'danger' : 'success'}
                      size="sm"
                    />
                  </td>
                  <td className="px-4 py-3 text-sm text-slate-300">
                    {record.testTime}
                  </td>
                  <td className="px-4 py-3">
                    <button
                      onClick={() => handleViewDetail(record)}
                      className="p-1.5 text-slate-400 hover:text-power-blue-400 hover:bg-power-blue-600/20 rounded transition-colors"
                    >
                      <Eye size={16} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {filteredRecords.length === 0 && (
          <div className="py-16 text-center">
            <p className="text-slate-500">暂无符合条件的测温记录</p>
          </div>
        )}
      </div>

      {selectedRecord && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50" onClick={closeDetail}>
          <div className="card p-6 w-full max-w-lg mx-4" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-bold text-white">测温详情</h3>
              <button
                onClick={closeDetail}
                className="text-slate-400 hover:text-white transition-colors"
              >
                ✕
              </button>
            </div>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-slate-400 mb-1">设备名称</p>
                  <p className="text-white font-medium">{selectedRecord.equipmentName}</p>
                </div>
                <div>
                  <p className="text-sm text-slate-400 mb-1">检测状态</p>
                  <StatusTag
                    status={selectedRecord.abnormal ? '异常' : '正常'}
                    type={selectedRecord.abnormal ? 'danger' : 'success'}
                  />
                </div>
                <div>
                  <p className="text-sm text-slate-400 mb-1">所属线路</p>
                  <p className="text-white">{selectedRecord.lineName}</p>
                </div>
                <div>
                  <p className="text-sm text-slate-400 mb-1">杆塔编号</p>
                  <p className="text-white">{selectedRecord.towerNo}</p>
                </div>
                <div>
                  <p className="text-sm text-slate-400 mb-1">最高温度</p>
                  <p className={`text-xl font-bold ${selectedRecord.abnormal ? 'text-red-400' : 'text-green-400'}`}>
                    {selectedRecord.maxTemperature.toFixed(1)}℃
                  </p>
                </div>
                <div>
                  <p className="text-sm text-slate-400 mb-1">最低温度</p>
                  <p className="text-xl font-bold text-slate-300">
                    {selectedRecord.minTemperature.toFixed(1)}℃
                  </p>
                </div>
                <div>
                  <p className="text-sm text-slate-400 mb-1">环境温度</p>
                  <p className="text-white">{selectedRecord.ambientTemp}℃</p>
                </div>
                <div>
                  <p className="text-sm text-slate-400 mb-1">温差</p>
                  <p className={`text-xl font-bold ${selectedRecord.temperatureDifference > 10 ? 'text-red-400' : 'text-slate-300'}`}>
                    {selectedRecord.temperatureDifference.toFixed(1)}℃
                  </p>
                </div>
              </div>
              <div>
                <p className="text-sm text-slate-400 mb-1">检测时间</p>
                <p className="text-white">{selectedRecord.testTime}</p>
              </div>
              <div>
                <p className="text-sm text-slate-400 mb-1">记录编号</p>
                <p className="text-white">{selectedRecord.id}</p>
              </div>
            </div>
            <div className="mt-6 flex justify-end">
              <button
                onClick={closeDetail}
                className="px-4 py-2 bg-power-blue-600 hover:bg-power-blue-500 text-white rounded-lg transition-colors text-sm"
              >
                关闭
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
