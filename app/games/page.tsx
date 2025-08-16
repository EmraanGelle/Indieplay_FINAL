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

export default function GamesPage() {
  const [games, setGames] = useState<Game[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchGames() {
      try {
        const res = await fetch(
          `https://api.rawg.io/api/games?key=${process.env.NEXT_PUBLIC_RAWG_API_KEY}&page_size=20`
        );
        const data: RAWGResponse = await res.json();
        setGames(data.results);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    }

    fetchGames();
  }, []);

  if (loading) return <p className="relative z-10 p-8">Loading games...</p>;

  return (
    <section className="relative z-10 min-h-screen p-8">
      <h1>All Indie Games</h1>
      <div className="game-list">
        {games.map(game => (
          <Gamecard key={game.id} game={game} />
        ))}
      </div>
    </section>
  );
}
