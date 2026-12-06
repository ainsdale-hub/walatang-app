import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { View } from 'react-native';

import { DarkGradient } from '@/components/DarkGradient';
import { Logo } from '@/components/FigmaArt';
import { color, Text } from '@/ds';

/** Customer • Splash Logo (Figma 262:21945). */
export default function Splash() {
  useEffect(() => {
    const t = setTimeout(() => router.replace('/onboarding'), 1500);
    return () => clearTimeout(t);
  }, []);

  return (
    <DarkGradient style={{ alignItems: 'center', justifyContent: 'center' }}>
      <StatusBar style="light" />
      {/* 128pt box with 9pt padding around the 110pt mark, then the wordmark; 156pt tall in total. */}
      <View style={{ width: 343, height: 156, alignItems: 'center' }}>
        <View style={{ width: 128, height: 128, padding: 9 }}>
          <Logo size={110} />
        </View>
        <Text variant="subtitleMedium" color={color.primary[100]} style={{ textAlign: 'center' }}>
          Walatang
        </Text>
      </View>
    </DarkGradient>
  );
}
