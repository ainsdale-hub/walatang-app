import { router } from 'expo-router';
import { View } from 'react-native';

import { FlowFooter, FlowScreen, Grid2, Heading, NextButton, OptionTile, Stepper } from '@/components/Booking';
import { color, Icon, space, Text } from '@/ds';
import { SERVICES } from '@/lib/booking';
import { useBookingDraft } from '@/lib/booking-draft';

/** Services • Air Conditioning (212:65226), with a service picked (212:67156). */
export default function ChooseService() {
  const { draft, update } = useBookingDraft();
  const service = SERVICES.find((s) => s.id === draft.serviceId);

  return (
    <FlowScreen
      help
      title="What's your aircond issue?"
      subtitle="Choose the service that best matches your needs."
      footer={
        <FlowFooter>
          <NextButton
            text={service ? `Continue: ${service.title}` : 'Continue'}
            disabled={!service || draft.units < 1}
            onPress={() => router.push('/services/air-conditioning/questions')}
          />
        </FlowFooter>
      }>
      <Grid2 gap={15}>
        {SERVICES.map((s) => {
          const selected = s.id === draft.serviceId;
          return (
            <OptionTile key={s.id} selected={selected} label={s.title} onPress={() => update({ serviceId: s.id })}>
              <View style={{ gap: space[16] }}>
                <Icon name={s.icon.name} iconStyle={s.icon.style} variant={s.icon.variant} size={24} color={selected ? color.primary[500] : color.gray[800]} />
                <View>
                  <Text variant="paragraphMMedium" color={color.gray[800]}>
                    {s.title}
                  </Text>
                  <Text variant="captionMMedium" color={color.gray[400]}>
                    from RM{s.pricePerUnit}/unit
                  </Text>
                </View>
              </View>
            </OptionTile>
          );
        })}
      </Grid2>

      {service ? (
        <View style={{ gap: 24, marginTop: space[8] }}>
          <Heading title="How many units?" subtitle="Each indoor air handler counts as one unit" />
          <Stepper value={draft.units} onChange={(units) => update({ units })} />
        </View>
      ) : null}
    </FlowScreen>
  );
}
