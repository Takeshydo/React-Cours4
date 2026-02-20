import React, { useState } from "react";
import "./App.css";

function App() {
    const [search, setSearch] = useState("");
    const [pokemon, setPokemon] = useState(null);
    const [description, setDescription] = useState("");
    const [team, setTeam] = useState([]);

    const fetchPokemon = async () => {
        if (!search) return;

        try {
            // Récupération des infos du Pokémon
            const res = await fetch(
                `https://pokeapi.co/api/v2/pokemon/${search.toLowerCase()}`
            );
            if (!res.ok) throw new Error("Pokemon not found");
            const data = await res.json();

            // Récupération de la description
            const speciesRes = await fetch(data.species.url);
            const speciesData = await speciesRes.json();

            const flavorText = speciesData.flavor_text_entries.find(
                (entry) => entry.language.name === "fr"
            );

            setPokemon(data);
            setDescription(
                flavorText
                    ? flavorText.flavor_text.replace(/\f/g, " ")
                    : "Pas de description disponible."
            );
        } catch (err) {
            alert("Pokémon introuvable !");
            setPokemon(null);
        }
    };

    const addToTeam = () => {
        if (team.length >= 6) {
            alert("Ton équipe est déjà complète (6 max) !");
            return;
        }

        if (team.find((p) => p.id === pokemon.id)) {
            alert("Ce Pokémon est déjà dans ton équipe !");
            return;
        }

        setTeam([...team, pokemon]);
    };

    const removeFromTeam = (id) => {
        setTeam(team.filter((p) => p.id !== id));
    };

    return (
        <div className="container">
            <h1>Pokédex React</h1>

            <div className="search">
                <input
                    type="text"
                    placeholder="Cherche un Pokémon..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />
                <button onClick={fetchPokemon}>Rechercher</button>
            </div>

            {pokemon && (
                <div className="card">
                    <h2>{pokemon.name.toUpperCase()}</h2>
                    <img
                        src={pokemon.sprites.front_default}
                        alt={pokemon.name}
                    />
                    <p>{description}</p>
                    <button onClick={addToTeam}>Ajouter à l'équipe</button>
                </div>
            )}

            <h2>Mon équipe ({team.length}/6)</h2>
            <div className="team">
                {team.map((p) => (
                    <div key={p.id} className="team-card">
            <span
                className="remove"
                onClick={() => removeFromTeam(p.id)}
            >
              ❌
            </span>
                        <img src={p.sprites.front_default} alt={p.name} />
                        <p>{p.name}</p>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default App;
