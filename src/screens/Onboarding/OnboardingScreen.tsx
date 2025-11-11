import { useRef, useState, useEffect } from 'react';
import {
  Animated,
  Dimensions,
  Easing,
  FlatList,
  NativeScrollEvent,
  NativeSyntheticEvent,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { TouchableOpacity } from 'react-native-gesture-handler';
import * as SecureStore from 'expo-secure-store';
import { LinearGradient } from 'expo-linear-gradient';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { AuthStackParamList } from '../../core/navigation/AuthNavigator';
import { AuthRoutes } from '../../core/navigation/routes';
import { ScreenContainer } from '../../components/layout/ScreenContainer';
import { palette, radii, spacing, typography } from '../../styles/theme';
import { useAuthStore } from '../../store/authStore';
import { STORAGE_KEYS } from '../../utils/constants';

const { width } = Dimensions.get('window');

const slides = [
  {
    id: '1',
    title: 'Bem-vindo ao WorkWell',
    description: 'Monitore sua saúde mental, engajamento e produtividade em um só lugar.',
    color: palette.gradientPrimary,
  },
  {
    id: '2',
    title: 'Check-ins inteligentes',
    description: 'Registre seu humor e energia diariamente e receba feedback personalizado da IA.',
    color: palette.gradientSecondary,
  },
  {
    id: '3',
    title: 'Cuide do seu bem-estar',
    description: 'Acesse trilhas de exercícios, meditações e notificações de pausas no momento certo.',
    color: [palette.accent, palette.info] as readonly [string, string],
  },
];

type Props = NativeStackScreenProps<AuthStackParamList, AuthRoutes.Onboarding>;

export const OnboardingScreen = ({ navigation }: Props) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const flatListRef = useRef<FlatList>(null);
  const completeOnboarding = useAuthStore((state) => state.completeOnboarding);
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 800,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: true,
    }).start();
  }, [fadeAnim]);

  const handleScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const slide = Math.round(event.nativeEvent.contentOffset.x / width);
    setCurrentSlide(slide);
  };

  const persistAndProceed = async () => {
    await SecureStore.setItemAsync(STORAGE_KEYS.onboardingCompleted, 'true');
    completeOnboarding();
    navigation.replace(AuthRoutes.Login);
  };

  const handleAdvance = async () => {
    if (currentSlide < slides.length - 1) {
      flatListRef.current?.scrollToIndex({ index: currentSlide + 1 });
    } else {
      await persistAndProceed();
    }
  };

  const handleSkip = async () => {
    await persistAndProceed();
  };

  return (
    <ScreenContainer>
      <Animated.View style={[styles.content, { opacity: fadeAnim }]}>
        <TouchableOpacity onPress={handleSkip} style={styles.skipButton}>
          <Text style={styles.skipText}>Pular</Text>
        </TouchableOpacity>
        <FlatList
          ref={flatListRef}
          data={slides}
          keyExtractor={(item) => item.id}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          onMomentumScrollEnd={handleScroll}
          renderItem={({ item }) => (
            <View style={[styles.slide, { width: width - spacing.lg * 2 }]}>
              <LinearGradient colors={item.color} style={styles.illustration} />
              <Text style={styles.title}>{item.title}</Text>
              <Text style={styles.description}>{item.description}</Text>
            </View>
          )}
        />
        <View style={styles.dots}>
          {slides.map((slide, index) => (
            <View key={slide.id} style={[styles.dot, currentSlide === index && styles.activeDot]} />
          ))}
        </View>
        <TouchableOpacity onPress={handleAdvance} style={styles.primaryButton} activeOpacity={0.9}>
          <LinearGradient colors={palette.gradientPrimary} style={styles.buttonGradient}>
            <Text style={styles.primaryButtonText}>
              {currentSlide === slides.length - 1 ? 'Começar' : 'Continuar'}
            </Text>
          </LinearGradient>
        </TouchableOpacity>
      </Animated.View>
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: spacing.xl,
    paddingBottom: spacing.xxl,
  },
  slide: {
    alignItems: 'center',
    gap: spacing.lg,
  },
  illustration: {
    width: '80%',
    height: 240,
    borderRadius: radii.xl,
  },
  title: {
    fontSize: 28,
    fontFamily: typography.bold,
    textAlign: 'center',
    color: palette.text,
  },
  description: {
    fontSize: 16,
    fontFamily: typography.regular,
    textAlign: 'center',
    color: palette.textSecondary,
    lineHeight: 24,
  },
  dots: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#CBD5E1',
  },
  activeDot: {
    backgroundColor: palette.primary,
    width: 24,
  },
  primaryButton: {
    borderRadius: radii.lg,
    overflow: 'hidden',
  },
  buttonGradient: {
    paddingHorizontal: spacing.xl * 1.5,
    paddingVertical: spacing.md,
  },
  primaryButtonText: {
    color: '#fff',
    fontSize: 16,
    fontFamily: typography.semibold,
  },
  skipButton: {
    alignSelf: 'flex-end',
  },
  skipText: {
    color: palette.muted,
    fontFamily: typography.medium,
    fontSize: 14,
  },
});
