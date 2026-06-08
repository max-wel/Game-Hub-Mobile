import GameList from "@/components/GameList";
import useTheme from "@/hooks/useTheme";
import { globalStyles } from "@/styles/global";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { Platform, ScrollView } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import tw from "twrnc";

export default function Index() {
  const { theme } = useTheme();
  const _globalStyles = globalStyles(theme);

  return (
    <SafeAreaProvider>
      <SafeAreaView style={{ flex: 1 }}>
        <ScrollView style={tw`flex-1`}>
          <GameList />
        </ScrollView>
        {Platform.OS == "web" && <ReactQueryDevtools initialIsOpen={false} />}
      </SafeAreaView>
    </SafeAreaProvider>
  );
}
