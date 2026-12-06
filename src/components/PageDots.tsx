import { View } from 'react-native';

import { color, space } from '@/ds';

/** Onboarding "Navigation" (Figma 262:22027): active pill 24×8, dots 8×8, gap 8. */
export function PageDots({ count, index }: { count: number; index: number }) {
  return (
    <View style={{ flexDirection: 'row', gap: space[8] }} accessibilityRole="progressbar" accessibilityValue={{ min: 1, max: count, now: index + 1 }}>
      {Array.from({ length: count }, (_, i) => (
        <View
          key={i}
          style={{ width: i === index ? 24 : 8, height: 8, borderRadius: 4, backgroundColor: i === index ? color.gray[50] : color.gray[400] }}
        />
      ))}
    </View>
  );
}
