import { useState, useRef, useEffect, useMemo } from 'react'
import * as echarts from 'echarts'
import { Snowflake, Wind, AlertTriangle, Thermometer, Droplets, Activity, Zap } from 'lucide-react'
import PageHeader from '@/components/PageHeader'
import StatusTag from '@/components/StatusTag'
import StatCard from '@/components/StatCard'
import { icingRecords, danceRecords, icingHistoryData, danceHistoryData } from '@/data/mockData'

const warningTypeMap: Record<string, 'success' | 'pending' | 'warning' | 'danger'> = {
  正常: 'success',
  黄色预警: 'pending',
  橙色预警: 'warning',
  红色预警: 'danger',
}

export default function IcingDance() {
  const [activeTab, setActiveTab] = useState<'icing' | 'dance'>('icing')
  const icingChartRef = useRef<HTMLDivElement>(null)
  const danceChartRef = useRef<HTMLDivElement>(null)

  const icingStats = useMemo(() => {
    const total = icingRecords.length
    const warnings = icingRecords.filter((r) => r.warningLevel !== '正常').length
    const maxThickness = Math.max(...icingRecords.map((r) => r.iceThickness))
    const avgTemp = icingRecords.reduce((sum, r) => sum + r.temperature, 0) / total
    return { total, warnings, maxThickness, avgTemp: avgTemp.toFixed(1) }
  }, [])

  const danceStats = useMemo(() => {
    const total = danceRecords.length
    const warnings = danceRecords.filter((r) => r.warningLevel !== '正常').length
    const maxAmplitude = Math.max(...danceRecords.map((r) => r.amplitude))
    const avgFreq = danceRecords.reduce((sum, r) => sum + r.frequency, 0) / total
    return { total, warnings, maxAmplitude, avgFreq: avgFreq.toFixed(2) }
  }, [])

  useEffect(() => {
    if (activeTab === 'icing' && icingChartRef.current) {
      const chart = echarts.init(icingChartRef.current)
      const option = {
        backgroundColor: 'transparent',
        tooltip: {
          trigger: 'axis',
          backgroundColor: '#1E293B',
          borderColor: '#334155',
          textStyle: { color: '#E2E8F0' },
          formatter: '{b}<br/>覆冰厚度: {c} mm',
        },
        grid: {
          left: '3%',
          right: '4%',
          bottom: '3%',
          top: '10%',
          containLabel: true,
        },
        xAxis: {
          type: 'category',
          data: icingHistoryData.map((item) => item.date),
          axisLine: { lineStyle: { color: '#334155' } },
          axisLabel: { color: '#94A3B8' },
        },
        yAxis: {
          type: 'value',
          name: '厚度(mm)',
          nameTextStyle: { color: '#94A3B8' },
          axisLine: { lineStyle: { color: '#334155' } },
          axisLabel: { color: '#94A3B8' },
          splitLine: { lineStyle: { color: '#334155', type: 'dashed' } },
        },
        series: [
          {
            name: '覆冰厚度',
            type: 'line',
            smooth: true,
            symbol: 'circle',
            symbolSize: 6,
            lineStyle: { color: '#3B82F6', width: 2 },
            itemStyle: { color: '#3B82F6' },
            areaStyle: {
              color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                { offset: 0, color: 'rgba(59, 130, 246, 0.3)' },
                { offset: 1, color: 'rgba(59, 130, 246, 0.05)' },
              ]),
            },
            data: icingHistoryData.map((item) => item.厚度),
          },
        ],
      }
      chart.setOption(option)
      const handleResize = () => chart.resize()
      window.addEventListener('resize', handleResize)
      return () => {
        window.removeEventListener('resize', handleResize)
        chart.dispose()
      }
    }
  }, [activeTab])

  useEffect(() => {
    if (activeTab === 'dance' && danceChartRef.current) {
      const chart = echarts.init(danceChartRef.current)
      const option = {
        backgroundColor: 'transparent',
        tooltip: {
          trigger: 'axis',
          backgroundColor: '#1E293B',
          borderColor: '#334155',
          textStyle: { color: '#E2E8F0' },
          formatter: '{b}<br/>舞动幅值: {c} m',
        },
        grid: {
          left: '3%',
          right: '4%',
          bottom: '3%',
          top: '10%',
          containLabel: true,
        },
        xAxis: {
          type: 'category',
          data: danceHistoryData.map((item) => item.time),
          axisLine: { lineStyle: { color: '#334155' } },
          axisLabel: { color: '#94A3B8' },
        },
        yAxis: {
          type: 'value',
          name: '幅值(m)',
          nameTextStyle: { color: '#94A3B8' },
          axisLine: { lineStyle: { color: '#334155' } },
          axisLabel: { color: '#94A3B8' },
          splitLine: { lineStyle: { color: '#334155', type: 'dashed' } },
        },
        series: [
          {
            name: '舞动幅值',
            type: 'line',
            smooth: true,
            symbol: 'circle',
            symbolSize: 6,
            lineStyle: { color: '#F59E0B', width: 2 },
            itemStyle: { color: '#F59E0B' },
            areaStyle: {
              color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                { offset: 0, color: 'rgba(245, 158, 11, 0.3)' },
                { offset: 1, color: 'rgba(245, 158, 11, 0.05)' },
              ]),
            },
            data: danceHistoryData.map((item) => item.幅值),
          },
        ],
      }
      chart.setOption(option)
      const handleResize = () => chart.resize()
      window.addEventListener('resize', handleResize)
      return () => {
        window.removeEventListener('resize', handleResize)
        chart.dispose()
      }
    }
  }, [activeTab])

  const getWarningType = (level: string) => warningTypeMap[level] || 'default'

  return (
    <div className="space-y-6">
      <PageHeader
        title="覆冰舞动监测"
        subtitle="实时监测输电线路覆冰与舞动状态，保障冬季电网安全运行"
      />

      <div className="card p-1 inline-flex">
        <button
          onClick={() => setActiveTab('icing')}
          className={`px-6 py-2 rounded-lg text-sm font-medium transition-colors ${
            activeTab === 'icing'
              ? 'bg-power-blue-600 text-white'
              : 'text-slate-400 hover:text-white hover:bg-dark-bg-700/50'
          }`}
        >
          <div className="flex items-center gap-2">
            <Snowflake size={16} />
            <span>覆冰监测</span>
          </div>
        </button>
        <button
          onClick={() => setActiveTab('dance')}
          className={`px-6 py-2 rounded-lg text-sm font-medium transition-colors ${
            activeTab === 'dance'
              ? 'bg-power-blue-600 text-white'
              : 'text-slate-400 hover:text-white hover:bg-dark-bg-700/50'
          }`}
        >
          <div className="flex items-center gap-2">
            <Wind size={16} />
            <span>舞动监测</span>
          </div>
        </button>
      </div>

      {activeTab === 'icing' && (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <StatCard
              title="监测点数量"
              value={icingStats.total}
              unit="个"
              icon={<Snowflake size={24} />}
              color="blue"
            />
            <StatCard
              title="预警点数量"
              value={icingStats.warnings}
              unit="个"
              icon={<AlertTriangle size={24} />}
              color="orange"
            />
            <StatCard
              title="最大覆冰厚度"
              value={icingStats.maxThickness}
              unit="mm"
              icon={<Droplets size={24} />}
              color="purple"
            />
            <StatCard
              title="平均温度"
              value={icingStats.avgTemp}
              unit="℃"
              icon={<Thermometer size={24} />}
              color="green"
            />
          </div>

          <div className="card p-5">
            <h3 className="text-white font-semibold mb-4">覆冰厚度趋势</h3>
            <div ref={icingChartRef} className="h-72"></div>
          </div>

          <div className="card p-5">
            <h3 className="text-white font-semibold mb-4">监测点列表</h3>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-slate-700">
                    <th className="text-left py-3 px-4 text-sm font-medium text-slate-400">监测点</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-slate-400">线路</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-slate-400">覆冰厚度(mm)</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-slate-400">冰重(kg/m)</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-slate-400">温度(℃)</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-slate-400">湿度(%)</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-slate-400">风速(m/s)</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-slate-400">预警等级</th>
                  </tr>
                </thead>
                <tbody>
                  {icingRecords.map((record) => (
                    <tr
                      key={record.id}
                      className="border-b border-slate-700/50 hover:bg-dark-bg-700/30 transition-colors"
                    >
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 rounded-md bg-power-blue-600/20 text-power-blue-400 flex items-center justify-center">
                            <Snowflake size={16} />
                          </div>
                          <span className="text-sm text-white">{record.monitorPoint}</span>
                        </div>
                      </td>
                      <td className="py-3 px-4 text-sm text-slate-300">{record.lineName}</td>
                      <td className="py-3 px-4 text-sm text-white font-medium">{record.iceThickness}</td>
                      <td className="py-3 px-4 text-sm text-slate-300">{record.iceWeight}</td>
                      <td className="py-3 px-4 text-sm text-slate-300">{record.temperature}</td>
                      <td className="py-3 px-4 text-sm text-slate-300">{record.humidity}</td>
                      <td className="py-3 px-4 text-sm text-slate-300">{record.windSpeed}</td>
                      <td className="py-3 px-4">
                        <StatusTag status={record.warningLevel} type={getWarningType(record.warningLevel)} size="sm" />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}

      {activeTab === 'dance' && (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <StatCard
              title="监测点数量"
              value={danceStats.total}
              unit="个"
              icon={<Wind size={24} />}
              color="blue"
            />
            <StatCard
              title="预警点数量"
              value={danceStats.warnings}
              unit="个"
              icon={<AlertTriangle size={24} />}
              color="orange"
            />
            <StatCard
              title="最大振幅"
              value={danceStats.maxAmplitude}
              unit="m"
              icon={<Activity size={24} />}
              color="purple"
            />
            <StatCard
              title="平均频率"
              value={danceStats.avgFreq}
              unit="Hz"
              icon={<Zap size={24} />}
              color="green"
            />
          </div>

          <div className="card p-5">
            <h3 className="text-white font-semibold mb-4">舞动幅值趋势</h3>
            <div ref={danceChartRef} className="h-72"></div>
          </div>

          <div className="card p-5">
            <h3 className="text-white font-semibold mb-4">监测点列表</h3>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-slate-700">
                    <th className="text-left py-3 px-4 text-sm font-medium text-slate-400">监测点</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-slate-400">线路</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-slate-400">振幅(m)</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-slate-400">频率(Hz)</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-slate-400">温度(℃)</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-slate-400">风速(m/s)</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-slate-400">记录时间</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-slate-400">预警等级</th>
                  </tr>
                </thead>
                <tbody>
                  {danceRecords.map((record) => (
                    <tr
                      key={record.id}
                      className="border-b border-slate-700/50 hover:bg-dark-bg-700/30 transition-colors"
                    >
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 rounded-md bg-orange-600/20 text-orange-400 flex items-center justify-center">
                            <Wind size={16} />
                          </div>
                          <span className="text-sm text-white">{record.monitorPoint}</span>
                        </div>
                      </td>
                      <td className="py-3 px-4 text-sm text-slate-300">{record.lineName}</td>
                      <td className="py-3 px-4 text-sm text-white font-medium">{record.amplitude}</td>
                      <td className="py-3 px-4 text-sm text-slate-300">{record.frequency}</td>
                      <td className="py-3 px-4 text-sm text-slate-300">{record.temperature}</td>
                      <td className="py-3 px-4 text-sm text-slate-300">{record.windSpeed}</td>
                      <td className="py-3 px-4 text-sm text-slate-300">{record.recordTime}</td>
                      <td className="py-3 px-4">
                        <StatusTag status={record.warningLevel} type={getWarningType(record.warningLevel)} size="sm" />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}
    </div>
  )
}
