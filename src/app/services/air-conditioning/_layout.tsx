import { Stack } from 'expo-router';

import { color } from '@/ds';
import { BookingDraftProvider } from '@/lib/booking-draft';

/** Air Conditioning booking flow (Figma section 212:65225). One draft lives for the whole stack. */
export default function AirConditioningLayout() {
  return (
    <BookingDraftProvider>
      <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: color.background.mainBackground } }}>
        <Stack.Screen name="result" options={{ gestureEnabled: false, animation: 'fade' }} />
      </Stack>
    </BookingDraftProvider>
  );
}
