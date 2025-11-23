import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  Animated,
  Easing,
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Dimensions,
  ActivityIndicator,
} from 'react-native';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
import { CompositeNavigationProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { ScreenContainer } from '../../components/layout/ScreenContainer';
import { metricsService, DashboardMetrics } from '../../services/modules/metricsService';
import { useAuthStore } from '../../store/authStore';
import { palette, spacing, typography, radii, shadows } from '../../styles/theme';
import { MainTabs, HomeStackRoutes } from '../../core/navigation/routes';
import { HomeStackParamList } from '../../core/navigation/MainNavigator';

type DashboardScreenNavigationProp = CompositeNavigationProp<
  NativeStackNavigationProp<HomeStackParamList, HomeStackRoutes.Dashboard>,
  BottomTabNavigationProp<Record<string, object | undefined>, MainTabs>
>;

const { width } = Dimensions.get('window');

export const DashboardScreen = () => {
  const navigation = useNavigation<DashboardScreenNavigationProp>();
  const user = useAuthStore((state) => state.user);
  const [metrics, setMetrics] = useState<DashboardMetrics | null>(null);
  const [refreshing, setRefreshing] = useState(false);
  const [loading, setLoading] = useState(true);
  
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const headerAnim = useRef(new Animated.Value(-50)).current;
  const heroAnim = useRef(new Animated.Value(0)).current;
  const heroScale = useRef(new Animated.Value(0.95)).current;
  const circle1Anim = useRef(new Animated.Value(0)).current;
  const circle2Anim = useRef(new Animated.Value(0)).current;
  const metricAnims = useRef([
    new Animated.Value(0),
    new Animated.Value(0),
    new Animated.Value(0),
    new Animated.Value(0),
  ]).current;
  const actionAnims = useRef([
    new Animated.Value(0),
    new Animated.Value(0),
    new Animated.Value(0),
  ]).current;
  
  const [animatedValues, setAnimatedValues] = useState({
    burnout: new Animated.Value(0),
    productivity: new Animated.Value(0),
    engagement: new Animated.Value(0),
    mood: new Animated.Value(0),
  });

  const loadMetrics = useCallback(async () => {
    try {
      const data = await metricsService.dashboard();
      setMetrics(data);
    } catch (error) {
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  const animateNumbers = useCallback((targetValue: number, animValue: Animated.Value) => {
    Animated.timing(animValue, {
      toValue: targetValue,
      duration: 1500,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: false,
    }).start();
  }, []);

  const startAnimations = useCallback(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 400,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
      Animated.timing(headerAnim, {
        toValue: 0,
        duration: 500,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
      Animated.sequence([
        Animated.delay(200),
        Animated.parallel([
          Animated.spring(heroAnim, {
            toValue: 1,
            tension: 50,
            friction: 7,
            useNativeDriver: true,
          }),
          Animated.spring(heroScale, {
            toValue: 1,
            tension: 50,
            friction: 7,
            useNativeDriver: true,
          }),
        ]),
      ]),
      Animated.parallel([
        Animated.loop(
          Animated.sequence([
            Animated.timing(circle1Anim, {
              toValue: 1,
              duration: 3000,
              easing: Easing.inOut(Easing.ease),
              useNativeDriver: true,
            }),
            Animated.timing(circle1Anim, {
              toValue: 0,
              duration: 3000,
              easing: Easing.inOut(Easing.ease),
              useNativeDriver: true,
            }),
          ])
        ),
        Animated.loop(
          Animated.sequence([
            Animated.timing(circle2Anim, {
              toValue: 1,
              duration: 2500,
              easing: Easing.inOut(Easing.ease),
              useNativeDriver: true,
            }),
            Animated.timing(circle2Anim, {
              toValue: 0,
              duration: 2500,
              easing: Easing.inOut(Easing.ease),
              useNativeDriver: true,
            }),
          ])
        ),
      ]),
    ]).start();

    setTimeout(() => {
      metricAnims.forEach((anim, index) => {
        Animated.spring(anim, {
          toValue: 1,
          tension: 50,
          friction: 8,
          delay: index * 100,
          useNativeDriver: true,
        }).start();
      });
    }, 400);

    setTimeout(() => {
      actionAnims.forEach((anim, index) => {
        Animated.spring(anim, {
          toValue: 1,
          tension: 50,
          friction: 8,
          delay: index * 80,
          useNativeDriver: true,
        }).start();
      });
    }, 800);
  }, [fadeAnim, headerAnim, heroAnim, heroScale, circle1Anim, circle2Anim, metricAnims, actionAnims]);

  useFocusEffect(
    useCallback(() => {
      loadMetrics();
      fadeAnim.setValue(0);
      headerAnim.setValue(-50);
      heroAnim.setValue(0);
      heroScale.setValue(0.95);
      circle1Anim.setValue(0);
      circle2Anim.setValue(0);
      metricAnims.forEach((anim) => anim.setValue(0));
      actionAnims.forEach((anim) => anim.setValue(0));
      startAnimations();
    }, [loadMetrics, fadeAnim, headerAnim, heroAnim, heroScale, circle1Anim, circle2Anim, metricAnims, actionAnims, startAnimations])
  );

  useEffect(() => {
    if (metrics) {
      animateNumbers(metrics.burnoutRiskScore, animatedValues.burnout);
      animateNumbers(metrics.productivityIndex, animatedValues.productivity);
      animateNumbers(metrics.engagementLevel, animatedValues.engagement);
      const moodValue = metrics.moodTrend.length > 0
        ? metrics.moodTrend[metrics.moodTrend.length - 1].value
        : 0;
      animateNumbers(moodValue, animatedValues.mood);
    }
  }, [metrics, animateNumbers, animatedValues]);

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    loadMetrics();
  }, [loadMetrics]);

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Bom dia';
    if (hour < 18) return 'Boa tarde';
    return 'Boa noite';
  };

  const getUserInitials = () => {
    if (!user?.name) return 'U';
    return user.name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  const formatTimeAgo = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return 'Agora';
    if (diffMins < 60) return `${diffMins}min atrás`;
    if (diffHours < 24) return `${diffHours}h atrás`;
    return `${diffDays}d atrás`;
  };

  const AnimatedMetricCard = ({ children, index, style }: { children: React.ReactNode; index: number; style?: any }) => {
    const translateY = metricAnims[index].interpolate({
      inputRange: [0, 1],
      outputRange: [30, 0],
    });
    const opacity = metricAnims[index];

    return (
      <Animated.View
        style={[
          style,
          {
            opacity,
            transform: [{ translateY }],
          },
        ]}
      >
        {children}
      </Animated.View>
    );
  };

  const AnimatedActionCard = ({ children, index, onPress }: { children: React.ReactNode; index: number; onPress: () => void }) => {
    const translateX = actionAnims[index].interpolate({
      inputRange: [0, 1],
      outputRange: [50, 0],
    });
    const opacity = actionAnims[index];
    const scale = useRef(new Animated.Value(1)).current;

    const handlePressIn = () => {
      Animated.spring(scale, {
        toValue: 0.95,
        useNativeDriver: true,
      }).start();
    };

    const handlePressOut = () => {
      Animated.spring(scale, {
        toValue: 1,
        useNativeDriver: true,
      }).start();
    };

    const handlePress = () => {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      onPress();
    };

    return (
      <Animated.View
        style={{
          opacity,
          transform: [{ translateX }, { scale }],
        }}
        pointerEvents="box-none"
      >
        <TouchableOpacity
          activeOpacity={0.8}
          onPress={handlePress}
          onPressIn={handlePressIn}
          onPressOut={handlePressOut}
        >
          {children}
        </TouchableOpacity>
      </Animated.View>
    );
  };

  const AnimatedNumber = ({ value, animValue }: { value: number; animValue: Animated.Value }) => {
    const [displayValue, setDisplayValue] = useState(0);

    useEffect(() => {
      const listener = animValue.addListener(({ value: animVal }) => {
        setDisplayValue(Math.round(animVal));
      });

      return () => {
        animValue.removeListener(listener);
      };
    }, [animValue]);

    return <Text style={styles.metricValue}>{displayValue}</Text>;
  };

  const AnimatedAlertCard = ({ alert, index }: { alert: any; index: number }) => {
    const alertAnim = useRef(new Animated.Value(0)).current;

    useEffect(() => {
      Animated.spring(alertAnim, {
        toValue: 1,
        tension: 50,
        friction: 8,
        delay: index * 100,
        useNativeDriver: true,
      }).start();
    }, [alertAnim, index]);

    const translateX = alertAnim.interpolate({
      inputRange: [0, 1],
      outputRange: [-20, 0],
    });
    const opacity = alertAnim;

    return (
      <Animated.View
        style={[
          styles.alertCard,
          styles.alertCardElevated,
          {
            backgroundColor: alertTypeColor(alert.type) + '15',
            opacity,
            transform: [{ translateX }],
          },
        ]}
      >
        <LinearGradient
          colors={[alertTypeColor(alert.type) + '30', alertTypeColor(alert.type) + '15']}
          style={styles.alertIcon}
        >
          <Ionicons
            name={alert.type.includes('risk') ? 'warning' : 'information-circle'}
            size={22}
            color={alertTypeColor(alert.type)}
          />
        </LinearGradient>
        <View style={styles.alertContent}>
          <Text style={styles.alertMessage}>{alert.message}</Text>
          <Text style={styles.alertTime}>{formatTimeAgo(alert.createdAt)}</Text>
        </View>
      </Animated.View>
    );
  };

  if (loading || !metrics) {
    return (
      <ScreenContainer>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={palette.primary} />
          <Text style={styles.loadingText}>Carregando dashboard...</Text>
        </View>
      </ScreenContainer>
    );
  }

  return (
    <ScreenContainer>
      <Animated.View style={{ opacity: fadeAnim, flex: 1 }}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
        >
          <View style={styles.scrollContent}>
            <Animated.View
              style={[
                styles.header,
                {
                  opacity: fadeAnim,
                  transform: [{ translateY: headerAnim }],
                },
              ]}
            >
              <View>
                <Text style={styles.greeting}>{getGreeting()}</Text>
                <Text style={styles.userName}>{user?.name || 'Usuário'}</Text>
              </View>
              <TouchableOpacity
                style={styles.profileButton}
                activeOpacity={0.7}
              >
                <LinearGradient
                  colors={palette.gradientPrimary}
                  style={styles.avatarPlaceholder}
                >
                  <Text style={styles.avatarText}>{getUserInitials()}</Text>
                </LinearGradient>
              </TouchableOpacity>
            </Animated.View>

            <Animated.View
              style={{
                opacity: heroAnim,
                transform: [{ scale: heroScale }],
              }}
            >
              <LinearGradient colors={palette.gradientPrimary} style={styles.heroCard}>
                <Animated.View
                  style={[
                    styles.circle,
                    styles.circle1,
                    {
                      opacity: circle1Anim.interpolate({
                        inputRange: [0, 1],
                        outputRange: [0.1, 0.2],
                      }),
                      transform: [
                        {
                          scale: circle1Anim.interpolate({
                            inputRange: [0, 1],
                            outputRange: [1, 1.1],
                          }),
                        },
                      ],
                    },
                  ]}
                />
                <Animated.View
                  style={[
                    styles.circle,
                    styles.circle2,
                    {
                      opacity: circle2Anim.interpolate({
                        inputRange: [0, 1],
                        outputRange: [0.1, 0.2],
                      }),
                      transform: [
                        {
                          scale: circle2Anim.interpolate({
                            inputRange: [0, 1],
                            outputRange: [1, 1.15],
                          }),
                        },
                      ],
                    },
                  ]}
                />
                <View style={styles.heroContent}>
                  <View style={styles.heroBadge}>
                    <Text style={styles.heroBadgeText}>DASHBOARD</Text>
                  </View>
                  <Text style={styles.heroTitle}>
                    Risco de Burnout: {riskLabel(metrics.burnoutRiskScore)}
                  </Text>
                  <Text style={styles.heroSubtitle}>
                    Seu score atual é {metrics.burnoutRiskScore} pontos. Mantenha o foco no seu bem-estar.
                  </Text>
                <TouchableOpacity
                  style={styles.heroButton}
                  onPress={() => {
                    const tabNavigator = navigation.getParent()?.getParent();
                    if (tabNavigator) {
                      (tabNavigator as any).navigate(MainTabs.CheckIn);
                    }
                  }}
                  activeOpacity={0.8}
                >
                    <Ionicons name="checkmark-circle" size={18} color={palette.primary} />
                    <Text style={styles.heroButtonText}>Fazer Check-in</Text>
                  </TouchableOpacity>
                </View>
              </LinearGradient>
            </Animated.View>

            <Text style={styles.sectionTitle}>Métricas</Text>
            <View style={styles.gridContainer}>
              <View style={styles.gridRow}>
                <AnimatedMetricCard
                  index={0}
                  style={[styles.metricCard, styles.metricCardElevated]}
                >
                  <LinearGradient
                    colors={[palette.surface, palette.surfaceElevated]}
                    style={styles.metricCardGradient}
                  >
                    <View style={[styles.iconContainer, styles.iconContainerAnimated, { backgroundColor: palette.danger + '20' }]}>
                      <Ionicons name="flame" size={22} color={palette.danger} />
                    </View>
                    <AnimatedNumber value={metrics.burnoutRiskScore} animValue={animatedValues.burnout} />
                    <Text style={styles.metricTitle}>Risco Burnout</Text>
                    <View style={styles.metricTrendContainer}>
                      <Ionicons name="arrow-up" size={12} color={palette.danger} />
                      <Text style={[styles.metricTrend, { color: palette.danger }]}>
                        {riskLabel(metrics.burnoutRiskScore)}
                      </Text>
                    </View>
                  </LinearGradient>
                </AnimatedMetricCard>

                <AnimatedMetricCard
                  index={1}
                  style={[styles.metricCard, styles.metricCardElevated]}
                >
                  <LinearGradient
                    colors={[palette.surface, palette.surfaceElevated]}
                    style={styles.metricCardGradient}
                  >
                    <View style={[styles.iconContainer, styles.iconContainerAnimated, { backgroundColor: palette.success + '20' }]}>
                      <Ionicons name="trending-up" size={22} color={palette.success} />
                    </View>
                    <AnimatedNumber value={metrics.productivityIndex} animValue={animatedValues.productivity} />
                    <Text style={styles.metricTitle}>Produtividade</Text>
                    <View style={styles.metricTrendContainer}>
                      <Ionicons name="arrow-up" size={12} color={palette.success} />
                      <Text style={[styles.metricTrend, { color: palette.success }]}>Alta</Text>
                    </View>
                  </LinearGradient>
                </AnimatedMetricCard>
              </View>

              <View style={styles.gridRow}>
                <AnimatedMetricCard
                  index={2}
                  style={[styles.metricCard, styles.metricCardElevated]}
                >
                  <LinearGradient
                    colors={[palette.surface, palette.surfaceElevated]}
                    style={styles.metricCardGradient}
                  >
                    <View style={[styles.iconContainer, styles.iconContainerAnimated, { backgroundColor: palette.primary + '20' }]}>
                      <Ionicons name="heart" size={22} color={palette.primary} />
                    </View>
                    <AnimatedNumber value={metrics.engagementLevel} animValue={animatedValues.engagement} />
                    <Text style={styles.metricTitle}>Engajamento</Text>
                    <View style={styles.metricTrendContainer}>
                      <Ionicons name="arrow-up" size={12} color={palette.primary} />
                      <Text style={[styles.metricTrend, { color: palette.primary }]}>
                        {moodTrendLabel(metrics)}
                      </Text>
                    </View>
                  </LinearGradient>
                </AnimatedMetricCard>

                <AnimatedMetricCard
                  index={3}
                  style={[styles.metricCard, styles.metricCardElevated]}
                >
                  <LinearGradient
                    colors={[palette.surface, palette.surfaceElevated]}
                    style={styles.metricCardGradient}
                  >
                    <View style={[styles.iconContainer, styles.iconContainerAnimated, { backgroundColor: palette.info + '20' }]}>
                      <Ionicons name="happy" size={22} color={palette.info} />
                    </View>
                    {metrics.moodTrend.length > 0 ? (
                      <AnimatedNumber
                        value={metrics.moodTrend[metrics.moodTrend.length - 1].value}
                        animValue={animatedValues.mood}
                      />
                    ) : (
                      <Text style={styles.metricValue}>--</Text>
                    )}
                    <Text style={styles.metricTitle}>Humor</Text>
                    <View style={styles.metricTrendContainer}>
                      <Ionicons name="arrow-up" size={12} color={palette.info} />
                      <Text style={[styles.metricTrend, { color: palette.info }]}>
                        {moodTrendLabel(metrics)}
                      </Text>
                    </View>
                  </LinearGradient>
                </AnimatedMetricCard>
              </View>
            </View>

            {metrics.alerts.length > 0 && (
              <>
                <Text style={styles.sectionTitle}>Alertas</Text>
                <View style={styles.alertsContainer}>
                  {metrics.alerts.map((alert, index) => (
                    <AnimatedAlertCard key={alert.id} alert={alert} index={index} />
                  ))}
                </View>
              </>
            )}

            <Text style={styles.sectionTitle}>Ações Rápidas</Text>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.actionsScroll}
            >
              <AnimatedActionCard
                index={0}
                onPress={() => {
                  try {
                    (navigation as any).navigate(MainTabs.CheckIn);
                  } catch (error) {
                    const tabNavigator = navigation.getParent()?.getParent();
                    if (tabNavigator) {
                      (tabNavigator as any).navigate(MainTabs.CheckIn);
                    }
                  }
                }}
              >
                <LinearGradient colors={palette.gradientPrimary} style={styles.actionCard}>
                  <View style={styles.actionGradient}>
                    <Ionicons name="checkmark-circle" size={28} color="#fff" />
                    <Text style={styles.actionTitle}>Check-in</Text>
                  </View>
                </LinearGradient>
              </AnimatedActionCard>

              <AnimatedActionCard
                index={1}
                onPress={() => {
                  try {
                    (navigation as any).navigate(MainTabs.Support);
                  } catch (error) {
                    const tabNavigator = navigation.getParent()?.getParent();
                    if (tabNavigator) {
                      (tabNavigator as any).navigate(MainTabs.Support);
                    }
                  }
                }}
              >
                <LinearGradient colors={palette.gradientSecondary} style={styles.actionCard}>
                  <View style={styles.actionGradient}>
                    <Ionicons name="chatbubbles" size={28} color="#fff" />
                    <Text style={styles.actionTitle}>Chat IA</Text>
                  </View>
                </LinearGradient>
              </AnimatedActionCard>

              <AnimatedActionCard
                index={2}
                onPress={() => {
                  try {
                    (navigation as any).navigate(MainTabs.Wellness);
                  } catch (error) {
                    const tabNavigator = navigation.getParent()?.getParent();
                    if (tabNavigator) {
                      (tabNavigator as any).navigate(MainTabs.Wellness);
                    }
                  }
                }}
              >
                <LinearGradient colors={palette.gradientAccent} style={styles.actionCard}>
                  <View style={styles.actionGradient}>
                    <Ionicons name="leaf" size={28} color="#fff" />
                    <Text style={styles.actionTitle}>Bem-estar</Text>
                  </View>
                </LinearGradient>
              </AnimatedActionCard>
            </ScrollView>

  <View style={styles.spacer} />
          </View>
        </ScrollView>
      </Animated.View>
    </ScreenContainer>
  );
};

const riskLabel = (score: number) => {
  if (score >= 75) return 'Alto';
  if (score >= 50) return 'Moderado';
  return 'Baixo';
};

const moodTrendLabel = (metrics: DashboardMetrics) => {
  if (!metrics.moodTrend.length) return '--';
  const start = metrics.moodTrend[0].value;
  const end = metrics.moodTrend[metrics.moodTrend.length - 1].value;
  const delta = end - start;
  if (delta > 0) return `+${delta} pts`;
  if (delta < 0) return `${delta} pts`;
  return 'Estável';
};

const alertTypeColor = (type: string) => {
  switch (type) {
    case 'risk_high':
      return palette.danger;
    case 'risk_moderate':
      return palette.warning;
    default:
      return palette.info;
  }
};

const styles = StyleSheet.create({
  scrollContent: {
    padding: spacing.lg,
    paddingTop: spacing.xl,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: spacing.md,
  },
  loadingText: {
    fontFamily: typography.medium,
    color: palette.textSecondary,
    fontSize: 16,
    marginTop: spacing.md,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  greeting: {
    fontFamily: typography.regular,
    fontSize: 16,
    color: palette.textSecondary,
  },
  userName: {
    fontFamily: typography.bold,
    fontSize: 24,
    color: palette.text,
  },
  profileButton: {
    ...shadows.md,
  },
  avatarPlaceholder: {
    width: 52,
    height: 52,
    borderRadius: 26,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: '#fff',
    overflow: 'hidden',
  },
  avatarText: {
    fontFamily: typography.bold,
    fontSize: 18,
    color: palette.primary,
  },
  heroCard: {
    borderRadius: radii['2xl'],
    padding: spacing.xl,
    marginBottom: spacing.xl,
    position: 'relative',
    overflow: 'hidden',
    ...shadows.primary,
  },
  heroContent: {
    zIndex: 2,
  },
  heroBadge: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: spacing.sm,
    paddingVertical: 4,
    borderRadius: radii.full,
    alignSelf: 'flex-start',
    marginBottom: spacing.md,
  },
  heroBadgeText: {
    color: '#fff',
    fontSize: 10,
    fontFamily: typography.bold,
    letterSpacing: 1,
  },
  heroTitle: {
    fontSize: 22,
    fontFamily: typography.bold,
    color: '#fff',
    marginBottom: spacing.xs,
    lineHeight: 28,
  },
  heroSubtitle: {
    fontSize: 14,
    fontFamily: typography.medium,
    color: 'rgba(255,255,255,0.9)',
    marginBottom: spacing.lg,
    lineHeight: 20,
  },
  heroButton: {
    backgroundColor: '#fff',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
    borderRadius: radii.xl,
    gap: spacing.xs,
    alignSelf: 'flex-start',
    ...shadows.sm,
  },
  heroButtonText: {
    color: palette.primary,
    fontFamily: typography.bold,
    fontSize: 14,
  },
  circle: {
    position: 'absolute',
    borderRadius: 999,
    backgroundColor: 'rgba(255,255,255,0.1)',
  },
  circle1: {
    width: 200,
    height: 200,
    top: -50,
    right: -50,
  },
  circle2: {
    width: 120,
    height: 120,
    bottom: -20,
    right: 40,
  },
  sectionTitle: {
    fontSize: 18,
    fontFamily: typography.bold,
    color: palette.text,
    marginBottom: spacing.md,
    marginTop: spacing.sm,
  },
  gridContainer: {
    gap: spacing.md,
    marginBottom: spacing.xl,
  },
  gridRow: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  metricCard: {
    flex: 1,
    borderRadius: radii.xl,
    overflow: 'hidden',
  },
  metricCardElevated: {
    ...shadows.md,
  },
  metricCardGradient: {
    padding: spacing.md,
    gap: spacing.md,
    minHeight: 140,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: radii.lg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconContainerAnimated: {
    ...shadows.sm,
  },
  metricTrendContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  metricValue: {
    fontSize: 20,
    fontFamily: typography.bold,
    color: palette.text,
  },
  metricTitle: {
    fontSize: 12,
    fontFamily: typography.medium,
    color: palette.textSecondary,
    marginBottom: 2,
  },
  metricTrend: {
    fontSize: 11,
    fontFamily: typography.medium,
  },
  alertsContainer: {
    gap: spacing.sm,
    marginBottom: spacing.xl,
  },
  alertCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.md,
    borderRadius: radii.xl,
    gap: spacing.md,
    borderWidth: 1,
  },
  alertCardElevated: {
    ...shadows.sm,
  },
  alertIcon: {
    width: 44,
    height: 44,
    borderRadius: radii.full,
    alignItems: 'center',
    justifyContent: 'center',
    ...shadows.xs,
  },
  alertContent: {
    flex: 1,
  },
  alertMessage: {
    fontSize: 13,
    fontFamily: typography.medium,
    color: palette.text,
    marginBottom: 2,
  },
  alertTime: {
    fontSize: 11,
    fontFamily: typography.regular,
    color: palette.textMuted,
  },
  actionsScroll: {
    gap: spacing.md,
    paddingRight: spacing.lg,
  },
  actionCard: {
    width: 130,
    height: 110,
    borderRadius: radii['2xl'],
    overflow: 'hidden',
    ...shadows.md,
  },
  actionGradient: {
    flex: 1,
    padding: spacing.lg,
    justifyContent: 'center',
    alignItems: 'flex-start',
    gap: spacing.sm,
  },
  actionTitle: {
    color: '#fff',
    fontFamily: typography.bold,
    fontSize: 13,
  },
  spacer: {
    height: 40,
  },
});
