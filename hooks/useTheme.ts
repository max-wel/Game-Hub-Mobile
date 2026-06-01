import { Colors } from "@/styles/global";
import { useColorScheme } from "react-native";

const useTheme = () => {
  const colorScheme = useColorScheme() ?? "light";
  return {
    colors: Colors[colorScheme],
    theme: colorScheme,
  };
};

export default useTheme;
