export default function WordActions({ gameActive, wordLength, onClear, onSubmit }) {
  const canSubmit = gameActive && wordLength >= 3

  return (
    <div style={{ display: 'flex', gap: '10px' }}>
      <button
        onClick={onClear}
        disabled={!gameActive}
        style={{
          padding: '8px 20px',
          fontSize: '15px',
          fontWeight: 'bold',
          backgroundColor: '#6b7280',
          color: '#fff',
          border: 'none',
          borderRadius: '8px',
          cursor: gameActive ? 'pointer' : 'not-allowed',
          opacity: gameActive ? 1 : 0.5,
        }}
      >
        Clear
      </button>
      <button
        onClick={onSubmit}
        disabled={!canSubmit}
        style={{
          padding: '8px 20px',
          fontSize: '15px',
          fontWeight: 'bold',
          backgroundColor: '#3b82f6',
          color: '#fff',
          border: 'none',
          borderRadius: '8px',
          cursor: canSubmit ? 'pointer' : 'not-allowed',
          opacity: canSubmit ? 1 : 0.5,
        }}
      >
        Submit Word
      </button>
    </div>
  )
}
