import { StyleSheet } from "react-native";

export type Theme = "light" | "dark";

export const Colors = {
  light: {
    bg: "#FFF",
    bg_panel: "#fff",
    border: "#e4e4e7",
    text: "#000",
  },
  dark: {
    bg: "#000",
    bg_panel: "#111111",
    border: "#27272a",
    text: "#FFF",
  },
};

export const globalStyles = (theme: "light" | "dark") =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: Colors[theme].bg,
      paddingTop: 60,
      paddingHorizontal: 20,
    },
  });
