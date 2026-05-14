const WORD_COLOR = {
  correct: '#22c55e',
  incorrect: '#ef4444',
  duplicate: '#f97316',
}

const FEEDBACK_COLOR = {
  correct: '#22c55e',
  duplicate: '#f97316',
  incorrect: '#ef4444',
}

function feedbackMessage(feedback, pointsEarned) {
  if (feedback === 'correct') return `Correct! +${pointsEarned} point${pointsEarned === 1 ? '' : 's'}`
  if (feedback === 'duplicate') return 'Already played that word!'
  if (feedback === 'incorrect') return 'Not a valid word!'
  return ''
}

export default function WordDisplay({ currentWord, feedback, pointsEarned, shaking, onShakeEnd, theme }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px' }}>
      <div
        className={shaking ? 'shake' : ''}
        onAnimationEnd={onShakeEnd}
        style={{
          fontSize: '28px',
          fontWeight: 'bold',
          letterSpacing: '4px',
          minHeight: '40px',
          color: WORD_COLOR[feedback] ?? theme.text,
        }}
      >
        {currentWord || ' '}
      </div>
      <div style={{
        fontSize: '14px',
        fontWeight: 'bold',
        minHeight: '20px',
        color: FEEDBACK_COLOR[feedback] ?? 'transparent',
      }}>
        {feedbackMessage(feedback, pointsEarned)}
      </div>
    </div>
  )
}
