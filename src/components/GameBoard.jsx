import styles from './GameBoard.module.scss'
import LetterTile from './LetterTile'

export default function GameBoard({ grid, typedIndices, gameActive, onLetterClick, allUsed }) {
  return (
    <div className={styles.grid}>
      {grid.map((letter, i) => (
        <LetterTile
          key={i}
          letter={letter}
          isUsed={allUsed || typedIndices.includes(i)}
          isActive={gameActive}
          onClick={() => onLetterClick(i)}
        />
      ))}
    </div>
  )
}
