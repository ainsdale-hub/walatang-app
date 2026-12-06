import { router } from 'expo-router';
import { useMemo, useState } from 'react';
import { ScrollView, View } from 'react-native';

import { FlowFooter, FlowScreen, Grid2, Note, NextButton, OptionTile, TextOption } from '@/components/Booking';
import { Button, color, Icon, space, Text, Toast } from '@/ds';
import { DAYS, earliestSlot, formatDay, monthName, TIME_SLOTS, upcomingDays, type Slot } from '@/lib/booking';
import { useBookingDraft } from '@/lib/booking-draft';

const TECH_NOTE = 'Our technician will contact you approximately 30 minutes before your scheduled service appointment';

/** Schedule Timeslot: Earliest (212:67957) and Pick my own (212:67986 / 212:68423). */
export default function Schedule() {
  const { draft, update } = useBookingDraft();
  const earliest = useMemo(() => earliestSlot(), []);
  const days = useMemo(() => upcomingDays(), []);
  const [mode, setMode] = useState<'earliest' | 'own'>('earliest');
  const [day, setDay] = useState<Date | null>(null);
  const [time, setTime] = useState<string | null>(null);
  const [toast, setToast] = useState(false);

  const slot: Slot | null = mode === 'earliest' ? earliest : day && time ? { date: day, time } : null;

  return (
    <FlowScreen
      title="When works for you?"
      subtitle="Service slots shown in your local time"
      contentStyle={{ gap: 24 }}
      footer={
        <FlowFooter>
          <Toast text="Calendar view is coming soon" visible={toast} style={{ position: 'absolute', top: -48 }} />
          <NextButton
            text="Continue this Slot"
            disabled={!slot}
            onPress={() => {
              update({ slot });
              router.push('/services/air-conditioning/checkout');
            }}
          />
        </FlowFooter>
      }>
      <View style={{ marginTop: -8 }}>
        <Grid2 gap={7}>
          <TextOption text="Earliest" selected={mode === 'earliest'} onPress={() => setMode('earliest')} />
          <TextOption text="Pick my own" selected={mode === 'own'} onPress={() => setMode('own')} />
        </Grid2>
      </View>

      {mode === 'earliest' ? (
        <View style={{ gap: 24 }}>
          <OptionTile selected={false} outlined disabled label="Earliest slot" style={{ backgroundColor: color.background.mainBackground }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: space[16] }}>
              <Icon name="calendar" iconStyle="filled" size={24} color={color.gray[800]} />
              <View style={{ flex: 1, gap: 2 }}>
                <Text variant="paragraphMMedium" color={color.gray[800]}>
                  {formatDay(earliest.date)}
                </Text>
                <Text variant="captionMMedium" color={color.neutral[500]}>
                  {earliest.time}
                </Text>
              </View>
            </View>
          </OptionTile>
          <Note text={TECH_NOTE} />
        </View>
      ) : (
        <View style={{ gap: space[16] }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
            <Text variant="paragraphSMedium" color={color.gray[900]}>
              Date • {monthName(days[0].date)}
            </Text>
            <Button
              variant="text"
              size="medium"
              text="Calendar View"
              onPress={() => {
                setToast(true);
                setTimeout(() => setToast(false), 2000);
              }}
              iconEnd={<Icon name="calendar" size={20} color={color.primary[500]} />}
            />
          </View>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginHorizontal: -space[16] }} contentContainerStyle={{ paddingHorizontal: space[16], gap: space[8] }}>
            {days.map(({ date, available }) => {
              const selected = !!day && day.getTime() === date.getTime();
              return (
                <OptionTile
                  key={date.toISOString()}
                  selected={selected}
                  disabled={!available}
                  label={`${formatDay(date)}${available ? '' : ', fully booked'}`}
                  onPress={() => setDay(date)}
                  padding={[space[16], space[12]]}
                  style={{ width: 66 }}>
                  <Text variant="captionMMedium" color={available ? color.gray[500] : color.gray[300]} style={{ textAlign: 'center' }}>
                    {DAYS[date.getDay()]}
                  </Text>
                  <Text variant="paragraphMBold" color={available ? color.gray[800] : color.gray[300]} style={{ textAlign: 'center', marginTop: 2 }}>
                    {date.getDate()}
                  </Text>
                </OptionTile>
              );
            })}
          </ScrollView>
          {day ? (
            <View style={{ gap: space[16], marginTop: space[8] }}>
              <Text variant="paragraphSMedium" color={color.gray[900]}>
                Time Slot
              </Text>
              <Grid2 gap={7}>
                {TIME_SLOTS.map((t) => (
                  <TextOption key={t} text={t} selected={time === t} onPress={() => setTime(t)} />
                ))}
              </Grid2>
            </View>
          ) : null}
        </View>
      )}
    </FlowScreen>
  );
}
