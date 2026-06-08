import { View } from "react-native";
import GameCard from "./GameCard";
import useGames from "@/hooks/useGames";
import tw from 'twrnc'

const GameList = () => {

  const {data} = useGames()
  const games = data?.results

  return (
    <View style={tw`flex-1 gap-5 px-5 py-10 bg-white`}>
      {games?.map(game => <GameCard key={game.id} game={game} />)}
      
    </View>
  );
};



export default GameList;
