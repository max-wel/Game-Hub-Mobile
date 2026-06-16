import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  Text,
  View,
} from "react-native";
import GameCard from "./GameCard";
import useGames from "@/hooks/useGames";
import GenreFilter from "./GenreFilter";
import SearchInput from "./SearchInput";
import tw from "twrnc";

const GameList = () => {
  const [selectedGenreSlug, setSelectedGenreSlug] = useState<string>();
  const [searchText, setSearchText] = useState("");
  const [debouncedSearchText, setDebouncedSearchText] = useState("");
  const normalizedSearchText = debouncedSearchText.trim() || undefined;
  const {
    data,
    error,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isLoading,
  } = useGames(selectedGenreSlug, normalizedSearchText);
  const games = data?.pages.flatMap((page) => page.results) ?? [];

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      setDebouncedSearchText(searchText);
    }, 350);

    return () => clearTimeout(timeoutId);
  }, [searchText]);

  const listHeader = (
    <View style={tw`gap-4`}>
      <SearchInput value={searchText} onChangeText={setSearchText} />
      <GenreFilter
        selectedGenreSlug={selectedGenreSlug}
        onSelectGenre={setSelectedGenreSlug}
      />
    </View>
  );

  if (isLoading) {
    return (
      <View style={tw`flex-1 bg-white`}>
        <View style={tw`px-5 pt-4`}>{listHeader}</View>
        <View style={tw`flex-1 items-center justify-center`}>
          <ActivityIndicator />
        </View>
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

  if (games.length === 0) {
    return (
      <View style={tw`flex-1 bg-white`}>
        <View style={tw`px-5 pt-4`}>{listHeader}</View>
        <View style={tw`flex-1 items-center justify-center px-5`}>
          <Text style={tw`text-center text-gray-500`}>
            No games found for this search.
          </Text>
        </View>
      </View>
    );
  }

  return (
    <FlatList
      data={games}
      keyExtractor={(game) => game.id.toString()}
      renderItem={({ item }) => <GameCard game={item} />}
      ListHeaderComponent={listHeader}
      contentContainerStyle={tw`gap-5 px-5 py-6 bg-white`}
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
