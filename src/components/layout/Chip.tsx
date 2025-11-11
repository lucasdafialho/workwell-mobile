import { ReactNode } from 'react';
import { StyleProp, Text, TouchableOpacity, ViewStyle } from 'react-native';
import { palette, radii, spacing, typography } from '../../styles/theme';

interface ChipProps {
  label: string;
  active?: boolean;
  onPress?: () => void;
  icon?: ReactNode;
  style?: StyleProp<ViewStyle>;
}

export const Chip = ({ label, active = false, onPress, icon, style }: ChipProps) => {
  return (
    <TouchableOpacity
      activeOpacity={0.85}
      onPress={onPress}
      style={[
        {
          flexDirection: 'row',
          alignItems: 'center',
          gap: spacing.sm,
          paddingHorizontal: spacing.base,
          paddingVertical: spacing.sm,
          borderRadius: radii.full,
          backgroundColor: active ? palette.primary : palette.surface,
          borderWidth: 1.5,
          borderColor: active ? palette.primary : palette.border,
        },
        style,
      ]}
    >
      {icon}
      <Text
        style={{
          color: active ? '#FFFFFF' : palette.text,
          fontFamily: active ? typography.semibold : typography.medium,
          fontSize: typography.sizes.sm,
          letterSpacing: typography.letterSpacing.tight,
        }}
      >
        {label}
      </Text>
    </TouchableOpacity>
  );
};
