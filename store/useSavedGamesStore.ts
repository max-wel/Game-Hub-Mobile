import { Game } from "@/hooks/useGames";
import { create } from "zustand";

interface SavedGamesState {
  savedGames: Game[];
  isSaved: (gameId: number) => boolean;
  toggleSavedGame: (game: Game) => void;
}

const useSavedGamesStore = create<SavedGamesState>((set, get) => ({
  savedGames: [],
  isSaved: (gameId) =>
    get().savedGames.some((savedGame) => savedGame.id === gameId),
  toggleSavedGame: (game) =>
    set((state) => {
      if (state.savedGames.some((savedGame) => savedGame.id === game.id)) {
        return {
          savedGames: state.savedGames.filter(
            (savedGame) => savedGame.id !== game.id
          ),
        };
      }

      return { savedGames: [game, ...state.savedGames] };
    }),
}));

export default useSavedGamesStore;
