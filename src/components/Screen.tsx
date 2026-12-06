import { type ReactNode } from 'react';
import { Pressable, ScrollView, View, type ScrollViewProps } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { color, Icon, space, Text } from '@/ds';
import type { IconName } from '@/ds/icons/generated';

/** White tab screen with the Figma 44pt status bar area; content scrolls under nothing. */
export function TabScreen({ children, ...rest }: ScrollViewProps & { children: ReactNode }) {
  const insets = useSafeAreaInsets();
  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: color.background.mainBackground }}
      contentContainerStyle={[{ paddingTop: Math.max(insets.top, 44), paddingBottom: space[16], flexGrow: 1 }, rest.contentContainerStyle]}
      showsVerticalScrollIndicator={false}
      {...rest}>
      {children}
    </ScrollView>
  );
}

/**
 * "Top Nav" section (64pt tall, 16/12 padding): Subtitle Bold title in Gray/800,
 * left-aligned with an optional right action, or centred (Profile).
 */
export function TopNav({ title, right, centered = false }: { title: string; right?: ReactNode; centered?: boolean }) {
  return (
    <View style={{ height: 64, paddingHorizontal: space[16], paddingVertical: space[12], flexDirection: 'row', alignItems: 'center', gap: space[8] }}>
      <Text variant="subtitleBold" color={color.gray[800]} accessibilityRole="header" style={{ flex: 1, textAlign: centered ? 'center' : 'left' }}>
        {title}
      </Text>
      {right ? <View>{right}</View> : null}
    </View>
  );
}

/** "Nav - Icon" round button: Gray/50 circle, 40pt, 24pt icon. */
export function NavIconButton({ icon, label, onPress, variant }: { icon: IconName; label: string; onPress?: () => void; variant?: Record<string, string> }) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      onPress={onPress}
      style={{ width: 40, height: 40, padding: space[8], borderRadius: 100, backgroundColor: color.gray[50] }}>
      <Icon name={icon} variant={variant} size={24} color={color.gray[800]} />
    </Pressable>
  );
}

/**
 * Settings-style row ("Notification container"): 32pt Gray/100 circle with a 16pt icon,
 * Paragraph S SemiBold label in Gray/800, optional trailing text or chevron. 8pt vertical padding.
 */
export function ListRow({
  icon,
  label,
  trailing,
  chevron = false,
  onPress,
}: {
  icon: IconName;
  label: string;
  trailing?: string;
  chevron?: boolean;
  onPress?: () => void;
}) {
  return (
    <Pressable
      accessibilityRole={onPress ? 'button' : undefined}
      onPress={onPress}
      disabled={!onPress}
      style={{ paddingHorizontal: space[16], paddingVertical: space[8], flexDirection: 'row', alignItems: 'center', gap: space[8] }}>
      <View style={{ width: 32, height: 32, padding: space[8], borderRadius: 100, backgroundColor: color.gray[100] }}>
        <Icon name={icon} iconStyle="filled" size={16} color={color.gray[800]} />
      </View>
      <Text variant="paragraphSSemiBold" color={color.gray[800]} style={{ flex: 1 }}>
        {label}
      </Text>
      {trailing ? (
        <Text variant="paragraphSMedium" color={color.gray[500]}>
          {trailing}
        </Text>
      ) : null}
      {chevron ? <Icon name="arrowChevron" variant={{ direction: 'right', size: 'default' }} size={24} color={color.primary[500]} /> : null}
    </Pressable>
  );
}

/** 2pt Gray/100 rounded divider between rows (Figma calls it "Scroller"). */
export function Divider() {
  return <View style={{ alignSelf: 'center', width: 343, maxWidth: '100%', height: 2, borderRadius: 100, backgroundColor: color.gray[100] }} />;
}
