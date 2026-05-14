export default function LetterTile({ letter, isUsed, isActive, onClick, theme }) {
  return (
    <div
      onClick={onClick}
      style={{
        width: '64px',
        height: '64px',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        border: `2px solid ${isUsed ? theme.selectedBorder : theme.border}`,
        borderRadius: '6px',
        fontSize: '24px',
        fontWeight: 'bold',
        backgroundColor: isUsed ? theme.selectedBg : theme.tileBg,
        color: isUsed ? theme.selectedText : theme.tileText,
        userSelect: 'none',
        cursor: (isActive && !isUsed) ? 'pointer' : 'default',
        transform: isUsed ? 'translateY(-3px)' : 'none',
        boxShadow: isUsed ? `0 6px 0 ${theme.selectedShadow}` : 'none',
        transition: 'transform 0.1s, box-shadow 0.1s',
      }}
    >
      {letter}
    </div>
  )
}
