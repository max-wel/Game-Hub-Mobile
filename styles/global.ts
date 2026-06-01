import { StyleSheet } from "react-native";

export type Theme = 'light' | 'dark'


export const Colors = {
  light: {
    bg: "#FFF",
    bg_subtle: '#fafafa',
    text: "#000",
  },
  dark: {
    bg: "#000",
    text: "#FFF",
  },
};

export const globalStyles = (theme: "light" | "dark") =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: Colors[theme].bg,
    },
  });
