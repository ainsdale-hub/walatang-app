import { useEffect, useRef } from 'react';
import { Animated, type StyleProp, type ViewStyle } from 'react-native';

import { Text } from './Text';
import { color, space } from './tokens/tokens';

/**
 * DS • W Toast (Figma node 82:23479), the dark pill variant:
 * Background/Overlay Dark at 60%, radius full, padding 8 / 16, Paragraph M Medium in Neutral/50.
 */
export function Toast({ text, visible, style }: { text: string; visible: boolean; style?: StyleProp<ViewStyle> }) {
  const opacity = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    Animated.timing(opacity, { toValue: visible ? 1 : 0, duration: 200, useNativeDriver: true }).start();
  }, [visible, opacity]);
  return (
    <Animated.View
      pointerEvents="none"
      accessibilityLiveRegion="polite"
      style={[
        {
          alignSelf: 'center',
          opacity,
          backgroundColor: 'rgba(0, 0, 0, 0.6)',
          borderRadius: 100,
          paddingHorizontal: space[16],
          paddingVertical: space[8],
        },
        style,
      ]}>
      <Text variant="paragraphMMedium" color={color.neutral[50]} style={{ textAlign: 'center' }}>
        {text}
      </Text>
    </Animated.View>
  );
}
