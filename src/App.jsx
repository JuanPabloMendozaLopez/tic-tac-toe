import { useState } from "react"
import confetti from 'canvas-confetti'

import './App.css'

import Square from '@/components/Square'
import Turn from '@/components/Turn'
import WinnerModal from '@/components/WinnerModal'

import { TURNS, WINNER_COMBOS } from "./constants/game.js"
import { checkWinner, checkDraw } from "./logic/board.js"


function App() {

  const [board, setBoard] = useState(Array(9).fill(null))
  const [turn, setTurn] = useState(TURNS.X)
  const [winner, setWinner] = useState(null)

  const updateBoard = (index) => {
    if (board[index] || winner) return
    const newBoard = [...board]
    newBoard[index] = turn
    setBoard(newBoard)
    const newTurn = turn === TURNS.X ? TURNS.O : TURNS.X
    setTurn(newTurn)
    const newWinner = checkWinner(newBoard)
    const isDraw = checkDraw(newBoard)
    if (newWinner) {
        confetti()
        setWinner(newWinner)
    } else if (isDraw) {
        setWinner(false)
    }
  }

  const resetGame = () => {
    setBoard(Array(9).fill(null))
    setWinner(null)
    const newTurn = turn === TURNS.X ? TURNS.O : TURNS.X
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
              updateBoard={updateBoard}>
                {cell}
              </Square>
            })
          }
        </section>
        <Turn initialTurn={turn} turns={TURNS}></Turn>
        {
          winner !== null && (
            <WinnerModal initialWinner={winner} resetGame={resetGame}></WinnerModal>
          )
        }
      </main>
    </>
  )
}

export default App
