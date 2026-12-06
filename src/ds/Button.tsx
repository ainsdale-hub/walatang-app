import { type ReactNode } from 'react';
import { Pressable, View, type PressableProps, type StyleProp, type ViewStyle } from 'react-native';

import { Text } from './Text';
import { color, radius, shadow, space, type TypographyVariant } from './tokens/tokens';

/**
 * DS • W Button (Figma node 1:5770).
 * Props mirror the Figma component properties so Code Connect maps 1:1:
 * Style, Size, State, Icon Only, Icon Start/End, Text.
 */
export type ButtonStyle = 'filled' | 'outline' | 'light' | 'text';
export type ButtonSize = 'ultraSmall' | 'extraSmall' | 'small' | 'medium' | 'large' | 'extraLarge';
/** "hover" in Figma is shown while pressed on touch devices. */
export type ButtonState = 'default' | 'hover' | 'focused' | 'disabled';

export type ButtonProps = Omit<PressableProps, 'style' | 'children'> & {
  text?: string;
  variant?: ButtonStyle;
  size?: ButtonSize;
  /** Force a visual state (for previews). Pressed and disabled are handled automatically. */
  state?: ButtonState;
  iconOnly?: boolean;
  iconStart?: ReactNode;
  iconEnd?: ReactNode;
  fullWidth?: boolean;
  style?: StyleProp<ViewStyle>;
};

type SizeSpec = { px: number; py: number; gap: number; radius: number; text: TypographyVariant; icon: number };

// Values from DS • W Button variants, Style=Filled, State=Default, each Size.
const SIZES: Record<ButtonSize, SizeSpec> = {
  extraLarge: { px: space[16], py: space[12], gap: 8, radius: radius.l, text: 'paragraphMMedium', icon: 24 },
  large: { px: space[12], py: space[10], gap: 8, radius: radius.m, text: 'paragraphMMedium', icon: 24 },
  medium: { px: space[12], py: space[10], gap: 8, radius: radius.m, text: 'paragraphSMedium', icon: 20 },
  small: { px: space[10], py: space[8], gap: 8, radius: radius.s, text: 'paragraphSMedium', icon: 18 },
  extraSmall: { px: space[8], py: space[6], gap: 6, radius: radius.s, text: 'paragraphSMedium', icon: 16 },
  ultraSmall: { px: space[6], py: space[4], gap: 6, radius: radius.xs, text: 'paragraphSMedium', icon: 16 },
};

type Look = { bg?: string; border?: string; borderWidth?: number; fg: string; shadow?: boolean };

// Colours per Style × State, read from the DS • W variants.
const LOOKS: Record<ButtonStyle, Record<ButtonState, Look>> = {
  filled: {
    default: { bg: color.primary[500], fg: color.gray[50], shadow: true },
    hover: { bg: color.primary[600], fg: color.gray[50], shadow: true },
    focused: { bg: color.primary[500], fg: color.gray[50] },
    disabled: { bg: color.gray[300], fg: color.gray[50], shadow: true },
  },
  outline: {
    default: { bg: color.background.mainBackground, border: color.primary[500], borderWidth: 2, fg: color.primary[500], shadow: true },
    hover: { bg: color.primary[50], border: color.primary[500], borderWidth: 1, fg: color.primary[500], shadow: true },
    focused: { bg: color.background.mainBackground, border: color.primary[500], borderWidth: 2, fg: color.primary[500] },
    disabled: { border: color.gray[300], borderWidth: 1, fg: color.gray[400] },
  },
  light: {
    default: { bg: color.gray[100], fg: color.primary[500] },
    hover: { bg: color.gray[100], fg: color.primary[500] },
    focused: { bg: color.gray[100], fg: color.primary[500] },
    disabled: { bg: color.gray[300], fg: color.gray[50] },
  },
  text: {
    default: { fg: color.primary[500], shadow: true },
    hover: { fg: color.primary[700] },
    focused: { fg: color.primary[500] },
    disabled: { fg: color.gray[400] },
  },
};

const FOCUS_RING = `0px 0px 0px 2px ${color.icons.icon0}, 0px 0px 0px 4px rgba(6, 182, 212, 0.5)`;

export function Button({
  text = 'Button',
  variant = 'filled',
  size = 'extraLarge',
  state,
  iconOnly = false,
  iconStart,
  iconEnd,
  fullWidth = false,
  disabled,
  style,
  ...rest
}: ButtonProps) {
  const s = SIZES[size];
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={iconOnly ? text : undefined}
      accessibilityState={{ disabled: !!disabled || state === 'disabled' }}
      disabled={disabled || state === 'disabled'}
      style={({ pressed }) => {
        const st: ButtonState = disabled ? 'disabled' : (state ?? (pressed ? 'hover' : 'default'));
        const look = LOOKS[variant][st];
        // Border sits inside the box in Figma, so padding shrinks by the border width.
        const bw = look.borderWidth ?? 0;
        // Style=Text has no box in DS • W: the label sits flush (e.g. "Resend code now").
        const flush = variant === 'text';
        return [
          {
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'center',
            alignSelf: fullWidth ? 'stretch' : 'flex-start',
            gap: s.gap,
            paddingHorizontal: flush ? 0 : (iconOnly ? s.py : s.px) - bw,
            paddingVertical: flush ? 0 : s.py - bw,
            borderRadius: s.radius,
            backgroundColor: look.bg ?? 'transparent',
            borderColor: look.border,
            borderWidth: bw,
            boxShadow: st === 'focused' ? FOCUS_RING : look.shadow ? shadow.button.boxShadow : undefined,
          } satisfies ViewStyle,
          style,
        ];
      }}
      {...rest}>
      {({ pressed }) => {
        const st: ButtonState = disabled ? 'disabled' : (state ?? (pressed ? 'hover' : 'default'));
        const fg = LOOKS[variant][st].fg;
        const icon = (node: ReactNode) =>
          node ? <View style={{ width: s.icon, height: s.icon, alignItems: 'center', justifyContent: 'center' }}>{node}</View> : null;
        if (iconOnly) return icon(iconStart ?? iconEnd);
        return (
          <>
            {icon(iconStart)}
            <Text variant={s.text} color={fg} numberOfLines={1}>
              {text}
            </Text>
            {icon(iconEnd)}
          </>
        );
      }}
    </Pressable>
  );
}
