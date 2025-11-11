import { ReactNode } from 'react';
import { StyleProp, Text, TouchableOpacity, ViewStyle } from 'react-native';
import { palette, radii, spacing, typography } from '../../styles/theme';

interface SecondaryButtonProps {
  title: string;
  onPress: () => void;
  icon?: ReactNode;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
}

export const SecondaryButton = ({ title, onPress, icon, disabled = false, style }: SecondaryButtonProps) => {
  return (
    <TouchableOpacity
      activeOpacity={0.85}
      onPress={onPress}
      disabled={disabled}
      style={[
        {
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'center',
          gap: spacing.sm,
          paddingVertical: spacing.base,
          paddingHorizontal: spacing.xl,
          borderRadius: radii.lg,
          borderWidth: 2,
          borderColor: palette.primary,
          backgroundColor: palette.surface,
          opacity: disabled ? 0.5 : 1,
        },
        style,
      ]}
    >
      {icon}
      <Text
        style={{
          color: palette.primary,
          fontFamily: typography.semibold,
          fontSize: typography.sizes.base,
          letterSpacing: typography.letterSpacing.tight,
          lineHeight: typography.sizes.base * typography.lineHeights.tight,
        }}
      >
        {title}
      </Text>
    </TouchableOpacity>
  );
};
