import { router } from 'expo-router';
import { type ReactNode } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { color, Icon, space, Text } from '@/ds';

import { FigmaArt } from './FigmaArt';

/**
 * Shared shell of the Login / Signup frames (Figma section 266:9628):
 * white page, blue blur at the top, 40pt close button at y=56, heading at y=148
 * (H6 Bold + Paragraph S Regular in Gray/800, gap 2), content 24pt below.
 */
export function AuthScreen({
  title,
  subtitle,
  onClose,
  header,
  children,
  footer,
}: {
  title: string;
  subtitle: string;
  onClose?: () => void;
  /** Replaces the close button, e.g. the logo on Setup Profile. */
  header?: ReactNode;
  children: ReactNode;
  /** Pinned above the keyboard / home indicator. */
  footer?: ReactNode;
}) {
  const insets = useSafeAreaInsets();
  return (
    <KeyboardAvoidingView style={{ flex: 1, backgroundColor: color.background.mainBackground }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <FigmaArt name="auth/top-blur" />
      <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={{ flexGrow: 1, paddingTop: Math.max(insets.top, 44) }}>
        <View style={{ height: 64, paddingHorizontal: space[16], justifyContent: 'center' }}>
          {header ?? (
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Close"
              onPress={onClose ?? (() => (router.canGoBack() ? router.back() : router.replace('/onboarding')))}
              style={{ width: 40, height: 40, padding: space[8], borderRadius: 100, backgroundColor: color.gray[50] }}>
              <Icon name="close" size={24} color={color.gray[800]} />
            </Pressable>
          )}
        </View>
        <View style={{ paddingHorizontal: space[16], paddingTop: 40, gap: 2 }}>
          <Text variant="h6Bold" color={color.gray[800]} accessibilityRole="header">
            {title}
          </Text>
          <Text variant="paragraphSRegular" color={color.gray[800]}>
            {subtitle}
          </Text>
        </View>
        <View style={{ flex: 1, paddingHorizontal: space[16], paddingTop: 24 }}>{children}</View>
      </ScrollView>
      {footer ? <View style={{ paddingHorizontal: space[16], paddingTop: space[8], paddingBottom: Math.max(insets.bottom, space[8]) + space[8] }}>{footer}</View> : null}
    </KeyboardAvoidingView>
  );
}
