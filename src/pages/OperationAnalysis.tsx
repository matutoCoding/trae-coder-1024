import { useEffect, useRef } from 'react'
import * as echarts from 'echarts'
import { Activity, TrendingUp, PieChart, BarChart3, Zap, ShieldCheck, Wrench, Gauge } from 'lucide-react'
import PageHeader from '@/components/PageHeader'
import { monthlyDefectTrend, defectTypeDistribution, lineVoltageDistribution, inspectionCompletionData } from '@/data/mockData'

export default function OperationAnalysis() {
  const defectTrendRef = useRef<HTMLDivElement>(null)
  const defectTypeRef = useRef<HTMLDivElement>(null)
  const voltageRef = useRef<HTMLDivElement>(null)
  const inspectionRef = useRef<HTMLDivElement>(null)

  const keyMetrics = [
    { title: '线路可用率', value: 99.8, unit: '%', icon: Zap, color: 'from-cyan-500 to-blue-600', bgColor: 'bg-cyan-500/10', textColor: 'text-cyan-400', trend: 0.3 },
    { title: '巡检完成率', value: 92.5, unit: '%', icon: TrendingUp, color: 'from-green-500 to-emerald-600', bgColor: 'bg-green-500/10', textColor: 'text-green-400', trend: 2.1 },
    { title: '缺陷消缺率', value: 87.3, unit: '%', icon: Wrench, color: 'from-amber-500 to-orange-600', bgColor: 'bg-amber-500/10', textColor: 'text-amber-400', trend: 5.6 },
    { title: '设备完好率', value: 96.2, unit: '%', icon: ShieldCheck, color: 'from-purple-500 to-violet-600', bgColor: 'bg-purple-500/10', textColor: 'text-purple-400', trend: 1.8 },
  ]

  const defectStats = [
    { name: '一般缺陷', count: 62, color: 'bg-green-500' },
    { name: '严重缺陷', count: 20, color: 'bg-amber-500' },
    { name: '危急缺陷', count: 6, color: 'bg-red-500' },
    { name: '已消缺', count: 45, color: 'bg-blue-500' },
    { name: '待处理', count: 43, color: 'bg-slate-500' },
  ]

  const tableData = [
    { line: '500kV东风线', voltage: '500kV', total: 28, fixed: 25, rate: 89.3, status: '良好' },
    { line: '220kV阳光线', voltage: '220kV', total: 15, fixed: 14, rate: 93.3, status: '优秀' },
    { line: '500kV星辰线', voltage: '500kV', total: 32, fixed: 27, rate: 84.4, status: '良好' },
    { line: '110kV河滨线', voltage: '110kV', total: 12, fixed: 12, rate: 100, status: '优秀' },
    { line: '220kV山川线', voltage: '220kV', total: 22, fixed: 18, rate: 81.8, status: '一般' },
    { line: '500kV海岸线', voltage: '500kV', total: 18, fixed: 16, rate: 88.9, status: '良好' },
  ]

  const tooltipStyle = {
    backgroundColor: 'rgba(30, 41, 59, 0.95)',
    borderColor: '#475569',
    borderWidth: 1,
    textStyle: { color: '#E2E8F0' },
  }

  const initChart = (ref: React.RefObject<HTMLDivElement>, option: echarts.EChartsOption) => {
    if (!ref.current) return
    const chart = echarts.init(ref.current)
    chart.setOption(option)
    const handleResize = () => chart.resize()
    window.addEventListener('resize', handleResize)
    return () => {
      chart.dispose()
      window.removeEventListener('resize', handleResize)
    }
  }

  useEffect(() => {
    return initChart(defectTrendRef, {
      backgroundColor: 'transparent',
      tooltip: { ...tooltipStyle, trigger: 'axis', axisPointer: { type: 'shadow' } },
      legend: { data: ['一般', '严重', '危急'], textStyle: { color: '#94A3B8', fontSize: 11 }, top: 0, right: 0, itemWidth: 12, itemHeight: 8 },
      grid: { left: '3%', right: '4%', bottom: '3%', top: '12%', containLabel: true },
      xAxis: { type: 'category', data: monthlyDefectTrend.map(item => item.month), axisLine: { lineStyle: { color: '#334155' } }, axisLabel: { color: '#94A3B8', fontSize: 11 }, axisTick: { show: false } },
      yAxis: { type: 'value', axisLine: { show: false }, axisLabel: { color: '#94A3B8', fontSize: 11 }, splitLine: { lineStyle: { color: '#334155', type: 'dashed' } } },
      series: [
        { name: '一般', type: 'bar', stack: 'total', barWidth: 16, itemStyle: { color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [{ offset: 0, color: '#34D399' }, { offset: 1, color: '#10B981' }]) }, data: monthlyDefectTrend.map(item => item.一般) },
        { name: '严重', type: 'bar', stack: 'total', itemStyle: { color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [{ offset: 0, color: '#FBBF24' }, { offset: 1, color: '#F59E0B' }]) }, data: monthlyDefectTrend.map(item => item.严重) },
        { name: '危急', type: 'bar', stack: 'total', itemStyle: { color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [{ offset: 0, color: '#F87171' }, { offset: 1, color: '#EF4444' }]), borderRadius: [2, 2, 0, 0] }, data: monthlyDefectTrend.map(item => item.危急) },
      ],
    })
  }, [])

  useEffect(() => {
    return initChart(defectTypeRef, {
      backgroundColor: 'transparent',
      tooltip: { ...tooltipStyle, trigger: 'item', formatter: '{b}: {c}项 ({d}%)' },
      legend: { orient: 'vertical', right: '5%', top: 'center', textStyle: { color: '#94A3B8', fontSize: 11 }, itemWidth: 10, itemHeight: 10, itemGap: 10 },
      series: [{
        type: 'pie', radius: ['45%', '70%'], center: ['38%', '50%'],
        itemStyle: { borderRadius: 2, borderColor: '#1E293B', borderWidth: 2 },
        label: { show: false }, emphasis: { label: { show: true, color: '#fff', fontSize: 12, fontWeight: 'bold' } },
        data: defectTypeDistribution.map((item, index) => ({
          value: item.value, name: item.name,
          itemStyle: { color: ['#3B82F6', '#10B981', '#F59E0B', '#8B5CF6', '#EC4899', '#64748B'][index] },
        })),
      }],
    })
  }, [])

  useEffect(() => {
    return initChart(voltageRef, {
      backgroundColor: 'transparent',
      tooltip: { ...tooltipStyle, trigger: 'item', formatter: '{b}: {c}条 ({d}%)' },
      series: [{
        type: 'pie', radius: ['50%', '72%'], center: ['50%', '45%'],
        itemStyle: { borderRadius: 3, borderColor: '#1E293B', borderWidth: 2 },
        label: { show: true, position: 'outside', color: '#94A3B8', fontSize: 11, formatter: '{b}\n{d}%' },
        labelLine: { lineStyle: { color: '#475569' }, length: 8, length2: 8 },
        data: lineVoltageDistribution.map((item, index) => ({
          value: item.value, name: item.name,
          itemStyle: { color: ['#3B82F6', '#10B981', '#F59E0B', '#8B5CF6'][index] },
        })),
      }],
    })
  }, [])

  useEffect(() => {
    const months = ['5月', '6月', '7月', '8月', '9月', '10月']
    const completionRates = [88.2, 89.5, 90.8, 91.2, 91.8, inspectionCompletionData[0].value]
    return initChart(inspectionRef, {
      backgroundColor: 'transparent',
      tooltip: { ...tooltipStyle, trigger: 'axis', formatter: '{b}<br/>完成率: {c}%' },
      grid: { left: '3%', right: '4%', bottom: '3%', top: '10%', containLabel: true },
      xAxis: { type: 'category', data: months, axisLine: { lineStyle: { color: '#334155' } }, axisLabel: { color: '#94A3B8', fontSize: 11 }, axisTick: { show: false } },
      yAxis: { type: 'value', min: 85, max: 100, axisLine: { show: false }, axisLabel: { color: '#94A3B8', fontSize: 11, formatter: '{value}%' }, splitLine: { lineStyle: { color: '#334155', type: 'dashed' } } },
      series: [{
        type: 'line', data: completionRates, smooth: true, symbol: 'circle', symbolSize: 6,
        lineStyle: { width: 2, color: new echarts.graphic.LinearGradient(0, 0, 1, 0, [{ offset: 0, color: '#06B6D4' }, { offset: 1, color: '#3B82F6' }]) },
        itemStyle: { color: '#3B82F6', borderColor: '#1E293B', borderWidth: 2 },
        areaStyle: { color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [{ offset: 0, color: 'rgba(59, 130, 246, 0.25)' }, { offset: 1, color: 'rgba(59, 130, 246, 0.02)' }]) },
      }],
    })
  }, [])

  const ChartCard = ({ title, icon: Icon, children }: { title: string; icon: any; children: React.ReactNode }) => (
    <div className="card p-4 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-1 h-6 bg-gradient-to-b from-cyan-400 to-transparent"></div>
      <div className="flex items-center gap-2 mb-3">
        <Icon size={16} className="text-cyan-400" />
        <h3 className="text-white font-semibold text-sm">{title}</h3>
      </div>
      {children}
    </div>
  )

  return (
    <div className="min-h-screen bg-dark-bg-900 p-4 lg:p-6">
      <PageHeader title="电力系统运行分析" subtitle="全面掌握电网运行状态，智能分析设备健康水平" />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-4 mb-4 lg:mb-6">
        {keyMetrics.map((metric, index) => {
          const IconComp = metric.icon
          return (
            <div key={index} className="card p-4 relative overflow-hidden group hover:shadow-cyan-500/10 transition-all duration-300">
              <div className={`absolute top-0 left-0 w-full h-0.5 bg-gradient-to-r ${metric.color}`}></div>
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-slate-400 text-xs mb-2">{metric.title}</p>
                  <div className="flex items-baseline gap-1">
                    <span className="text-2xl lg:text-3xl font-bold text-white">{metric.value}</span>
                    <span className="text-slate-400 text-sm">{metric.unit}</span>
                  </div>
                  <div className="mt-2 flex items-center gap-1">
                    <span className="text-xs text-green-400">↑ {metric.trend}%</span>
                    <span className="text-xs text-slate-500">较上月</span>
                  </div>
                </div>
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${metric.bgColor} ${metric.textColor}`}>
                  <IconComp size={22} />
                </div>
              </div>
            </div>
          )
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-4 lg:mb-6">
        <ChartCard title="月度缺陷趋势" icon={BarChart3}>
          <div ref={defectTrendRef} className="h-56 lg:h-64"></div>
        </ChartCard>
        <ChartCard title="缺陷类型分布" icon={PieChart}>
          <div ref={defectTypeRef} className="h-56 lg:h-64"></div>
        </ChartCard>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-4 lg:mb-6">
        <ChartCard title="电压等级分布" icon={Gauge}>
          <div ref={voltageRef} className="h-52"></div>
        </ChartCard>
        <div className="lg:col-span-2">
          <ChartCard title="巡检完成率趋势" icon={Activity}>
            <div ref={inspectionRef} className="h-52"></div>
          </ChartCard>
        </div>
      </div>

      <div className="card p-4 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-1 h-6 bg-gradient-to-b from-cyan-400 to-transparent"></div>
        <div className="flex items-center gap-2 mb-4">
          <BarChart3 size={16} className="text-cyan-400" />
          <h3 className="text-white font-semibold text-sm">缺陷统计概览</h3>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-3 mb-4">
          {defectStats.map((stat, index) => (
            <div key={index} className="bg-dark-bg-700/40 rounded-lg p-3 text-center">
              <div className={`w-2 h-2 rounded-full ${stat.color} mx-auto mb-2`}></div>
              <p className="text-xl font-bold text-white">{stat.count}</p>
              <p className="text-xs text-slate-400 mt-1">{stat.name}</p>
            </div>
          ))}
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-700/50">
                <th className="text-left py-2 px-3 text-slate-400 font-medium">序号</th>
                <th className="text-left py-2 px-3 text-slate-400 font-medium">线路名称</th>
                <th className="text-left py-2 px-3 text-slate-400 font-medium">电压等级</th>
                <th className="text-left py-2 px-3 text-slate-400 font-medium">缺陷数</th>
                <th className="text-left py-2 px-3 text-slate-400 font-medium">已消缺</th>
                <th className="text-left py-2 px-3 text-slate-400 font-medium">消缺率</th>
                <th className="text-left py-2 px-3 text-slate-400 font-medium">状态</th>
              </tr>
            </thead>
            <tbody>
              {tableData.map((row, index) => (
                <tr key={index} className="border-b border-slate-700/30 hover:bg-dark-bg-700/30 transition-colors">
                  <td className="py-2.5 px-3 text-slate-500">{index + 1}</td>
                  <td className="py-2.5 px-3 text-white">{row.line}</td>
                  <td className="py-2.5 px-3 text-slate-300">{row.voltage}</td>
                  <td className="py-2.5 px-3 text-white">{row.total}</td>
                  <td className="py-2.5 px-3 text-green-400">{row.fixed}</td>
                  <td className="py-2.5 px-3">
                    <div className="flex items-center gap-2">
                      <div className="w-16 h-1.5 bg-slate-700 rounded-full overflow-hidden">
                        <div className={`h-full rounded-full ${row.rate >= 90 ? 'bg-green-500' : row.rate >= 80 ? 'bg-amber-500' : 'bg-red-500'}`} style={{ width: `${row.rate}%` }}></div>
                      </div>
                      <span className={`text-xs ${row.rate >= 90 ? 'text-green-400' : row.rate >= 80 ? 'text-amber-400' : 'text-red-400'}`}>{row.rate}%</span>
                    </div>
                  </td>
                  <td className="py-2.5 px-3">
                    <span className={`px-2 py-0.5 rounded text-xs font-medium ${
                      row.status === '优秀' ? 'bg-green-500/15 text-green-400' :
                      row.status === '良好' ? 'bg-blue-500/15 text-blue-400' :
                      'bg-amber-500/15 text-amber-400'
                    }`}>{row.status}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
