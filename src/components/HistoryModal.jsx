import styles from './HistoryModal.module.scss'

export default function HistoryModal({ gameHistory, onClose }) {
  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modal} onClick={e => e.stopPropagation()}>
        <h2 className={styles.heading}>Game History</h2>

        {gameHistory.length === 0 ? (
          <p className={styles.empty}>No games played yet.</p>
        ) : (
          <div className={styles.list}>
            {gameHistory.map((game, i) => (
              <div key={i} className={`${styles.entry}${i < gameHistory.length - 1 ? ` ${styles.bordered}` : ''}`}>
                <ul className={styles.row}>
                  <li className={styles.gameScore}>
                    {game.round !== undefined ? `Round ${game.round}` : `${game.score} pts`}
                  </li>
                  {game.words.length === 0 ? (
                    <li className={styles.noWordsText}>— no words played</li>
                  ) : game.words.map(word => (
                    <li key={word} className={styles.wordTag}>{word}</li>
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
