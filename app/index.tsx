import GameCard from "@/components/GameCard";
import useTheme from "@/hooks/useTheme";
import { Colors, globalStyles, Theme } from "@/styles/global";
import { StyleSheet, Text, View } from "react-native";

export default function Index() {
  const { theme } = useTheme();
  const _globalStyles = globalStyles(theme);
  const _styles = styles(theme);
  return (
    <View
      style={[
        _globalStyles.container,
        {
          flex: 1,
          // justifyContent: "center",
          // alignItems: "center",
        },
      ]}
    >
      <GameCard />
    </View>
  );
}

const styles = (theme: Theme) =>
  StyleSheet.create({
    text: {
      color: Colors[theme].text,
      alignItems: "center",
    },
  });
