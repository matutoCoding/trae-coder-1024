import { useState, useMemo } from 'react'
import { Search, MapPin, TowerControl, Eye, ChevronRight, Filter, X } from 'lucide-react'
import PageHeader from '@/components/PageHeader'
import StatusTag from '@/components/StatusTag'
import { towers, lines } from '@/data/mockData'
import type { Tower, TransmissionLine } from '@/types'

const statConfigs = [
  { key: 'total', label: '杆塔总数', color: 'bg-power-blue-600/20 text-power-blue-400' },
  { key: 'straight', label: '直线塔', color: 'bg-green-600/20 text-green-400' },
  { key: 'tension', label: '耐张塔', color: 'bg-orange-600/20 text-orange-400' },
  { key: 'angle', label: '转角塔', color: 'bg-purple-600/20 text-purple-400' },
]

const detailFields = [
  { label: '杆塔类型', key: 'towerType', unit: '' },
  { label: '杆塔高度', key: 'towerHeight', unit: ' m' },
  { label: '绝缘子数量', key: 'insulatorCount', unit: ' 片' },
  { label: '建设日期', key: 'constructionDate', unit: '' },
  { label: '基础类型', key: 'foundationType', unit: '' },
  { label: '海拔高度', key: 'elevation', unit: ' m' },
]

const tableColumns = ['杆塔编号', '杆塔类型', '杆塔高度(m)', '绝缘子数量', '建设日期', '基础类型', '海拔(m)', '通道情况', '操作']

export default function TowerArchive() {
  const [selectedLineId, setSelectedLineId] = useState<string | null>(null)
  const [searchText, setSearchText] = useState('')
  const [towerTypeFilter, setTowerTypeFilter] = useState('全部')
  const [selectedTower, setSelectedTower] = useState<Tower | null>(null)
  const [expandedLines, setExpandedLines] = useState<Set<string>>(new Set(lines.map(l => l.id)))

  const filteredTowers = useMemo(() => {
    let result = [...towers]
    if (selectedLineId) result = result.filter(t => t.lineId === selectedLineId)
    if (searchText) result = result.filter(t =>
      t.towerNo.includes(searchText) || t.lineName.includes(searchText) || t.towerType.includes(searchText)
    )
    if (towerTypeFilter !== '全部') result = result.filter(t => t.towerType === towerTypeFilter)
    return result
  }, [selectedLineId, searchText, towerTypeFilter])

  const stats = useMemo(() => {
    const data = selectedLineId ? towers.filter(t => t.lineId === selectedLineId) : towers
    return {
      total: data.length,
      straight: data.filter(t => t.towerType === '直线塔').length,
      tension: data.filter(t => t.towerType === '耐张塔').length,
      angle: data.filter(t => t.towerType === '转角塔').length,
    }
  }, [selectedLineId])

  const getCorridorType = (condition: string): 'success' | 'warning' | 'danger' | 'default' => {
    switch (condition) {
      case '良好': return 'success'
      case '一般': return 'warning'
      case '较差': return 'danger'
      default: return 'default'
    }
  }

  const toggleLine = (lineId: string) => {
    const newExpanded = new Set(expandedLines)
    if (newExpanded.has(lineId)) newExpanded.delete(lineId)
    else newExpanded.add(lineId)
    setExpandedLines(newExpanded)
  }

  const towerTypes = ['全部', '直线塔', '耐张塔', '转角塔']
  const lineTowers = (lineId: string) => towers.filter(t => t.lineId === lineId)

  return (
    <div className="space-y-6">
      <PageHeader title="杆塔档案" subtitle="管理和查询输电线路杆塔基础信息档案" />

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {statConfigs.map(({ key, label, color }) => (
          <div key={key} className="card p-5">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-slate-400 text-sm mb-2">{label}</p>
                <span className="text-2xl font-bold text-white">{stats[key as keyof typeof stats]}</span>
                <span className="text-slate-400 text-sm ml-1">基</span>
              </div>
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${color}`}>
                <TowerControl size={24} />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="flex gap-6">
        <div className="w-64 shrink-0 card p-4 h-fit">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-white font-medium">线路列表</h3>
            <button onClick={() => setSelectedLineId(null)} className="text-xs text-power-blue-400 hover:text-power-blue-300">
              全部显示
            </button>
          </div>
          <div className="space-y-1">
            {lines.map((line: TransmissionLine) => (
              <div key={line.id}>
                <div
                  className={`flex items-center gap-2 px-3 py-2 rounded-lg cursor-pointer transition-colors ${
                    selectedLineId === line.id ? 'bg-power-blue-600/20 text-power-blue-400' : 'text-slate-300 hover:bg-dark-bg-700/50'
                  }`}
                  onClick={() => { toggleLine(line.id); setSelectedLineId(line.id) }}
                >
                  <ChevronRight size={16} className={`transition-transform ${expandedLines.has(line.id) ? 'rotate-90' : ''}`} />
                  <span className="text-sm font-medium flex-1 truncate">{line.lineName}</span>
                  <span className="text-xs text-slate-500">{line.towerCount}</span>
                </div>
                {expandedLines.has(line.id) && (
                  <div className="ml-6 mt-1 space-y-0.5">
                    {lineTowers(line.id).slice(0, 5).map((tower: Tower) => (
                      <div
                        key={tower.id}
                        className={`flex items-center gap-2 px-3 py-1.5 rounded cursor-pointer text-xs transition-colors ${
                          selectedTower?.id === tower.id ? 'bg-power-blue-600/10 text-power-blue-400' : 'text-slate-400 hover:text-slate-300 hover:bg-dark-bg-700/30'
                        }`}
                        onClick={() => setSelectedTower(tower)}
                      >
                        <TowerControl size={12} />
                        <span>{tower.towerNo}</span>
                        <span className="text-slate-500 text-[10px]">{tower.towerType}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="flex-1 min-w-0">
          <div className="card p-4 mb-4">
            <div className="flex items-center gap-4 flex-wrap">
              <div className="relative flex-1 min-w-[200px]">
                <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
                <input
                  type="text"
                  placeholder="搜索杆塔编号、线路名称、杆塔类型..."
                  value={searchText}
                  onChange={(e) => setSearchText(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 bg-dark-bg-900 border border-slate-600 rounded-lg text-sm text-white placeholder-slate-500 focus:outline-none focus:border-power-blue-500 transition-colors"
                />
              </div>
              <div className="flex items-center gap-2">
                <Filter size={16} className="text-slate-500" />
                <select
                  value={towerTypeFilter}
                  onChange={(e) => setTowerTypeFilter(e.target.value)}
                  className="bg-dark-bg-900 border border-slate-600 rounded-lg px-3 py-2 text-sm text-slate-300 focus:outline-none focus:border-power-blue-500"
                >
                  {towerTypes.map(type => <option key={type} value={type}>{type}</option>)}
                </select>
              </div>
              {searchText && (
                <button onClick={() => setSearchText('')} className="p-2 text-slate-500 hover:text-slate-300 hover:bg-dark-bg-700 rounded-lg transition-colors">
                  <X size={18} />
                </button>
              )}
            </div>
          </div>

          <div className="card overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-slate-700 bg-dark-bg-800/50">
                    {tableColumns.map(col => (
                      <th key={col} className="text-left px-4 py-3 text-sm font-medium text-slate-400">{col}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {filteredTowers.map((tower) => (
                    <tr
                      key={tower.id}
                      className={`border-b border-slate-700/50 hover:bg-dark-bg-700/30 cursor-pointer transition-colors ${
                        selectedTower?.id === tower.id ? 'bg-power-blue-600/10' : ''
                      }`}
                      onClick={() => setSelectedTower(tower)}
                    >
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <TowerControl size={16} className="text-power-blue-400" />
                          <span className="text-white text-sm font-medium">{tower.towerNo}</span>
                        </div>
                        <p className="text-xs text-slate-500 mt-0.5 ml-6">{tower.lineName}</p>
                      </td>
                      <td className="px-4 py-3 text-sm text-slate-300">{tower.towerType}</td>
                      <td className="px-4 py-3 text-sm text-slate-300">{tower.towerHeight}</td>
                      <td className="px-4 py-3 text-sm text-slate-300">{tower.insulatorCount}</td>
                      <td className="px-4 py-3 text-sm text-slate-300">{tower.constructionDate}</td>
                      <td className="px-4 py-3 text-sm text-slate-300">{tower.foundationType}</td>
                      <td className="px-4 py-3 text-sm text-slate-300">{tower.elevation}</td>
                      <td className="px-4 py-3">
                        <StatusTag status={tower.corridorCondition} type={getCorridorType(tower.corridorCondition)} size="sm" />
                      </td>
                      <td className="px-4 py-3">
                        <button
                          className="flex items-center gap-1 text-power-blue-400 hover:text-power-blue-300 text-sm transition-colors"
                          onClick={(e) => { e.stopPropagation(); setSelectedTower(tower) }}
                        >
                          <Eye size={14} />查看
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {filteredTowers.length === 0 && (
              <div className="py-12 text-center text-slate-500">
                <TowerControl size={48} className="mx-auto mb-3 opacity-30" />
                <p>暂无匹配的杆塔数据</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {selectedTower && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50" onClick={() => setSelectedTower(null)}>
          <div className="card w-full max-w-lg mx-4 max-h-[90vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between p-5 border-b border-slate-700">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-power-blue-600/20 flex items-center justify-center text-power-blue-400">
                  <TowerControl size={20} />
                </div>
                <div>
                  <h3 className="text-white font-semibold">{selectedTower.towerNo}</h3>
                  <p className="text-xs text-slate-400">{selectedTower.lineName}</p>
                </div>
              </div>
              <button onClick={() => setSelectedTower(null)} className="p-1 text-slate-500 hover:text-slate-300 hover:bg-dark-bg-700 rounded transition-colors">
                <X size={20} />
              </button>
            </div>
            <div className="p-5 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                {detailFields.map(({ label, key, unit }) => (
                  <div key={key}>
                    <p className="text-xs text-slate-500 mb-1">{label}</p>
                    <p className="text-sm text-white">{selectedTower[key as keyof Tower]}{unit}</p>
                  </div>
                ))}
                <div>
                  <p className="text-xs text-slate-500 mb-1">通道情况</p>
                  <StatusTag status={selectedTower.corridorCondition} type={getCorridorType(selectedTower.corridorCondition)} size="sm" />
                </div>
              </div>
              <div className="pt-3 border-t border-slate-700">
                <p className="text-xs text-slate-500 mb-2">地理位置</p>
                <div className="flex items-center gap-2 text-sm text-slate-300">
                  <MapPin size={14} className="text-power-blue-400" />
                  <span>经度 {selectedTower.longitude.toFixed(4)}°</span>
                  <span className="text-slate-600">|</span>
                  <span>纬度 {selectedTower.latitude.toFixed(4)}°</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
