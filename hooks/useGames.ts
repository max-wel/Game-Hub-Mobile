import { IconMap } from "@/components/PlatformIconList";
import apiClient from "@/services/apiClient";
import { useQuery } from "@tanstack/react-query";

export interface Game {
  id: number;
  name: string;
  background_image: string;
  parent_platforms: Platform[];
  metacritic: number;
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
  return useQuery({
    queryKey: ["games"],
    queryFn: () =>
      apiClient.get<FetchGamesResponse>("/games").then((res) => res.data),
  });
};

export default useGames;
