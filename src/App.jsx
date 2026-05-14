import { useState, useEffect, useRef } from 'react'
import './App.css'
import { generateGrid, checkWord, wordScore } from './utils/game'
import { themes } from './utils/theme'
import HomePage from './components/HomePage'
import ResultsModal from './components/ResultsModal'
import GameHeader from './components/GameHeader'
import GameBoard from './components/GameBoard'
import WordDisplay from './components/WordDisplay'
import WordActions from './components/WordActions'

function App() {
  const [screen, setScreen] = useState('home')
  const [isDark, setIsDark] = useState(false)
  const [grid, setGrid] = useState(Array(25).fill(''))
  const [timeLeft, setTimeLeft] = useState(30000)
  const [startCount, setStartCount] = useState(0)
  const [score, setScore] = useState(0)
  const [typedIndices, setTypedIndices] = useState([])
  const [feedback, setFeedback] = useState(null)
  const [shaking, setShaking] = useState(false)
  const [pointsEarned, setPointsEarned] = useState(0)
  const [usedWords, setUsedWords] = useState(new Set())
  const [showResults, setShowResults] = useState(false)
  const [gameHistory, setGameHistory] = useState([])
  const intervalRef = useRef(null)
  const correctTimeoutRef = useRef(null)

  const [countdown, setCountdown] = useState(null)

  const theme = isDark ? themes.dark : themes.light
  const isCountingDown = countdown !== null
  const gameActive = startCount > 0 && timeLeft > 0
  const currentWord = typedIndices.map(i => grid[i]).join('')

  useEffect(() => {
    if (startCount === 0) return
    clearInterval(intervalRef.current)
    setTimeLeft(30000)
    intervalRef.current = setInterval(() => {
      setTimeLeft(t => {
        if (t <= 10) {
          clearInterval(intervalRef.current)
          return 0
        }
        return t - 10
      })
    }, 10)
    return () => clearInterval(intervalRef.current)
  }, [startCount])

  useEffect(() => {
    if (timeLeft === 0 && startCount > 0) {
      setShowResults(true)
      setGameHistory(prev => [{ score, words: [...usedWords] }, ...prev].slice(0, 10))
    }
  }, [timeLeft, startCount])

  useEffect(() => {
    if (countdown === null) return
    const t = setTimeout(() => {
      if (countdown === 'Go!') {
        setGrid(generateGrid())
        setCountdown(null)
        setStartCount(c => c + 1)
      } else if (countdown === 1) {
        setCountdown('Go!')
      } else {
        setCountdown(countdown - 1)
      }
    }, countdown === 'Go!' ? 800 : 1000)
    return () => clearTimeout(t)
  }, [countdown])

  function handleStart() {
    setGrid(Array(25).fill(''))
    setTimeLeft(30000)
    clearTimeout(correctTimeoutRef.current)
    setScore(0)
    setTypedIndices([])
    setFeedback(null)
    setShaking(false)
    setPointsEarned(0)
    setUsedWords(new Set())
    setShowResults(false)
    setCountdown(3)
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
    if (checkWord(currentWord)) {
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

  function handleGiveUp() {
    clearInterval(intervalRef.current)
    setTimeLeft(0)
  }

  function handleGoHome() {
    clearInterval(intervalRef.current)
    clearTimeout(correctTimeoutRef.current)
    setGrid(Array(25).fill(''))
    setTimeLeft(30000)
    setStartCount(0)
    setScore(0)
    setTypedIndices([])
    setFeedback(null)
    setShaking(false)
    setPointsEarned(0)
    setUsedWords(new Set())
    setShowResults(false)
    setCountdown(null)
    setScreen('home')
  }

  if (screen === 'home') {
    return (
      <HomePage
        onSelectGame={() => setScreen('game')}
        isDark={isDark}
        onToggleTheme={() => setIsDark(d => !d)}
        theme={theme}
      />
    )
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', height: '100vh', position: 'relative', backgroundColor: theme.bg }}>
      {showResults && (
        <ResultsModal score={score} usedWords={usedWords} onClose={() => setShowResults(false)} theme={theme} gameHistory={gameHistory} />
      )}

      <button
        onClick={handleGoHome}
        style={{
          position: 'absolute',
          top: '20px',
          left: '20px',
          padding: '8px 16px',
          fontSize: '14px',
          fontWeight: '700',
          backgroundColor: 'transparent',
          color: theme.textMuted,
          border: `2px solid ${theme.border}`,
          borderRadius: '8px',
          cursor: 'pointer',
        }}
      >
        ← Home
      </button>

      <GameHeader
        score={score}
        timeLeft={timeLeft}
        isCountingDown={isCountingDown}
        countdown={countdown}
        theme={theme}
      />

      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flex: 1, gap: '16px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', width: '352px' }}>
          <button
            onClick={handleStart}
            disabled={gameActive || isCountingDown}
            style={{
              padding: '10px 28px',
              fontSize: '16px',
              fontWeight: 'bold',
              backgroundColor: '#22c55e',
              color: '#fff',
              border: 'none',
              borderRadius: '8px',
              cursor: (gameActive || isCountingDown) ? 'not-allowed' : 'pointer',
              opacity: (gameActive || isCountingDown) ? 0.5 : 1,
            }}
          >
            Play
          </button>
          <button
            onClick={handleGiveUp}
            disabled={!gameActive || isCountingDown}
            style={{
              padding: '10px 28px',
              fontSize: '16px',
              fontWeight: 'bold',
              backgroundColor: '#ef4444',
              color: '#fff',
              border: 'none',
              borderRadius: '8px',
              cursor: (gameActive && !isCountingDown) ? 'pointer' : 'not-allowed',
              opacity: (gameActive && !isCountingDown) ? 1 : 0.5,
            }}
          >
            Give Up
          </button>
        </div>

        <GameBoard
          grid={grid}
          typedIndices={typedIndices}
          gameActive={gameActive}
          onLetterClick={handleLetterClick}
          allUsed={startCount > 0 && timeLeft === 0}
          theme={theme}
        />

        <WordDisplay
          currentWord={currentWord}
          feedback={feedback}
          pointsEarned={pointsEarned}
          shaking={shaking}
          onShakeEnd={handleShakeEnd}
          theme={theme}
        />

        <WordActions
          gameActive={gameActive}
          wordLength={currentWord.length}
          onClear={handleClear}
          onSubmit={handleSubmit}
        />
      </div>
    </div>
  )
}

export default App
