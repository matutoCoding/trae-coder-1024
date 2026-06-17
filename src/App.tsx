import { Routes, Route, Navigate } from 'react-router-dom'
import MainLayout from './components/Layout/MainLayout'
import Dashboard from './pages/Dashboard'
import LineLedger from './pages/LineLedger'
import TowerArchive from './pages/TowerArchive'
import InspectionPlan from './pages/InspectionPlan'
import InspectionCheckin from './pages/InspectionCheckin'
import DefectManagement from './pages/DefectManagement'
import ChannelHazard from './pages/ChannelHazard'
import DroneInspection from './pages/DroneInspection'
import InfraredThermometry from './pages/InfraredThermometry'
import InsulatorDetection from './pages/InsulatorDetection'
import HotLineWork from './pages/HotLineWork'
import IcingDance from './pages/IcingDance'
import OperationAnalysis from './pages/OperationAnalysis'

function App() {
  return (
    <Routes>
      <Route path="/" element={<MainLayout />}>
        <Route index element={<Navigate to="/dashboard" replace />} />
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="line-ledger" element={<LineLedger />} />
        <Route path="tower-archive" element={<TowerArchive />} />
        <Route path="inspection-plan" element={<InspectionPlan />} />
        <Route path="inspection-checkin" element={<InspectionCheckin />} />
        <Route path="defect-management" element={<DefectManagement />} />
        <Route path="channel-hazard" element={<ChannelHazard />} />
        <Route path="drone-inspection" element={<DroneInspection />} />
        <Route path="infrared-thermometry" element={<InfraredThermometry />} />
        <Route path="insulator-detection" element={<InsulatorDetection />} />
        <Route path="hot-line-work" element={<HotLineWork />} />
        <Route path="icing-dance" element={<IcingDance />} />
        <Route path="operation-analysis" element={<OperationAnalysis />} />
      </Route>
    </Routes>
  )
}

export default App
