import { router, useLocalSearchParams } from 'expo-router';
import { View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { DetailRow, FlowFooter } from '@/components/Booking';
import { FigmaArt } from '@/components/FigmaArt';
import { Button, color, space, Text } from '@/ds';
import { formatPaidAt, money, PAYMENT_METHODS, priceBreakdown, SERVICES } from '@/lib/booking';
import { useBookingDraft } from '@/lib/booking-draft';

/** Payment • Success (212:83156) and Payment • Fail (212:83183). */
export default function PaymentResult() {
  const { status, txn, at } = useLocalSearchParams<{ status: 'success' | 'fail'; txn: string; at: string }>();
  const { draft } = useBookingDraft();
  const insets = useSafeAreaInsets();
  const ok = status === 'success';
  const service = SERVICES.find((s) => s.id === draft.serviceId);
  const total = service ? priceBreakdown(service, draft.units, draft.voucher).total : 0;
  const method = PAYMENT_METHODS.find((p) => p.id === draft.payment)?.label ?? '';
  const serviceName = service?.fullName ?? '';
  const top = Math.max(insets.top, 44);

  return (
    <View style={{ flex: 1, backgroundColor: color.background.mainBackground }}>
      <View style={{ flex: 1, paddingTop: top }}>
        <FigmaArt name={ok ? 'payment/success' : 'payment/fail'} scale={1} style={{ left: '50%', marginLeft: -84, top: top + 64 }} />
        <View style={{ marginTop: 232, paddingHorizontal: space[16], gap: 24 }}>
          <View style={{ alignItems: 'center' }}>
            <Text variant="h6SemiBold" color={color.gray[800]} accessibilityRole="header" accessibilityLiveRegion="polite">
              {ok ? 'Payment Successful' : 'Payment Unsuccessful'}
            </Text>
            <Text variant="paragraphMRegular" color={color.gray[500]} style={{ textAlign: 'center', marginTop: 8 }}>
              {ok ? `Successfully paid RM${money(total)}` : 'We couldn’t process your payment. Please try again'}
            </Text>
          </View>
          <View style={{ backgroundColor: color.gray[50], borderRadius: 16, padding: space[16], gap: space[8] }}>
            <Text variant="paragraphMSemiBold" color={color.gray[800]} style={{ marginBottom: space[8] }}>
              {ok ? 'Transaction Details' : 'Payment Details'}
            </Text>
            {ok ? (
              <>
                <DetailRow label="Transaction ID" value={txn ?? ''} />
                <DetailRow label="Date" value={at ? formatPaidAt(new Date(at)) : ''} />
                <DetailRow label="Payment Issued" value={method} />
                <DetailRow label="Services" value={serviceName} />
              </>
            ) : (
              <>
                <DetailRow label="Total Payment" value={`RM${money(total)}`} />
                <DetailRow label="Payment Option" value={method} />
                <DetailRow label="Services" value={serviceName} />
              </>
            )}
          </View>
        </View>
      </View>
      <FlowFooter style={{ flexDirection: 'row', gap: 11 }}>
        <Button
          variant="light"
          text={ok ? 'Back to Home' : 'Cancel'}
          onPress={() => router.dismissTo('/home')}
          style={{ flex: 1 }}
        />
        <Button
          text={ok ? 'View Order' : 'Retry'}
          onPress={() => (ok ? router.dismissTo('/activity') : router.back())}
          style={{ flex: 1 }}
        />
      </FlowFooter>
    </View>
  );
}
