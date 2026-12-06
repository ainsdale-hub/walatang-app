import { Image, useWindowDimensions, type StyleProp, type ImageStyle } from 'react-native';

import { figmaAssets, type FigmaAssetName } from '@/figma/assets.generated';

/** Figma frames are drawn at 375pt wide; art scales with the screen width. */
export const FRAME_WIDTH = 375;

/**
 * An illustration exported from Figma, placed at its exact position on the source frame
 * (box comes from the node's render bounds; see scripts/sync-assets.mjs).
 */
export function FigmaArt({ name, style }: { name: FigmaAssetName; style?: StyleProp<ImageStyle> }) {
  const { width } = useWindowDimensions();
  const k = width / FRAME_WIDTH;
  const { source, box } = figmaAssets[name];
  const [x, y, w, h] = box ?? [0, 0, FRAME_WIDTH, FRAME_WIDTH];
  return (
    <Image
      source={source}
      resizeMode="stretch"
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
      style={[{ position: 'absolute', left: x * k, top: y * k, width: w * k, height: h * k }, style]}
    />
  );
}

/** The Walatang "w" mark, square. */
export function Logo({ size }: { size: number }) {
  return <Image source={figmaAssets['brand/logo'].source} style={{ width: size, height: size }} accessibilityLabel="Walatang" />;
}
