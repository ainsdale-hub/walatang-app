import { Tabs } from 'expo-router/tabs';

import { TabBar } from '@/components/TabBar';
import { color } from '@/ds';

export default function TabsLayout() {
  return (
    <Tabs
      tabBar={(props) => <TabBar {...props} />}
      screenOptions={{ headerShown: false, sceneStyle: { backgroundColor: color.background.mainBackground } }}>
      <Tabs.Screen name="home" />
      <Tabs.Screen name="activity" />
      <Tabs.Screen name="whats-new" />
      <Tabs.Screen name="profile" />
    </Tabs>
  );
}
