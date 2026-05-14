import LetterTile from './LetterTile'

export default function GameBoard({ grid, typedIndices, gameActive, onLetterClick, allUsed, theme }) {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 64px)', gap: '8px' }}>
      {grid.map((letter, i) => (
        <LetterTile
          key={i}
          letter={letter}
          isUsed={allUsed || typedIndices.includes(i)}
          isActive={gameActive}
          onClick={() => onLetterClick(i)}
          theme={theme}
        />
      ))}
    </div>
  )
}
