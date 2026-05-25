import type { Character } from "../types/character";

type CharacterCardProps = {
    cha: Character;
    onClick?: () => void;
    showDetails?: boolean;
}

export default function CharacterCard({ cha, onClick, showDetails }: CharacterCardProps) {
    
    return (

        <div className="Personaje" onClick={onClick}>

            <img className="Foto" src={cha.image} alt={cha.name}/>

            <h2>{cha.name}</h2>
            <p>{cha.status}</p>
            <p>{cha.gender}</p>

            {showDetails && (
                <>
                    <p>{cha.species}</p>
                    <p>ID: {cha.id}</p>
                    <p>{cha.origin.name}</p>
                    <p>{cha.location.name}</p>
                </>
            )}
        </div>
    );
}
