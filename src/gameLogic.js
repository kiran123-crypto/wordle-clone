//kiran shiwakoti
export const STATUS = {
  CORRECT: 'correct',
  PRESENT: 'present',
  ABSENT: 'absent',
  EMPTY: 'empty',
  TBD: 'tbd',
}

/**
 * Evaluates a guess against the solution word using classic Wordle rules.
 * Correctly handles duplicate letters via a two-pass algorithm:
 *  1. Mark exact (green) matches first and consume them from the letter pool.
 *  2. Mark present (yellow) matches from what remains in the pool, left to right.
 * Returns an array of statuses, one per letter position.
 */
export function evaluateGuess(guess, solution) {
  const guessLetters = guess.toUpperCase().split('')
  const solutionLetters = solution.toUpperCase().split('')
  const result = new Array(guessLetters.length).fill(STATUS.ABSENT)

  // Pool of letters in the solution not yet claimed by a green match.
  const letterPool = {}
  solutionLetters.forEach((letter) => {
    letterPool[letter] = (letterPool[letter] || 0) + 1
  })

  // Pass 1: greens
  guessLetters.forEach((letter, i) => {
    if (solutionLetters[i] === letter) {
      result[i] = STATUS.CORRECT
      letterPool[letter] -= 1
    }
  })

  // Pass 2: yellows / grays
  guessLetters.forEach((letter, i) => {
    if (result[i] === STATUS.CORRECT) return
    if (letterPool[letter] > 0) {
      result[i] = STATUS.PRESENT
      letterPool[letter] -= 1
    } else {
      result[i] = STATUS.ABSENT
    }
  })

  return result
}

/**
 * Builds a map of letter -> best-known status for syncing the on-screen keyboard.
 * Priority: CORRECT > PRESENT > ABSENT, so a letter never downgrades once green.
 */
export function buildKeyStatuses(pastGuesses, solution) {
  const priority = { [STATUS.ABSENT]: 0, [STATUS.PRESENT]: 1, [STATUS.CORRECT]: 2 }
  const keyStatuses = {}

  pastGuesses.forEach((guess) => {
    const evaluation = evaluateGuess(guess, solution)
    guess.toUpperCase().split('').forEach((letter, i) => {
      const status = evaluation[i]
      const current = keyStatuses[letter]
      if (!current || priority[status] > priority[current]) {
        keyStatuses[letter] = status
      }
    })
  })
  return keyStatuses
}
