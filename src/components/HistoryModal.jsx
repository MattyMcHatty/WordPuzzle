export default function HistoryModal({ gameHistory, onClose, theme }) {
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
        zIndex: 20,
        padding: '0 32px',
        boxSizing: 'border-box',
      }}
    >
      <div
        onClick={e => e.stopPropagation()}
        style={{
          backgroundColor: theme.modalBg,
          borderRadius: '16px',
          padding: '40px',
          minWidth: '320px',
          maxWidth: '520px',
          width: '100%',
          maxHeight: '80vh',
          overflowY: 'auto',
          boxShadow: '0 20px 60px rgba(0,0,0,0.4)',
        }}
      >
        <h2 style={{ margin: '0 0 24px', fontSize: '24px', color: theme.text, textAlign: 'center' }}>
          Game History
        </h2>

        {gameHistory.length === 0 ? (
          <p style={{ color: theme.textMuted, textAlign: 'center', margin: 0 }}>No games played yet.</p>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {gameHistory.map((game, i) => (
              <div
                key={i}
                style={{
                  borderBottom: i < gameHistory.length - 1 ? `1px solid ${theme.border}` : 'none',
                  paddingBottom: i < gameHistory.length - 1 ? '20px' : 0,
                }}
              >
                <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexWrap: 'wrap', gap: '6px', alignItems: 'center' }}>
                  <li style={{ fontSize: '14px', fontWeight: '800', color: theme.text, marginRight: '2px', whiteSpace: 'nowrap' }}>
                    {game.score} pts
                  </li>
                  {game.words.length === 0 ? (
                    <li style={{ fontSize: '14px', color: theme.textMuted }}>— no words played</li>
                  ) : game.words.map(word => (
                    <li key={word} style={{
                      backgroundColor: theme.tagBg,
                      border: `1px solid ${theme.tagBorder}`,
                      borderRadius: '6px',
                      padding: '3px 10px',
                      fontSize: '14px',
                      fontWeight: '700',
                      color: theme.tagText,
                      textTransform: 'uppercase',
                    }}>
                      {word}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
