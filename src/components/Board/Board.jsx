import { useState } from 'react'
import Square from '../Square/Square.jsx'
import './Board.css'

const WINNING_LINES = [
  [0, 1, 2], // linhas
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6], // colunas
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8], // diagonais
  [2, 4, 6],
]

// Retorna o vencedor e as três casas da linha vencedora (ou null)
function calculateWinner(squares) {
  for (const line of WINNING_LINES) {
    const [a, b, c] = line
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return { player: squares[a], line }
    }
  }
  return null
}

function Board() {
  const [squares, setSquares] = useState(Array(9).fill(null))
  const [xIsNext, setXIsNext] = useState(true)

  const result = calculateWinner(squares)
  const winner = result?.player ?? null
  const winningLine = result?.line ?? []
  const isDraw = !winner && squares.every((square) => square !== null)

  function handleClick(index) {
    // Jogada inválida: casa ocupada ou partida encerrada
    if (squares[index] || winner) {
      return
    }

    const nextSquares = squares.slice()
    nextSquares[index] = xIsNext ? 'X' : 'O'
    setSquares(nextSquares)
    setXIsNext(!xIsNext)
  }

  function handleNewGame() {
    setSquares(Array(9).fill(null))
    setXIsNext(true)
  }

  let status
  if (winner) {
    status = `Vencedor: ${winner}`
  } else if (isDraw) {
    status = 'Empate'
  } else {
    status = `Próximo jogador: ${xIsNext ? 'X' : 'O'}`
  }

  return (
    <div className="board">
      <p className={`status${winner ? ' status-win' : ''}`}>{status}</p>

      <div className="board-grid">
        {squares.map((value, index) => (
          <Square
            key={index}
            value={value}
            highlighted={winningLine.includes(index)}
            onSquareClick={() => handleClick(index)}
          />
        ))}
      </div>

      <button type="button" className="new-game" onClick={handleNewGame}>
        Novo Jogo
      </button>
    </div>
  )
}

export default Board
