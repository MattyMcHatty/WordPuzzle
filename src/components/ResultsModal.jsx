import { useState } from 'react'
import HistoryModal from './HistoryModal'

export default function ResultsModal({ score, usedWords, onClose, theme, gameHistory }) {
  const [showHistory, setShowHistory] = useState(false)

  return (
    <div
      onClick={onClose}
      style={{
        position: 'absolute',
        inset: 0,
        backgroundColor: theme.modalOverlay,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 10,
        padding: '0 32px',
        boxSizing: 'border-box',
      }}
    >
      {showHistory && (
        <HistoryModal
          gameHistory={gameHistory}
          onClose={() => setShowHistory(false)}
          theme={theme}
        />
      )}

      <div
        onClick={e => e.stopPropagation()}
        style={{
          backgroundColor: theme.modalBg,
          borderRadius: '16px',
          padding: '40px',
          minWidth: '320px',
          maxWidth: '480px',
          width: '100%',
          textAlign: 'center',
          boxShadow: '0 20px 60px rgba(0,0,0,0.4)',
        }}
      >
        <h2 style={{ margin: '0 0 8px', fontSize: '32px', color: theme.text }}>Time's up!</h2>
        <p style={{ fontSize: '22px', fontWeight: 'bold', color: theme.text, margin: '0 0 24px' }}>
          Final score: {score}
        </p>

        {usedWords.size > 0 ? (
          <>
            <p style={{ fontWeight: 'bold', color: theme.textMuted, margin: '0 0 12px', textTransform: 'uppercase', fontSize: '13px', letterSpacing: '1px' }}>
              Words played
            </p>
            <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 28px', display: 'flex', flexWrap: 'wrap', gap: '8px', justifyContent: 'center' }}>
              {[...usedWords].map(word => (
                <li key={word} style={{
                  backgroundColor: theme.tagBg,
                  border: `1px solid ${theme.tagBorder}`,
                  borderRadius: '6px',
                  padding: '4px 12px',
                  fontSize: '16px',
                  fontWeight: 'bold',
                  color: theme.tagText,
                  textTransform: 'uppercase',
                }}>
                  {word}
                </li>
              ))}
            </ul>
          </>
        ) : (
          <p style={{ color: theme.textMuted, margin: '0 0 28px' }}>No words played.</p>
        )}

        <button
          onClick={() => setShowHistory(true)}
          style={{
            background: 'none',
            border: 'none',
            padding: 0,
            fontSize: '14px',
            fontWeight: '700',
            color: '#3b82f6',
            cursor: 'pointer',
            textDecoration: 'underline',
          }}
        >
          View game history
        </button>
      </div>
    </div>
  )
}
