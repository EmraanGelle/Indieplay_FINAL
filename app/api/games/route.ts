import { NextResponse } from "next/server";

export const GET = async () => {
  const games = [
    { id: 1, title: "Game 1", genre: "Platformer", rating: 4.2, image: "/images/game1.png" },
    { id: 2, title: "Game 2", genre: "Puzzle", rating: 3.8, image: "/images/game2.png" },
    { id: 3, title: "Game 3", genre: "Shooter", rating: 4.5, image: "/images/game3.png" },
    { id: 4, title: "Game 4", genre: "RPG", rating: 4.0, image: "/images/game4.png" },
  ];

  return NextResponse.json(games);
};
