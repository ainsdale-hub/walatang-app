import { forwardRef, useState } from 'react';
import { TextInput, View, type StyleProp, type TextInputInstance, type TextInputProps, type ViewStyle } from 'react-native';

import { Text } from './Text';
import { color, radius, shadow, space, typography } from './tokens/tokens';

/**
 * DS • W Input Field (Figma node 1:8538).
 * Values read from the instances used on the login and profile screens:
 *   Input        white bg, 1px Gray/200 border, radius M, padding 8 / 12 left / 10 right, Paragraph M Regular
 *   Focused      Primary/500 border + focus ring
 *   Disabled     Gray/50 bg, Gray/400 label and text
 *   Leading add-on (e.g. "+60")  Gray/50 bg, Gray/200 border, Gray/500 text, joined to the input
 */
export type InputProps = Omit<TextInputProps, 'style' | 'editable'> & {
  label?: string;
  /** Leading add-on text such as a country code. */
  leading?: string;
  disabled?: boolean;
  /** Force the focused look (previews); otherwise follows real focus. */
  focused?: boolean;
  /** Centre the value, as in the 40pt verification-code boxes. */
  centered?: boolean;
  /** Error hint under the field; turns the border Red/500 ("Invalid or Expired Code"). */
  error?: string;
  style?: StyleProp<ViewStyle>;
};

export const FOCUS_RING = `0px 0px 0px 2px ${color.icons.icon0}, 0px 0px 0px 4px rgba(6, 182, 212, 0.5)`;

export const Input = forwardRef<TextInputInstance, InputProps>(function Input(
  { label, leading, disabled = false, focused, centered = false, error, style, onFocus, onBlur, ...rest },
  ref,
) {
  const [hasFocus, setHasFocus] = useState(false);
  const isFocused = !disabled && (focused ?? hasFocus);
  const fg = disabled ? color.gray[400] : color.gray[900];

  const field = (
    <TextInput
      ref={ref}
      editable={!disabled}
      placeholderTextColor={color.gray[400]}
      selectionColor={color.primary[500]}
      onFocus={(e) => {
        setHasFocus(true);
        onFocus?.(e);
      }}
      onBlur={(e) => {
        setHasFocus(false);
        onBlur?.(e);
      }}
      style={[
        typography.paragraphMRegular,
        {
          flex: 1,
          color: fg,
          paddingLeft: space[12] - 1,
          paddingRight: space[10] - 1,
          paddingVertical: space[8] - 1,
          textAlign: centered ? 'center' : 'left',
          backgroundColor: disabled ? color.gray[50] : color.background.mainBackground,
          borderWidth: 1,
          borderColor: error ? color.red[500] : isFocused ? color.primary[500] : color.gray[200],
          borderRadius: radius.m,
          ...(leading ? { borderTopLeftRadius: 0, borderBottomLeftRadius: 0 } : null),
          boxShadow: isFocused ? FOCUS_RING : shadow.button.boxShadow,
          outlineStyle: 'none',
        } as never,
        centered && { paddingLeft: 0, paddingRight: 0 },
      ]}
      {...rest}
    />
  );

  return (
    <View style={[{ gap: space[8] }, style]}>
      {label ? (
        <Text variant="paragraphSMedium" color={disabled ? color.gray[400] : color.gray[900]}>
          {label}
        </Text>
      ) : null}
      {leading ? (
        <View style={{ flexDirection: 'row' }}>
          <View
            style={{
              justifyContent: 'center',
              paddingHorizontal: space[12],
              paddingVertical: space[8] - 1,
              backgroundColor: color.gray[50],
              borderWidth: 1,
              borderRightWidth: 0,
              borderColor: color.gray[200],
              borderTopLeftRadius: radius.m,
              borderBottomLeftRadius: radius.m,
            }}>
            <Text variant="paragraphMRegular" color={color.gray[500]}>
              {leading}
            </Text>
          </View>
          {field}
        </View>
      ) : (
        field
      )}
      {error ? (
        <Text variant="paragraphSRegular" color={color.red[500]} accessibilityLiveRegion="polite">
          {error}
        </Text>
      ) : null}
    </View>
  );
});
