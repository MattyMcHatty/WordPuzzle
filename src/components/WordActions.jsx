import styles from './WordActions.module.scss'

export default function WordActions({ gameActive, wordLength, onClear, onSubmit, requiredLength = null }) {
  const canSubmit = requiredLength !== null ? wordLength === requiredLength : wordLength >= 3

  return (
    <div className={styles.actions}>
      <button
        onClick={onClear}
        disabled={!gameActive}
        className={styles.btnClear}
      >
        Clear
      </button>
      <button
        onClick={onSubmit}
        disabled={!gameActive || !canSubmit}
        className={styles.btnSubmit}
      >
        Submit Word
      </button>
    </div>
  )
}
