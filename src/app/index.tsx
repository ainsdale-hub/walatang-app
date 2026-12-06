import { ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Button, color, space, Text, type ButtonSize, type ButtonState, type ButtonStyle } from '@/ds';

// Temporary entry: a DS • W component gallery to review against Figma.
// Replaced by the splash/onboarding flow in Phase 2.
const STYLES: ButtonStyle[] = ['filled', 'outline', 'light', 'text'];
const STATES: ButtonState[] = ['default', 'hover', 'focused', 'disabled'];
const SIZES: ButtonSize[] = ['extraLarge', 'large', 'medium', 'small', 'extraSmall', 'ultraSmall'];

export default function Gallery() {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <ScrollView contentContainerStyle={{ padding: space[16], gap: space[16] }}>
        <Text variant="h5SemiBold">DS • W gallery</Text>

        <Text variant="subtitleSemiBold">Colour</Text>
        {(['gray', 'primary', 'red', 'green', 'yellow', 'blue'] as const).map((ramp) => (
          <View key={ramp} style={{ flexDirection: 'row', gap: 4 }}>
            {Object.entries(color[ramp]).map(([step, hex]) => (
              <View key={step} style={{ flex: 1, height: 24, borderRadius: 4, backgroundColor: hex }} />
            ))}
          </View>
        ))}

        <Text variant="subtitleSemiBold">Typography</Text>
        <Text variant="h6SemiBold">H6 SemiBold</Text>
        <Text variant="subtitleMedium">Subtitle Medium</Text>
        <Text variant="paragraphMRegular">Paragraph M Regular</Text>
        <Text variant="paragraphSRegular" color={color.gray[500]}>
          Paragraph S Regular
        </Text>
        <Text variant="captionMMedium">Caption M Medium</Text>

        <Text variant="subtitleSemiBold">Button · style × state</Text>
        {STYLES.map((s) => (
          <View key={s} style={{ flexDirection: 'row', flexWrap: 'wrap', gap: space[8] }}>
            {STATES.map((st) => (
              <Button key={st} variant={s} state={st} size="medium" text={st} />
            ))}
          </View>
        ))}

        <Text variant="subtitleSemiBold">Button · sizes</Text>
        <View style={{ gap: space[8] }}>
          {SIZES.map((sz) => (
            <Button key={sz} size={sz} text={sz} />
          ))}
        </View>
        <Button text="Continue" fullWidth />
      </ScrollView>
    </SafeAreaView>
  );
}
