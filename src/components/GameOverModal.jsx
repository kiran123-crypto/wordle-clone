import React from 'react'

/**
 * Modal shown when the game ends. Reveals the solution on a loss,
 * congratulates the player on a win, and offers a restart action.
 */
export default function GameOverModal({ gameStatus, solutionWord, guessCount, onRestart }) {
  if (gameStatus === 'IN_PROGRESS') return null

  const won = gameStatus === 'WON'

  return (
    <div className="modal-overlay">
      <div className="modal">
        <h2>{won ? '🎉 You Won!' : '😔 Game Over'}</h2>
        {won ? (
          <p>You guessed <strong>{solutionWord}</strong> in {guessCount} {guessCount === 1 ? 'try' : 'tries'}.</p>
        ) : (
          <p>The word was <strong>{solutionWord}</strong>. Better luck next time!</p>
        )}
        <button className="restart-btn" onClick={onRestart} type="button">
          Play Again
        </button>
      </div>
    </div>
  )
}
