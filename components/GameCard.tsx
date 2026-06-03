import { Game } from "@/hooks/useGames";
import { Image, Text, View } from "react-native";
import tw from "twrnc";
import PlatformIconList from "./PlatformIconList";

interface Props {
  game: Game;
}

const GameCard = ({ game }: Props) => {
  return (
    <View style={tw` bg-white border border-gray-300 border-solid`}>
      <Image source={{ uri: game.background_image }} style={tw`w-auto h-50 `} />

      <View>
        <PlatformIconList platforms={game.parent_platforms} />
        <Text
          style={tw.style(
            { fontFamily: "monospace",  },
            "text-xl",
            "font-bold",
          )}
        >
          {game.name}
        </Text>
      </View>
    </View>
  );
};

export default GameCard;
