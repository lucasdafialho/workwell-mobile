import { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { AuthStackParamList } from '../../core/navigation/AuthNavigator';
import { AuthRoutes } from '../../core/navigation/routes';
import { ScreenContainer } from '../../components/layout/ScreenContainer';
import { AppHeader } from '../../components/layout/AppHeader';
import { useAuth } from '../../hooks/useAuth';
import { palette, radii, spacing, typography } from '../../styles/theme';
import { PrimaryButton } from '../../components/buttons/PrimaryButton';
import { SecondaryButton } from '../../components/buttons/SecondaryButton';
import { Surface } from '../../components/layout/Surface';

const initialState = {
  name: '',
  email: '',
  company: '',
  password: '',
};

type Props = NativeStackScreenProps<AuthStackParamList, AuthRoutes.Signup>;

export const SignupScreen = ({ navigation }: Props) => {
  const [form, setForm] = useState(initialState);
  const [acceptTerms, setAcceptTerms] = useState(false);
  const { signup, isAuthenticating } = useAuth();

  const handleChange = (field: keyof typeof form, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const isDisabled = !acceptTerms || Object.values(form).some((value) => !value);

  const handleSubmit = async () => {
    if (isDisabled) {
      return;
    }
    await signup(form.name, form.email, form.company, form.password);
  };

  return (
    <ScreenContainer scrollable>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={styles.flex}>
        <AppHeader
          title="Crie sua conta WorkWell"
          subtitle="Personalize a jornada de bem-estar da sua equipe com insights em tempo real"
        />

        <Surface style={styles.card}>
          <View style={styles.fieldGroup}>
            <Text style={styles.label}>Nome completo</Text>
            <TextInput
              style={styles.input}
              placeholder="Nome"
              placeholderTextColor={palette.muted}
              value={form.name}
              onChangeText={(text) => handleChange('name', text)}
            />
          </View>

          <View style={styles.fieldGroup}>
            <Text style={styles.label}>E-mail corporativo</Text>
            <TextInput
              style={styles.input}
              placeholder="seunome@empresa.com"
              placeholderTextColor={palette.muted}
              keyboardType="email-address"
              autoCapitalize="none"
              value={form.email}
              onChangeText={(text) => handleChange('email', text)}
            />
          </View>

          <View style={styles.row}>
            <View style={[styles.fieldGroup, styles.rowItem]}>
              <Text style={styles.label}>ID da Empresa</Text>
              <TextInput
                style={styles.input}
                placeholder="Ex: 1, 2, 3..."
                placeholderTextColor={palette.muted}
                keyboardType="numeric"
                value={form.company}
                onChangeText={(text) => handleChange('company', text)}
              />
            </View>
            <View style={[styles.fieldGroup, styles.rowItem]}>
              <Text style={styles.label}>Perfil</Text>
              <TextInput
                style={styles.input}
                placeholder="Colaborador, líder, RH..."
                placeholderTextColor={palette.muted}
                onChangeText={() => {}}
                editable={false}
              />
            </View>
          </View>

          <View style={styles.fieldGroup}>
            <Text style={styles.label}>Senha</Text>
            <TextInput
              style={styles.input}
              secureTextEntry
              placeholder="Crie uma senha segura"
              placeholderTextColor={palette.muted}
              value={form.password}
              onChangeText={(text) => handleChange('password', text)}
            />
          </View>

          <TouchableOpacity style={styles.checkboxContainer} onPress={() => setAcceptTerms((prev) => !prev)}>
            <View style={[styles.checkbox, acceptTerms && styles.checkboxSelected]} />
            <Text style={styles.checkboxLabel}>
              Aceito os termos de uso e política de privacidade da WorkWell
            </Text>
          </TouchableOpacity>

          <PrimaryButton
            title={isAuthenticating ? 'Registrando...' : 'Criar conta'}
            onPress={handleSubmit}
            disabled={isDisabled}
            loading={isAuthenticating}
          />

          <SecondaryButton
            title="Já possuo conta"
            onPress={() => navigation.replace(AuthRoutes.Login)}
          />
        </Surface>
      </KeyboardAvoidingView>
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  flex: {
    flex: 1,
    gap: spacing.xl,
  },
  card: {
    gap: spacing.lg,
  },
  fieldGroup: {
    gap: spacing.xs,
  },
  label: {
    fontSize: 13,
    fontFamily: typography.medium,
    color: palette.textSecondary,
  },
  input: {
    borderWidth: 1,
    borderColor: palette.border,
    borderRadius: radii.lg,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    backgroundColor: palette.surface,
    fontFamily: typography.regular,
    fontSize: 16,
    color: palette.text,
  },
  row: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  rowItem: {
    flex: 1,
  },
  checkboxContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  checkbox: {
    width: 22,
    height: 22,
    borderRadius: radii.sm,
    borderWidth: 2,
    borderColor: palette.primary,
  },
  checkboxSelected: {
    backgroundColor: palette.primary,
  },
  checkboxLabel: {
    flex: 1,
    fontFamily: typography.regular,
    fontSize: 14,
    color: palette.textSecondary,
  },
});
