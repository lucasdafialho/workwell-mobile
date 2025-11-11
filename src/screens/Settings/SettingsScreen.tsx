import { useEffect, useState } from 'react';
import { Alert, StyleSheet, Switch, Text, TouchableOpacity, View } from 'react-native';
import { useAuth } from '../../hooks/useAuth';
import { useNotifications } from '../../hooks/useNotifications';
import { useAuthStore } from '../../store/authStore';
import { ScreenContainer } from '../../components/layout/ScreenContainer';
import { SectionHeader } from '../../components/layout/SectionHeader';
import { palette, radii, spacing, typography } from '../../styles/theme';
import { Surface } from '../../components/layout/Surface';
import { PrimaryButton } from '../../components/buttons/PrimaryButton';

export const SettingsScreen = () => {
  const { logout } = useAuth();
  const { user } = useAuthStore();
  const { registerForPushNotifications, updatePreferences, preferences } = useNotifications();
  const [wellnessReminders, setWellnessReminders] = useState(true);
  const [burnoutAlerts, setBurnoutAlerts] = useState(true);
  const [digestEmail, setDigestEmail] = useState(false);

  useEffect(() => {
    if (preferences) {
      setWellnessReminders(preferences.wellnessReminders);
      setBurnoutAlerts(preferences.burnoutAlerts);
      setDigestEmail(preferences.digestEmail);
    }
  }, [preferences]);

  const handlePushToggle = async () => {
    try {
      await registerForPushNotifications();
    } catch (error) {
      Alert.alert('Permissão necessária', 'Ative as notificações nas configurações do dispositivo.');
    }
  };

  const persistPreferences = async (nextState: {
    wellnessReminders?: boolean;
    burnoutAlerts?: boolean;
    digestEmail?: boolean;
  }) => {
    await updatePreferences({
      wellnessReminders: nextState.wellnessReminders ?? wellnessReminders,
      burnoutAlerts: nextState.burnoutAlerts ?? burnoutAlerts,
      digestEmail: nextState.digestEmail ?? digestEmail,
    });
  };

  return (
    <ScreenContainer>
      <SectionHeader title="Configurações" subtitle="Gerencie sua conta e preferências" />

      <Surface style={styles.card}>
        <Text style={styles.cardTitle}>{user?.name}</Text>
        <Text style={styles.cardSubtitle}>{user?.email}</Text>
        <Text style={styles.cardSubtitle}>{user?.company}</Text>
      </Surface>

      <Surface style={styles.card}>
        <Text style={styles.sectionTitle}>Notificações</Text>
        <View style={styles.row}>
          <Text style={styles.rowLabel}>Lembretes de bem-estar</Text>
          <Switch
            value={wellnessReminders}
            onValueChange={async (value) => {
              setWellnessReminders(value);
              await persistPreferences({ wellnessReminders: value });
            }}
            trackColor={{ true: palette.primary, false: '#CBD5F5' }}
          />
        </View>
        <View style={styles.row}>
          <Text style={styles.rowLabel}>Alertas de burnout</Text>
          <Switch
            value={burnoutAlerts}
            onValueChange={async (value) => {
              setBurnoutAlerts(value);
              await persistPreferences({ burnoutAlerts: value });
            }}
            trackColor={{ true: palette.primary, false: '#CBD5F5' }}
          />
        </View>
        <View style={styles.row}>
          <Text style={styles.rowLabel}>Resumo semanal por e-mail</Text>
          <Switch
            value={digestEmail}
            onValueChange={async (value) => {
              setDigestEmail(value);
              await persistPreferences({ digestEmail: value });
            }}
            trackColor={{ true: palette.primary, false: '#CBD5F5' }}
          />
        </View>
        <TouchableOpacity style={styles.secondaryButton} onPress={handlePushToggle}>
          <Text style={styles.secondaryButtonText}>Sincronizar dispositivo</Text>
        </TouchableOpacity>
      </Surface>

      <PrimaryButton title="Encerrar sessão" onPress={logout} style={styles.logoutButton} />
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  card: {
    gap: spacing.sm,
  },
  cardTitle: {
    fontSize: 18,
    fontFamily: typography.semibold,
    color: palette.text,
  },
  cardSubtitle: {
    color: palette.textSecondary,
    fontFamily: typography.regular,
  },
  sectionTitle: {
    fontFamily: typography.semibold,
    fontSize: 16,
    marginBottom: spacing.sm,
    color: palette.text,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: spacing.xs,
  },
  rowLabel: {
    flex: 1,
    color: palette.text,
    fontFamily: typography.regular,
  },
  secondaryButton: {
    marginTop: spacing.sm,
    backgroundColor: palette.accent,
    paddingVertical: spacing.sm,
    borderRadius: radii.md,
    alignItems: 'center',
  },
  secondaryButtonText: {
    color: '#fff',
    fontFamily: typography.semibold,
  },
  logoutButton: {
    marginTop: spacing.lg,
  },
});
