import type {
  TransmissionLine,
  Tower,
  InspectionPlan,
  Defect,
  ChannelHazard,
  DroneMission,
  InfraredRecord,
  InsulatorTest,
  HotLineWorkOrder,
  IcingRecord,
  DanceRecord,
  InspectionRecord,
  StatisticOverview,
} from '@/types'

export const lines: TransmissionLine[] = [
  {
    id: 'L001',
    lineName: '500kV东风线',
    lineCode: '5001',
    voltageLevel: '500kV',
    totalLength: 86.5,
    towerCount: 218,
    operationDate: '2015-06-15',
    lineStatus: '运行中',
    region: '华东区域',
    conductorType: 'LGJ-400/35',
    designWindSpeed: 30,
    designIceThickness: 10,
  },
  {
    id: 'L002',
    lineName: '220kV阳光线',
    lineCode: '2203',
    voltageLevel: '220kV',
    totalLength: 45.2,
    towerCount: 126,
    operationDate: '2012-03-20',
    lineStatus: '运行中',
    region: '华东区域',
    conductorType: 'LGJ-300/25',
    designWindSpeed: 28,
    designIceThickness: 8,
  },
  {
    id: 'L003',
    lineName: '500kV星辰线',
    lineCode: '5002',
    voltageLevel: '500kV',
    totalLength: 102.8,
    towerCount: 256,
    operationDate: '2018-09-10',
    lineStatus: '运行中',
    region: '华北区域',
    conductorType: 'LGJ-400/35',
    designWindSpeed: 32,
    designIceThickness: 15,
  },
  {
    id: 'L004',
    lineName: '110kV河滨线',
    lineCode: '1105',
    voltageLevel: '110kV',
    totalLength: 23.6,
    towerCount: 78,
    operationDate: '2008-11-05',
    lineStatus: '检修中',
    region: '华东区域',
    conductorType: 'LGJ-240/30',
    designWindSpeed: 25,
    designIceThickness: 5,
  },
  {
    id: 'L005',
    lineName: '220kV山川线',
    lineCode: '2207',
    voltageLevel: '220kV',
    totalLength: 68.9,
    towerCount: 185,
    operationDate: '2016-04-18',
    lineStatus: '运行中',
    region: '西南区域',
    conductorType: 'LGJ-300/25',
    designWindSpeed: 28,
    designIceThickness: 20,
  },
  {
    id: 'L006',
    lineName: '500kV海岸线',
    lineCode: '5004',
    voltageLevel: '500kV',
    totalLength: 125.3,
    towerCount: 312,
    operationDate: '2020-08-22',
    lineStatus: '运行中',
    region: '华南区域',
    conductorType: 'LGJ-400/35',
    designWindSpeed: 35,
    designIceThickness: 5,
  },
]

export const towers: Tower[] = [
  { id: 'T001', towerNo: '001号', lineId: 'L001', lineName: '500kV东风线', towerType: '耐张塔', towerHeight: 42.5, longitude: 120.15, latitude: 30.28, insulatorCount: 28, constructionDate: '2014-08-15', foundationType: '灌注桩基础', elevation: 35, corridorCondition: '良好' },
  { id: 'T002', towerNo: '002号', lineId: 'L001', lineName: '500kV东风线', towerType: '直线塔', towerHeight: 38.2, longitude: 120.16, latitude: 30.29, insulatorCount: 28, constructionDate: '2014-09-02', foundationType: '灌注桩基础', elevation: 38, corridorCondition: '良好' },
  { id: 'T003', towerNo: '003号', lineId: 'L001', lineName: '500kV东风线', towerType: '直线塔', towerHeight: 36.8, longitude: 120.17, latitude: 30.30, insulatorCount: 28, constructionDate: '2014-09-10', foundationType: '台阶基础', elevation: 42, corridorCondition: '一般' },
  { id: 'T004', towerNo: '004号', lineId: 'L001', lineName: '500kV东风线', towerType: '转角塔', towerHeight: 45.6, longitude: 120.18, latitude: 30.31, insulatorCount: 56, constructionDate: '2014-09-18', foundationType: '灌注桩基础', elevation: 45, corridorCondition: '良好' },
  { id: 'T005', towerNo: '005号', lineId: 'L001', lineName: '500kV东风线', towerType: '直线塔', towerHeight: 39.1, longitude: 120.19, latitude: 30.32, insulatorCount: 28, constructionDate: '2014-09-25', foundationType: '灌注桩基础', elevation: 40, corridorCondition: '良好' },
  { id: 'T006', towerNo: '006号', lineId: 'L002', lineName: '220kV阳光线', towerType: '直线塔', towerHeight: 28.5, longitude: 120.20, latitude: 30.33, insulatorCount: 14, constructionDate: '2011-06-15', foundationType: '台阶基础', elevation: 28, corridorCondition: '良好' },
  { id: 'T007', towerNo: '007号', lineId: 'L002', lineName: '220kV阳光线', towerType: '耐张塔', towerHeight: 30.2, longitude: 120.21, latitude: 30.34, insulatorCount: 28, constructionDate: '2011-07-20', foundationType: '灌注桩基础', elevation: 30, corridorCondition: '一般' },
  { id: 'T008', towerNo: '008号', lineId: 'L002', lineName: '220kV阳光线', towerType: '直线塔', towerHeight: 26.8, longitude: 120.22, latitude: 30.35, insulatorCount: 14, constructionDate: '2011-08-10', foundationType: '台阶基础', elevation: 32, corridorCondition: '良好' },
  { id: 'T009', towerNo: '009号', lineId: 'L003', lineName: '500kV星辰线', towerType: '直线塔', towerHeight: 40.5, longitude: 116.30, latitude: 39.90, insulatorCount: 28, constructionDate: '2017-05-12', foundationType: '灌注桩基础', elevation: 55, corridorCondition: '良好' },
  { id: 'T010', towerNo: '010号', lineId: 'L003', lineName: '500kV星辰线', towerType: '转角塔', towerHeight: 48.2, longitude: 116.32, latitude: 39.92, insulatorCount: 56, constructionDate: '2017-06-18', foundationType: '灌注桩基础', elevation: 60, corridorCondition: '良好' },
]

export const inspectionPlans: InspectionPlan[] = [
  { id: 'P001', planName: '500kV东风线10月例行巡检', lineId: 'L001', lineName: '500kV东风线', inspectionType: '日常巡检', planDate: '2024-10-15', inspector: '张工', status: '已完成', progress: 100, towerRange: '001号-050号', description: '月度例行巡检，检查杆塔、绝缘子、金具等设备运行情况' },
  { id: 'P002', planName: '220kV阳光线秋季特巡', lineId: 'L002', lineName: '220kV阳光线', inspectionType: '特殊巡检', planDate: '2024-10-18', inspector: '李工', status: '进行中', progress: 65, towerRange: '001号-080号', description: '秋季特殊巡检，重点检查设备秋季运行状态' },
  { id: 'P003', planName: '500kV星辰线月度巡检', lineId: 'L003', lineName: '500kV星辰线', inspectionType: '日常巡检', planDate: '2024-10-20', inspector: '王工', status: '未开始', progress: 0, towerRange: '100号-150号', description: '月度例行巡检' },
  { id: 'P004', planName: '110kV河滨线检修后复查', lineId: 'L004', lineName: '110kV河滨线', inspectionType: '故障巡检', planDate: '2024-10-22', inspector: '赵工', status: '未开始', progress: 0, towerRange: '020号-040号', description: '检修完成后复查设备状态' },
  { id: 'P005', planName: '500kV海岸线夜间巡检', lineId: 'L006', lineName: '500kV海岸线', inspectionType: '夜间巡检', planDate: '2024-10-25', inspector: '陈工', status: '未开始', progress: 0, towerRange: '150号-200号', description: '夜间红外测温巡检' },
]

export const defects: Defect[] = [
  { id: 'D001', lineId: 'L001', lineName: '500kV东风线', towerId: 'T001', towerNo: '001号', defectType: '绝缘子零值', defectLevel: '严重', description: '发现2片零值绝缘子，需及时更换', discoverTime: '2024-10-15 14:30', discoverer: '张工', status: '处理中', images: [], defectCategory: '绝缘子缺陷' },
  { id: 'D002', lineId: 'L001', lineName: '500kV东风线', towerId: 'T003', towerNo: '003号', defectType: '金具锈蚀', defectLevel: '一般', description: '部分金具表面锈蚀，需防腐处理', discoverTime: '2024-10-15 15:20', discoverer: '张工', status: '待处理', images: [], defectCategory: '金具缺陷' },
  { id: 'D003', lineId: 'L002', lineName: '220kV阳光线', towerId: 'T007', towerNo: '007号', defectType: '导线断股', defectLevel: '危急', description: '发现导线断股3股，严重影响运行安全', discoverTime: '2024-10-16 09:15', discoverer: '李工', status: '处理中', images: [], defectCategory: '导线缺陷' },
  { id: 'D004', lineId: 'L003', lineName: '500kV星辰线', towerId: 'T010', towerNo: '010号', defectType: '基础倾斜', defectLevel: '严重', description: '杆塔基础有轻微倾斜，需监测并评估', discoverTime: '2024-10-12 11:00', discoverer: '王工', status: '待处理', images: [], defectCategory: '杆塔缺陷' },
  { id: 'D005', lineId: 'L005', lineName: '220kV山川线', towerId: 'T001', towerNo: '045号', defectType: '鸟窝隐患', defectLevel: '一般', description: '塔顶发现大型鸟窝，可能引起短路', discoverTime: '2024-10-14 16:45', discoverer: '赵工', status: '已消缺', images: [], defectCategory: '通道缺陷' },
  { id: 'D006', lineId: 'L006', lineName: '500kV海岸线', towerId: 'T001', towerNo: '128号', defectType: '绝缘子污秽', defectLevel: '一般', description: '绝缘子表面积污严重，需清扫', discoverTime: '2024-10-17 10:30', discoverer: '陈工', status: '待处理', images: [], defectCategory: '绝缘子缺陷' },
]

export const channelHazards: ChannelHazard[] = [
  { id: 'H001', lineId: 'L001', lineName: '500kV东风线', towerNo: '025号', hazardType: '树障', hazardLevel: '严重', description: '线下树木生长过高，距导线距离不足', discoverTime: '2024-10-10 09:00', status: '治理中', distance: 2.5 },
  { id: 'H002', lineId: 'L002', lineName: '220kV阳光线', towerNo: '042号', hazardType: '施工隐患', hazardLevel: '危急', description: '线下有大型吊车作业，存在触碰导线风险', discoverTime: '2024-10-16 14:20', status: '待治理', distance: 1.2 },
  { id: 'H003', lineId: 'L003', lineName: '500kV星辰线', towerNo: '078号', hazardType: '异物', hazardLevel: '一般', description: '导线上悬挂塑料薄膜，需清理', discoverTime: '2024-10-15 11:30', status: '已消除', distance: 0 },
  { id: 'H004', lineId: 'L005', lineName: '220kV山川线', towerNo: '112号', hazardType: '山体滑坡', hazardLevel: '严重', description: '杆塔附近山体有滑坡迹象，可能影响杆塔基础', discoverTime: '2024-10-14 16:00', status: '治理中', distance: 8.0 },
  { id: 'H005', lineId: 'L006', lineName: '500kV海岸线', towerNo: '205号', hazardType: '树障', hazardLevel: '一般', description: '通道内树木茂密，需修剪', discoverTime: '2024-10-18 08:45', status: '待治理', distance: 4.0 },
]

export const droneMissions: DroneMission[] = [
  { id: 'M001', missionName: '500kV东风线秋季航巡', lineId: 'L001', lineName: '500kV东风线', missionDate: '2024-10-15', droneType: '大疆M300 RTK', pilot: '王飞手', status: '已完成', flightTime: 85, photoCount: 420, waypoints: 45 },
  { id: 'M002', missionName: '220kV阳光线红外巡检', lineId: 'L002', lineName: '220kV阳光线', missionDate: '2024-10-17', droneType: '大疆M300 RTK', pilot: '李飞手', status: '已完成', flightTime: 62, photoCount: 280, waypoints: 32 },
  { id: 'M003', missionName: '500kV星辰线精细化巡检', lineId: 'L003', lineName: '500kV星辰线', missionDate: '2024-10-20', droneType: '大疆M350 RTK', pilot: '张飞手', status: '待执行', flightTime: 0, photoCount: 0, waypoints: 56 },
  { id: 'M004', missionName: '220kV山川线覆冰观测', lineId: 'L005', lineName: '220kV山川线', missionDate: '2024-10-22', droneType: '翼龙固定翼', pilot: '赵飞手', status: '待执行', flightTime: 0, photoCount: 0, waypoints: 28 },
  { id: 'M005', missionName: '500kV海岸线通道巡检', lineId: 'L006', lineName: '500kV海岸线', missionDate: '2024-10-25', droneType: '大疆M350 RTK', pilot: '陈飞手', status: '待执行', flightTime: 0, photoCount: 0, waypoints: 68 },
]

export const infraredRecords: InfraredRecord[] = [
  { id: 'IR001', missionId: 'M001', lineId: 'L001', lineName: '500kV东风线', towerNo: '015号', equipmentName: '耐张线夹', maxTemperature: 68.5, minTemperature: 42.3, ambientTemp: 22, temperatureDifference: 26.2, abnormal: true, imageUrl: '', testTime: '2024-10-15 14:25' },
  { id: 'IR002', missionId: 'M001', lineId: 'L001', lineName: '500kV东风线', towerNo: '028号', equipmentName: '悬垂线夹', maxTemperature: 45.2, minTemperature: 40.1, ambientTemp: 22, temperatureDifference: 5.1, abnormal: false, imageUrl: '', testTime: '2024-10-15 14:45' },
  { id: 'IR003', missionId: 'M001', lineId: 'L001', lineName: '500kV东风线', towerNo: '036号', equipmentName: '接续管', maxTemperature: 55.8, minTemperature: 41.5, ambientTemp: 22, temperatureDifference: 14.3, abnormal: true, imageUrl: '', testTime: '2024-10-15 15:10' },
  { id: 'IR004', missionId: 'M002', lineId: 'L002', lineName: '220kV阳光线', towerNo: '012号', equipmentName: '耐张线夹', maxTemperature: 42.0, minTemperature: 38.5, ambientTemp: 20, temperatureDifference: 3.5, abnormal: false, imageUrl: '', testTime: '2024-10-17 10:30' },
  { id: 'IR005', missionId: 'M002', lineId: 'L002', lineName: '220kV阳光线', towerNo: '025号', equipmentName: '绝缘子串', maxTemperature: 38.6, minTemperature: 35.2, ambientTemp: 20, temperatureDifference: 3.4, abnormal: false, imageUrl: '', testTime: '2024-10-17 11:15' },
  { id: 'IR006', missionId: 'M002', lineId: 'L002', lineName: '220kV阳光线', towerNo: '033号', equipmentName: '导线接头', maxTemperature: 52.3, minTemperature: 39.8, ambientTemp: 20, temperatureDifference: 12.5, abnormal: true, imageUrl: '', testTime: '2024-10-17 11:45' },
]

export const insulatorTests: InsulatorTest[] = [
  { id: 'IT001', missionId: 'M001', lineId: 'L001', lineName: '500kV东风线', towerNo: '015号', insulatorString: 'A相悬垂串', totalCount: 28, zeroValueCount: 2, badCount: 1, testResult: '异常', testTime: '2024-10-15 15:30', contaminationLevel: '中等' },
  { id: 'IT002', missionId: 'M001', lineId: 'L001', lineName: '500kV东风线', towerNo: '028号', insulatorString: 'B相悬垂串', totalCount: 28, zeroValueCount: 0, badCount: 0, testResult: '正常', testTime: '2024-10-15 15:45', contaminationLevel: '轻微' },
  { id: 'IT003', missionId: 'M001', lineId: 'L001', lineName: '500kV东风线', towerNo: '036号', insulatorString: 'C相耐张串', totalCount: 56, zeroValueCount: 3, badCount: 2, testResult: '异常', testTime: '2024-10-15 16:00', contaminationLevel: '较重' },
  { id: 'IT004', missionId: 'M002', lineId: 'L002', lineName: '220kV阳光线', towerNo: '012号', insulatorString: 'A相悬垂串', totalCount: 14, zeroValueCount: 0, badCount: 0, testResult: '正常', testTime: '2024-10-17 14:20', contaminationLevel: '轻微' },
  { id: 'IT005', missionId: 'M002', lineId: 'L002', lineName: '220kV阳光线', towerNo: '033号', insulatorString: 'B相耐张串', totalCount: 28, zeroValueCount: 1, badCount: 0, testResult: '异常', testTime: '2024-10-17 15:00', contaminationLevel: '中等' },
]

export const hotLineWorkOrders: HotLineWorkOrder[] = [
  { id: 'W001', workOrderNo: 'DRG-2024-10-001', lineId: 'L001', lineName: '500kV东风线', workContent: '更换015号塔A相零值绝缘子', workType: '带电更换绝缘子', applicant: '张工', approver: '李主任', planStartTime: '2024-10-20 09:00', planEndTime: '2024-10-20 14:00', actualStartTime: '', actualEndTime: '', status: '已批准', safetyMeasures: ['穿戴全套绝缘防护装备', '设置安全隔离区', '使用绝缘工具'], workCrew: ['张工', '王工', '李工'], towerNo: '015号' },
  { id: 'W002', workOrderNo: 'DRG-2024-10-002', lineId: 'L002', lineName: '220kV阳光线', workContent: '处理033号塔导线接头发热缺陷', workType: '带电消缺', applicant: '李工', approver: '', planStartTime: '2024-10-22 08:30', planEndTime: '2024-10-22 12:30', actualStartTime: '', actualEndTime: '', status: '待审批', safetyMeasures: ['穿戴全套绝缘防护装备', '设置安全隔离区', '专人监护'], workCrew: ['李工', '赵工'], towerNo: '033号' },
  { id: 'W003', workOrderNo: 'DRG-2024-10-003', lineId: 'L003', lineName: '500kV星辰线', workContent: '清理010号塔鸟巢隐患', workType: '带电清障', applicant: '王工', approver: '张主任', planStartTime: '2024-10-18 10:00', planEndTime: '2024-10-18 11:30', actualStartTime: '2024-10-18 10:15', actualEndTime: '2024-10-18 11:10', status: '已完成', safetyMeasures: ['穿戴全套绝缘防护装备', '使用绝缘操作杆', '专人监护'], workCrew: ['王工', '陈工'], towerNo: '010号' },
  { id: 'W004', workOrderNo: 'DRG-2024-10-004', lineId: 'L005', lineName: '220kV山川线', workContent: '带电更换045号塔损坏绝缘子', workType: '带电更换绝缘子', applicant: '赵工', approver: '', planStartTime: '2024-10-25 09:00', planEndTime: '2024-10-25 15:00', actualStartTime: '', actualEndTime: '', status: '已驳回', safetyMeasures: ['穿戴全套绝缘防护装备', '设置安全隔离区', '使用绝缘工具'], workCrew: ['赵工', '孙工'], towerNo: '045号' },
  { id: 'W005', workOrderNo: 'DRG-2024-10-005', lineId: 'L001', lineName: '500kV东风线', workContent: '036号塔接续管带电检测', workType: '带电检测', applicant: '陈工', approver: '李主任', planStartTime: '2024-10-19 14:00', planEndTime: '2024-10-19 16:00', actualStartTime: '2024-10-19 14:10', actualEndTime: '', status: '作业中', safetyMeasures: ['穿戴全套绝缘防护装备', '专人监护', '保持安全距离'], workCrew: ['陈工', '周工'], towerNo: '036号' },
]

export const icingRecords: IcingRecord[] = [
  { id: 'IC001', lineId: 'L005', lineName: '220kV山川线', monitorPoint: '045号-050号档', iceThickness: 5.2, iceWeight: 1.8, temperature: -2.5, humidity: 85, windSpeed: 3.2, recordTime: '2024-10-18 08:00', warningLevel: '正常' },
  { id: 'IC002', lineId: 'L005', lineName: '220kV山川线', monitorPoint: '080号-085号档', iceThickness: 8.6, iceWeight: 3.2, temperature: -4.0, humidity: 90, windSpeed: 5.5, recordTime: '2024-10-18 08:00', warningLevel: '黄色预警' },
  { id: 'IC003', lineId: 'L003', lineName: '500kV星辰线', monitorPoint: '120号-125号档', iceThickness: 3.5, iceWeight: 1.2, temperature: -1.0, humidity: 75, windSpeed: 2.8, recordTime: '2024-10-18 08:00', warningLevel: '正常' },
  { id: 'IC004', lineId: 'L005', lineName: '220kV山川线', monitorPoint: '100号-105号档', iceThickness: 15.8, iceWeight: 6.5, temperature: -6.5, humidity: 95, windSpeed: 8.0, recordTime: '2024-10-18 08:00', warningLevel: '橙色预警' },
  { id: 'IC005', lineId: 'L003', lineName: '500kV星辰线', monitorPoint: '200号-205号档', iceThickness: 2.8, iceWeight: 0.9, temperature: 0.5, humidity: 70, windSpeed: 2.0, recordTime: '2024-10-18 08:00', warningLevel: '正常' },
]

export const danceRecords: DanceRecord[] = [
  { id: 'DA001', lineId: 'L006', lineName: '500kV海岸线', monitorPoint: '150号-155号档', amplitude: 0.15, frequency: 0.8, temperature: 18, windSpeed: 4.5, recordTime: '2024-10-18 14:30', warningLevel: '正常' },
  { id: 'DA002', lineId: 'L006', lineName: '500kV海岸线', monitorPoint: '200号-205号档', amplitude: 0.85, frequency: 1.2, temperature: 16, windSpeed: 12.5, recordTime: '2024-10-18 15:00', warningLevel: '黄色预警' },
  { id: 'DA003', lineId: 'L001', lineName: '500kV东风线', monitorPoint: '100号-105号档', amplitude: 0.25, frequency: 0.6, temperature: 20, windSpeed: 5.0, recordTime: '2024-10-18 14:30', warningLevel: '正常' },
  { id: 'DA004', lineId: 'L003', lineName: '500kV星辰线', monitorPoint: '080号-085号档', amplitude: 1.5, frequency: 2.0, temperature: -2, windSpeed: 18.0, recordTime: '2024-10-18 16:00', warningLevel: '橙色预警' },
]

export const inspectionRecords: InspectionRecord[] = [
  { id: 'R001', planId: 'P001', lineId: 'L001', lineName: '500kV东风线', inspector: '张工', checkinTime: '2024-10-15 08:30', checkinLocation: '001号塔位', towerNo: '001号', weather: '晴', remarks: '设备运行正常', abnormality: false },
  { id: 'R002', planId: 'P001', lineId: 'L001', lineName: '500kV东风线', inspector: '张工', checkinTime: '2024-10-15 10:15', checkinLocation: '015号塔位', towerNo: '015号', weather: '晴', remarks: '发现2片零值绝缘子，已登记缺陷', abnormality: true },
  { id: 'R003', planId: 'P001', lineId: 'L001', lineName: '500kV东风线', inspector: '张工', checkinTime: '2024-10-15 14:30', checkinLocation: '030号塔位', towerNo: '030号', weather: '多云', remarks: '设备运行正常', abnormality: false },
  { id: 'R004', planId: 'P002', lineId: 'L002', lineName: '220kV阳光线', inspector: '李工', checkinTime: '2024-10-18 09:00', checkinLocation: '001号塔位', towerNo: '001号', weather: '阴', remarks: '设备运行正常', abnormality: false },
  { id: 'R005', planId: 'P002', lineId: 'L002', lineName: '220kV阳光线', inspector: '李工', checkinTime: '2024-10-18 11:20', checkinLocation: '025号塔位', towerNo: '025号', weather: '阴', remarks: '设备运行正常', abnormality: false },
]

export const statisticOverview: StatisticOverview = {
  totalLines: 28,
  totalTowers: 3256,
  totalLength: 1256.8,
  runningLines: 26,
  pendingDefects: 156,
  criticalDefects: 12,
  inspectionCompletionRate: 92.5,
  todayInspections: 8,
  droneMissionsThisMonth: 24,
  hotLineWorkThisMonth: 18,
}

export const monthlyDefectTrend = [
  { month: '5月', 一般: 45, 严重: 12, 危急: 3 },
  { month: '6月', 一般: 52, 严重: 15, 危急: 2 },
  { month: '7月', 一般: 48, 严重: 10, 危急: 5 },
  { month: '8月', 一般: 60, 严重: 18, 危急: 4 },
  { month: '9月', 一般: 55, 严重: 14, 危急: 3 },
  { month: '10月', 一般: 62, 严重: 20, 危急: 6 },
]

export const inspectionCompletionData = [
  { name: '已完成', value: 92.5 },
  { name: '进行中', value: 5.2 },
  { name: '未开始', value: 2.3 },
]

export const lineVoltageDistribution = [
  { name: '500kV', value: 8 },
  { name: '220kV', value: 12 },
  { name: '110kV', value: 5 },
  { name: '35kV', value: 3 },
]

export const defectTypeDistribution = [
  { name: '绝缘子缺陷', value: 45 },
  { name: '金具缺陷', value: 28 },
  { name: '导线缺陷', value: 18 },
  { name: '杆塔缺陷', value: 15 },
  { name: '基础缺陷', value: 10 },
  { name: '其他缺陷', value: 12 },
]

export const icingHistoryData = [
  { date: '10/12', 厚度: 2.5 },
  { date: '10/13', 厚度: 4.2 },
  { date: '10/14', 厚度: 6.8 },
  { date: '10/15', 厚度: 8.5 },
  { date: '10/16', 厚度: 10.2 },
  { date: '10/17', 厚度: 12.8 },
  { date: '10/18', 厚度: 15.6 },
]

export const danceHistoryData = [
  { time: '00:00', 幅值: 0.5 },
  { time: '04:00', 幅值: 0.8 },
  { time: '08:00', 幅值: 1.2 },
  { time: '12:00', 幅值: 0.6 },
  { time: '16:00', 幅值: 1.5 },
  { time: '20:00', 幅值: 0.9 },
  { time: '24:00', 幅值: 0.4 },
]
