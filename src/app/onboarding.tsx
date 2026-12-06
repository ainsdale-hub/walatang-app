import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { ScrollView, useWindowDimensions, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { DarkGradient } from '@/components/DarkGradient';
import { FigmaArt, FRAME_WIDTH } from '@/components/FigmaArt';
import { PageDots } from '@/components/PageDots';
import { Button, color, space, Text } from '@/ds';
import type { FigmaAssetName } from '@/figma/assets.generated';

type Page = {
  nodeId: string;
  title: string;
  subtitle: string;
  art: FigmaAssetName[];
  /** Screen 2 puts the heading at the top (y=116); screens 1 and 3 put it 130pt above the bottom. */
  headingAtTop?: boolean;
};

// Customer • Onboarding Screen 1–3 (Figma 262:22015, 262:22032, 262:21954).
const PAGES: Page[] = [
  {
    nodeId: '262:22015',
    title: 'Comfort Starts Here',
    subtitle: 'Keep your home cool with trusted air conditioner services delivered by verified professionals',
    art: ['onboarding/1-watermark', 'onboarding/1-glow', 'onboarding/1-ac-unit'],
  },
  {
    nodeId: '262:22032',
    title: 'Book in Minutes',
    subtitle: "Select your unit, choose the service you need, and we'll handle the rest",
    art: ['onboarding/2-spline', 'onboarding/2-service-cards'],
    headingAtTop: true,
  },
  {
    nodeId: '262:21954',
    title: 'Stress Free from Start to Finish',
    subtitle: 'Choose your preferred time, pay securely, and stay updated throughout your booking',
    art: ['onboarding/3-spline', 'onboarding/3-booking'],
  },
];

export default function Onboarding() {
  const { width, height } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const [index, setIndex] = useState(0);
  const k = width / FRAME_WIDTH;
  // Figma frames are 812pt tall with a 34pt home indicator; the button sits 90pt above the bottom.
  const bottomBar = Math.max(insets.bottom, 34) + 56;

  return (
    <DarkGradient>
      <StatusBar style="light" />
      <ScrollView
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={(e) => setIndex(Math.round(e.nativeEvent.contentOffset.x / width))}
        onScroll={(e) => setIndex(Math.round(e.nativeEvent.contentOffset.x / width))}
        scrollEventThrottle={32}>
        {PAGES.map((p) => (
          <View key={p.nodeId} style={{ width, height, overflow: 'hidden' }}>
            {p.art.map((a) => (
              <FigmaArt key={a} name={a} />
            ))}
            <View
              style={[
                { position: 'absolute', left: space[16], width: width - space[16] * 2, gap: space[16] },
                p.headingAtTop ? { top: 116 * k } : { bottom: bottomBar + 40 },
              ]}>
              <Text variant="h5Bold" color={color.gray[50]} accessibilityRole="header">
                {p.title}
              </Text>
              <Text variant="paragraphMMedium" color={color.gray[200]}>
                {p.subtitle}
              </Text>
            </View>
          </View>
        ))}
      </ScrollView>

      <View pointerEvents="none" style={{ position: 'absolute', left: space[16], top: Math.max(insets.top, 44) + 40 }}>
        <PageDots count={PAGES.length} index={index} />
      </View>

      <View style={{ position: 'absolute', left: space[16], right: space[16], bottom: bottomBar - 48 }}>
        <Button text="Get Started" fullWidth onPress={() => router.push({ pathname: '/phone', params: { from: 'onboarding' } })} />
      </View>
    </DarkGradient>
  );
}
