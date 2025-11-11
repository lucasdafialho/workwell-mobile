import { ActivityIndicator, Modal, StyleSheet, View } from 'react-native';
import { palette, radii, spacing } from '../../styles/theme';
import { useUIStore } from '../../store/uiStore';

export const Loader = () => {
  const isLoading = useUIStore((state) => state.isLoading);

  return (
    <Modal transparent visible={isLoading} animationType="fade">
      <View style={styles.backdrop}>
        <View style={styles.container}>
          <ActivityIndicator size="large" color={palette.primary} />
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(15, 23, 42, 0.35)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  container: {
    backgroundColor: palette.surface,
    padding: spacing.lg,
    borderRadius: radii.lg,
    borderWidth: 1,
    borderColor: palette.border,
  },
});
