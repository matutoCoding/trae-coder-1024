export interface TransmissionLine {
  id: string
  lineName: string
  lineCode: string
  voltageLevel: string
  totalLength: number
  towerCount: number
  operationDate: string
  lineStatus: '运行中' | '检修中' | '停运'
  region: string
  conductorType: string
  designWindSpeed: number
  designIceThickness: number
}

export interface Tower {
  id: string
  towerNo: string
  lineId: string
  lineName: string
  towerType: string
  towerHeight: number
  longitude: number
  latitude: number
  insulatorCount: number
  constructionDate: string
  foundationType: string
  elevation: number
  corridorCondition: string
}

export interface InspectionPlan {
  id: string
  planName: string
  lineId: string
  lineName: string
  inspectionType: '日常巡检' | '特殊巡检' | '夜间巡检' | '故障巡检'
  planDate: string
  inspector: string
  status: '未开始' | '进行中' | '已完成'
  progress: number
  towerRange: string
  description: string
}

export interface Defect {
  id: string
  lineId: string
  lineName: string
  towerId: string
  towerNo: string
  defectType: string
  defectLevel: '一般' | '严重' | '危急'
  description: string
  discoverTime: string
  discoverer: string
  status: '待处理' | '处理中' | '已消缺' | '已验收'
  images: string[]
  defectCategory: string
}

export interface ChannelHazard {
  id: string
  lineId: string
  lineName: string
  towerNo: string
  hazardType: '树障' | '异物' | '施工隐患' | '山体滑坡' | '其他'
  hazardLevel: '一般' | '严重' | '危急'
  description: string
  discoverTime: string
  status: '待治理' | '治理中' | '已消除'
  distance: number
}

export interface DroneMission {
  id: string
  missionName: string
  lineId: string
  lineName: string
  missionDate: string
  droneType: string
  pilot: string
  status: '待执行' | '执行中' | '已完成'
  flightTime: number
  photoCount: number
  waypoints: number
}

export interface InfraredRecord {
  id: string
  missionId: string
  lineId: string
  lineName: string
  towerNo: string
  equipmentName: string
  maxTemperature: number
  minTemperature: number
  ambientTemp: number
  temperatureDifference: number
  abnormal: boolean
  imageUrl: string
  testTime: string
}

export interface InsulatorTest {
  id: string
  missionId: string
  lineId: string
  lineName: string
  towerNo: string
  insulatorString: string
  totalCount: number
  zeroValueCount: number
  badCount: number
  testResult: '正常' | '异常'
  testTime: string
  contaminationLevel: string
}

export interface HotLineWorkOrder {
  id: string
  workOrderNo: string
  lineId: string
  lineName: string
  workContent: string
  workType: string
  applicant: string
  approver: string
  planStartTime: string
  planEndTime: string
  actualStartTime: string
  actualEndTime: string
  status: '待审批' | '已批准' | '作业中' | '已完成' | '已驳回'
  safetyMeasures: string[]
  workCrew: string[]
  towerNo: string
}

export interface IcingRecord {
  id: string
  lineId: string
  lineName: string
  monitorPoint: string
  iceThickness: number
  iceWeight: number
  temperature: number
  humidity: number
  windSpeed: number
  recordTime: string
  warningLevel: '正常' | '黄色预警' | '橙色预警' | '红色预警'
}

export interface DanceRecord {
  id: string
  lineId: string
  lineName: string
  monitorPoint: string
  amplitude: number
  frequency: number
  temperature: number
  windSpeed: number
  recordTime: string
  warningLevel: '正常' | '黄色预警' | '橙色预警' | '红色预警'
}

export interface InspectionRecord {
  id: string
  planId: string
  lineId: string
  lineName: string
  inspector: string
  checkinTime: string
  checkinLocation: string
  towerNo: string
  weather: string
  remarks: string
  abnormality: boolean
}

export interface StatisticOverview {
  totalLines: number
  totalTowers: number
  totalLength: number
  runningLines: number
  pendingDefects: number
  criticalDefects: number
  inspectionCompletionRate: number
  todayInspections: number
  droneMissionsThisMonth: number
  hotLineWorkThisMonth: number
}
