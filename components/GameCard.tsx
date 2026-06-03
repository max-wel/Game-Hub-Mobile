import { Game } from "@/hooks/useGames";
import { Image, Text, View } from "react-native";
import tw from "twrnc";

interface Props {
  game: Game;
}

const GameCard = ({ game }: Props) => {
  return (
    <View style={tw` bg-white border border-gray-300 border-solid`}>
      <Image source={{ uri: game.background_image }} style={tw`w-auto h-50 `} />

      <View>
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
