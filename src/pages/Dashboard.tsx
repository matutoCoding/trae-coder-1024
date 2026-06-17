import { useEffect, useRef } from 'react'
import * as echarts from 'echarts'
import {
  Route,
  TowerControl,
  Bug,
  ClipboardList,
  Plane,
  Zap,
  AlertTriangle,
  Activity,
} from 'lucide-react'
import StatCard from '@/components/StatCard'
import PageHeader from '@/components/PageHeader'
import StatusTag from '@/components/StatusTag'
import { statisticOverview, monthlyDefectTrend, inspectionCompletionData, lineVoltageDistribution, defects } from '@/data/mockData'

export default function Dashboard() {
  const defectChartRef = useRef<HTMLDivElement>(null)
  const inspectionChartRef = useRef<HTMLDivElement>(null)
  const voltageChartRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (defectChartRef.current) {
      const chart = echarts.init(defectChartRef.current)
      const option = {
        backgroundColor: 'transparent',
        tooltip: {
          trigger: 'axis',
          backgroundColor: '#1E293B',
          borderColor: '#334155',
          textStyle: { color: '#E2E8F0' },
        },
        legend: {
          data: ['一般', '严重', '危急'],
          textStyle: { color: '#94A3B8' },
          top: 0,
        },
        grid: {
          left: '3%',
          right: '4%',
          bottom: '3%',
          top: '15%',
          containLabel: true,
        },
        xAxis: {
          type: 'category',
          data: monthlyDefectTrend.map((item) => item.month),
          axisLine: { lineStyle: { color: '#334155' } },
          axisLabel: { color: '#94A3B8' },
        },
        yAxis: {
          type: 'value',
          axisLine: { lineStyle: { color: '#334155' } },
          axisLabel: { color: '#94A3B8' },
          splitLine: { lineStyle: { color: '#334155', type: 'dashed' } },
        },
        series: [
          {
            name: '一般',
            type: 'bar',
            stack: 'total',
            barWidth: 20,
            itemStyle: { color: '#10B981' },
            data: monthlyDefectTrend.map((item) => item.一般),
          },
          {
            name: '严重',
            type: 'bar',
            stack: 'total',
            itemStyle: { color: '#F59E0B' },
            data: monthlyDefectTrend.map((item) => item.严重),
          },
          {
            name: '危急',
            type: 'bar',
            stack: 'total',
            itemStyle: { color: '#EF4444' },
            data: monthlyDefectTrend.map((item) => item.危急),
          },
        ],
      }
      chart.setOption(option)
      return () => chart.dispose()
    }
  }, [])

  useEffect(() => {
    if (inspectionChartRef.current) {
      const chart = echarts.init(inspectionChartRef.current)
      const option = {
        backgroundColor: 'transparent',
        tooltip: {
          trigger: 'item',
          backgroundColor: '#1E293B',
          borderColor: '#334155',
          textStyle: { color: '#E2E8F0' },
          formatter: '{b}: {c}%',
        },
        series: [
          {
            type: 'pie',
            radius: ['50%', '70%'],
            avoidLabelOverlap: false,
            itemStyle: {
              borderRadius: 4,
              borderColor: '#1E293B',
              borderWidth: 2,
            },
            label: {
              show: true,
              position: 'center',
              formatter: () => `{total|${inspectionCompletionData[0].value}%}\n{label|完成率}`,
              rich: {
                total: {
                  fontSize: 28,
                  fontWeight: 'bold',
                  color: '#3B82F6',
                },
                label: {
                  fontSize: 12,
                  color: '#94A3B8',
                  padding: [4, 0, 0, 0],
                },
              },
            },
            emphasis: {
              label: { show: true },
            },
            data: [
              { value: inspectionCompletionData[0].value, name: '已完成', itemStyle: { color: '#3B82F6' } },
              { value: inspectionCompletionData[1].value, name: '进行中', itemStyle: { color: '#F59E0B' } },
              { value: inspectionCompletionData[2].value, name: '未开始', itemStyle: { color: '#64748B' } },
            ],
          },
        ],
      }
      chart.setOption(option)
      return () => chart.dispose()
    }
  }, [])

  useEffect(() => {
    if (voltageChartRef.current) {
      const chart = echarts.init(voltageChartRef.current)
      const option = {
        backgroundColor: 'transparent',
        tooltip: {
          trigger: 'item',
          backgroundColor: '#1E293B',
          borderColor: '#334155',
          textStyle: { color: '#E2E8F0' },
        },
        legend: {
          orient: 'vertical',
          right: '5%',
          top: 'center',
          textStyle: { color: '#94A3B8' },
        },
        series: [
          {
            type: 'pie',
            radius: ['40%', '65%'],
            center: ['35%', '50%'],
            itemStyle: {
              borderRadius: 2,
              borderColor: '#1E293B',
              borderWidth: 2,
            },
            label: { show: false },
            data: [
              { value: 8, name: '500kV', itemStyle: { color: '#3B82F6' } },
              { value: 12, name: '220kV', itemStyle: { color: '#10B981' } },
              { value: 5, name: '110kV', itemStyle: { color: '#F59E0B' } },
              { value: 3, name: '35kV', itemStyle: { color: '#8B5CF6' } },
            ],
          },
        ],
      }
      chart.setOption(option)
      return () => chart.dispose()
    }
  }, [])

  const latestDefects = defects.slice(0, 4)

  const getDefectTypeClass = (level: string) => {
    switch (level) {
      case '危急':
        return 'danger'
      case '严重':
        return 'warning'
      default:
        return 'default'
    }
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="运行总览"
        subtitle="实时监控输电线路运行状态，掌握全局运维情况"
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="输电线路总数"
          value={statisticOverview.totalLines}
          unit="条"
          icon={<Route size={24} />}
          color="blue"
          trend={{ value: 3.5, isUp: true }}
        />
        <StatCard
          title="杆塔总数"
          value={statisticOverview.totalTowers}
          unit="基"
          icon={<TowerControl size={24} />}
          color="green"
          trend={{ value: 2.1, isUp: true }}
        />
        <StatCard
          title="待处理缺陷"
          value={statisticOverview.pendingDefects}
          unit="项"
          icon={<Bug size={24} />}
          color="orange"
          trend={{ value: 5.2, isUp: false }}
        />
        <StatCard
          title="危急缺陷"
          value={statisticOverview.criticalDefects}
          unit="项"
          icon={<AlertTriangle size={24} />}
          color="red"
          trend={{ value: 12.5, isUp: false }}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 card p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-white font-semibold">月度缺陷趋势</h3>
            <select className="bg-dark-bg-700 border border-slate-600 rounded px-3 py-1 text-sm text-slate-300 focus:outline-none">
              <option>近6个月</option>
              <option>近12个月</option>
            </select>
          </div>
          <div ref={defectChartRef} className="h-72"></div>
        </div>

        <div className="card p-5">
          <h3 className="text-white font-semibold mb-4">巡检完成率</h3>
          <div ref={inspectionChartRef} className="h-72"></div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="card p-5">
          <h3 className="text-white font-semibold mb-4">电压等级分布</h3>
          <div ref={voltageChartRef} className="h-56"></div>
        </div>

        <div className="lg:col-span-2 card p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-white font-semibold">最新缺陷</h3>
            <button className="text-power-blue-400 text-sm hover:text-power-blue-300 transition-colors">
              查看全部
            </button>
          </div>
          <div className="space-y-3">
            {latestDefects.map((defect) => (
              <div
                key={defect.id}
                className="flex items-center justify-between p-3 bg-dark-bg-700/50 rounded-lg hover:bg-dark-bg-700 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                      defect.defectLevel === '危急'
                        ? 'bg-red-600/20 text-red-400'
                        : defect.defectLevel === '严重'
                        ? 'bg-orange-600/20 text-orange-400'
                        : 'bg-slate-600/30 text-slate-400'
                    }`}
                  >
                    <Bug size={18} />
                  </div>
                  <div>
                    <p className="text-sm text-white font-medium">{defect.defectType}</p>
                    <p className="text-xs text-slate-400">
                      {defect.lineName} · {defect.towerNo}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <StatusTag status={defect.status} type={defect.status === '已消缺' ? 'success' : defect.status === '处理中' ? 'info' : 'warning'} size="sm" />
                  <p className="text-xs text-slate-500 mt-1">{defect.discoverTime.split(' ')[0]}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="card p-5 text-center">
          <div className="w-12 h-12 mx-auto mb-3 bg-power-blue-600/20 rounded-xl flex items-center justify-center text-power-blue-400">
            <ClipboardList size={24} />
          </div>
          <p className="text-2xl font-bold text-white">{statisticOverview.todayInspections}</p>
          <p className="text-sm text-slate-400 mt-1">今日巡检</p>
        </div>
        <div className="card p-5 text-center">
          <div className="w-12 h-12 mx-auto mb-3 bg-green-600/20 rounded-xl flex items-center justify-center text-green-400">
            <Plane size={24} />
          </div>
          <p className="text-2xl font-bold text-white">{statisticOverview.droneMissionsThisMonth}</p>
          <p className="text-sm text-slate-400 mt-1">本月无人机巡检</p>
        </div>
        <div className="card p-5 text-center">
          <div className="w-12 h-12 mx-auto mb-3 bg-orange-600/20 rounded-xl flex items-center justify-center text-orange-400">
            <Zap size={24} />
          </div>
          <p className="text-2xl font-bold text-white">{statisticOverview.hotLineWorkThisMonth}</p>
          <p className="text-sm text-slate-400 mt-1">本月带电作业</p>
        </div>
        <div className="card p-5 text-center">
          <div className="w-12 h-12 mx-auto mb-3 bg-purple-600/20 rounded-xl flex items-center justify-center text-purple-400">
            <Activity size={24} />
          </div>
          <p className="text-2xl font-bold text-white">{statisticOverview.runningLines}</p>
          <p className="text-sm text-slate-400 mt-1">运行中线路</p>
        </div>
      </div>
    </div>
  )
}
