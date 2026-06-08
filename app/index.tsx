import GameList from "@/components/GameList";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { Platform } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";

export default function Index() {
  return (
    <SafeAreaProvider>
      <SafeAreaView style={{ flex: 1 }}>
        <GameList />
        {Platform.OS === "web" && <ReactQueryDevtools initialIsOpen={false} />}
      </SafeAreaView>
    </SafeAreaProvider>
  );
}
