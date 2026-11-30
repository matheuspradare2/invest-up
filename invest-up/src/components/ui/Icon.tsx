import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import type { ComponentProps } from 'react';

import { colors, type ColorToken } from '@/theme';

/** Nomes do Material Icons (equivalentes aos Material Symbols do Stitch, com hífen). */
export type IconName = ComponentProps<typeof MaterialIcons>['name'];

type IconProps = {
  name: IconName;
  size?: number;
  color?: ColorToken;
};

export function Icon({ name, size = 24, color = 'text' }: IconProps) {
  return <MaterialIcons name={name} size={size} color={colors[color]} />;
}
