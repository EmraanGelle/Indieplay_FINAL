"use client";
import { useEffect, useState } from "react";
import Gamecard from "../components/Gamecard";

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

export default function HomePage() {
  const [featuredGames, setFeaturedGames] = useState<Game[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchFeatured() {
      try {
        const res = await fetch(
          `https://api.rawg.io/api/games?key=${process.env.NEXT_PUBLIC_RAWG_API_KEY}&ordering=-rating&page_size=5`
        );
        const data: RAWGResponse = await res.json();
        setFeaturedGames(data.results);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    }

    fetchFeatured();
  }, []);

  if (loading) return <p className="relative z-10 p-8">Loading featured games...</p>;

  return (
    <section className="relative z-10 min-h-screen p-8">
      <h1>Welcome to IndiePlay</h1>
      <p>Discover the best indie games from developers around the world.</p>
      <div className="game-list">
        {featuredGames.map(game => (
          <Gamecard key={game.id} game={game} />
        ))}
      </div>
    </section>
  );
}
