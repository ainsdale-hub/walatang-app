import { StatusBar } from 'expo-status-bar';
import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, View } from 'react-native';

import { FigmaArt, FigmaImage } from '@/components/FigmaArt';
import { TabScreen } from '@/components/Screen';
import { color, Icon, space, Text } from '@/ds';
import type { IconName } from '@/ds/icons/generated';
import type { FigmaAssetName } from '@/figma/assets.generated';

/**
 * Customer • Homepage (Figma 212:11637) and its empty variant (266:9809).
 * Signed-out or new users see "Kuala Lumpur" and "No Order"; the layout is otherwise the same.
 */
export default function Home() {
  // Mock data until the addresses and bookings APIs exist (Phase 3b): the empty-state values.
  const location: string | null = null;
  const activeOrders: number = 0;

  return (
    <TabScreen>
      <StatusBar style="dark" />
      <View style={{ flexDirection: 'row', gap: 5, paddingHorizontal: space[16], marginTop: 12 }}>
        <SummaryCard side="left" icon="map" title={location ?? 'Kuala Lumpur'} caption="Delivery" />
        <SummaryCard side="right" icon="emptyBox" title={activeOrders ? `${activeOrders} Order${activeOrders > 1 ? 's' : ''}` : 'No Order'} caption="Active Order" />
      </View>

      <View style={{ paddingHorizontal: space[16], marginTop: 24 }}>
        <Text variant="subtitleBold" color={color.gray[800]} accessibilityRole="header">
          Your Living Experiences
        </Text>
        <Text variant="captionMMedium" color={color.neutral[500]}>
          Everything your home needs next, in one place
        </Text>
      </View>

      <View style={{ flexDirection: 'row', gap: space[8], paddingHorizontal: space[16], marginTop: 24 }}>
        <ServiceTile art="home/service-air-conditioning" lines={['Air', 'Conditioning']} onPress={() => router.push('/services/air-conditioning')} />
        <ServiceTile art="home/service-cleaning" lines={['Cleaning &', 'Pest Control']} />
      </View>

      <Text variant="subtitleBold" color={color.gray[800]} accessibilityRole="header" style={{ paddingHorizontal: space[16], marginTop: 40 }}>
        Let’s Fix, maintain &amp; improve
      </Text>
      <Promotions />
    </TabScreen>
  );
}

/** The two 169×54 Gray/100 cards at the top; left one rounds its left corners, right one its right corners. */
function SummaryCard({ side, icon, title, caption }: { side: 'left' | 'right'; icon: IconName; title: string; caption: string }) {
  const r = 12;
  return (
    <Pressable
      accessibilityRole="button"
      style={{
        flex: 1,
        height: 54,
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: space[8],
        gap: space[8],
        backgroundColor: color.gray[100],
        borderTopLeftRadius: side === 'left' ? r : 0,
        borderBottomLeftRadius: side === 'left' ? r : 0,
        borderTopRightRadius: side === 'right' ? r : 0,
        borderBottomRightRadius: side === 'right' ? r : 0,
      }}>
      <Icon name={icon} size={16} color={color.gray[800]} />
      <View style={{ flex: 1 }}>
        <Text variant="paragraphSSemiBold" color={color.gray[900]} numberOfLines={1}>
          {title}
        </Text>
        <Text variant="captionSMedium" color={color.neutral[500]} numberOfLines={1}>
          {caption}
        </Text>
      </View>
      <Icon name="arrowChevron" variant={{ direction: 'down', size: 'small' }} size={16} color={color.gray[400]} />
    </Pressable>
  );
}

/** "Services" tile: Gray/100, radius 16, padding 12/8, 46pt illustration over a centred Caption M SemiBold title. */
function ServiceTile({ art, lines, onPress }: { art: FigmaAssetName; lines: string[]; onPress?: () => void }) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={lines.join(' ')}
      onPress={onPress}
      style={{ flex: 1, height: 106, gap: 4, paddingHorizontal: space[8], paddingVertical: space[12], borderRadius: 16, backgroundColor: color.gray[100] }}>
      <FigmaImage name={art} width={151.5} height={46} style={{ alignSelf: 'center', maxWidth: '100%' }} />
      <View>
        {lines.map((l) => (
          <Text key={l} variant="captionMSemiBold" color={color.gray[900]} style={{ textAlign: 'center' }}>
            {l}
          </Text>
        ))}
      </View>
    </Pressable>
  );
}

const PROMOS = [
  { id: 'clean30-a', title: '30% off on first\ncleaning service', code: 'CLEAN30W' },
  { id: 'clean30-b', title: '30% off on first\ncleaning service', code: 'CLEAN30W' },
];
const CARD_W = 334;
const GAP = 8;

/** Promotion carousel (Figma 212:13823 …) with the 80×4 "Scroller" indicator below. */
function Promotions() {
  const [progress, setProgress] = useState(0);
  return (
    <View style={{ marginTop: 24 }}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        snapToInterval={CARD_W + GAP}
        decelerationRate="fast"
        contentContainerStyle={{ paddingHorizontal: space[16], gap: GAP }}
        scrollEventThrottle={16}
        onScroll={(e) => {
          const { contentOffset, contentSize, layoutMeasurement } = e.nativeEvent;
          const max = contentSize.width - layoutMeasurement.width;
          setProgress(max > 0 ? Math.min(1, Math.max(0, contentOffset.x / max)) : 0);
        }}>
        {PROMOS.map((p) => (
          <View key={p.id} style={{ width: CARD_W, height: 167, borderRadius: 16, overflow: 'hidden', backgroundColor: color.gray[50] }}>
            <FigmaArt name="home/promo-photo" scale={1} />
            <FigmaArt name="home/promo-photo-blur" scale={1} />
            <Text variant="captionMBold" color={color.gray[50]} style={{ position: 'absolute', left: 12, top: 34, width: 110 }}>
              {p.title}
            </Text>
            <Text variant="captionSMedium" color={color.gray[50]} style={{ position: 'absolute', left: 12, top: 74 }}>
              Use code: {p.code}
            </Text>
            <Pressable
              accessibilityRole="button"
              style={{ position: 'absolute', left: 12, top: 114, width: 69, height: 20, borderRadius: 6, alignItems: 'center', justifyContent: 'center', backgroundColor: color.primary[500] }}>
              <Text variant="captionSBold" color={color.gray[50]}>
                Book Now
              </Text>
            </Pressable>
          </View>
        ))}
      </ScrollView>
      <View style={{ alignSelf: 'center', width: 80, height: 4, marginTop: 16, borderRadius: 100, backgroundColor: color.neutral[100], overflow: 'hidden' }}>
        <View style={{ width: 40, height: 4, borderRadius: 100, backgroundColor: color.neutral[600], transform: [{ translateX: progress * 40 }] }} />
      </View>
    </View>
  );
}
