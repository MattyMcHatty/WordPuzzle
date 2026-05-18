import styles from './GameHeader.module.scss'

export default function GameHeader({ score, timeLeft, title = 'Infinite Game', round, showScore = true }) {
  const timerCls = `${styles.timerValue}${timeLeft <= 10000 ? ` ${styles.urgent}` : ''}`

  return (
    <div className={styles.header}>
      <h1 className={styles.title}>{title}</h1>

      <div className={styles.statBar}>
        {round !== undefined && (
          <>
            <div className={styles.stat}>
              <div className={styles.statLabel}>Round</div>
              <div className={styles.statValue}>{round}</div>
            </div>
            <div className={styles.divider} />
          </>
        )}

        {showScore && (
          <>
            <div className={styles.stat}>
              <div className={styles.statLabel}>Score</div>
              <div className={styles.statValue}>{score}</div>
            </div>
            <div className={styles.divider} />
          </>
        )}



        <div className={styles.stat}>
          <div className={styles.statLabel}>Time</div>
          <div className={styles.timerWrapper}>
            <div className={timerCls}>
              {(timeLeft / 1000).toFixed(2)}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
