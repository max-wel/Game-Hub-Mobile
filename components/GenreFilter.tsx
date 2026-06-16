import useGenres from "@/hooks/useGenres";
import { Pressable, ScrollView, Text, View } from "react-native";
import tw, { style as twStyle } from "twrnc";

interface Props {
  selectedGenreSlug?: string;
  onSelectGenre: (genreSlug?: string) => void;
}

const GenreFilter = ({ selectedGenreSlug, onSelectGenre }: Props) => {
  const { data: genres = [] } = useGenres();
  const genreOptions = [{ id: 0, name: "All", slug: undefined }, ...genres];

  return (
    <View style={tw`gap-3`}>
      <Text style={tw`text-sm font-semibold uppercase text-gray-500`}>
        Genres
      </Text>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={tw`gap-2`}
      >
        {genreOptions.map((genre) => {
          const selected = selectedGenreSlug === genre.slug;

          return (
            <Pressable
              key={genre.id}
              accessibilityLabel={`Filter games by ${genre.name}`}
              accessibilityRole="button"
              accessibilityState={{ selected }}
              onPress={() => onSelectGenre(genre.slug)}
              style={({ pressed }) =>
                twStyle(
                  `h-10 justify-center border px-4`,
                  selected
                    ? `border-gray-900 bg-gray-900`
                    : `border-gray-300 bg-white`,
                  pressed && `opacity-70`
                )
              }
            >
              <Text
                style={twStyle(
                  `text-sm font-semibold`,
                  selected ? `text-white` : `text-gray-700`
                )}
              >
                {genre.name}
              </Text>
            </Pressable>
          );
        })}
      </ScrollView>
    </View>
  );
};

export default GenreFilter;
