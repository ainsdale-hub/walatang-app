import { router } from 'expo-router';
import { Pressable, View } from 'react-native';

import { Divider, ListRow, TabScreen, TopNav } from '@/components/Screen';
import { Button, color, Icon, space, Text } from '@/ds';
import type { IconName } from '@/ds/icons/generated';
import { useSession } from '@/lib/session';

const APP_VERSION = 'v.01.02';

/** Profile • Guest User (212:63788 / 266:12077) and Profile • Logged In User (212:63824). */
export default function Profile() {
  const { profile, signOut } = useSession();

  return (
    <TabScreen>
      <TopNav title="Profile" centered />
      <View style={{ paddingHorizontal: space[16], marginTop: 12, alignItems: 'center', gap: 12 }}>
        {/* No photo upload yet, so signed-in users get the guest avatar too. */}
        <View style={{ width: 84, height: 84, padding: space[8], borderRadius: 100, alignItems: 'center', justifyContent: 'center', backgroundColor: color.gray[200] }}>
          <Icon name="profileCirlce" iconStyle="filled" size={64} color={color.gray[400]} />
        </View>
        {profile ? (
          <View style={{ alignSelf: 'stretch', gap: 4 }}>
            <Text variant="paragraphMSemiBold" color={color.gray[800]} style={{ textAlign: 'center' }}>
              {profile.name}
            </Text>
            <Text variant="paragraphSRegular" color={color.gray[800]} numberOfLines={1} style={{ textAlign: 'center' }}>
              {profile.phone} • {profile.email}
            </Text>
          </View>
        ) : (
          <Button text="Login / Sign Up Now" fullWidth onPress={() => router.push('/phone')} />
        )}
      </View>

      {profile ? (
        <View style={{ flexDirection: 'row', gap: 12, paddingHorizontal: space[16], marginTop: 24 }}>
          <Shortcut icon="profileCirlce" label="Account" />
          <Shortcut icon="voucher" variant={{ variant: 'ticket' }} label="Voucher" />
          <Shortcut icon="shield" label="Security" />
        </View>
      ) : null}

      <View style={{ marginTop: 24, gap: space[8] }}>
        <Text variant="paragraphMSemiBold" color={color.gray[500]} style={{ paddingHorizontal: space[16] }}>
          Support
        </Text>
        {profile ? (
          <>
            <ListRow icon="document" label="My Locations" chevron onPress={() => {}} />
            <Divider />
            <ListRow icon="question" label="Help Center" chevron onPress={() => {}} />
            <Divider />
          </>
        ) : null}
        <ListRow icon="systemInformation" label="About" trailing={APP_VERSION} />
        {profile ? (
          <>
            <Divider />
            <ListRow icon="exit" label="Logout" onPress={signOut} />
          </>
        ) : null}
      </View>
    </TabScreen>
  );
}

/** Gray/100 106pt tile, 32pt filled Gray/600 icon over a Paragraph S SemiBold label. */
function Shortcut({ icon, label, variant }: { icon: IconName; label: string; variant?: Record<string, string> }) {
  return (
    <Pressable
      accessibilityRole="button"
      style={{ flex: 1, alignItems: 'center', gap: space[8], padding: space[16], borderRadius: 16, backgroundColor: color.gray[100] }}>
      <Icon name={icon} iconStyle="filled" variant={variant} size={32} color={color.gray[600]} />
      <Text variant="paragraphSSemiBold" color={color.gray[800]}>
        {label}
      </Text>
    </Pressable>
  );
}
