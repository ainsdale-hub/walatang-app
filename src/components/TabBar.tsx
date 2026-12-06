import type { BottomTabBarProps } from 'expo-router/tabs';
import { Pressable, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { color, Icon, shadow, space, Text } from '@/ds';
import type { IconName } from '@/ds/icons/generated';

/** Customer bottom "Navigation" (Figma 212:13839): white, Shadow • L, 4 items, active = filled icon + Primary/500. */
export const TABS: { route: string; label: string; icon: IconName }[] = [
  { route: 'home', label: 'Home', icon: 'home' },
  { route: 'activity', label: 'Activity', icon: 'bill' },
  { route: 'whats-new', label: 'What’s New', icon: 'messageCircle' },
  { route: 'profile', label: 'Profile', icon: 'profile' },
];

export function TabBar({ state, navigateToTab }: BottomTabBarProps) {
  const insets = useSafeAreaInsets();
  return (
    <View
      style={{
        backgroundColor: color.background.mainBackground,
        boxShadow: shadow.l.boxShadow,
        paddingTop: space[12],
        paddingHorizontal: space[16],
        paddingBottom: Math.max(insets.bottom, 34) + 4,
        flexDirection: 'row',
        gap: 2,
      }}>
      {TABS.map((t) => {
        const index = state.routes.findIndex((r) => r.name === t.route);
        const active = state.index === index;
        const fg = active ? color.primary[500] : color.gray[500];
        return (
          <Pressable
            key={t.route}
            accessibilityRole="tab"
            accessibilityState={{ selected: active }}
            accessibilityLabel={t.label}
            onPress={() => !active && navigateToTab(state.routes[index].key)}
            style={{ flex: 1, alignItems: 'center', gap: 4 }}>
            <Icon name={t.icon} iconStyle={active ? 'filled' : 'regular'} size={24} color={fg} />
            <Text variant="captionMMedium" color={fg} numberOfLines={1}>
              {t.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}
