import Constants from 'expo-constants';
import { StyleSheet, Text } from 'react-native';
import { ScreenContainer } from '../../components/layout/ScreenContainer';
import { palette, radii, spacing, typography } from '../../styles/theme';
import { Surface } from '../../components/layout/Surface';

const appVersion = Constants.expoConfig?.version ?? '0.0.1';
const runtimeConfig = Constants.expoConfig?.runtimeVersion;
const runtimeVersion = typeof runtimeConfig === 'string' ? runtimeConfig : runtimeConfig?.policy ?? 'dev';
const commitHash = process.env.EXPO_PUBLIC_COMMIT_HASH ?? 'N/A';
const buildDateEnv = process.env.EXPO_PUBLIC_BUILD_DATE;
const buildDate = buildDateEnv ? new Date(buildDateEnv) : new Date();

export const AboutScreen = () => {
  return (
    <ScreenContainer>
      <Surface style={styles.card}>
        <Text style={styles.title}>WorkWell Mobile</Text>
        <Text style={styles.subtitle}>Ecossistema de bem-estar no trabalho híbrido</Text>
      </Surface>

      <Surface style={styles.card}>
        <Text style={styles.sectionTitle}>Versão</Text>
        <Text style={styles.value}>Versão do app: {appVersion}</Text>
        <Text style={styles.value}>Runtime: {runtimeVersion}</Text>
        <Text style={styles.value}>Build gerado em: {buildDate.toLocaleString()}</Text>
        <Text style={styles.value}>Commit de referência: {commitHash}</Text>
      </Surface>

      <Surface style={styles.card}>
        <Text style={styles.sectionTitle}>Equipe do projeto</Text>
        <Text style={styles.value}>Adicionar aqui os nomes dos integrantes do grupo.</Text>
        <Text style={styles.value}>Link do vídeo de demonstração: https://youtube.com/placeholder</Text>
        <Text style={styles.value}>API integrada: WorkWell API (Java/.NET)</Text>
      </Surface>
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  card: {
    gap: spacing.xs,
  },
  title: {
    fontSize: 24,
    fontFamily: typography.bold,
    color: palette.text,
  },
  subtitle: {
    color: palette.textSecondary,
    fontFamily: typography.regular,
  },
  sectionTitle: {
    fontSize: 18,
    fontFamily: typography.semibold,
    marginBottom: spacing.sm,
  },
  value: {
    color: palette.text,
    fontFamily: typography.regular,
  },
});
