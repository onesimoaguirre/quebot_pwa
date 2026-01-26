import ReloadPrompt from './a2ui/components/ReloadPrompt.tsx'
import './App.css'

const App = () => {
  return (
    <>
      {/* Tu Router o Layout principal */}
      <h1>QueBot PWA</h1>

      {/* El prompt se renderiza "flotando" sobre tu app */}
      <ReloadPrompt />
    </>
  )
}

export default App
