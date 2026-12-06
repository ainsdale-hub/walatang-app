import { type ReactNode } from 'react';
import { View, type StyleProp, type ViewStyle } from 'react-native';

import { color } from '@/ds';

/** Background of the splash and onboarding frames: Gray/800 → black, top to bottom. */
export function DarkGradient({ children, style }: { children?: ReactNode; style?: StyleProp<ViewStyle> }) {
  return (
    <View style={[{ flex: 1, overflow: 'hidden', backgroundImage: `linear-gradient(180deg, ${color.gray[800]} 0%, #000000 100%)` }, style]}>
      {children}
    </View>
  );
}
