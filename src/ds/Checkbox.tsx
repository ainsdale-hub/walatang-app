import { View } from 'react-native';

import { Icon } from './Icon';
import { color } from './tokens/tokens';

/**
 * "Checkbox Base" (app file component 212:6514 / 212:6511).
 * Medium 20pt radius S, Small 16pt radius 6. Unchecked: Gray/50 fill, 1.5px Gray/300 border
 * (Gray/200 on white cards). Checked: Primary/500 fill with a white check.
 */
export function Checkbox({ checked, size = 'medium', subtle = false }: { checked: boolean; size?: 'medium' | 'small'; subtle?: boolean }) {
  const s = size === 'medium' ? 20 : 16;
  return (
    <View
      accessibilityRole="checkbox"
      accessibilityState={{ checked }}
      style={{
        width: s,
        height: s,
        borderRadius: size === 'medium' ? 8 : 6,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: checked ? color.primary[500] : subtle ? 'transparent' : color.gray[50],
        borderWidth: checked ? 0 : 1.5,
        borderColor: subtle ? color.gray[200] : color.gray[300],
      }}>
      {checked ? <Icon name="check" variant={{ variant: 'line' }} size={s * 0.8} color={color.icons.icon0} /> : null}
    </View>
  );
}
