import GameCard from "@/components/GameCard";
import useSavedGamesStore from "@/store/useSavedGamesStore";
import Ionicons from "@expo/vector-icons/Ionicons";
import { useRouter } from "expo-router";
import { FlatList, Pressable, Text, View } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import tw, { style as twStyle } from "twrnc";

export default function SavedGamesScreen() {
  const router = useRouter();
  const { savedGames } = useSavedGamesStore();

  return (
    <SafeAreaProvider>
      <SafeAreaView style={{ flex: 1 }}>
        <View style={tw`flex-row items-center gap-3 px-5 py-4 bg-white`}>
          <Pressable
            accessibilityLabel="Back to games"
            accessibilityRole="button"
            onPress={() => router.push("/")}
            style={({ pressed }) =>
              twStyle(
                `h-10 w-10 items-center justify-center rounded-full bg-gray-100`,
                pressed && `opacity-70`
              )
            }
          >
            <Ionicons name="arrow-back" size={22} style={tw`text-gray-800`} />
          </Pressable>
          <Text style={tw`text-2xl font-bold text-gray-900`}>Saved Games</Text>
        </View>

        <FlatList
          data={savedGames}
          keyExtractor={(game) => game.id.toString()}
          renderItem={({ item }) => <GameCard game={item} />}
          contentContainerStyle={tw`gap-5 px-5 py-10 bg-white ${
            savedGames.length === 0 ? "flex-1" : ""
          }`}
          ListEmptyComponent={
            <View style={tw`flex-1 items-center justify-center px-6`}>
              <Ionicons
                name="bookmarks-outline"
                size={48}
                style={tw`mb-3 text-gray-400`}
              />
              <Text style={tw`text-center text-lg font-semibold text-gray-900`}>
                No saved games yet
              </Text>
              <Text style={tw`mt-2 text-center text-gray-500`}>
                Tap the bookmark icon on a game card to save it here.
              </Text>
            </View>
          }
          style={tw`flex-1 bg-white`}
        />
      </SafeAreaView>
    </SafeAreaProvider>
  );
}
