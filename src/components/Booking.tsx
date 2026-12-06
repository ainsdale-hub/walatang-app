import { type ReactNode } from 'react';
import { Modal, Pressable, ScrollView, View, type StyleProp, type ViewStyle } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { router } from 'expo-router';

import { Button, color, Icon, space, Text } from '@/ds';

import { NavIconButton } from './Screen';

/**
 * Shared pieces of the service-booking frames (Figma section 212:65225).
 * Every step has the same shell: back button (and a help button on the service steps),
 * a Subtitle Bold heading with a Caption M subtitle, and an XL filled button pinned at the bottom.
 */

export function goBack() {
  if (router.canGoBack()) router.back();
  else router.replace('/home');
}

export function FlowScreen({
  title,
  navTitle,
  subtitle,
  help = false,
  footer,
  children,
  contentStyle,
}: {
  /** Big heading under the nav ("What's your aircond issue?"). */
  title?: string;
  /** Title beside the back button ("Checkout"). */
  navTitle?: string;
  subtitle?: string;
  help?: boolean;
  footer?: ReactNode;
  children: ReactNode;
  contentStyle?: StyleProp<ViewStyle>;
}) {
  const insets = useSafeAreaInsets();
  return (
    <View style={{ flex: 1, backgroundColor: color.background.mainBackground, paddingTop: Math.max(insets.top, 44) }}>
      <View style={{ height: 64, paddingHorizontal: space[16], paddingVertical: space[12], flexDirection: 'row', alignItems: 'center', gap: space[8] }}>
        <NavIconButton icon="arrow" variant={{ style: 'left' }} label="Back" onPress={goBack} />
        <Text variant="paragraphMSemiBold" color={color.gray[800]} accessibilityRole="header" style={{ flex: 1 }}>
          {navTitle ?? ''}
        </Text>
        {help ? <NavIconButton icon="question" label="Help" /> : null}
      </View>
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={[{ paddingHorizontal: space[16], paddingTop: space[16], paddingBottom: 24, gap: space[16] }, contentStyle]}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled">
        {title ? <Heading title={title} subtitle={subtitle} /> : null}
        {children}
      </ScrollView>
      {footer}
    </View>
  );
}

/** Heading block: Subtitle Bold Gray/800 + Caption M Medium Neutral/500. */
export function Heading({ title, subtitle, right }: { title: string; subtitle?: string; right?: ReactNode }) {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: space[8] }}>
      <View style={{ flex: 1 }}>
        <Text variant="subtitleBold" color={color.gray[800]} accessibilityRole="header">
          {title}
        </Text>
        {subtitle ? (
          <Text variant="captionMMedium" color={color.neutral[500]}>
            {subtitle}
          </Text>
        ) : null}
      </View>
      {right}
    </View>
  );
}

/** Bottom area (90pt incl. home indicator) holding the primary action. */
export function FlowFooter({ children, style }: { children: ReactNode; style?: StyleProp<ViewStyle> }) {
  const insets = useSafeAreaInsets();
  return <View style={[{ paddingHorizontal: space[16], paddingTop: space[8], paddingBottom: Math.max(insets.bottom, 34) + 8 }, style]}>{children}</View>;
}

/** XL filled button with the label left and an arrow right ("Continue", "Use this Address"). */
export function NextButton({ text, disabled, onPress }: { text: string; disabled?: boolean; onPress?: () => void }) {
  return (
    <Button
      text={text}
      fullWidth
      disabled={disabled}
      onPress={onPress}
      style={{ justifyContent: 'space-between' }}
      iconEnd={<Icon name="arrow" variant={{ style: 'right' }} size={24} color={color.gray[50]} />}
    />
  );
}

/**
 * Selectable card ("Services" frames): Gray/100, radius 16. Selected: Primary/50 with a
 * 2px Primary/500 border. `outlined` is the white card with a 1px Gray/300 border (addresses, slots).
 */
export function OptionTile({
  selected,
  onPress,
  children,
  outlined = false,
  disabled = false,
  label,
  style,
  padding = [space[16], space[16]],
  role = 'radio',
  checked,
}: {
  role?: 'radio' | 'checkbox';
  checked?: boolean;
  selected: boolean;
  onPress?: () => void;
  children: ReactNode;
  outlined?: boolean;
  disabled?: boolean;
  label?: string;
  style?: StyleProp<ViewStyle>;
  /** [horizontal, vertical] padding from Figma, before the border. */
  padding?: [number, number];
}) {
  const bw = selected ? 2 : outlined ? 1 : 0;
  return (
    <Pressable
      accessibilityRole={role}
      accessibilityState={role === 'checkbox' ? { checked, disabled } : { selected, disabled }}
      accessibilityLabel={label}
      disabled={disabled}
      onPress={onPress}
      style={[
        {
          borderRadius: 16,
          borderWidth: bw,
          borderColor: selected ? color.primary[500] : color.gray[300],
          backgroundColor: selected ? color.primary[50] : outlined ? color.background.mainBackground : disabled ? color.gray[50] : color.gray[100],
          paddingHorizontal: padding[0] - bw,
          paddingVertical: padding[1] - bw,
        },
        selected && outlined ? { boxShadow: '0px 1px 3px 0px #141C2514' } : null,
        style,
      ]}>
      {children}
    </Pressable>
  );
}

/** Centred one-line option ("1.5 HP", "Earliest", "4:30 PM"). */
export function TextOption({ text, selected, onPress, style }: { text: string; selected: boolean; onPress: () => void; style?: StyleProp<ViewStyle> }) {
  return (
    <OptionTile selected={selected} onPress={onPress} label={text} padding={[space[16], space[12]]} style={style}>
      <Text variant="paragraphMMedium" color={color.gray[800]} style={{ textAlign: 'center' }}>
        {text}
      </Text>
    </OptionTile>
  );
}

/** Two-column grid of equal tiles (168pt each with a 7pt gap on a 375 frame). */
export function Grid2({ children, gap = 7, rowGap = 16 }: { children: ReactNode[]; gap?: number; rowGap?: number }) {
  const rows: ReactNode[][] = [];
  children.forEach((c, i) => (i % 2 ? rows[rows.length - 1].push(c) : rows.push([c])));
  return (
    <View style={{ gap: rowGap }}>
      {rows.map((row, r) => (
        <View key={r} style={{ flexDirection: 'row', gap }}>
          {row.map((c, i) => (
            <View key={i} style={{ flex: 1 }}>
              {c}
            </View>
          ))}
          {row.length === 1 ? <View style={{ flex: 1 }} /> : null}
        </View>
      ))}
    </View>
  );
}

/** Unit stepper: 40pt round minus / plus around a Gray/200 value box. */
export function Stepper({ value, onChange, min = 0, max = 50 }: { value: number; onChange: (n: number) => void; min?: number; max?: number }) {
  const round = (icon: 'minus' | 'add', enabled: boolean, primary: boolean, delta: number) => (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={icon === 'add' ? 'Add a unit' : 'Remove a unit'}
      disabled={!enabled}
      onPress={() => onChange(value + delta)}
      style={{
        width: 40,
        height: 40,
        borderRadius: 100,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: primary ? color.primary[500] : color.gray[100],
      }}>
      <Icon name={icon} size={24} color={primary ? color.gray[50] : enabled ? color.gray[800] : color.gray[300]} />
    </Pressable>
  );
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: space[16], alignSelf: 'center' }}>
      {round('minus', value > min, false, -1)}
      <View style={{ width: 184, padding: space[12], borderRadius: 16, backgroundColor: color.gray[200] }}>
        <Text variant="paragraphMMedium" color={color.gray[800]} style={{ textAlign: 'center' }} accessibilityLabel={`${value} units`}>
          {value}
        </Text>
      </View>
      {round('add', value < max, value < max, 1)}
    </View>
  );
}

/** "Optional" chip: 1px Gray/200 border, full radius. */
export function Chip({ text }: { text: string }) {
  return (
    <View style={{ borderWidth: 1, borderColor: color.gray[200], borderRadius: 999, paddingHorizontal: space[10] - 1, paddingVertical: space[4] - 1 }}>
      <Text variant="paragraphSMedium" color={color.gray[800]}>
        {text}
      </Text>
    </View>
  );
}

/** Gray/100 note box with Caption M text (technician / JMB notices). */
export function Note({ text }: { text: string }) {
  return (
    <View style={{ padding: space[12], borderRadius: 16, backgroundColor: color.gray[100] }}>
      <Text variant="captionMMedium" color={color.gray[500]}>
        {text}
      </Text>
    </View>
  );
}

/** 2pt Neutral/100 rule used inside cards. */
export function Rule() {
  return <View style={{ height: 2, borderRadius: 100, backgroundColor: color.neutral[100] }} />;
}

/** Label / value row for price and transaction details. */
export function DetailRow({ label, value, strong = false }: { label: string; value: string; strong?: boolean }) {
  const v = strong ? 'paragraphLSemiBold' : 'paragraphSRegular';
  return (
    <View style={{ flexDirection: 'row', justifyContent: 'space-between', gap: space[8] }}>
      <Text variant={v} color={strong ? color.gray[800] : color.gray[500]}>
        {label}
      </Text>
      <Text variant={v} color={color.gray[800]} style={{ textAlign: 'right', flexShrink: 1 }}>
        {value}
      </Text>
    </View>
  );
}

/**
 * Bottom sheet over a 35% black overlay (Voucher, Payment Option): Gray/50, 32pt top radius,
 * Paragraph L SemiBold centred title.
 */
export function BottomSheet({
  visible,
  title,
  onClose,
  footer,
  children,
  height,
}: {
  visible: boolean;
  title: string;
  onClose: () => void;
  footer: ReactNode;
  children: ReactNode;
  height?: number;
}) {
  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <View style={{ flex: 1, justifyContent: 'flex-end' }}>
        <Pressable
          accessibilityLabel="Close"
          onPress={onClose}
          style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0, 0, 0, 0.35)', backdropFilter: 'blur(4px)' } as never}
        />
        <View style={{ height, maxHeight: '90%', backgroundColor: color.gray[50], borderTopLeftRadius: 32, borderTopRightRadius: 32 }}>
          <Text variant="paragraphLSemiBold" color={color.gray[800]} accessibilityRole="header" style={{ textAlign: 'center', marginTop: 24, marginBottom: 24 }}>
            {title}
          </Text>
          <ScrollView style={{ flex: height ? 1 : undefined }} contentContainerStyle={{ paddingHorizontal: space[16], gap: space[16] }} keyboardShouldPersistTaps="handled">
            {children}
          </ScrollView>
          <FlowFooter style={{ paddingTop: 24 }}>{footer}</FlowFooter>
        </View>
      </View>
    </Modal>
  );
}

