import Ionicons from "@expo/vector-icons/Ionicons";
import { Text, TextInput, View } from "react-native";
import tw from "twrnc";

interface Props {
  value: string;
  onChangeText: (text: string) => void;
}

const SearchInput = ({ value, onChangeText }: Props) => {
  return (
    <View style={tw`gap-2`}>
      <Text style={tw`text-sm font-semibold uppercase text-gray-500`}>
        Search
      </Text>
      <View
        style={tw`h-12 flex-row items-center gap-3 border border-gray-300 bg-white px-4`}
      >
        <Ionicons name="search" size={20} style={tw`text-gray-500`} />
        <TextInput
          accessibilityLabel="Search games"
          autoCapitalize="none"
          autoCorrect={false}
          clearButtonMode="while-editing"
          onChangeText={onChangeText}
          placeholder="Search games"
          placeholderTextColor="#9ca3af"
          returnKeyType="search"
          style={tw`flex-1 text-base text-gray-900`}
          value={value}
        />
      </View>
    </View>
  );
};

export default SearchInput;
