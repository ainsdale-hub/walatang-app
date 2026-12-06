import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { View } from 'react-native';

import { AuthScreen } from '@/components/AuthScreen';
import { Logo } from '@/components/FigmaArt';
import { Button, Input } from '@/ds';
import { isValidEmail, saveProfile } from '@/lib/api';
import { useSession } from '@/lib/session';

/** New User • Setup Profile (+ Filled), Figma 266:9768 / 266:9788. Fields are 100pt apart. */
export default function ProfileScreen() {
  const { phone, setProfile } = useSession();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [busy, setBusy] = useState(false);
  const valid = name.trim().length > 1 && isValidEmail(email);

  const submit = async () => {
    if (!valid || busy || !phone) return;
    setBusy(true);
    setProfile(await saveProfile({ name: name.trim(), email: email.trim(), phone }));
    // Back to the tabs if sign-in started there (Profile), otherwise replace onboarding.
    router.dismissTo('/home');
  };

  return (
    <AuthScreen
      title="Let’s complete your profile"
      subtitle="Nice to meet you. How should we address you?"
      // The mark sits at y=68, 12pt lower than the close button on the other frames.
      header={
        <View style={{ height: 40 }}>
          <View style={{ position: 'absolute', top: 12 }}>
            <Logo size={56} />
          </View>
        </View>
      }
      footer={<Button text="Let’s get Started" fullWidth disabled={!valid || busy} onPress={submit} />}>
      <StatusBar style="dark" />
      <View style={{ gap: 30 }}>
        <Input label="Name" value={name} onChangeText={setName} autoComplete="name" textContentType="name" autoFocus returnKeyType="next" />
        <Input
          label="Email Address"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
          autoComplete="email"
          textContentType="emailAddress"
        />
        <Input label="Phone Number" value={phone ?? ''} disabled />
      </View>
    </AuthScreen>
  );
}
