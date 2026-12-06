import { View } from 'react-native';

import { color, space, Text } from '@/ds';
import type { FigmaAssetName } from '@/figma/assets.generated';

import { FigmaImage } from './FigmaArt';

/** Empty-state "Card" (Figma 266:12134): 327pt wide, 228pt illustration, Paragraph L SemiBold title, Paragraph M Medium Gray/400 message. */
export function EmptyState({ art, title, message }: { art: FigmaAssetName; title: string; message: string }) {
  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: space[16] }}>
      <View style={{ width: 327, maxWidth: '100%' }}>
        <FigmaImage name={art} width={327} height={228} style={{ alignSelf: 'center', maxWidth: '100%' }} />
        <View style={{ gap: 4, minHeight: 80 }}>
          <Text variant="paragraphLSemiBold" color={color.gray[900]} numberOfLines={1} style={{ textAlign: 'center' }}>
            {title}
          </Text>
          <Text variant="paragraphMMedium" color={color.gray[400]} style={{ textAlign: 'center' }}>
            {message}
          </Text>
        </View>
      </View>
    </View>
  );
}
