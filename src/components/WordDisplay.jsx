import styles from './WordDisplay.module.scss'

function feedbackMessage(feedback, pointsEarned) {
  if (feedback === 'correct')   return pointsEarned > 0 ? `Correct! +${pointsEarned} point${pointsEarned === 1 ? '' : 's'}` : 'Correct!'
  if (feedback === 'duplicate') return 'Already played that word!'
  if (feedback === 'incorrect') return 'Not a valid word!'
  return ''
}

export default function WordDisplay({ currentWord, feedback, pointsEarned, shaking, onShakeEnd }) {
  const wordCls  = [styles.word,  feedback && styles[feedback]].filter(Boolean).join(' ')
  const feedCls  = [styles.feedback, feedback && styles[feedback]].filter(Boolean).join(' ')

  return (
    <div className={styles.container}>
      <div
        className={`${wordCls}${shaking ? ' shake' : ''}`}
        onAnimationEnd={onShakeEnd}
      >
        {currentWord || ' '}
      </div>
      <div className={feedCls}>
        {feedbackMessage(feedback, pointsEarned)}
      </div>
    </div>
  )
}
