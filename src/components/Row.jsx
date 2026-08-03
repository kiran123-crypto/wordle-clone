import React from 'react'
import Tile from './Tile.jsx'
import { STATUS } from '../gameLogic.js'

const ROW_LENGTH = 5

/**
 * Row renders one attempt: either a completed guess (with evaluated statuses),
 * the row currently being typed (letters filled, no color yet), or a fully
 * empty future row.
 */
export default function Row({ guess = '', statuses = null, isActive = false }) {
  const letters = guess.padEnd(ROW_LENGTH, ' ').split('').slice(0, ROW_LENGTH)

  return (
    <div className={`row ${isActive ? 'row-active' : ''}`}>
      {letters.map((letter, i) => {
        let status = STATUS.EMPTY
        if (statuses) {
          status = statuses[i]
        } else if (letter.trim() !== '') {
          status = STATUS.TBD
        }
        return <Tile key={i} letter={letter.trim()} status={status} />
      })}
    </div>
  )
}
