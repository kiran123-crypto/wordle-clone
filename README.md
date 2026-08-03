# Wordle Clone (React)

A fully functional clone of the popular word-guessing game Wordle, built with
React (function components + hooks) and Vite.

## Features
- 6x5 guess grid (`GameBoard` → `Row` → `Tile`)
- Physical keyboard input (`keydown` listener) and clickable on-screen `Keyboard`
- Input validation: letters only, 5-character max per row, working Backspace/Enter
- Classic green / yellow / gray tile evaluation, including correct handling of
  duplicate letters
- On-screen keyboard keys sync to the same color feedback
- Win/loss detection with a game-over modal that reveals the solution on a loss
- "Play Again" restart flow that picks a new random solution word

## Project Structure
```
src/
  components/
    Tile.jsx           # single letter cell
    Row.jsx             # one guess row (5 tiles)
    GameBoard.jsx        # the 6-row grid
    Keyboard.jsx          # on-screen virtual keyboard
    GameOverModal.jsx      # win/loss modal
  gameLogic.js          # evaluateGuess() + buildKeyStatuses() (pure functions)
  words.js              # solution word list + random picker
  App.jsx                # centralized game state + keydown handling
  index.css              # all styling / color states
  main.jsx               # React root
```

## Getting Started

```bash
npm install
npm run dev
```

Then open the printed local URL (usually http://localhost:5173) in your browser.

### Build for production
```bash
npm run build
npm run preview
```

## How to Play
- Type any 5-letter guess using your physical keyboard or the on-screen keys.
- Press Enter to submit a guess (or click the ENTER key).
- Press Backspace to delete the last letter (or click the ⌫ key).
- Tiles turn green (correct spot), yellow (wrong spot, letter is in the word),
  or gray (letter not in the word) after each submitted guess.
- You have 6 attempts to guess the hidden 5-letter word.
