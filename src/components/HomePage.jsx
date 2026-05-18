import styles from './HomePage.module.scss'
import ThemeToggle from './ThemeToggle'

export default function HomePage({ onSelectGame, isDark, onToggleTheme }) {
  return (
    <div className={styles.home}>
      <div className={styles.toggleWrapper}>
        <ThemeToggle isDark={isDark} onToggle={onToggleTheme} />
      </div>

      <h1 className={styles.title}>Word Puzzle</h1>

      <div className={styles.gameList}>
        <button onClick={() => onSelectGame('game')} className={styles.gameBtn}>
          Infinite Game
        </button>
        <button onClick={() => onSelectGame('elongame')} className={styles.gameBtn}>
          Elongame
        </button>
      </div>
    </div>
  )
}
