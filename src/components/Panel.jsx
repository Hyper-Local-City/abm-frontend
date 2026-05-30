const LABELS = {
  waiting_dickson: { label: 'Esperando en Dickson', color: '#3B82F6' },
  trekking_dp:     { label: 'Trekking Dickson→Perros', color: '#EAB308' },
  waiting_perros:  { label: 'Esperando en Perros', color: '#F97316' },
  trekking_pg:     { label: 'Trekking Perros→Grey', color: '#EF4444' },
  arrived_grey:    { label: 'Llegaron a Grey', color: '#22C55E' },
}

export default function Panel({ state, running, onStart, onStop }) {
  return (
    <div style={{
      width: '280px',
      background: '#1e1e2e',
      color: 'white',
      padding: '24px',
      display: 'flex',
      flexDirection: 'column',
      gap: '16px',
      fontFamily: 'sans-serif'
    }}>
      <h2 style={{ margin: 0, fontSize: '16px', color: '#cdd6f4' }}>
        🏔 Torres del Paine — Circuito O
      </h2>

      <div style={{ fontSize: '13px', color: '#a6adc8' }}>
        Paso: <strong style={{ color: 'white' }}>{state?.step ?? 0}</strong>
        {' · '}
        Completados: <strong style={{ color: '#22C55E' }}>{state?.total_completed ?? 0}</strong>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        {Object.entries(LABELS).map(([key, { label, color }]) => (
          <div key={key} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <div style={{
              width: '12px', height: '12px', borderRadius: '50%',
              background: color, flexShrink: 0
            }} />
            <span style={{ fontSize: '12px', flex: 1 }}>{label}</span>
            <strong style={{ fontSize: '13px' }}>
              {state?.zone_counts?.[key] ?? 0}
            </strong>
          </div>
        ))}
      </div>

      <button
        onClick={running ? onStop : onStart}
        style={{
          marginTop: 'auto',
          padding: '10px',
          borderRadius: '8px',
          border: 'none',
          cursor: 'pointer',
          background: running ? '#F97316' : '#22C55E',
          color: 'white',
          fontWeight: 'bold',
          fontSize: '14px'
        }}
      >
        {running ? '⏹ Detener' : '▶ Iniciar simulación'}
      </button>
    </div>
  )
}