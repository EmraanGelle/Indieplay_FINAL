"use client";
import { useEffect, useState } from "react";
import Gamecard from "../../components/Gamecard";

type Game = {
  id: number;
  name: string;
  genres?: { name: string }[];
  rating: number;
  background_image: string;
};

type RAWGResponse = {
  results: Game[];
};

export default function FavoritesPage() {
  const [games, setGames] = useState<Game[]>([]);
  const [favorites, setFavorites] = useState<number[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchGames() {
      try {
        const res = await fetch(
          `https://api.rawg.io/api/games?key=${process.env.NEXT_PUBLIC_RAWG_API_KEY}&page_size=50`
        );
        const data: RAWGResponse = await res.json();
        setGames(data.results);

        const favs = JSON.parse(localStorage.getItem("favorites") || "[]");
        setFavorites(favs);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    }

    fetchGames();
  }, []);

  if (loading) return <p className="relative z-10 p-8">Loading favorites...</p>;

  const favoriteGames = games.filter(game => favorites.includes(game.id));

  return (
    <section className="relative z-10 min-h-screen p-8">
      <h1>Your Favorite Games</h1>
      {favoriteGames.length === 0 ? (
        <p>No favorites yet!</p>
      ) : (
        <div className="game-list">
          {favoriteGames.map(game => (
            <Gamecard key={game.id} game={game} />
          ))}
        </div>
      )}
    </section>
  );
}
