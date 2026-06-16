import apiClient from "@/services/apiClient";
import { useQuery } from "@tanstack/react-query";

export interface Genre {
  id: number;
  name: string;
  slug: string;
}

interface FetchGenresResponse {
  count: number;
  results: Genre[];
}

const useGenres = () => {
  return useQuery({
    queryKey: ["genres"],
    queryFn: () =>
      apiClient
        .get<FetchGenresResponse>("/genres")
        .then((res) => res.data.results),
    staleTime: 24 * 60 * 60 * 1000,
  });
};

export default useGenres;
