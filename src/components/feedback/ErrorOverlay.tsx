import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useUIStore } from '../../store/uiStore';
import { palette, radii, spacing, typography } from '../../styles/theme';

export const ErrorOverlay = () => {
  const { errorMessage, setError } = useUIStore();

  if (!errorMessage) {
    return null;
  }

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Ops, algo deu errado</Text>
        <Text style={styles.message}>{errorMessage}</Text>
        <TouchableOpacity style={styles.button} onPress={() => setError(null)}>
          <Text style={styles.buttonText}>Entendi</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: spacing.xl,
    left: spacing.xl,
    right: spacing.xl,
  },
  content: {
    backgroundColor: palette.danger,
    padding: spacing.lg,
    borderRadius: radii.lg,
    gap: spacing.sm,
  },
  title: {
    color: '#fff',
    fontFamily: typography.semibold,
    fontSize: 16,
  },
  message: {
    color: '#fff',
    fontFamily: typography.regular,
    fontSize: 14,
    opacity: 0.9,
  },
  button: {
    marginTop: spacing.sm,
    alignSelf: 'flex-start',
    backgroundColor: '#fff',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: radii.md,
  },
  buttonText: {
    color: palette.danger,
    fontFamily: typography.semibold,
  },
});
