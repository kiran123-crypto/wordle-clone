import React from 'react'

/**
 * Tile renders a single letter cell.
 * `status` drives the CSS class (empty | tbd | correct | present | absent).
 */
export default function Tile({ letter, status }) {
  return (
    <div className={`tile tile-${status}`}>
      {letter}
    </div>
  )
}
