import React from 'react'
import Row from './Row.jsx'
import { evaluateGuess } from '../gameLogic.js'

const MAX_GUESSES = 6

/**
 * GameBoard renders the full 6x5 matrix: completed rows (evaluated),
 * the in-progress active row, and remaining empty rows.
 */
export default function GameBoard({ pastGuesses, currentGuess, solutionWord }) {
  const rows = []

  for (let i = 0; i < MAX_GUESSES; i++) {
    if (i < pastGuesses.length) {
      const guess = pastGuesses[i]
      rows.push(
        <Row key={i} guess={guess} statuses={evaluateGuess(guess, solutionWord)} />
      )
    } else if (i === pastGuesses.length) {
      rows.push(<Row key={i} guess={currentGuess} isActive />)
    } else {
      rows.push(<Row key={i} guess="" />)
    }
  }

  return <div className="game-board">{rows}</div>
}
