import ThemeToggle from './ThemeToggle'

export default function HomePage({ onSelectGame, isDark, onToggleTheme, theme }) {
  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      height: '100vh',
      backgroundColor: theme.bg,
      position: 'relative',
      gap: '48px',
    }}>
      <div style={{ position: 'absolute', top: '20px', right: '20px' }}>
        <ThemeToggle isDark={isDark} onToggle={onToggleTheme} theme={theme} />
      </div>

      <h1 style={{
        margin: 0,
        fontSize: '52px',
        fontWeight: '800',
        letterSpacing: '4px',
        textTransform: 'uppercase',
        color: theme.text,
      }}>
        Word Puzzle
      </h1>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', width: '260px' }}>
        <button
          onClick={onSelectGame}
          style={{
            padding: '18px 24px',
            fontSize: '16px',
            fontWeight: '700',
            backgroundColor: theme.tileBg,
            color: theme.tileText,
            border: 'none',
            borderRadius: '10px',
            cursor: 'pointer',
            letterSpacing: '1px',
            textTransform: 'uppercase',
          }}
        >
          Infinite Game
        </button>
      </div>
    </div>
  )
}
