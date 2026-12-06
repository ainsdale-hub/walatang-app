import { router } from 'expo-router';
import { View } from 'react-native';

import { Chip, FlowFooter, FlowScreen, Grid2, Heading, NextButton, OptionTile, TextOption } from '@/components/Booking';
import { Checkbox, color, space, Text } from '@/ds';
import { ADD_ONS, HP_OPTIONS, LADDER_OPTIONS } from '@/lib/booking';
import { useBookingDraft } from '@/lib/booking-draft';

/**
 * Q&A (212:67202 → 67225 → 67257 → 67289 → 67330): each question appears once the one
 * above it is answered; add-ons are optional.
 */
export default function Questions() {
  const { draft, update } = useBookingDraft();
  const toggleAddOn = (id: string) =>
    update({ addOns: draft.addOns.includes(id) ? draft.addOns.filter((a) => a !== id) : [...draft.addOns, id] });

  return (
    <FlowScreen
      help
      contentStyle={{ gap: 24 }}
      footer={
        <FlowFooter>
          <NextButton
            text={draft.hp ? `Continue: ${draft.hp}` : 'Continue'}
            disabled={!draft.hp || !draft.ladder}
            onPress={() => router.push('/services/air-conditioning/location')}
          />
        </FlowFooter>
      }>
      <View style={{ gap: space[16] }}>
        <Heading title="Aircond horsepower (HP)" subtitle="Select the HP rating shown on your unit's label" />
        <Grid2 gap={7}>
          {HP_OPTIONS.map((hp) => (
            <TextOption key={hp} text={hp} selected={draft.hp === hp} onPress={() => update({ hp })} />
          ))}
        </Grid2>
      </View>

      {draft.hp ? (
        <View style={{ gap: space[16] }}>
          <Heading title="Will a ladder be available for the technician?" subtitle="A ladder may be required depending on your aircond placement" />
          {LADDER_OPTIONS.map((ladder) => (
            <TextOption key={ladder} text={ladder} selected={draft.ladder === ladder} onPress={() => update({ ladder })} />
          ))}
        </View>
      ) : null}

      {draft.hp && draft.ladder ? (
        <View style={{ gap: space[16] }}>
          <Heading title="Add Ons" right={<Chip text="Optional" />} />
          {ADD_ONS.map((a) => {
            const on = draft.addOns.includes(a.id);
            return (
              <OptionTile key={a.id} selected={false} outlined label={a.title} role="checkbox" checked={on} onPress={() => toggleAddOn(a.id)} padding={[space[16], 13]}>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: space[16] }}>
                  <View style={{ flex: 1 }}>
                    <Text variant="paragraphMMedium" color={color.gray[800]}>
                      {a.title}
                    </Text>
                    <Text variant="captionMMedium" color={color.neutral[500]}>
                      {a.note}
                    </Text>
                  </View>
                  <Checkbox checked={on} size="small" />
                </View>
              </OptionTile>
            );
          })}
        </View>
      ) : null}
    </FlowScreen>
  );
}
