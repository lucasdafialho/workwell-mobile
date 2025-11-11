import { ReactNode } from 'react';
import { SafeAreaView, ScrollView, StyleSheet, View } from 'react-native';
import { palette, spacing } from '../../styles/theme';

interface ScreenContainerProps {
  children: ReactNode;
  scrollable?: boolean;
  backgroundColor?: string;
}

export const ScreenContainer = ({
  children,
  scrollable = false,
  backgroundColor = palette.background,
}: ScreenContainerProps) => {
  const content = scrollable ? (
    <ScrollView contentContainerStyle={styles.scrollContent}>{children}</ScrollView>
  ) : (
    <View style={styles.flex}>{children}</View>
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor }]}>{content}</SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  flex: {
    flex: 1,
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.base,
    paddingBottom: spacing['3xl'],
    gap: spacing.base,
  },
  scrollContent: {
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.base,
    paddingBottom: spacing['5xl'],
    gap: spacing.base,
  },
});
