import "../styles/card.css";


export default function FriendCard({ amigo, aceitar, recusar }) {
    return (
        <div className="card">
            <img src={amigo.foto} alt={amigo.nome} className="avatar" />
            <h3>{amigo.nome}</h3>


            <div className="buttons">
                <button className="aceitar" onClick={() => aceitar(amigo.id)}>
                    Aceitar
                </button>
                <button className="recusar" onClick={() => recusar(amigo.id)}>
                    Recusar
                </button>
            </div>
        </div>
    );
}