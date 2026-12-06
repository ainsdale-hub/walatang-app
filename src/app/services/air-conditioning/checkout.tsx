import { router } from 'expo-router';
import { useEffect, useState, type ReactNode } from 'react';
import { ActivityIndicator, Pressable, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { BottomSheet, DetailRow, FlowScreen, NextButton, Note, Rule } from '@/components/Booking';
import { FigmaImage } from '@/components/FigmaArt';
import { Button, Checkbox, color, Icon, Input, shadow, space, Text } from '@/ds';
import {
  formatSlot,
  listVouchers,
  money,
  pay,
  PAYMENT_METHODS,
  priceBreakdown,
  PROPERTY_LABEL,
  redeemVoucher,
  SERVICES,
  unitsLabel,
  type PaymentMethod,
  type Voucher,
} from '@/lib/booking';
import { useBookingDraft } from '@/lib/booking-draft';

const JMB_NOTE =
  'Please ensure JMB/building management approval is arranged before the appointment. If our technician is unable to proceed due to access restrictions upon arrival, the payment will be non-refundable.';

/** Checkout • Default (212:85036) and With voucher and payment (212:83209). */
export default function Checkout() {
  const { draft, update } = useBookingDraft();
  const [sheet, setSheet] = useState<'voucher' | 'payment' | null>(null);
  const [paying, setPaying] = useState(false);
  const service = SERVICES.find((s) => s.id === draft.serviceId);

  // Deep link or reload without a draft: start the flow again.
  useEffect(() => {
    if (!service || !draft.address || !draft.slot) router.replace('/services/air-conditioning');
  }, [service, draft.address, draft.slot]);
  if (!service || !draft.address || !draft.slot) return null;

  const price = priceBreakdown(service, draft.units, draft.voucher);
  const { address } = draft;

  const payNow = async () => {
    if (!draft.payment) return;
    setPaying(true);
    const r = await pay(price.total, draft.payment);
    setPaying(false);
    router.push({
      pathname: '/services/air-conditioning/result',
      params: { status: r.ok ? 'success' : 'fail', txn: r.transactionId, at: r.paidAt.toISOString() },
    });
  };

  return (
    <FlowScreen
      navTitle="Checkout"
      contentStyle={{ gap: 24 }}
      footer={
        <CheckoutBar
          units={draft.units}
          total={price.total}
          before={draft.voucher ? price.totalBeforeVoucher : null}
          voucherLabel={draft.voucher ? draft.voucher.title : 'Use Voucher'}
          paymentLabel={PAYMENT_METHODS.find((p) => p.id === draft.payment)?.label ?? 'Select Payment'}
          onVoucher={() => setSheet('voucher')}
          onPayment={() => setSheet('payment')}
          onPay={payNow}
          paying={paying}
          canPay={!!draft.payment}
        />
      }>
      <Card>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: space[4] }}>
          <View style={{ width: 160, height: 64, justifyContent: 'center' }}>
            <FigmaImage name="booking/aircond" width={139} height={56} />
          </View>
          <Text variant="paragraphMSemiBold" color={color.gray[800]} style={{ flex: 1 }}>
            {service.fullName}
          </Text>
        </View>
        <Rule />
        <View style={{ gap: space[4] }}>
          <SectionTitle title="Service Location" />
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: space[4] }}>
            <Icon name="property" iconStyle="filled" variant={{ propertyType: address.type }} size={16} color={color.gray[800]} />
            <Text variant="paragraphSMedium" color={color.gray[800]}>
              {PROPERTY_LABEL[address.type]}
            </Text>
          </View>
          <Text variant="paragraphSRegular" color={color.gray[500]}>
            {address.address}
          </Text>
          <Text variant="paragraphSRegular" color={color.gray[500]}>
            {address.note}
          </Text>
          <Text variant="paragraphSMedium" color={color.gray[800]} numberOfLines={1}>
            {address.contact.name} • {address.contact.phone} • {address.contact.email}
          </Text>
        </View>
        <Rule />
        <View style={{ gap: space[4] }}>
          <SectionTitle title="Aircond Units" onPress={() => router.dismissTo('/services/air-conditioning')} />
          <Text variant="paragraphSRegular" color={color.gray[500]}>
            {unitsLabel(draft.units)}
          </Text>
        </View>
        <Rule />
        <View style={{ gap: space[4] }}>
          <SectionTitle title="Time Slots" onPress={() => router.back()} />
          <Text variant="paragraphSRegular" color={color.gray[500]}>
            {formatSlot(draft.slot)}
          </Text>
        </View>
      </Card>

      <Card padding={[space[12], space[16]]}>
        <View style={{ gap: space[4] }}>
          <SectionTitle title="Other Questionnaire" onPress={() => router.dismissTo('/services/air-conditioning/questions')} />
          <Text variant="paragraphSRegular" color={color.gray[500]}>
            Aircond horsepower (HP) • {draft.hp?.replace(' HP', 'HP')}
          </Text>
          <Text variant="paragraphSRegular" color={color.gray[500]}>
            Ladder Availability • {draft.ladder}
          </Text>
          {draft.addOns.length ? (
            <Text variant="paragraphSRegular" color={color.gray[500]}>
              Add Ons • {draft.addOns.map((id) => (id === 'gas-refill' ? 'Gas Refill' : id)).join(', ')}
            </Text>
          ) : null}
        </View>
      </Card>

      <View style={{ gap: space[16] }}>
        <Text variant="paragraphLSemiBold" color={color.gray[800]} accessibilityRole="header">
          Price Details
        </Text>
        <View style={{ gap: space[8] }}>
          <DetailRow label="1 Unit (Incl SST)" value={money(price.unitPrice)} />
          <DetailRow label="Voucher" value={price.voucherOff ? `(-) ${money(price.voucherOff)}` : '0.00'} />
        </View>
        <Rule />
        <View style={{ gap: space[8] }}>
          <DetailRow label="Subtotal" value={money(price.subtotal)} />
          <DetailRow label="Delivery/Installation" value="15.00" />
          <DetailRow label="Additional Fee" value="10.00" />
        </View>
        <DetailRow label="Grand Total" value={`RM${money(price.total)}`} strong />
      </View>

      <Note text={JMB_NOTE} />

      <VoucherSheet
        visible={sheet === 'voucher'}
        current={draft.voucher}
        onClose={() => setSheet(null)}
        onApply={(voucher) => {
          update({ voucher });
          setSheet(null);
        }}
      />
      <PaymentSheet
        visible={sheet === 'payment'}
        current={draft.payment}
        onClose={() => setSheet(null)}
        onConfirm={(payment) => {
          update({ payment });
          setSheet(null);
        }}
      />
    </FlowScreen>
  );
}

function Card({ children, padding = [space[16], space[16]] }: { children: ReactNode; padding?: [number, number] }) {
  return (
    <View style={{ borderWidth: 1, borderColor: color.gray[300], borderRadius: 16, paddingHorizontal: padding[0] - 1, paddingVertical: padding[1] - 1, gap: space[16] }}>
      {children}
    </View>
  );
}

function SectionTitle({ title, onPress }: { title: string; onPress?: () => void }) {
  return (
    <Pressable
      disabled={!onPress}
      onPress={onPress}
      accessibilityRole={onPress ? 'button' : 'header'}
      accessibilityLabel={onPress ? `Change ${title}` : undefined}
      style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
      <Text variant="paragraphMSemiBold" color={color.gray[800]}>
        {title}
      </Text>
      {onPress ? <Icon name="arrowChevron" variant={{ direction: 'right', size: 'default' }} size={24} color={color.primary[500]} /> : null}
    </Pressable>
  );
}

/** Sticky checkout bar (212:86847): voucher / payment shortcuts over the total and Pay Now. */
function CheckoutBar(p: {
  units: number;
  total: number;
  before: number | null;
  voucherLabel: string;
  paymentLabel: string;
  onVoucher: () => void;
  onPayment: () => void;
  onPay: () => void;
  paying: boolean;
  canPay: boolean;
}) {
  const insets = useSafeAreaInsets();
  const half = (label: string, icon: ReactNode, onPress: () => void) => (
    <View style={{ flex: 1, height: 56, justifyContent: 'center', paddingHorizontal: space[16] }}>
      <Button variant="text" size="medium" text={label} iconStart={icon} onPress={onPress} style={{ maxWidth: '100%' }} />
    </View>
  );
  return (
    <View
      style={{
        backgroundColor: color.background.mainBackground,
        borderTopWidth: 1,
        borderColor: color.neutral[100],
        borderTopLeftRadius: 16,
        borderTopRightRadius: 16,
        boxShadow: shadow.xxl.boxShadow,
        paddingBottom: Math.max(insets.bottom, 34) + 8,
      }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', borderBottomWidth: 2, borderColor: color.neutral[100] }}>
        {half(p.voucherLabel, <Icon name="voucher" variant={{ variant: 'ticket' }} size={20} color={color.primary[500]} />, p.onVoucher)}
        <View style={{ width: 2, height: 40, borderRadius: 100, backgroundColor: color.neutral[100] }} />
        {half(p.paymentLabel, <Icon name="cards" variant={{ variant: 'default' }} size={20} color={color.primary[500]} />, p.onPayment)}
      </View>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: space[16], paddingHorizontal: space[16], paddingTop: space[16] }}>
        <View style={{ flex: 1 }}>
          <Text variant="captionMRegular" color={color.gray[500]}>
            {unitsLabel(p.units)}
            {p.before != null ? (
              <Text variant="captionMRegular" color={color.gray[500]} style={{ textDecorationLine: 'line-through' }}>
                {` • RM${money(p.before)}`}
              </Text>
            ) : null}
          </Text>
          <Text variant="paragraphLSemiBold" color={color.gray[800]}>
            RM{money(p.total)}
          </Text>
        </View>
        <Button
          text={p.paying ? 'Paying…' : 'Pay Now'}
          disabled={!p.canPay || p.paying}
          onPress={p.onPay}
          style={{ width: 148 }}
          iconStart={p.paying ? <ActivityIndicator size="small" color={color.gray[50]} /> : undefined}
        />
      </View>
    </View>
  );
}

/** Voucher sheet: Default / Typing / Error (212:73955…77573) and Listing (212:79417, 212:81269). */
function VoucherSheet({ visible, current, onClose, onApply }: { visible: boolean; current: Voucher | null; onClose: () => void; onApply: (v: Voucher | null) => void }) {
  const [vouchers, setVouchers] = useState<Voucher[]>([]);
  const [code, setCode] = useState('');
  const [error, setError] = useState<string | undefined>();
  const [picked, setPicked] = useState<Voucher | null>(current);

  useEffect(() => {
    if (!visible) return;
    setPicked(current);
    setError(undefined);
    listVouchers().then(setVouchers);
  }, [visible, current]);

  const apply = async () => {
    const v = await redeemVoucher(code);
    if (!v) return setError('Invalid or Expired Code. Try Again');
    setError(undefined);
    setPicked(v);
  };

  return (
    <BottomSheet
      visible={visible}
      title="Voucher"
      height={674}
      onClose={onClose}
      footer={<NextButton text="Use the Voucher" disabled={!picked && !current} onPress={() => onApply(picked)} />}>
      <View style={{ flexDirection: 'row', alignItems: 'flex-start', gap: space[8] }}>
        <Input
          label="Add Voucher Code"
          placeholder="Enter voucher code here"
          autoCapitalize="characters"
          value={code}
          onChangeText={(t) => {
            setCode(t);
            setError(undefined);
          }}
          onSubmitEditing={apply}
          error={error}
          style={{ width: 225 }}
        />
        <Button text="Apply" size="medium" disabled={!code.trim()} onPress={apply} style={{ flex: 1, marginTop: 28 }} />
      </View>
      {vouchers.length === 0 ? (
        <Text variant="paragraphMRegular" color={color.gray[500]} style={{ textAlign: 'center', marginTop: 200 }}>
          No voucher available. Enter a voucher code to apply a discount
        </Text>
      ) : (
        vouchers.map((v) => {
          const on = picked?.id === v.id;
          return (
            <Pressable
              key={v.id}
              disabled={!v.available}
              onPress={() => setPicked(on ? null : v)}
              accessibilityRole="checkbox"
              accessibilityState={{ checked: on, disabled: !v.available }}
              style={{
                height: 80,
                borderWidth: 2,
                borderRadius: 16,
                borderColor: on ? color.primary[500] : color.gray[200],
                backgroundColor: v.available ? color.background.mainBackground : color.neutral[200],
                paddingHorizontal: 14,
                flexDirection: 'row',
                alignItems: 'center',
                gap: space[16],
              }}>
              <View style={{ width: 40, height: 40, borderRadius: 100, backgroundColor: color.neutral[700], alignItems: 'center', justifyContent: 'center' }}>
                <Icon name="voucher" variant={{ variant: 'ticket' }} size={24} color={color.primary[500]} />
              </View>
              <View style={{ flex: 1 }}>
                <Text variant="paragraphMMedium" color={color.gray[800]} numberOfLines={1}>
                  {v.title}
                </Text>
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                  <Text variant="paragraphSRegular" color={color.gray[500]}>
                    {v.minSpend ? `Minimum spend RM${v.minSpend}` : 'No minimum spend'}
                  </Text>
                  <Icon name="arrowChevron" variant={{ direction: 'right', size: 'small' }} size={24} color={color.gray[800]} />
                </View>
              </View>
              {v.available ? <Checkbox checked={on} size="small" subtle /> : <View style={{ width: 16 }} />}
            </Pressable>
          );
        })
      )}
    </BottomSheet>
  );
}

/** Payment Option sheet (212:70289). */
function PaymentSheet({ visible, current, onClose, onConfirm }: { visible: boolean; current: PaymentMethod | null; onClose: () => void; onConfirm: (m: PaymentMethod) => void }) {
  const [picked, setPicked] = useState<PaymentMethod | null>(current);
  useEffect(() => {
    if (visible) setPicked(current);
  }, [visible, current]);
  return (
    <BottomSheet visible={visible} title="Payment Option" onClose={onClose} footer={<NextButton text="Confirm" disabled={!picked} onPress={() => picked && onConfirm(picked)} />}>
      <View style={{ marginTop: -space[16] }}>
        {PAYMENT_METHODS.map((m, i) => (
          <View key={m.id}>
            {i > 0 ? <Rule /> : null}
            <Pressable
              onPress={() => setPicked(m.id)}
              accessibilityRole="radio"
              accessibilityState={{ selected: picked === m.id }}
              style={{ height: 56, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
              <Text variant="paragraphMMedium" color={color.gray[800]}>
                {m.label}
              </Text>
              <Checkbox checked={picked === m.id} size="small" />
            </Pressable>
          </View>
        ))}
      </View>
    </BottomSheet>
  );
}
