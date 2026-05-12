import { useState, useEffect, useRef } from 'react'
import './App.css'
import wordList from 'an-array-of-english-words'

const wordSet = new Set(wordList)

const VOWELS = 'AEIOU'
const CONSONANTS = 'BCDFGHJKLMNPQRSTVWXYZ'

function randomFrom(str) {
  return str[Math.floor(Math.random() * str.length)]
}

function generateGrid() {
  const letters = [
    ...Array.from({ length: 8 }, () => randomFrom(VOWELS)),
    ...Array.from({ length: 17 }, () => randomFrom(CONSONANTS)),
  ]
  for (let i = letters.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [letters[i], letters[j]] = [letters[j], letters[i]]
  }
  return letters
}

function checkWord(word) {
  return wordSet.has(word.toLowerCase())
}

function wordScore(length) {
  let a = 1, b = 2
  for (let i = 3; i < length; i++) [a, b] = [b, a + b]
  return length >= 3 ? a : 0
}

function App() {
  const [grid, setGrid] = useState(Array(25).fill(''))
  const [timeLeft, setTimeLeft] = useState(30000)
  const [startCount, setStartCount] = useState(0)
  const [score, setScore] = useState(0)
  const [typedIndices, setTypedIndices] = useState([])
  const [feedback, setFeedback] = useState(null)
  const [shaking, setShaking] = useState(false)
  const [pointsEarned, setPointsEarned] = useState(0)
  const [usedWords, setUsedWords] = useState(new Set())
  const intervalRef = useRef(null)
  const correctTimeoutRef = useRef(null)

  const gameActive = startCount > 0 && timeLeft > 0
  const [showResults, setShowResults] = useState(false)
  const gameOver = showResults
  const currentWord = typedIndices.map(i => grid[i]).join('')

  useEffect(() => {
    if (startCount === 0) return
    clearInterval(intervalRef.current)
    setTimeLeft(30000)
    intervalRef.current = setInterval(() => {
      setTimeLeft(t => {
        if (t <= 10) {
          clearInterval(intervalRef.current)
          setShowResults(true)
          return 0
        }
        return t - 10
      })
    }, 10)
    return () => clearInterval(intervalRef.current)
  }, [startCount])

  function handleStart() {
    setGrid(generateGrid())
    setStartCount(c => c + 1)
    clearTimeout(correctTimeoutRef.current)
    setScore(0)
    setTypedIndices([])
    setFeedback(null)
    setShaking(false)
    setPointsEarned(0)
    setUsedWords(new Set())
    setShowResults(false)
  }

  function handleLetterClick(index) {
    if (!gameActive || typedIndices.includes(index)) return
    setTypedIndices(prev => [...prev, index])
    setFeedback(null)
  }

  function handleClear() {
    setTypedIndices([])
    setFeedback(null)
  }

  function handleSubmit() {
    if (!gameActive || currentWord.length < 3) return
    const lower = currentWord.toLowerCase()
    if (usedWords.has(lower)) {
      setFeedback('duplicate')
      setShaking(true)
      return
    }
    const valid = checkWord(currentWord)
    if (valid) {
      const pts = wordScore(currentWord.length)
      setScore(s => s + pts)
      setPointsEarned(pts)
      setUsedWords(prev => new Set(prev).add(lower))
      setFeedback('correct')
      correctTimeoutRef.current = setTimeout(() => {
        setTypedIndices([])
        setFeedback(null)
      }, 600)
    } else {
      setFeedback('incorrect')
      setShaking(true)
    }
  }

  function handleShakeEnd() {
    setShaking(false)
    setTypedIndices([])
    setFeedback(null)
  }

  const timerColor = timeLeft <= 10000 ? '#ef4444' : '#111'
  const display = (timeLeft / 1000).toFixed(2)

  const wordColor = {
    correct: '#22c55e',
    incorrect: '#ef4444',
    duplicate: '#f97316',
  }[feedback] ?? '#111'

  const feedbackMessage = feedback === 'correct'
    ? `Correct! +${pointsEarned} point${pointsEarned === 1 ? '' : 's'}`
    : feedback === 'duplicate' ? 'Already played that word!'
    : feedback === 'incorrect' ? 'Not a valid word!'
    : ''

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', height: '100vh', position: 'relative' }}>

      {gameOver && (
        <div
          onClick={() => setShowResults(false)}
          style={{
            position: 'absolute',
            inset: 0,
            backgroundColor: 'rgba(0,0,0,0.6)',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            zIndex: 10,
            padding: '0 32px',
            boxSizing: 'border-box',
          }}>
          <div
            onClick={e => e.stopPropagation()}
            style={{
              backgroundColor: '#fff',
              borderRadius: '16px',
              padding: '40px',
              minWidth: '320px',
              maxWidth: '480px',
              width: '100%',
              textAlign: 'center',
              boxShadow: '0 20px 60px rgba(0,0,0,0.4)',
            }}>
            <h2 style={{ margin: '0 0 8px', fontSize: '32px', color: '#111' }}>Time's up!</h2>
            <p style={{ fontSize: '22px', fontWeight: 'bold', color: '#111', margin: '0 0 24px' }}>
              Final score: {score}
            </p>
            {usedWords.size > 0 ? (
              <>
                <p style={{ fontWeight: 'bold', color: '#555', margin: '0 0 12px', textTransform: 'uppercase', fontSize: '13px', letterSpacing: '1px' }}>
                  Words played
                </p>
                <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 28px', display: 'flex', flexWrap: 'wrap', gap: '8px', justifyContent: 'center' }}>
                  {[...usedWords].map(word => (
                    <li key={word} style={{
                      backgroundColor: '#f0fdf4',
                      border: '1px solid #86efac',
                      borderRadius: '6px',
                      padding: '4px 12px',
                      fontSize: '16px',
                      fontWeight: 'bold',
                      color: '#166534',
                      textTransform: 'uppercase',
                    }}>
                      {word}
                    </li>
                  ))}
                </ul>
              </>
            ) : (
              <p style={{ color: '#888', margin: '0' }}>No words played.</p>
            )}
          </div>
        </div>
      )}

      <div style={{ fontSize: '28px', fontWeight: 'bold', paddingTop: '20px', color: '#111' }}>
        Score: {score}
      </div>
      <div style={{ fontSize: '48px', fontWeight: 'bold', padding: '8px 0 20px', color: timerColor, fontVariantNumeric: 'tabular-nums' }}>
        {display}
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flex: 1, gap: '16px' }}>
        <button onClick={handleStart} style={{
          padding: '10px 28px',
          fontSize: '16px',
          fontWeight: 'bold',
          backgroundColor: '#22c55e',
          color: '#fff',
          border: 'none',
          borderRadius: '8px',
          cursor: 'pointer',
        }}>
          Play
        </button>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 64px)', gap: '8px' }}>
          {grid.map((letter, i) => {
            const used = typedIndices.includes(i)
            return (
              <div
                key={i}
                onClick={() => handleLetterClick(i)}
                style={{
                  width: '64px',
                  height: '64px',
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                  border: `2px solid ${used ? '#93c5fd' : '#555'}`,
                  borderRadius: '6px',
                  fontSize: '24px',
                  fontWeight: 'bold',
                  backgroundColor: used ? '#bfdbfe' : '#1a1a1a',
                  color: used ? '#1e3a5f' : '#fff',
                  userSelect: 'none',
                  cursor: (gameActive && !used) ? 'pointer' : 'default',
                  transform: used ? 'translateY(-3px)' : 'none',
                  boxShadow: used ? '0 6px 0 #3b82f6' : 'none',
                  transition: 'transform 0.1s, box-shadow 0.1s',
                }}
              >
                {letter}
              </div>
            )
          })}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px' }}>
          <div
            className={shaking ? 'shake' : ''}
            onAnimationEnd={handleShakeEnd}
            style={{ fontSize: '28px', fontWeight: 'bold', letterSpacing: '4px', minHeight: '40px', color: wordColor }}
          >
            {currentWord || ' '}
          </div>
          <div style={{ fontSize: '14px', fontWeight: 'bold', minHeight: '20px', color: feedback === 'correct' ? '#22c55e' : feedback === 'duplicate' ? '#f97316' : '#ef4444' }}>
            {feedbackMessage}
          </div>
        </div>

        <div style={{ display: 'flex', gap: '10px' }}>
          <button
            onClick={handleClear}
            disabled={!gameActive}
            style={{
              padding: '8px 20px',
              fontSize: '15px',
              fontWeight: 'bold',
              backgroundColor: '#6b7280',
              color: '#fff',
              border: 'none',
              borderRadius: '8px',
              cursor: gameActive ? 'pointer' : 'not-allowed',
              opacity: gameActive ? 1 : 0.5,
            }}
          >
            Clear
          </button>
          <button
            onClick={handleSubmit}
            disabled={!gameActive || currentWord.length < 3}
            style={{
              padding: '8px 20px',
              fontSize: '15px',
              fontWeight: 'bold',
              backgroundColor: '#3b82f6',
              color: '#fff',
              border: 'none',
              borderRadius: '8px',
              cursor: (gameActive && currentWord.length >= 3) ? 'pointer' : 'not-allowed',
              opacity: (gameActive && currentWord.length >= 3) ? 1 : 0.5,
            }}
          >
            Submit Word
          </button>
        </div>
      </div>
    </div>
  )
}

export default App
