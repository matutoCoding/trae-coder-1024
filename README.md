# 高压输电线路巡检管理系统

## 项目简介

面向电力运维管理人员的专业级输电线路巡检客户端软件，统一管理输电线路、杆塔、巡检任务、缺陷记录、无人机作业及带电作业等全业务流程。

## 功能模块

### 1. 线路台账
- 输电线路基础信息管理
- 线路参数维护
- 电压等级、运行状态筛选

### 2. 杆塔档案
- 杆塔基础档案管理
- 杆塔明细查询
- 绝缘子信息管理
- 地理位置信息

### 3. 巡检计划
- 巡检计划制定
- 人工巡检打卡
- 检修计划管理
- 巡检进度跟踪

### 4. 缺陷管理
- 缺陷分级登记（一般/严重/危急）
- 缺陷审核与消缺跟踪
- 通道隐患管理
- 树障、异物、施工隐患登记

### 5. 无人机巡检
- 无人机航巡任务管理
- 航线规划与飞行记录
- 红外测温检测
- 绝缘子检测（零值/污秽）

### 6. 带电作业
- 带电作业票管理
- 作业审批流程
- 安全措施管理
- 作业班成员管理

### 7. 运行统计
- 运行总览看板
- 覆冰舞动监测
- 运行分析报表
- 多维度数据可视化

## 技术栈

- **前端框架**: React 18 + TypeScript
- **构建工具**: Vite 5
- **样式方案**: Tailwind CSS 3
- **路由管理**: React Router DOM 6
- **图表库**: ECharts 5
- **图标库**: Lucide React
- **状态管理**: Zustand

## 快速开始

### 安装依赖

```bash
npm install
```

或

```bash
pnpm install
```

### 启动开发服务器

```bash
npm run dev
```

### 构建生产版本

```bash
npm run build
```

### 预览生产版本

```bash
npm run preview
```

## 项目结构

```
src/
├── assets/              # 静态资源
├── components/          # 公共组件
│   ├── Layout/         # 布局组件
│   ├── StatCard.tsx    # 统计卡片
│   ├── StatusTag.tsx   # 状态标签
│   └── PageHeader.tsx  # 页面标题
├── pages/              # 页面组件
│   ├── Dashboard.tsx       # 运行总览
│   ├── LineLedger.tsx      # 线路台账
│   ├── TowerArchive.tsx    # 杆塔档案
│   ├── InspectionPlan.tsx  # 巡检计划
│   ├── InspectionCheckin.tsx # 巡检打卡
│   ├── DefectManagement.tsx # 缺陷管理
│   ├── ChannelHazard.tsx   # 通道隐患
│   ├── DroneInspection.tsx # 无人机航巡
│   ├── InfraredThermometry.tsx # 红外测温
│   ├── InsulatorDetection.tsx # 绝缘子检测
│   ├── HotLineWork.tsx     # 带电作业
│   ├── IcingDance.tsx      # 覆冰舞动
│   └── OperationAnalysis.tsx # 运行分析
├── data/               # Mock数据
│   └── mockData.ts
├── types/              # TypeScript类型
│   └── index.ts
├── App.tsx             # 应用入口组件
├── main.tsx            # 应用入口
└── index.css           # 全局样式
```

## 设计特色

- **深色主题**: 采用电力蓝主色调，深色背景适合长时间监控使用
- **数据大屏风格**: 运行统计模块采用数据大屏风格，科技感强
- **响应式布局**: 适配不同屏幕尺寸
- **专业交互**: 符合电力行业操作习惯的交互设计
- **完整Mock数据**: 内置丰富的模拟数据，可直接演示所有功能
