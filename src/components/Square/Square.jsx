import './Square.css'

function Square({ value, highlighted, onSquareClick }) {
  const classes = ['square']
  if (highlighted) classes.push('highlighted')

  return (
    <button type="button" className={classes.join(' ')} onClick={onSquareClick}>
      {value && <span className={`square-mark mark-${value.toLowerCase()}`}>{value}</span>}
    </button>
  )
}

export default Square
