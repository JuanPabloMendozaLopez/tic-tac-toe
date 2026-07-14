import { useState } from "react"
import confetti from 'canvas-confetti'

const turns = {

  X: "✖",
  O: "⭘"

}

const winner_combos = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
]

const Square = ({ children, isSelected, updateBoard, index }) => {

  const square = `square ${isSelected ? 'is-selected' : ''}`

  const handleClick = () => {
    updateBoard(index)
  }

  return (
    <div onClick={isSelected ? null : handleClick} className={square}>
        {children}
    </div>
  )

}


function App() {

  const [board, setBoard] = useState(Array(9).fill(null))
  const [turn, setTurn] = useState(turns.X)
  const [winner, setWinner] = useState(null)

  const checkWinner = (boardToCheck) => {

    for(const combo of winner_combos) {

      const [a, b, c] = combo

      if (
        boardToCheck[a] &&
        boardToCheck[a] == boardToCheck[b] &&
        boardToCheck[a] == boardToCheck[c]
      ) {
        return turn
      }

    }

    return null

  }

  const checkDraw = (boardToCheck) => {

    return (
      checkWinner(boardToCheck) === null &&
      !boardToCheck.includes(null)
    )

  }

  const updateBoard = (index) => {
    if (board[index] || winner) return
    const newBoard = [...board]
    newBoard[index] = turn
    setBoard(newBoard)
    const newWinner = checkWinner(newBoard)
    const isDraw = checkDraw(newBoard)
    if (newWinner) {
      confetti()
      setWinner(newWinner)
    } else if (isDraw) {
      setWinner(false)
    } else {
      const newTurn = turn === turns.X ? turns.O : turns.X
      setTurn(newTurn)
    }
  }

  const resetGame = () => {
    setBoard(Array(9).fill(null))
    setWinner(null)
    const newTurn = turn === turns.X ? turns.O : turns.X
    setTurn(newTurn)
  }

  return (
    <>
      <main className="board">
        
        <section className="game">
        {
          board.map((cell, index) => {
            return <Square 
            key={index}
            index={index}
            updateBoard={updateBoard}
            >
              {cell}
            </Square>
          })
        }
        </section>

        <section className="turn">
          <Square isSelected={turn === turns.X}>
            {turns.X}
          </Square>
          <Square isSelected={turn === turns.O}>
            {turns.O}
          </Square>
        </section>
        {

          winner !== null && (
            <section className="winner">
              <div className="text">
                <h2>
                  {winner === false ? 'Es un empate' : `El ganador es ${winner}`}
                </h2>
                <div className="divider" />
                <div className="action">
                  <button onClick={resetGame} aria-label="Empezar de nuevo">↻</button>
                  <span>Jugar de nuevo</span>
                </div>
              </div>
            </section>
          )

        }
      </main>
    </>
  )
}

export default App
