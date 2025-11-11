import { ReactNode } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { palette, radii, spacing, typography, shadows } from '../../styles/theme';

interface MetricCardProps {
  title: string;
  value: string | number;
  variationLabel?: string;
  variationValue?: string;
  icon?: ReactNode;
}

export const MetricCard = ({ title, value, variationLabel, variationValue, icon }: MetricCardProps) => {
  return (
    <LinearGradient colors={palette.gradientSurface} style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>{title}</Text>
        {icon ? <View style={styles.icon}>{icon}</View> : null}
      </View>
      <Text style={styles.value}>{value}</Text>
      {variationLabel && variationValue ? (
        <View style={styles.variationPill}>
          <Text style={styles.variationLabel}>{variationLabel}</Text>
          <Text style={styles.variationValue}>{variationValue}</Text>
        </View>
      ) : null}
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    borderRadius: radii.xl,
    padding: spacing.lg,
    gap: spacing.md,
    borderWidth: 1,
    borderColor: palette.borderLight,
    ...shadows.md,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: {
    fontSize: typography.sizes.sm,
    fontFamily: typography.semibold,
    color: palette.textSecondary,
    textTransform: 'uppercase',
    letterSpacing: typography.letterSpacing.wide,
  },
  value: {
    fontSize: typography.sizes['4xl'],
    fontFamily: typography.bold,
    color: palette.primary,
    letterSpacing: typography.letterSpacing.tighter,
    lineHeight: typography.sizes['4xl'] * typography.lineHeights.tight,
  },
  variationPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xxs,
    alignSelf: 'flex-start',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    backgroundColor: palette.backgroundAlt,
    borderRadius: radii.full,
  },
  variationLabel: {
    fontSize: typography.sizes.xs,
    fontFamily: typography.medium,
    color: palette.textTertiary,
  },
  variationValue: {
    fontSize: typography.sizes.xs,
    fontFamily: typography.bold,
    color: palette.primary,
  },
  icon: {
    backgroundColor: palette.primaryLight + '20',
    borderRadius: radii.md,
    padding: spacing.sm,
  },
});
