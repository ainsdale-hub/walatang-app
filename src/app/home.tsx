import { router } from 'expo-router';
import { View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Button, color, space, Text } from '@/ds';
import { useSession } from '@/lib/session';

// Temporary landing after sign-in. Phase 3 replaces it with Customer • Homepage and the role routing.
export default function Home() {
  const { profile, phone } = useSession();
  return (
    <SafeAreaView style={{ flex: 1, padding: space[16], gap: space[16] }}>
      <Text variant="h6Bold" color={color.gray[800]}>
        Hi {profile?.name ?? 'there'}
      </Text>
      <Text variant="paragraphSRegular" color={color.gray[500]}>
        Signed in as {phone}. The Customer home screen arrives in Phase 3.
      </Text>
      <View style={{ flexDirection: 'row', gap: space[8] }}>
        <Button variant="outline" size="medium" text="Sign out" onPress={() => router.replace('/onboarding')} />
        <Button variant="light" size="medium" text="DS gallery" onPress={() => router.push('/dev/gallery')} />
      </View>
    </SafeAreaView>
  );
}
