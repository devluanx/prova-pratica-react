function CardConceito({titulo,explicacao,exemplo, erro, correcao,revisado,aoMarcar}) {
    return(
        <div className="card-conceito">
            <h3>{titulo}</h3>

            <p>{explicacao}</p>

            <div className="exemplo">
                <strong>Exemplo:</strong>
                <p>{exemplo}</p>
            </div>

            {erro && (
                <div className="erro">
                    <strong>Erro:</strong>
                    <p>{erro}</p>

                    <strong>Correção:</strong>
                    <p>{correcao}</p>
                </div>
            )}

            <button onClick={aoMarcar}>
                {revisado ? "Desmarcar como revisado" : "Marcar como revisado"}
            </button>
            {revisado && <p className="status-revisado">Revisado</p>}
        </div>


        
)
}
export default CardConceito;