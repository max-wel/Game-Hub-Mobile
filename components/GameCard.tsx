import { Game } from "@/hooks/useGames";
import { getGameImageSource } from "@/services/cropImage";
import { useEffect, useState } from "react";
import { Image, Text, View } from "react-native";
import tw, { style as twStyle } from "twrnc";
import CriticScore from "./CriticScore";
import PlatformIconList from "./PlatformIconList";

interface Props {
  game: Game;
}

const GameCard = ({ game }: Props) => {
  const [imageError, setImageError] = useState(false);
  const imageSource = getGameImageSource(game.background_image, imageError);

  useEffect(() => {
    setImageError(false);
  }, [game.background_image]);

  return (
    <View style={tw` bg-white border border-gray-300 border-solid`}>
      <Image
        source={imageSource}
        resizeMode="cover"
        onError={() => setImageError(true)}
        style={tw`w-auto h-50 bg-slate-100`}
      />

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
