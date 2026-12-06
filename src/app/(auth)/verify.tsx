import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useRef, useState } from 'react';
import { Pressable, TextInput, View, type TextInputInstance } from 'react-native';

import { AuthScreen } from '@/components/AuthScreen';
import { Button, color, FOCUS_RING, radius, shadow, space, Text, Toast, typography } from '@/ds';
import { OTP_LENGTH, RESEND_SECONDS, requestOtp, verifyOtp } from '@/lib/api';
import { formatPhone, useSession } from '@/lib/session';

const mmss = (s: number) => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;

/**
 * Vendor/Staff • Verify Code, with Resend, Resent and Filled (Figma 266:9679, 266:9700, 266:9721, 266:9743).
 * Six 40pt boxes 16pt apart; "Resend code in mm:ss" (Text button, disabled) turns into
 * "Resend code now"; resending shows the "Verification Code Sent!" toast.
 */
export default function VerifyScreen() {
  const { phone, setProfile } = useSession();
  const [code, setCode] = useState('');
  const [left, setLeft] = useState(RESEND_SECONDS);
  const [toast, setToast] = useState(false);
  const [error, setError] = useState(false);
  const [focused, setFocused] = useState(true);
  const input = useRef<TextInputInstance>(null);

  useEffect(() => {
    if (left <= 0) return;
    const t = setTimeout(() => setLeft((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [left]);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(false), 2000);
    return () => clearTimeout(t);
  }, [toast]);

  useEffect(() => {
    if (code.length !== OTP_LENGTH || !phone) return;
    let live = true;
    verifyOtp(phone, code).then(({ ok, profile }) => {
      if (!live) return;
      if (!ok) {
        setError(true);
        return;
      }
      setProfile(profile);
      if (profile) router.dismissTo('/home');
      else router.replace('/setup-profile');
    });
    return () => {
      live = false;
    };
  }, [code, phone, setProfile]);

  if (!phone) {
    router.replace('/phone');
    return null;
  }

  const resend = async () => {
    await requestOtp(phone);
    setCode('');
    setError(false);
    setLeft(RESEND_SECONDS);
    setToast(true);
  };

  return (
    <AuthScreen title="Verification Code" subtitle={`Verification code that was sent to your\nphone number ${formatPhone(phone)}`}>
      <StatusBar style="dark" />
      {/* One hidden field drives the six boxes so paste and SMS autofill work. */}
      <Pressable onPress={() => input.current?.focus()} accessibilityLabel="Verification code" style={{ flexDirection: 'row', gap: space[16] }}>
        {Array.from({ length: OTP_LENGTH }, (_, i) => {
          const active = focused && (i === code.length || (i === OTP_LENGTH - 1 && code.length === OTP_LENGTH));
          return (
            <View
              key={i}
              style={{
                width: 40,
                height: 40,
                alignItems: 'center',
                justifyContent: 'center',
                borderRadius: radius.m,
                borderWidth: 1,
                borderColor: error ? color.red[500] : active ? color.primary[500] : color.gray[200],
                backgroundColor: color.background.mainBackground,
                boxShadow: active ? FOCUS_RING : shadow.button.boxShadow,
              }}>
              <Text variant="paragraphMRegular" color={color.gray[900]}>
                {code[i] ?? ''}
              </Text>
            </View>
          );
        })}
      </Pressable>
      <TextInput
        ref={input}
        value={code}
        onChangeText={(t) => {
          setError(false);
          setCode(t.replace(/\D/g, '').slice(0, OTP_LENGTH));
        }}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        keyboardType="number-pad"
        textContentType="oneTimeCode"
        autoComplete="sms-otp"
        autoFocus
        maxLength={OTP_LENGTH}
        caretHidden
        style={[typography.paragraphMRegular, { position: 'absolute', opacity: 0, width: 1, height: 1 }]}
      />
      {error ? (
        // Not in Figma: there is no wrong-code frame yet, so this follows the DS error colour.
        <Text variant="paragraphSRegular" color={color.red[500]} style={{ marginTop: space[8] }}>
          That code doesn’t match. Check the SMS and try again.
        </Text>
      ) : null}
      <View style={{ marginTop: space[16] }}>
        {left > 0 ? (
          <Button variant="text" text={`Resend code in ${mmss(left)}`} disabled />
        ) : (
          <Button variant="text" text="Resend code now" onPress={resend} />
        )}
      </View>
      <Toast text="Verification Code Sent!" visible={toast} style={{ position: 'absolute', top: 211, alignSelf: 'center' }} />
    </AuthScreen>
  );
}
