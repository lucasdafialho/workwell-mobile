import { ReactNode } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { palette, spacing, typography } from '../../styles/theme';

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  action?: ReactNode;
}

export const SectionHeader = ({ title, subtitle, action }: SectionHeaderProps) => {
  return (
    <View style={styles.container}>
      <View style={styles.textContainer}>
        <Text style={styles.title}>{title}</Text>
        {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
      </View>
      {action ? <View>{action}</View> : null}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    marginBottom: spacing.base,
  },
  textContainer: {
    gap: spacing.xxs,
  },
  title: {
    fontSize: typography.sizes.xl,
    fontFamily: typography.bold,
    color: palette.text,
    letterSpacing: typography.letterSpacing.tight,
  },
  subtitle: {
    fontSize: typography.sizes.sm,
    fontFamily: typography.regular,
    color: palette.textSecondary,
    lineHeight: typography.sizes.sm * typography.lineHeights.normal,
  },
});
