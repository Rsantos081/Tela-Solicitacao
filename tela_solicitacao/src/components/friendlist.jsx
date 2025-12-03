import { useState } from "react";
import FriendCard from "./friendcard";



export default function FriendList() {
    const [friends, setFriends] = useState([
        { id: 1, nome: "Ana Souza", foto: "https://i.pravatar.cc/150?img=1" },
        { id: 2, nome: "Carlos Lima", foto: "https://i.pravatar.cc/150?img=2" },
        { id: 3, nome: "Julia Mendes", foto: "https://i.pravatar.cc/150?img=3" }
    ]);


    function aceitar(id) {
        setFriends(friends.filter(f => f.id !== id));
    }


    function recusar(id) {
        setFriends(friends.filter(f => f.id !== id));
    }


    return (
        <div className="friend-list">
            {friends.length === 0 ? (
                <p>Nenhuma solicitação pendente.</p>
            ) : (
                friends.map(f => (
                    <FriendCard key={f.id} amigo={f} aceitar={aceitar} recusar={recusar} />
                ))
            )}
        </div>
    );
}