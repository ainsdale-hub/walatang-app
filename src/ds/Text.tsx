import { Text as RNText, type TextProps as RNTextProps } from 'react-native';

import { color, typography, type TypographyVariant } from './tokens/tokens';

export type TextProps = RNTextProps & {
  /** DS • W text style, e.g. "paragraphMMedium" = Paragraph M/Medium. */
  variant?: TypographyVariant;
  color?: string;
};

/** Text that only renders DS • W typography styles. */
export function Text({ variant = 'paragraphMRegular', color: fg = color.gray[900], style, ...rest }: TextProps) {
  return <RNText {...rest} style={[typography[variant], { color: fg }, style]} />;
}
