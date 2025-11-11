import { ReactNode, useRef } from 'react';
import { ActivityIndicator, StyleProp, Text, TouchableOpacity, ViewStyle, Animated } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { palette, radii, shadows, spacing, typography } from '../../styles/theme';

interface PrimaryButtonProps {
  title: string;
  onPress: () => void;
  icon?: ReactNode;
  disabled?: boolean;
  loading?: boolean;
  style?: StyleProp<ViewStyle>;
}

export const PrimaryButton = ({ title, onPress, icon, disabled = false, loading = false, style }: PrimaryButtonProps) => {
  const isDisabled = disabled || loading;
  const scaleAnim = useRef(new Animated.Value(1)).current;

  const handlePressIn = () => {
    Animated.spring(scaleAnim, {
      toValue: 0.96,
      useNativeDriver: true,
    }).start();
  };

  const handlePressOut = () => {
    Animated.spring(scaleAnim, {
      toValue: 1,
      friction: 3,
      tension: 40,
      useNativeDriver: true,
    }).start();
  };

  return (
    <TouchableOpacity
      activeOpacity={1}
      onPress={onPress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      disabled={isDisabled}
      style={style}
    >
      <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
        <LinearGradient
          colors={palette.gradientPrimary}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'center',
            gap: spacing.sm,
            paddingVertical: spacing.base,
            paddingHorizontal: spacing.xl,
            borderRadius: radii.lg,
            opacity: isDisabled ? 0.6 : 1,
            minHeight: 56,
            ...shadows.primary,
          }}
        >
          {loading ? (
            <ActivityIndicator color="#fff" size="small" />
          ) : (
            <>
              {icon}
              <Text
                style={{
                  color: '#FFFFFF',
                  fontFamily: typography.bold,
                  fontSize: typography.sizes.base,
                  letterSpacing: typography.letterSpacing.tight,
                  lineHeight: typography.sizes.base * typography.lineHeights.tight,
                }}
              >
                {title}
              </Text>
            </>
          )}
        </LinearGradient>
      </Animated.View>
    </TouchableOpacity>
  );
};
