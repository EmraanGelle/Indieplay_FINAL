import { useState, useEffect } from "react";

type Game = {
  id: number;
  name: string;
  genres?: { name: string }[]; // <-- make optional
  rating: number;
  background_image: string;
};

export default function Gamecard({ game }: { game: Game }) {
  const [isFavorite, setIsFavorite] = useState(false);

  useEffect(() => {
    const favs = JSON.parse(localStorage.getItem("favorites") || "[]");
    setIsFavorite(favs.includes(game.id));
  }, [game.id]);

  const toggleFavorite = () => {
    const favs = JSON.parse(localStorage.getItem("favorites") || "[]");
    const updated = favs.includes(game.id)
      ? favs.filter((id: number) => id !== game.id)
      : [...favs, game.id];

    localStorage.setItem("favorites", JSON.stringify(updated));
    setIsFavorite(!isFavorite);
  };

  return (
    <div className="game-card">
      <img src={game.background_image} alt={game.name} width={200} />
      <h3>{game.name}</h3>
      <p>{game.genres?.map(g => g.name).join(", ") || "Unknown Genre"} — {game.rating}</p>
      <button
        onClick={toggleFavorite}
        className={`favorite-button ${isFavorite ? "favorited" : ""}`}
      >
        {isFavorite ? "★ Favorited" : "☆ Add to Favorites"}
      </button>
    </div>
  );
}
