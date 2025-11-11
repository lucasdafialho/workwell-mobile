import { StyleSheet, Text, View } from 'react-native';
import { palette, spacing, typography, radii } from '../../styles/theme';

interface AppHeaderProps {
  title: string;
  subtitle?: string;
}

export const AppHeader = ({ title, subtitle }: AppHeaderProps) => {
  return (
    <View style={styles.container}>
      <View style={styles.accent} />
      <Text style={styles.title}>{title}</Text>
      {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingVertical: spacing.xl,
    gap: spacing.md,
  },
  accent: {
    width: 56,
    height: 5,
    borderRadius: radii.full,
    backgroundColor: palette.accent,
  },
  title: {
    fontSize: typography.sizes['4xl'],
    fontFamily: typography.bold,
    color: palette.text,
    letterSpacing: typography.letterSpacing.tighter,
    lineHeight: typography.sizes['4xl'] * typography.lineHeights.tight,
  },
  subtitle: {
    fontSize: typography.sizes.lg,
    fontFamily: typography.medium,
    color: palette.textSecondary,
    lineHeight: typography.sizes.lg * typography.lineHeights.normal,
  },
});
