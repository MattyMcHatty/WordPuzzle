import styles from './ThemeToggle.module.scss'

export default function ThemeToggle({ isDark, onToggle }) {
  return (
    <div className={styles.toggle}>
      <span className={styles.icon}>☀</span>
      <div
        className={`${styles.track}${isDark ? ` ${styles.active}` : ''}`}
        onClick={onToggle}
      >
        <div className={`${styles.thumb}${isDark ? ` ${styles.active}` : ''}`} />
      </div>
      <span className={styles.icon}>🌙</span>
    </div>
  )
}
