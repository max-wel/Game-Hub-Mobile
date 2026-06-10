import { Game } from "@/hooks/useGames";
import useSavedGamesStore from "@/store/useSavedGamesStore";
import { getGameImageSource } from "@/services/cropImage";
import Ionicons from "@expo/vector-icons/Ionicons";
import { useEffect, useState } from "react";
import { Image, Pressable, Text, View } from "react-native";
import tw, { style as twStyle } from "twrnc";
import CriticScore from "./CriticScore";
import PlatformIconList from "./PlatformIconList";

interface Props {
  game: Game;
}

const GameCard = ({ game }: Props) => {
  const [imageError, setImageError] = useState(false);
  const { isSaved, toggleSavedGame } = useSavedGamesStore();
  const saved = isSaved(game.id);
  const imageSource = getGameImageSource(game.background_image, imageError);

  useEffect(() => {
    setImageError(false);
  }, [game.background_image]);

  return (
    <View style={tw` bg-white border border-gray-300 border-solid`}>
      <View>
        <Image
          source={imageSource}
          resizeMode="cover"
          onError={() => setImageError(true)}
          style={tw`w-auto h-50 bg-slate-100`}
        />
        <Pressable
          accessibilityLabel={saved ? "Remove from saved games" : "Save game"}
          accessibilityRole="button"
          onPress={() => toggleSavedGame(game)}
          style={({ pressed }) =>
            twStyle(
              `absolute top-3 right-3 h-10 w-10 items-center justify-center rounded-full bg-white shadow`,
              pressed && `opacity-70`
            )
          }
        >
          <Ionicons
            name={saved ? "bookmark" : "bookmark-outline"}
            size={22}
            style={tw`${saved ? "text-blue-600" : "text-gray-700"}`}
          />
        </Pressable>
      </View>

      <View style={tw`p-4`}>
        <View style={tw`flex-row justify-between`}>
          <PlatformIconList platforms={game.parent_platforms} />
          <CriticScore score={game.metacritic} />
        </View>
        <Text
          style={twStyle({ fontFamily: "monospace" }, "text-xl", "font-bold")}
        >
          {game.name}
        </Text>
      </View>
    </View>
  );
};

export default GameCard;
