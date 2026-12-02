import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import Dashboard from './features/caregiver/Dashboard'
import AskAboutPain from './features/caregiver/AskAboutPain'
import Guides from './features/caregiver/Guides'
import ProductMatcher from './features/caregiver/ProductMatcher'
import PainLog from './features/caregiver/PainLog'
import StoryMaker from './features/caregiver/StoryMaker'
import DoctorSummary from './features/caregiver/DoctorSummary'
import ModeSelect from './features/onboarding/ModeSelect'
import PainBoard from './features/pain/PainBoard'
import Settings from './features/settings/Settings'
import SelfHome from './features/self/SelfHome'
import SelfLearn from './features/self/SelfLearn'
import SelfStories from './features/self/SelfStories'

function App() {
  return (
    <BrowserRouter>
      <div className="bg-paper min-h-screen flex justify-center">
      <div className="w-full max-w-[430px]">
      <Routes>
        <Route path="/" element={<ModeSelect />} />
        <Route path="/me" element={<SelfHome />} />
        <Route path="/me/learn" element={<SelfLearn />} />
        <Route path="/me/stories" element={<SelfStories />} />
        <Route path="/pain" element={<PainBoard />} />
        <Route path="/caregiver" element={<Dashboard />} />
        <Route path="/caregiver/ask" element={<AskAboutPain />} />
        <Route path="/caregiver/guides" element={<Guides />} />
        <Route path="/caregiver/products" element={<ProductMatcher />} />
        <Route path="/caregiver/log" element={<PainLog />} />
        <Route path="/caregiver/stories" element={<StoryMaker />} />
        <Route path="/caregiver/doctor" element={<DoctorSummary />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      </div>
      </div>
    </BrowserRouter>
  )
}

export default App
