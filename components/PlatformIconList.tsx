import { Platform } from "@/hooks/useGames";
import Ionicons from "@expo/vector-icons/Ionicons";
import { View } from "react-native";
import tw from "twrnc";

export const IconMap = {
  playstation: "logo-playstation",
  xbox: "logo-xbox",
  pc: "logo-windows",
} as const;

interface Props {
  platforms?: Platform[];
}

const PlatformIconList = ({ platforms }: Props) => {
  return (
    <View style={tw`flex-row gap-1`}>
      {platforms?.map(({ platform }) => {
        const iconName = IconMap[platform.slug];

        if (!iconName) return null;

        return (
          <Ionicons
            key={platform.id}
            name={iconName}
            size={18}
            style={tw`text-gray-500`}
          />
        );
      })}
    </View>
  );
};

export default PlatformIconList;
