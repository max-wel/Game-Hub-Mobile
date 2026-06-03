import { IconMap } from "@/components/PlatformIconList";
import apiClient from "@/services/apiClient";
import { useEffect, useState } from "react";

export interface Game {
  id: number;
  name: string;
  background_image: string;
  parent_platforms: Platform[];
  metacritic: number
}

export interface Platform {
  platform: {
    id: number;
    slug: keyof typeof IconMap;
  };
}

interface FetchGamesResponse {
  count: number;
  results: Game[];
}

const useGames = () => {
  const [games, setGames] = useState<Game[]>([]);

  useEffect(() => {
    apiClient
      .get<FetchGamesResponse>("/games")
      .then((res) => {
        setGames(res.data.results);
      })
      .catch((err) => console.log(err.message));
  }, []);
  return { games };
};

export default useGames;
