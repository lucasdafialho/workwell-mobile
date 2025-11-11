import { ReactNode } from 'react';
import { StyleProp, StyleSheet, View, ViewStyle } from 'react-native';
import { BlurView } from 'expo-blur';
import { palette, radii, shadows, spacing } from '../../styles/theme';

interface SurfaceProps {
  children: ReactNode;
  style?: StyleProp<ViewStyle>;
  padded?: boolean;
  elevation?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  glass?: boolean;
}

export const Surface = ({ children, style, padded = true, elevation = 'sm', glass = false }: SurfaceProps) => {
  if (glass) {
    return (
      <BlurView intensity={40} tint="light" style={[styles.base, styles.glass, padded && styles.padded, style]}>
        {children}
      </BlurView>
    );
  }

  const shadowStyle = shadows[elevation] || shadows.sm;

  return (
    <View style={[styles.base, padded && styles.padded, shadowStyle, style]}>
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  base: {
    backgroundColor: palette.surface,
    borderRadius: radii.xl,
    borderWidth: 1,
    borderColor: palette.borderLight,
  },
  glass: {
    backgroundColor: 'rgba(255,255,255,0.7)',
    borderColor: 'rgba(255,255,255,0.3)',
    overflow: 'hidden',
  },
  padded: {
    padding: spacing.xl,
  },
});
