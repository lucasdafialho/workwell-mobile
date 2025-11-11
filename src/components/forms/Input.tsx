import { useState } from 'react';
import { StyleSheet, Text, TextInput, TextInputProps, View, Animated } from 'react-native';
import { palette, radii, spacing, typography } from '../../styles/theme';

interface InputProps extends TextInputProps {
  label?: string;
  error?: string;
  helper?: string;
}

export const Input = ({ label, error, helper, style, ...props }: InputProps) => {
  const [isFocused, setIsFocused] = useState(false);
  const focusAnim = new Animated.Value(0);

  const handleFocus = () => {
    setIsFocused(true);
    Animated.timing(focusAnim, {
      toValue: 1,
      duration: 200,
      useNativeDriver: false,
    }).start();
  };

  const handleBlur = () => {
    setIsFocused(false);
    Animated.timing(focusAnim, {
      toValue: 0,
      duration: 200,
      useNativeDriver: false,
    }).start();
  };

  const borderColor = focusAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [palette.border, palette.primary],
  });

  return (
    <View style={styles.container}>
      {label && <Text style={styles.label}>{label}</Text>}
      <Animated.View style={[styles.inputWrapper, { borderColor }, error && styles.errorBorder]}>
        <TextInput
          style={[styles.input, style]}
          placeholderTextColor={palette.muted}
          onFocus={handleFocus}
          onBlur={handleBlur}
          {...props}
        />
      </Animated.View>
      {error && <Text style={styles.errorText}>{error}</Text>}
      {helper && !error && <Text style={styles.helperText}>{helper}</Text>}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    gap: spacing.sm,
  },
  label: {
    fontSize: typography.sizes.sm,
    fontFamily: typography.semibold,
    color: palette.text,
    letterSpacing: typography.letterSpacing.tight,
  },
  inputWrapper: {
    borderWidth: 2,
    borderRadius: radii.lg,
    backgroundColor: palette.surface,
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.03,
    shadowRadius: 2,
    elevation: 1,
  },
  input: {
    paddingHorizontal: spacing.base,
    paddingVertical: spacing.md,
    fontFamily: typography.regular,
    fontSize: typography.sizes.base,
    color: palette.text,
    minHeight: 52,
  },
  errorBorder: {
    borderColor: palette.danger,
  },
  errorText: {
    fontSize: typography.sizes.xs,
    fontFamily: typography.medium,
    color: palette.danger,
    marginTop: -spacing.xxs,
  },
  helperText: {
    fontSize: typography.sizes.xs,
    fontFamily: typography.regular,
    color: palette.textSecondary,
    marginTop: -spacing.xxs,
  },
});
