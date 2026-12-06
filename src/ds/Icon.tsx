import { View } from 'react-native';
import { SvgXml } from 'react-native-svg';

import { icons, type IconName } from './icons/generated';
import { color as palette } from './tokens/tokens';

export type IconProps = {
  /** DS • W icon name without the "Icon •" prefix, camelCased, e.g. "arrowChevron". */
  name: IconName;
  /** "regular" | "filled" — the Style property in Figma. */
  iconStyle?: 'regular' | 'filled';
  /** Extra Figma variant properties, e.g. { direction: 'left' }. */
  variant?: Record<string, string>;
  size?: number;
  color?: string;
};

/** DS • W icon, rendered from SVGs synced out of Figma. */
export function Icon({ name, iconStyle = 'regular', variant = {}, size = 24, color = palette.gray[700] }: IconProps) {
  const set = icons[name];
  const want = { style: iconStyle, ...variant };
  const entry =
    set &&
    (Object.entries(set).find(([key]) =>
      Object.entries(want).every(([k, v]) => key.split(',').includes(`${k}=${v}`) || (k === 'style' && !key.includes('style='))),
    )?.[1] ??
      Object.values(set)[0]);
  if (!entry?.svg) return <View style={{ width: size, height: size }} accessibilityElementsHidden />;
  return <SvgXml xml={entry.svg} width={size} height={size} color={color} />;
}
