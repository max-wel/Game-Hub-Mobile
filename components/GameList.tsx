import { ActivityIndicator, FlatList, Text, View } from "react-native";
import GameCard from "./GameCard";
import useGames from "@/hooks/useGames";
import tw from "twrnc";

const GameList = () => {
  const {
    data,
    error,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isLoading,
  } = useGames();
  const games = data?.pages.flatMap((page) => page.results) ?? [];

  if (isLoading) {
    return (
      <View style={tw`flex-1 items-center justify-center bg-white`}>
        <ActivityIndicator />
      </View>
    );
  }

  if (error) {
    return (
      <View style={tw`flex-1 items-center justify-center px-5 bg-white`}>
        <Text style={tw`text-red-600`}>Unable to load games.</Text>
      </View>
    );
  }

  return (
    <FlatList
      data={games}
      keyExtractor={(game) => game.id.toString()}
      renderItem={({ item }) => <GameCard game={item} />}
      contentContainerStyle={tw`gap-5 px-5 py-10 bg-white`}
      onEndReached={() => {
        if (hasNextPage && !isFetchingNextPage) fetchNextPage();
      }}
      onEndReachedThreshold={0.6}
      ListFooterComponent={
        isFetchingNextPage ? (
          <View style={tw`py-4`}>
            <ActivityIndicator />
          </View>
        ) : null
      }
      style={tw`flex-1 bg-white`}
    />
  );
};

export default GameList;
