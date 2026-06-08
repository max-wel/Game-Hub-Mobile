import { ImageSourcePropType } from "react-native";

const target = "media/";
const placeholderImage = require("@/assets/images/game-placeholder.png");

const cropImage = (url: string) => {
  const index = url.indexOf(target);

  if (index === -1) return url;

  return `${url.slice(0, index + target.length)}crop/600/400/${url.slice(
    index + target.length
  )}`;
};

export const getGameImageSource = (
  url: string | null,
  hasError = false
): ImageSourcePropType => {
  if (!url || hasError) return placeholderImage;

  return { uri: cropImage(url) };
};

export default cropImage;
