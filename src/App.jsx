import Map from './components/Map'
import Panel from './components/Panel'
import { useState, useEffect } from 'react'
import './App.css'

const API = 'https://abm-api-q4q5.onrender.com'

export default function App() {
  const [sessionId, setSessionId] = useState(null)
  const [state, setState] = useState(null)
  const [running, setRunning] = useState(false)

  useEffect(() => {
    fetch(`${API}/sessions/`, { method: 'POST' })
      .then(r => r.json())
      .then(d => setSessionId(d.session_id))
  }, [])

  useEffect(() => {
    if (!running || !sessionId) return
    const interval = setInterval(async () => {
      await fetch(`${API}/sessions/${sessionId}/step`, { method: 'POST' })
      const r = await fetch(`${API}/sessions/${sessionId}/state`)
      const d = await r.json()
      setState(d)
    }, 1000)
    return () => clearInterval(interval)
  }, [running, sessionId])

  return (
    <div style={{ display: 'flex', height: '100vh' }}>
      <Map agents={state?.agents || []} />
      <Panel
        state={state}
        running={running}
        onStart={() => setRunning(true)}
        onStop={() => setRunning(false)}
      />
    </div>
  )
}