import { router, useLocalSearchParams } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { View } from 'react-native';

import { AuthScreen } from '@/components/AuthScreen';
import { Button, color, Input, space, Text } from '@/ds';
import { isValidMyPhone, requestOtp } from '@/lib/api';
import { useSession } from '@/lib/session';

/** Vendor/Staff • Get Started (+ Filled), Figma 266:9638 / 266:9659. Shared by every role. */
export default function PhoneScreen() {
  const { setPhone } = useSession();
  // From onboarding, closing continues into the app as a guest; from Profile it just goes back.
  const { from } = useLocalSearchParams<{ from?: string }>();
  const [local, setLocal] = useState('');
  const [busy, setBusy] = useState(false);
  const valid = isValidMyPhone(local);

  const submit = async () => {
    if (!valid || busy) return;
    setBusy(true);
    const phone = `+60${local}`;
    await requestOtp(phone);
    setPhone(phone);
    setBusy(false);
    router.push('/verify');
  };

  return (
    <AuthScreen
      title="Enter your phone number"
      subtitle="A verification code will be sent to your phone number"
      onClose={from === 'onboarding' ? () => router.replace('/home') : undefined}
      footer={
        <View style={{ gap: space[8] }}>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: 4 }}>
            <Text variant="captionMRegular" color={color.gray[800]}>
              By continuing, you agree to our
            </Text>
            <Text variant="captionMSemiBold" color={color.primary[500]} accessibilityRole="link">
              T&amp;C
            </Text>
            <Text variant="captionMRegular" color={color.gray[800]}>
              and
            </Text>
            <Text variant="captionMSemiBold" color={color.primary[500]} accessibilityRole="link">
              Privacy Policy
            </Text>
          </View>
          <Button text="Continue" fullWidth disabled={!valid || busy} onPress={submit} />
        </View>
      }>
      <StatusBar style="dark" />
      <Input
        leading="+60"
        value={local}
        onChangeText={(t) => setLocal(t.replace(/\D/g, '').replace(/^0/, '').slice(0, 10))}
        keyboardType="number-pad"
        textContentType="telephoneNumber"
        autoComplete="tel"
        autoFocus
        accessibilityLabel="Phone number"
        returnKeyType="done"
        onSubmitEditing={submit}
      />
    </AuthScreen>
  );
}
