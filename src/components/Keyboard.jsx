import React from 'react'

const ROW_1 = ['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P']
const ROW_2 = ['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L']
const ROW_3 = ['ENTER', 'Z', 'X', 'C', 'V', 'B', 'N', 'M', 'BACKSPACE']

/**
 * On-screen virtual keyboard. Keys are colorized using the same
 * green / yellow / gray status map derived from past guesses, so the
 * player can see at a glance which letters are dead or still in play.
 */
export default function Keyboard({ onKeyPress, keyStatuses }) {
  const renderKey = (key) => {
    const isSpecial = key === 'ENTER' || key === 'BACKSPACE'
    const status = keyStatuses[key]
    const label = key === 'BACKSPACE' ? '⌫' : key

    return (
      <button
        key={key}
        className={`key ${isSpecial ? 'key-wide' : ''} ${status ? `key-${status}` : ''}`}
        onClick={() => onKeyPress(key)}
        type="button"
        aria-label={key}
      >
        {label}
      </button>
    )
  }

  return (
    <div className="keyboard">
      <div className="keyboard-row">{ROW_1.map(renderKey)}</div>
      <div className="keyboard-row">{ROW_2.map(renderKey)}</div>
      <div className="keyboard-row">{ROW_3.map(renderKey)}</div>
    </div>
  )
}
