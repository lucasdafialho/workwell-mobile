import { useEffect, useRef, useState } from 'react';
import {
  Animated,
  Easing,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { AuthStackParamList } from '../../core/navigation/AuthNavigator';
import { AuthRoutes } from '../../core/navigation/routes';
import { useAuth } from '../../hooks/useAuth';
import { palette, radii, spacing, typography } from '../../styles/theme';
import { PrimaryButton } from '../../components/buttons/PrimaryButton';
import { SecondaryButton } from '../../components/buttons/SecondaryButton';
import { Surface } from '../../components/layout/Surface';
import { Input } from '../../components/forms/Input';

const initialState = {
  email: 'demo@workwell.com',
  password: 'workwell123',
};

type Props = NativeStackScreenProps<AuthStackParamList, AuthRoutes.Login>;

export const LoginScreen = ({ navigation }: Props) => {
  const [form, setForm] = useState(initialState);
  const { login, isAuthenticating } = useAuth();

  const brandingOpacity = useRef(new Animated.Value(0)).current;
  const brandingTranslateY = useRef(new Animated.Value(20)).current;
  const formOpacity = useRef(new Animated.Value(0)).current;
  const formTranslateY = useRef(new Animated.Value(30)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(brandingOpacity, {
        toValue: 1,
        duration: 600,
        delay: 50,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
      Animated.timing(brandingTranslateY, {
        toValue: 0,
        duration: 600,
        delay: 50,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
      Animated.timing(formOpacity, {
        toValue: 1,
        duration: 650,
        delay: 120,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
      Animated.timing(formTranslateY, {
        toValue: 0,
        duration: 650,
        delay: 120,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
    ]).start();
  }, [brandingOpacity, brandingTranslateY, formOpacity, formTranslateY]);

  const handleChange = (field: keyof typeof form, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async () => {
    if (!form.email || !form.password) {
      return;
    }
    await login(form.email, form.password);
  };

  return (
    <LinearGradient colors={[palette.backgroundAlt, palette.background]} style={styles.gradient}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={styles.flex}>
        <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
          <Animated.View
            style={[
              styles.branding,
              { opacity: brandingOpacity, transform: [{ translateY: brandingTranslateY }] },
            ]}
          >
            <Text style={styles.kicker}>ECOSSISTEMA WORKWELL</Text>
            <Text style={styles.title}>Bem-vindo de volta</Text>
            <Text style={styles.subtitle}>
              Acompanhe seu bem-estar, planeje pausas inteligentes e receba insights da nossa IA.
            </Text>
            <View style={styles.features}>
              <Text style={styles.feature}>• Dashboard preditivo de burnout</Text>
              <Text style={styles.feature}>• Check-ins rápidos com feedback instantâneo</Text>
              <Text style={styles.feature}>• Assistente emocional 24/7</Text>
            </View>
          </Animated.View>

          <Animated.View style={{ opacity: formOpacity, transform: [{ translateY: formTranslateY }] }}>
            <Surface glass style={styles.formCard}>
              <Text style={styles.formTitle}>Acesse sua conta</Text>
              <Text style={styles.helperText}>
                Use <Text style={styles.helperHighlight}>demo@workwell.com</Text> e a senha{' '}
                <Text style={styles.helperHighlight}>workwell123</Text> para explorar a experiência completa.
              </Text>

              <Input
                label="E-mail corporativo"
                placeholder="seunome@empresa.com"
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
                value={form.email}
                onChangeText={(text) => handleChange('email', text)}
              />

              <Input
                label="Senha"
                secureTextEntry
                placeholder="Informe sua senha"
                value={form.password}
                onChangeText={(text) => handleChange('password', text)}
              />

              <TouchableOpacity style={styles.forgotButton}>
                <Text style={styles.forgotText}>Esqueci minha senha</Text>
              </TouchableOpacity>

              <PrimaryButton
                title={isAuthenticating ? 'Entrando...' : 'Entrar'}
                onPress={handleSubmit}
                loading={isAuthenticating}
              />

              <SecondaryButton
                title="Criar conta"
                onPress={() => navigation.navigate(AuthRoutes.Signup)}
                style={styles.secondaryButton}
              />
            </Surface>
          </Animated.View>
        </ScrollView>
      </KeyboardAvoidingView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  gradient: {
    flex: 1,
  },
  flex: {
    flex: 1,
  },
  content: {
    flexGrow: 1,
    paddingHorizontal: spacing.xl,
    paddingTop: spacing['4xl'],
    paddingBottom: spacing['3xl'],
    gap: spacing['3xl'],
  },
  branding: {
    gap: spacing.md,
  },
  kicker: {
    fontSize: typography.sizes.xs,
    fontFamily: typography.bold,
    textTransform: 'uppercase',
    letterSpacing: typography.letterSpacing.wide,
    color: palette.primary,
  },
  title: {
    fontSize: typography.sizes['5xl'],
    fontFamily: typography.bold,
    color: palette.text,
    letterSpacing: typography.letterSpacing.tighter,
    lineHeight: typography.sizes['5xl'] * typography.lineHeights.tight,
  },
  subtitle: {
    fontSize: typography.sizes.lg,
    fontFamily: typography.regular,
    color: palette.textSecondary,
    lineHeight: typography.sizes.lg * typography.lineHeights.relaxed,
  },
  features: {
    gap: spacing.sm,
    marginTop: spacing.md,
  },
  feature: {
    fontSize: typography.sizes.sm,
    fontFamily: typography.medium,
    color: palette.textTertiary,
    lineHeight: typography.sizes.sm * typography.lineHeights.relaxed,
  },
  formCard: {
    gap: spacing.xl,
  },
  formTitle: {
    fontSize: typography.sizes['2xl'],
    fontFamily: typography.bold,
    color: palette.text,
    letterSpacing: typography.letterSpacing.tight,
  },
  helperText: {
    fontSize: typography.sizes.sm,
    fontFamily: typography.regular,
    color: palette.textSecondary,
    lineHeight: typography.sizes.sm * typography.lineHeights.relaxed,
  },
  helperHighlight: {
    fontFamily: typography.bold,
    color: palette.primary,
  },
  forgotButton: {
    alignSelf: 'flex-end',
    marginTop: -spacing.sm,
  },
  forgotText: {
    fontSize: typography.sizes.sm,
    fontFamily: typography.semibold,
    color: palette.primary,
  },
  secondaryButton: {
    backgroundColor: 'transparent',
  },
});
