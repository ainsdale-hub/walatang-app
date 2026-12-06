import { Image, useWindowDimensions, type ImageStyle, type StyleProp } from 'react-native';

import { figmaAssets, type FigmaAssetName } from '@/figma/assets.generated';

/** Figma frames are drawn at 375pt wide; full-screen art scales with the screen width. */
export const FRAME_WIDTH = 375;

/**
 * An illustration exported from Figma, placed at its exact position on its source frame
 * (box comes from the node's bounds; see scripts/sync-assets.mjs).
 * `scale` defaults to screen width / 375 for full-screen frames; pass 1 inside fixed-size cards.
 */
export function FigmaArt({ name, scale, style }: { name: FigmaAssetName; scale?: number; style?: StyleProp<ImageStyle> }) {
  const { width } = useWindowDimensions();
  const k = scale ?? width / FRAME_WIDTH;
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

/** A Figma illustration in normal layout flow at a given size (e.g. service tiles, empty states). */
export function FigmaImage({ name, width, height, style }: { name: FigmaAssetName; width: number; height: number; style?: StyleProp<ImageStyle> }) {
  return <Image source={figmaAssets[name].source} resizeMode="contain" accessibilityElementsHidden style={[{ width, height }, style]} />;
}

/** The Walatang "w" mark, square. */
export function Logo({ size }: { size: number }) {
  return <Image source={figmaAssets['brand/logo'].source} style={{ width: size, height: size }} accessibilityLabel="Walatang" />;
}
