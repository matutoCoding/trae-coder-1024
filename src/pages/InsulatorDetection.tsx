import { useState, useMemo } from 'react'
import { Layers, Search, Filter, Eye, FileText, Download, AlertTriangle, CheckCircle } from 'lucide-react'
import PageHeader from '@/components/PageHeader'
import StatusTag from '@/components/StatusTag'
import StatCard from '@/components/StatCard'
import { insulatorTests } from '@/data/mockData'

export default function InsulatorDetection() {
  const [searchKeyword, setSearchKeyword] = useState('')
  const [lineFilter, setLineFilter] = useState('')
  const [resultFilter, setResultFilter] = useState('')
  const [contaminationFilter, setContaminationFilter] = useState('')

  const filteredTests = useMemo(() => {
    return insulatorTests.filter((test) => {
      if (searchKeyword && !test.towerNo.includes(searchKeyword) && !test.insulatorString.includes(searchKeyword)) {
        return false
      }
      if (lineFilter && test.lineName !== lineFilter) {
        return false
      }
      if (resultFilter && test.testResult !== resultFilter) {
        return false
      }
      if (contaminationFilter && test.contaminationLevel !== contaminationFilter) {
        return false
      }
      return true
    })
  }, [searchKeyword, lineFilter, resultFilter, contaminationFilter])

  const stats = useMemo(() => {
    const totalStrings = insulatorTests.length
    const totalZeroValue = insulatorTests.reduce((sum, t) => sum + t.zeroValueCount, 0)
    const abnormalCount = insulatorTests.filter((t) => t.testResult === '异常').length
    const normalCount = insulatorTests.filter((t) => t.testResult === '正常').length
    const deteriorationRate = totalStrings > 0 ? ((abnormalCount / totalStrings) * 100).toFixed(1) : '0'
    const normalRate = totalStrings > 0 ? ((normalCount / totalStrings) * 100).toFixed(1) : '0'
    return { totalStrings, totalZeroValue, deteriorationRate, normalRate }
  }, [])

  const lineOptions = useMemo(() => {
    return [...new Set(insulatorTests.map((t) => t.lineName))]
  }, [])

  const contaminationOptions = useMemo(() => {
    return [...new Set(insulatorTests.map((t) => t.contaminationLevel))]
  }, [])

  const getResultType = (result: string) => {
    return result === '正常' ? 'success' : 'danger'
  }

  const handleExport = () => {
    alert('检测报告导出功能 - 模拟')
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="绝缘子检测"
        subtitle="管理输电线路绝缘子检测记录，监控绝缘子运行状态"
        actions={
          <button
            onClick={handleExport}
            className="flex items-center gap-2 px-4 py-2 bg-power-blue-600 hover:bg-power-blue-500 text-white rounded-lg transition-colors"
          >
            <Download size={18} />
            导出报告
          </button>
        }
      />

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatCard
          title="检测串数"
          value={stats.totalStrings}
          unit="串"
          icon={<Layers size={24} />}
          color="blue"
        />
        <StatCard
          title="零值绝缘子"
          value={stats.totalZeroValue}
          unit="片"
          icon={<AlertTriangle size={24} />}
          color="red"
        />
        <StatCard
          title="劣化率"
          value={stats.deteriorationRate}
          unit="%"
          icon={<FileText size={24} />}
          color="orange"
        />
        <StatCard
          title="正常率"
          value={stats.normalRate}
          unit="%"
          icon={<CheckCircle size={24} />}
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
              placeholder="搜索杆塔号或绝缘子串..."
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
            {lineOptions.map((line) => (
              <option key={line} value={line}>{line}</option>
            ))}
          </select>
          <select
            value={resultFilter}
            onChange={(e) => setResultFilter(e.target.value)}
            className="px-3 py-2 bg-dark-bg-700 border border-slate-600 rounded-lg text-sm text-slate-300 focus:outline-none focus:border-power-blue-500 transition-colors"
          >
            <option value="">全部结果</option>
            <option value="正常">正常</option>
            <option value="异常">异常</option>
          </select>
          <select
            value={contaminationFilter}
            onChange={(e) => setContaminationFilter(e.target.value)}
            className="px-3 py-2 bg-dark-bg-700 border border-slate-600 rounded-lg text-sm text-slate-300 focus:outline-none focus:border-power-blue-500 transition-colors"
          >
            <option value="">全部污秽等级</option>
            {contaminationOptions.map((level) => (
              <option key={level} value={level}>{level}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-700">
                <th className="px-4 py-3 text-left text-sm font-medium text-slate-400">杆塔号</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-slate-400">绝缘子串</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-slate-400">总片数</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-slate-400">零值片数</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-slate-400">劣化片数</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-slate-400">污秽等级</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-slate-400">检测结果</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-slate-400">检测时间</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-slate-400">操作</th>
              </tr>
            </thead>
            <tbody>
              {filteredTests.map((test) => (
                <tr
                  key={test.id}
                  className="border-b border-slate-700/50 hover:bg-dark-bg-700/30 transition-colors"
                >
                  <td className="px-4 py-3">
                    <div>
                      <p className="text-sm font-medium text-white">{test.towerNo}</p>
                      <p className="text-xs text-slate-500">{test.lineName}</p>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-sm text-slate-300">{test.insulatorString}</td>
                  <td className="px-4 py-3 text-sm text-slate-300">{test.totalCount}</td>
                  <td className="px-4 py-3">
                    <span className={`text-sm font-medium ${test.zeroValueCount > 0 ? 'text-red-400' : 'text-slate-300'}`}>
                      {test.zeroValueCount}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <span className={`text-sm font-medium ${test.badCount > 0 ? 'text-orange-400' : 'text-slate-300'}`}>
                      {test.badCount}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-sm text-slate-300">{test.contaminationLevel}</td>
                  <td className="px-4 py-3">
                    <StatusTag status={test.testResult} type={getResultType(test.testResult)} size="sm" />
                  </td>
                  <td className="px-4 py-3 text-sm text-slate-300">{test.testTime}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <button className="p-1.5 text-slate-400 hover:text-power-blue-400 hover:bg-power-blue-600/20 rounded transition-colors">
                        <Eye size={16} />
                      </button>
                      <button className="p-1.5 text-slate-400 hover:text-power-blue-400 hover:bg-power-blue-600/20 rounded transition-colors">
                        <FileText size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {filteredTests.length === 0 && (
          <div className="py-16 text-center">
            <p className="text-slate-500">暂无符合条件的检测记录</p>
          </div>
        )}
      </div>
    </div>
  )
}
