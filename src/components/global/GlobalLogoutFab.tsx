import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import * as Haptics from 'expo-haptics';
import { palette, radii, shadows, spacing, typography } from '../../styles/theme';
import { useAuth } from '../../hooks/useAuth';
import { useAuthStore } from '../../store/authStore';

export const GlobalLogoutFab = () => {
  const { logout } = useAuth();
  const user = useAuthStore((s) => s.user);

  if (!user) return null;

  const onPress = async () => {
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    await logout();
  };

  return (
    <View pointerEvents="box-none" style={styles.wrapper}>
      <TouchableOpacity activeOpacity={0.9} onPress={onPress} style={styles.fab}>
        <Text style={styles.fabText}>Sair</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    position: 'absolute',
    top: spacing.xl,
    right: spacing.xl,
  },
  fab: {
    backgroundColor: palette.primary,
    borderRadius: radii.lg,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    ...shadows.sm,
  },
  fabText: {
    color: '#fff',
    fontFamily: typography.semibold,
  },
});
