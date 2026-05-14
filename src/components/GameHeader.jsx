export default function GameHeader({ score, timeLeft, isCountingDown, countdown, theme }) {
  const timerColor = timeLeft <= 10000 && !isCountingDown ? '#ef4444' : theme.text
  const timerValue = isCountingDown ? countdown : (timeLeft / 1000).toFixed(2)

  return (
    <div style={{
      width: '352px',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      padding: '24px 0 16px',
      gap: '16px',
    }}>
      <h1 style={{
        margin: 0,
        fontSize: '24px',
        fontWeight: '800',
        letterSpacing: '3px',
        textTransform: 'uppercase',
        color: theme.text,
      }}>
        Infinite Game
      </h1>

      <div style={{
        display: 'flex',
        width: '100%',
        borderTop: `1px solid ${theme.border}`,
        borderBottom: `1px solid ${theme.border}`,
        padding: '12px 0',
      }}>
        <div style={{ flex: 1, textAlign: 'center' }}>
          <div style={{ fontSize: '10px', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '1.5px', color: theme.textMuted, marginBottom: '4px' }}>
            Score
          </div>
          <div style={{ fontSize: '32px', fontWeight: '800', color: theme.text }}>
            {score}
          </div>
        </div>

        <div style={{ width: '1px', backgroundColor: theme.border }} />

        <div style={{ flex: 1, textAlign: 'center' }}>
          <div style={{ fontSize: '10px', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '1.5px', color: theme.textMuted, marginBottom: '4px' }}>
            Time
          </div>
          <div style={{ position: 'relative', height: '40px' }}>
            <div style={{
              position: 'absolute',
              left: '50%',
              transform: 'translateX(-50%)',
              fontSize: '32px',
              fontWeight: '800',
              color: timerColor,
              fontVariantNumeric: 'tabular-nums',
              whiteSpace: 'nowrap',
            }}>
              {timerValue}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
