import './Square.css'

function Square({ children, isSelected, updateBoard, index }) {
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

export default Square