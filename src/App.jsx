import { useState } from 'react'
import './App.css'
import MainMenu from './components/MainMenu'
import CategoryBrowser from './components/CategoryBrowser'
import PromptList from './components/PromptList'
import WritingInterface from './components/WritingInterface'
import SubmissionView from './components/SubmissionView'
import prompts from './data/prompts'

function App() {
  const [screen, setScreen] = useState('menu')
  const [selectedCategory, setSelectedCategory] = useState(null)
  const [selectedPrompt, setSelectedPrompt] = useState(null)
  const [studentText, setStudentText] = useState('')

  const goToMenu = () => {
    setScreen('menu')
    setSelectedCategory(null)
    setSelectedPrompt(null)
    setStudentText('')
  }

  const pickCategory = (cat) => {
    setSelectedCategory(cat)
    setScreen('prompts')
  }

  const pickPrompt = (prompt) => {
    setSelectedPrompt(prompt)
    setStudentText('')
    setScreen('writing')
  }

  const surpriseMe = () => {
    const rng = prompts[Math.floor(Math.random() * prompts.length)]
    pickPrompt(rng)
  }

  const submitWriting = (text) => {
    setStudentText(text)
    setScreen('submission')
  }

  return (
    <>
      <div className="neon-scribbles">
        <svg viewBox="0 0 1200 900" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <filter id="neonGlow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="4" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
          {/* Hot pink spiral scribble */}
          <path className="scribble-line" d="M50,150 C120,30 200,200 280,80 S400,250 500,120 C550,60 620,220 700,150 S820,50 900,180" />
          {/* Teal wavy line */}
          <path className="scribble-line" d="M100,700 C200,620 250,780 380,680 S500,800 600,700 C700,620 750,780 850,680 S1000,800 1100,700" />
          {/* Purple loopy scribble */}
          <path className="scribble-line" d="M1100,100 C1050,200 980,50 920,180 S800,30 750,200 C700,300 630,100 580,250" />
          {/* Blue zigzag */}
          <path className="scribble-line" d="M30,400 L120,320 L200,430 L300,300 L380,420 L470,310 L560,440 L650,320 L740,430" />
          {/* Orange swoosh */}
          <path className="scribble-line" d="M800,500 C850,400 950,600 1000,450 S1100,600 1150,480 C1180,420 1100,350 1050,420" />
          {/* Green curly scribble */}
          <path className="scribble-line" d="M50,850 C120,780 100,880 200,800 S250,900 350,820 C400,780 380,880 480,800 S530,900 600,830" />
          {/* Magenta abstract squiggle */}
          <path className="scribble-line" d="M900,750 C950,680 880,630 940,580 S1000,650 1060,600 C1100,560 1050,500 1100,460" />
          {/* Cyan doodle arc */}
          <path className="scribble-line" d="M200,500 C280,380 350,550 430,420 S550,580 650,450 C700,380 760,520 840,400" />
          {/* Yellow-gold swooping wave */}
          <path className="scribble-line" d="M0,250 C100,180 150,350 280,220 S400,380 520,260 C600,200 680,340 800,240" />
          {/* Hot pink diagonal scribble */}
          <path className="scribble-line" d="M950,50 C900,150 1050,200 980,300 S1100,380 1020,450 C960,500 1080,550 1000,620" />
          {/* Blue curving loop */}
          <path className="scribble-line" d="M350,650 C420,580 380,720 470,640 S540,750 620,660 C680,600 650,740 740,660 S810,760 880,680" />
          {/* Purple diagonal dash */}
          <path className="scribble-line" d="M1050,250 C1000,320 1120,380 1060,440 S1140,520 1080,580 C1030,630 1150,680 1100,740" />
          {/* Green long wave across middle */}
          <path className="scribble-line" d="M0,550 C80,480 120,620 220,530 S320,650 420,540 C500,470 540,610 640,520 S740,640 840,550" />
          {/* Orange top-right squiggle */}
          <path className="scribble-line" d="M700,30 C750,100 820,20 870,110 S950,30 1000,120 C1040,180 1100,80 1150,150" />
        </svg>
      </div>
      <div className="app-container">
      {screen === 'menu' && (
        <MainMenu onPickPrompt={() => setScreen('categories')} onSurprise={surpriseMe} />
      )}
      {screen === 'categories' && (
        <CategoryBrowser onBack={goToMenu} onPickCategory={pickCategory} />
      )}
      {screen === 'prompts' && (
        <PromptList
          category={selectedCategory}
          onBack={() => setScreen('categories')}
          onPickPrompt={pickPrompt}
        />
      )}
      {screen === 'writing' && (
        <WritingInterface
          prompt={selectedPrompt}
          onBack={() => selectedCategory ? setScreen('prompts') : goToMenu()}
          onSubmit={submitWriting}
        />
      )}
      {screen === 'submission' && (
        <SubmissionView
          prompt={selectedPrompt}
          studentText={studentText}
          onTryAnother={() => setScreen('categories')}
          onBackToMenu={goToMenu}
        />
      )}
    </div>
    </>
  )
}

export default App
