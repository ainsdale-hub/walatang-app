import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { View } from 'react-native';

import { FlowFooter, FlowScreen, NextButton, OptionTile, Rule } from '@/components/Booking';
import { Button, Checkbox, color, Icon, space, Text, Toast } from '@/ds';
import { listAddresses, PROPERTY_LABEL, type Address } from '@/lib/booking';
import { useBookingDraft } from '@/lib/booking-draft';

/** Location Existing • Service Location (212:67372) and Selection (212:67411). */
export default function ServiceLocation() {
  const { draft, update } = useBookingDraft();
  const [addresses, setAddresses] = useState<Address[]>([]);
  const [toast, setToast] = useState(false);

  useEffect(() => {
    listAddresses().then(setAddresses);
  }, []);

  const addNew = () => {
    // The add-address flow (map permission, search, details) is the next slice of this section.
    setToast(true);
    setTimeout(() => setToast(false), 2000);
  };

  return (
    <FlowScreen
      title="Where would you like the service?"
      subtitle="Choose the location where our technician should perform the service."
      footer={
        <FlowFooter>
          <Toast text="Adding a new address is coming soon" visible={toast} style={{ position: 'absolute', top: -48 }} />
          <NextButton text="Use this Address" disabled={!draft.address} onPress={() => router.push('/services/air-conditioning/schedule')} />
        </FlowFooter>
      }>
      <Button
        variant="light"
        text="Add New Address"
        fullWidth
        onPress={addNew}
        style={{ justifyContent: 'flex-start' }}
        iconStart={<Icon name="add" size={24} color={color.primary[500]} />}
      />
      {addresses.map((a) => (
        <AddressCard key={a.id} address={a} selected={draft.address?.id === a.id} onPress={() => update({ address: a })} />
      ))}
    </FlowScreen>
  );
}

function AddressCard({ address, selected, onPress }: { address: Address; selected: boolean; onPress: () => void }) {
  const { type, contact } = address;
  return (
    <OptionTile selected={selected} outlined onPress={onPress} label={`${PROPERTY_LABEL[type]}, ${address.address}`} padding={[space[12], space[16]]}>
      <View style={{ gap: space[12] }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: space[8] }}>
          <Icon name="property" iconStyle="filled" variant={{ propertyType: type }} size={24} color={color.gray[800]} />
          <Text variant="paragraphMSemiBold" color={color.gray[800]} style={{ flex: 1 }}>
            {PROPERTY_LABEL[type]}
          </Text>
          <Checkbox checked={selected} />
        </View>
        <Text variant="paragraphSMedium" color={color.gray[800]}>
          {address.address}
        </Text>
        <Text variant="captionMMedium" color={color.gray[500]}>
          {address.note}
        </Text>
        <Rule />
        <Text variant="paragraphSMedium" color={color.gray[800]}>
          {contact.name} • {contact.phone} • {contact.email}
        </Text>
      </View>
    </OptionTile>
  );
}
