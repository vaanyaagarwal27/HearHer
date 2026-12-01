import { useState } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Dashboard from './features/caregiver/Dashboard'
import AskAboutPain from './features/caregiver/AskAboutPain'
import Guides from './features/caregiver/Guides'
import ProductMatcher from './features/caregiver/ProductMatcher'
import PainLog from './features/caregiver/PainLog'
import StoryMaker from './features/caregiver/StoryMaker'
import DoctorSummary from './features/caregiver/DoctorSummary'
import ModeSelect from './features/onboarding/ModeSelect'
import PainBoard from './features/pain/PainBoard'
import StoryGenerator from './features/stories/StoryGenerator'
import Settings from './features/settings/Settings'
import SelfHome from './features/self/SelfHome'
import SelfLearn from './features/self/SelfLearn'
import SelfStories from './features/self/SelfStories'
import Button from './components/ui/Button'
import ChoiceTile from './components/ui/ChoiceTile'
import PageShell from './components/ui/PageShell'
import ProgressDots from './components/ui/ProgressDots'
import ReadAloudButton from './components/ui/ReadAloudButton'
import PainLevelRow from './components/ui/PainLevelRow'
import { TummyIcon, BackIcon, HeadIcon, LegsIcon, ChestIcon, AllOverIcon } from './components/ui/bodyIcons'

const TILES = [
  { icon: <TummyIcon aria-hidden="true" />,   label: 'Tummy'   },
  { icon: <BackIcon aria-hidden="true" />,    label: 'Back'    },
  { icon: <HeadIcon aria-hidden="true" />,    label: 'Head'    },
  { icon: <LegsIcon aria-hidden="true" />,    label: 'Legs'    },
  { icon: <ChestIcon aria-hidden="true" />,   label: 'Chest'   },
  { icon: <AllOverIcon aria-hidden="true" />, label: 'All over' },
]

function UIDemo() {
  const [tile, setTile]   = useState(0)
  const [pain, setPain]   = useState('severe')
  return (
    <PageShell>
      <div className="py-10 flex flex-col gap-8">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold text-ink">UI Kit</h1>
          <ReadAloudButton text="UI Kit demo page. Six body-part choice tiles, three pain level rows, primary and secondary buttons." />
        </div>

        <ProgressDots step={1} total={4} />

        <div className="grid grid-cols-2 gap-[14px]">
          {TILES.map((t, i) => (
            <ChoiceTile
              key={t.label}
              icon={t.icon}
              label={t.label}
              selected={tile === i}
              onClick={() => setTile(i)}
            />
          ))}
        </div>

        <div className="flex flex-col gap-3">
          {(['mild', 'moderate', 'severe']).map(lvl => (
            <PainLevelRow
              key={lvl}
              level={lvl}
              selected={pain === lvl}
              onClick={() => setPain(lvl)}
            />
          ))}
        </div>

        <div className="flex gap-3">
          <Button variant="secondary" to="/" className="flex-1">Go back</Button>
          <Button variant="primary" className="flex-[1.4]">Next</Button>
        </div>
      </div>
    </PageShell>
  )
}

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
        <Route path="/stories" element={<StoryGenerator />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/ui" element={<UIDemo />} />
      </Routes>
      </div>
      </div>
    </BrowserRouter>
  )
}

export default App
