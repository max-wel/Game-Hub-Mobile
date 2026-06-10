import GameList from "@/components/GameList";
import Ionicons from "@expo/vector-icons/Ionicons";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { useRouter } from "expo-router";
import { Platform, Pressable, Text, View } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import tw, { style as twStyle } from "twrnc";

export default function Index() {
  const router = useRouter();

  return (
    <SafeAreaProvider>
      <SafeAreaView style={{ flex: 1 }}>
        <View style={tw`flex-row items-center justify-between px-5 py-4 bg-white`}>
          <Text style={tw`text-2xl font-bold text-gray-900`}>GameHub</Text>
          <Pressable
            accessibilityLabel="Open saved games"
            accessibilityRole="button"
            onPress={() => router.push("/saved")}
            style={({ pressed }) =>
              twStyle(
                `h-10 w-10 items-center justify-center rounded-full bg-gray-100`,
                pressed && `opacity-70`
              )
            }
          >
            <Ionicons name="bookmarks-outline" size={22} style={tw`text-gray-800`} />
          </Pressable>
        </View>
        <GameList />
        {Platform.OS === "web" && <ReactQueryDevtools initialIsOpen={false} />}
      </SafeAreaView>
    </SafeAreaProvider>
  );
}
