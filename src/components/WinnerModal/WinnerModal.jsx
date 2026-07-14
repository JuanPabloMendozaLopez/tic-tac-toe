import './WinnerModal.css'

function WinnerModal({initialWinner, resetGame}) {
    return (
        <section className="winner">
            <div className="text">
            <h2>
                {initialWinner === false ? 'Es un empate' : `El ganador es ${initialWinner}`}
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

export default WinnerModal