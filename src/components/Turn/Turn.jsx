import Square from "../Square"
import './Turn.css'

function Turn({ initialTurn, turns }) {
    return (
        <section className="turn">
            <Square isSelected={initialTurn === turns.X}>
            {turns.X}
            </Square>
            <Square isSelected={initialTurn === turns.O}>
            {turns.O}
            </Square>
        </section>
    )
}

export default Turn