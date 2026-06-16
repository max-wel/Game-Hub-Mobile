import { IconMap } from "@/components/PlatformIconList";
import apiClient from "@/services/apiClient";
import { useInfiniteQuery } from "@tanstack/react-query";

export interface Game {
  id: number;
  name: string;
  background_image: string | null;
  parent_platforms?: Platform[];
  metacritic: number | null;
}

export interface Platform {
  platform: {
    id: number;
    slug: keyof typeof IconMap;
  };
}

interface FetchGamesResponse {
  count: number;
  next: string | null;
  results: Game[];
}

const useGames = (genreSlug?: string, searchText?: string) => {
  return useInfiniteQuery({
    queryKey: ["games", genreSlug, searchText],
    queryFn: ({ pageParam }) =>
      apiClient
        .get<FetchGamesResponse>("/games", {
          params: {
            page: pageParam,
            genres: genreSlug,
            search: searchText,
          },
        })
        .then((res) => res.data),
    initialPageParam: 1,
    getNextPageParam: (lastPage, allPages) =>
      lastPage.next ? allPages.length + 1 : undefined,
  });
};

export default useGames;
