import useTheme from "@/hooks/useTheme";
import { Colors, Theme } from "@/styles/global";
import { Image, StyleSheet, Text, View } from "react-native";

const GameCard = () => {
  const { theme } = useTheme();
  const _styles = styles(theme);
  return (
    <View style={_styles.card}>
      <Image />
      <View>
        <Text>Animal Gamae</Text>
      </View>
    </View>
  );
};

const styles = (theme: Theme) =>
  StyleSheet.create({
    card: {
      display: "flex",
      borderRadius: 13,
      backgroundColor: Colors[theme].bg_panel,
      borderWidth: 1,
      borderColor: Colors[theme].border,
      minWidth: '50%',
      minHeight: '30%'
    },
  });

export default GameCard;
