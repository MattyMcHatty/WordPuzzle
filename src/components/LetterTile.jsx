import styles from './LetterTile.module.scss'

export default function LetterTile({ letter, isUsed, isActive, onClick }) {
  const cls = [
    styles.tile,
    isUsed && styles.selected,
    isActive && !isUsed && styles.active,
  ].filter(Boolean).join(' ')

  return (
    <div onClick={onClick} className={cls}>
      {letter}
    </div>
  )
}
