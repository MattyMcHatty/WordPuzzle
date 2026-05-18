import { useState } from 'react'
import styles from './ResultsModal.module.scss'
import HistoryModal from './HistoryModal'

export default function ResultsModal({ score, round, usedWords, onClose, gameHistory }) {
  const [showHistory, setShowHistory] = useState(false)

  return (
    <div className={styles.overlay} onClick={onClose}>
      {showHistory && (
        <HistoryModal gameHistory={gameHistory} onClose={() => setShowHistory(false)} />
      )}

      <div className={styles.modal} onClick={e => e.stopPropagation()}>
        <h2 className={styles.heading}>Time's up!</h2>
        {round !== undefined
          ? <p className={styles.score}>You reached round {round}!</p>
          : <p className={styles.score}>Final score: {score}</p>
        }

        {usedWords.size > 0 ? (
          <>
            <p className={styles.wordsLabel}>Words played</p>
            <ul className={styles.wordsList}>
              {[...usedWords].map(word => (
                <li key={word} className={styles.wordTag}>{word}</li>
              ))}
            </ul>
          </>
        ) : (
          <p className={styles.noWords}>No words played.</p>
        )}

        <button className={styles.historyLink} onClick={() => setShowHistory(true)}>
          View game history
        </button>
      </div>
    </div>
  )
}
