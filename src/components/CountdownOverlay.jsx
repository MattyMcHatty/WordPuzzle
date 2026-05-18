import styles from './CountdownOverlay.module.scss'

export default function CountdownOverlay({ countdown }) {
  const isGo = countdown === 'Go!'
  return (
    <div className={styles.overlay}>
      <span className={isGo ? styles.go : styles.number}>{countdown}</span>
    </div>
  )
}
