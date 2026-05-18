import { useState, useEffect, useLayoutEffect, useRef } from 'react'
import styles from './App.module.scss'
import { generateGrid, checkWord, wordScore } from './utils/game'
import HomePage from './components/HomePage'
import ResultsModal from './components/ResultsModal'
import GameHeader from './components/GameHeader'
import GameBoard from './components/GameBoard'
import CountdownOverlay from './components/CountdownOverlay'
import WordDisplay from './components/WordDisplay'
import WordActions from './components/WordActions'
import ElongamePage from './components/ElongamePage'

function App() {
  const [screen, setScreen] = useState('home')
  const [isDark, setIsDark] = useState(false)
  const [grid, setGrid] = useState(Array(25).fill(''))
  const [timeLeft, setTimeLeft] = useState(60000)
  const [startCount, setStartCount] = useState(0)
  const [score, setScore] = useState(0)
  const [typedIndices, setTypedIndices] = useState([])
  const [feedback, setFeedback] = useState(null)
  const [shaking, setShaking] = useState(false)
  const [pointsEarned, setPointsEarned] = useState(0)
  const [usedWords, setUsedWords] = useState(new Set())
  const [showResults, setShowResults] = useState(false)
  const [gameHistory, setGameHistory] = useState([])
  const [elongameHistory, setElongameHistory] = useState([])
  const [countdown, setCountdown] = useState(null)
  const intervalRef = useRef(null)
  const correctTimeoutRef = useRef(null)

  const isCountingDown = countdown !== null
  const gameActive = startCount > 0 && timeLeft > 0
  const currentWord = typedIndices.map(i => grid[i]).join('')

  useLayoutEffect(() => {
    document.documentElement.dataset.theme = isDark ? 'dark' : 'light'
  }, [isDark])

  useEffect(() => {
    if (startCount === 0) return
    clearInterval(intervalRef.current)
    setTimeLeft(60000)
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
    setTimeLeft(60000)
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
    setTimeLeft(60000)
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
        onSelectGame={name => setScreen(name)}
        isDark={isDark}
        onToggleTheme={() => setIsDark(d => !d)}
      />
    )
  }

  if (screen === 'elongame') {
    return (
      <ElongamePage
        onGoHome={() => setScreen('home')}
        gameHistory={elongameHistory}
        onGameEnd={entry => setElongameHistory(prev => [entry, ...prev].slice(0, 10))}
      />
    )
  }

  return (
    <div className={styles.game}>
      {showResults && (
        <ResultsModal score={score} usedWords={usedWords} onClose={() => setShowResults(false)} gameHistory={gameHistory} />
      )}

      <button className={styles.btnHome} onClick={handleGoHome}>← Home</button>

      <GameHeader score={score} timeLeft={timeLeft} />

      <div className={styles.content}>
        <div className={styles.btnRow}>
          <button
            className={styles.btnPlay}
            onClick={handleStart}
            disabled={gameActive || isCountingDown}
          >
            Play
          </button>
          <button
            className={styles.btnGiveUp}
            onClick={handleGiveUp}
            disabled={!gameActive || isCountingDown}
          >
            Give Up
          </button>
        </div>

        <div className={styles.boardWrapper}>
          <GameBoard
            grid={grid}
            typedIndices={typedIndices}
            gameActive={gameActive}
            onLetterClick={handleLetterClick}
            allUsed={startCount > 0 && timeLeft === 0}
          />
          {isCountingDown && <CountdownOverlay countdown={countdown} />}
        </div>

        <WordDisplay
          currentWord={currentWord}
          feedback={feedback}
          pointsEarned={pointsEarned}
          shaking={shaking}
          onShakeEnd={handleShakeEnd}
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
