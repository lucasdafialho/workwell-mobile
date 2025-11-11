import { ReactNode } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { palette, radii, spacing, typography } from '../../styles/theme';

type BannerType = 'info' | 'success' | 'warning' | 'danger';

const typeMap: Record<BannerType, { background: string; color: string; borderColor: string }> = {
  info: { background: '#EEF2FF', color: palette.primary, borderColor: palette.primaryLight },
  success: { background: '#D1FAE5', color: palette.success, borderColor: palette.accentLight },
  warning: { background: '#FEF3C7', color: palette.warning, borderColor: '#FCD34D' },
  danger: { background: '#FEE2E2', color: palette.danger, borderColor: '#FCA5A5' },
};

interface StatusBannerProps {
  type?: BannerType;
  title: string;
  description?: string;
  icon?: ReactNode;
}

export const StatusBanner = ({ type = 'info', title, description, icon }: StatusBannerProps) => {
  const { background, color, borderColor } = typeMap[type];

  return (
    <View style={[styles.container, { backgroundColor: background, borderColor }]}>
      <View style={[styles.iconContainer, { backgroundColor: color + '15', borderColor: color }]}>{icon}</View>
      <View style={styles.textContainer}>
        <Text style={[styles.title, { color }]}>{title}</Text>
        {description ? <Text style={styles.description}>{description}</Text> : null}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    borderRadius: radii.xl,
    padding: spacing.base,
    alignItems: 'center',
    gap: spacing.md,
    borderWidth: 1,
  },
  iconContainer: {
    width: 44,
    height: 44,
    borderRadius: radii.md,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  textContainer: {
    flex: 1,
    gap: spacing.xxs,
  },
  title: {
    fontSize: typography.sizes.base,
    fontFamily: typography.semibold,
    lineHeight: typography.sizes.base * typography.lineHeights.tight,
  },
  description: {
    fontSize: typography.sizes.sm,
    fontFamily: typography.regular,
    color: palette.textSecondary,
    lineHeight: typography.sizes.sm * typography.lineHeights.normal,
  },
});
