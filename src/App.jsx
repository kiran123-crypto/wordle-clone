import React, { useState, useEffect, useCallback } from 'react'
import GameBoard from './components/GameBoard.jsx'
import Keyboard from './components/Keyboard.jsx'
import GameOverModal from './components/GameOverModal.jsx'
import { getRandomWord } from './words.js'
import { buildKeyStatuses } from './gameLogic.js'

const WORD_LENGTH = 5
const MAX_GUESSES = 6

export default function App() {
  const [solutionWord, setSolutionWord] = useState(() => getRandomWord())
  const [currentGuess, setCurrentGuess] = useState('')
  const [pastGuesses, setPastGuesses] = useState([])
  const [gameStatus, setGameStatus] = useState('IN_PROGRESS')
  const [message, setMessage] = useState('')

  // Transient toast message (e.g. "Not enough letters") that self-clears.
  useEffect(() => {
    if (!message) return
    const timer = setTimeout(() => setMessage(''), 1500)
    return () => clearTimeout(timer)
  }, [message])

  const submitGuess = useCallback(() => {
    if (currentGuess.length !== WORD_LENGTH) {
      setMessage('Not enough letters')
      return
    }

    const newPastGuesses = [...pastGuesses, currentGuess]
    setPastGuesses(newPastGuesses)
    setCurrentGuess('')

    if (currentGuess === solutionWord) {
      setGameStatus('WON')
    } else if (newPastGuesses.length >= MAX_GUESSES) {
      setGameStatus('LOST')
    }
  }, [currentGuess, pastGuesses, solutionWord])

  const handleKeyPress = useCallback(
    (key) => {
      if (gameStatus !== 'IN_PROGRESS') return

      if (key === 'ENTER') {
        submitGuess()
      } else if (key === 'BACKSPACE') {
        setCurrentGuess((prev) => prev.slice(0, -1))
      } else if (/^[A-Z]$/.test(key)) {
        setCurrentGuess((prev) => (prev.length < WORD_LENGTH ? prev + key : prev))
      }
    },
    [gameStatus, submitGuess]
  )

  // Physical keyboard listener.
  useEffect(() => {
    const handlePhysicalKeydown = (event) => {
      const key = event.key.toUpperCase()
      if (key === 'ENTER') {
        handleKeyPress('ENTER')
      } else if (key === 'BACKSPACE') {
        handleKeyPress('BACKSPACE')
      } else if (/^[A-Z]$/.test(key)) {
        handleKeyPress(key)
      }
    }

    window.addEventListener('keydown', handlePhysicalKeydown)
    return () => window.removeEventListener('keydown', handlePhysicalKeydown)
  }, [handleKeyPress])

  const handleRestart = () => {
    setSolutionWord(getRandomWord())
    setCurrentGuess('')
    setPastGuesses([])
    setGameStatus('IN_PROGRESS')
    setMessage('')
  }

  const keyStatuses = buildKeyStatuses(pastGuesses, solutionWord)

  return (
    <div className="app">
      <header className="app-header">
        <h1>WORDLE</h1>
      </header>

      {message && <div className="toast">{message}</div>}

      <GameBoard
        pastGuesses={pastGuesses}
        currentGuess={currentGuess}
        solutionWord={solutionWord}
      />

      <Keyboard onKeyPress={handleKeyPress} keyStatuses={keyStatuses} />

      <GameOverModal
        gameStatus={gameStatus}
        solutionWord={solutionWord}
        guessCount={pastGuesses.length}
        onRestart={handleRestart}
      />
    </div>
  )
}
