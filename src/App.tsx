import { useState } from 'react'
import { MainPanel, SettingsPanel } from './components'
import { GameProvider } from './context'

function App() {
  const [settingsOpen, setSettingsOpen] = useState(false)

  return (
    <GameProvider>
      <MainPanel isSettingsOpen={settingsOpen} onOpenSettings={() => setSettingsOpen(true)} />
      <SettingsPanel isOpen={settingsOpen} onClose={() => setSettingsOpen(false)} />
    </GameProvider>
  )
}

export default App
