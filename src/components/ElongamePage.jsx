import { useState, useEffect, useRef } from 'react'
import styles from './ElongamePage.module.scss'
import { generateGrid, checkWord } from '../utils/game'
import GameHeader from './GameHeader'
import GameBoard from './GameBoard'
import WordDisplay from './WordDisplay'
import WordActions from './WordActions'
import CountdownOverlay from './CountdownOverlay'
import ResultsModal from './ResultsModal'

export default function ElongamePage({ onGoHome, gameHistory, onGameEnd }) {
  const [phase, setPhase] = useState('idle') // idle | countdown | playing | gameOver
  const [round, setRound] = useState(1)
  const [reachedRound, setReachedRound] = useState(1)
  const [grid, setGrid] = useState(Array(25).fill(''))
  const [timeLeft, setTimeLeft] = useState(60000)
  const [typedIndices, setTypedIndices] = useState([])
  const [feedback, setFeedback] = useState(null)
  const [shaking, setShaking] = useState(false)
  const [roundWords, setRoundWords] = useState([])
  const [showResults, setShowResults] = useState(false)
  const [countdown, setCountdown] = useState(null)
  const intervalRef = useRef(null)
  const correctTimeoutRef = useRef(null)

  const gameActive = phase === 'playing'
  const isCountingDown = phase === 'countdown'
  const currentWord = typedIndices.map(i => grid[i]).join('')

  // Timer — restarts whenever playing begins or round advances
  useEffect(() => {
    if (phase !== 'playing') return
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
  }, [phase, round])

  // Game over when timer hits 0
  useEffect(() => {
    if (timeLeft === 0 && phase === 'playing') {
      setReachedRound(round)
      setPhase('gameOver')
      setShowResults(true)
      onGameEnd({ round, words: roundWords })
    }
  }, [timeLeft, phase])

  // Countdown sequence
  useEffect(() => {
    if (countdown === null) return
    const t = setTimeout(() => {
      if (countdown === 'Go!') {
        setGrid(generateGrid())
        setCountdown(null)
        setPhase('playing')
      } else if (countdown === 1) {
        setCountdown('Go!')
      } else {
        setCountdown(countdown - 1)
      }
    }, countdown === 'Go!' ? 800 : 1000)
    return () => clearTimeout(t)
  }, [countdown])

  function handleStart() {
    clearInterval(intervalRef.current)
    clearTimeout(correctTimeoutRef.current)
    setRound(1)
    setReachedRound(1)
    setTypedIndices([])
    setFeedback(null)
    setShaking(false)
    setRoundWords([])
    setShowResults(false)
    setGrid(Array(25).fill(''))
    setTimeLeft(60000)
    setPhase('countdown')
    setCountdown(3)
  }

  function handleLetterClick(index) {
    if (!gameActive || typedIndices.includes(index)) return
    if (typedIndices.length >= round) return
    setTypedIndices(prev => [...prev, index])
    setFeedback(null)
  }

  function handleClear() {
    setTypedIndices([])
    setFeedback(null)
  }

  function handleSubmit() {
    if (!gameActive || currentWord.length !== round) return
    if (checkWord(currentWord)) {
      setRoundWords(prev => [...prev, currentWord.toLowerCase()])
      setFeedback('correct')
      correctTimeoutRef.current = setTimeout(() => {
        setRound(r => r + 1)
        setGrid(generateGrid())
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
    clearTimeout(correctTimeoutRef.current)
    setReachedRound(round)
    setPhase('gameOver')
    setShowResults(true)
    onGameEnd({ round, words: roundWords })
  }

  return (
    <div className={styles.game} data-game="elongame">
      {showResults && (
        <ResultsModal
          round={reachedRound}
          usedWords={new Set(roundWords)}
          onClose={() => setShowResults(false)}
          gameHistory={gameHistory}
        />
      )}

      <button className={styles.btnHome} onClick={onGoHome}>← Home</button>

      <GameHeader title="Elongame" timeLeft={timeLeft} round={round} showScore={false} />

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

        {gameActive && (
          <p className={styles.roundHint}>
            Round {round} — find a {round}-letter word
          </p>
        )}

        <div className={styles.boardWrapper}>
          <GameBoard
            grid={grid}
            typedIndices={typedIndices}
            gameActive={gameActive}
            onLetterClick={handleLetterClick}
            allUsed={phase === 'gameOver'}
          />
          {isCountingDown && <CountdownOverlay countdown={countdown} />}
        </div>

        <WordDisplay
          currentWord={currentWord}
          feedback={feedback}
          shaking={shaking}
          onShakeEnd={handleShakeEnd}
        />

        <WordActions
          gameActive={gameActive}
          wordLength={currentWord.length}
          onClear={handleClear}
          onSubmit={handleSubmit}
          requiredLength={round}
        />
      </div>
    </div>
  )
}
