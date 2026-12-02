import './Square.css'

function Square({ value, onSquareClick }) {
  return (
    <button type="button" className="square" onClick={onSquareClick}>
      {value && <span className="square-mark">{value}</span>}
    </button>
  )
}

export default Square
