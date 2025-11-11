import { useCallback, useEffect, useRef, useState } from 'react';
import { Animated, Easing, RefreshControl, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { LinearGradient } from 'expo-linear-gradient';
import { MetricCard } from '../../components/metrics/MetricCard';
import { SectionHeader } from '../../components/layout/SectionHeader';
import { StatusBanner } from '../../components/feedback/StatusBanner';
import { ScreenContainer } from '../../components/layout/ScreenContainer';
import { metricsService, DashboardMetrics } from '../../services/modules/metricsService';
import { palette, radii, spacing, typography } from '../../styles/theme';
import { useUIStore } from '../../store/uiStore';
import { HomeStackRoutes } from '../../core/navigation/routes';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { HomeStackParamList } from '../../core/navigation/MainNavigator';
import { Surface } from '../../components/layout/Surface';

export const DashboardScreen = () => {
  const [metrics, setMetrics] = useState<DashboardMetrics | null>(null);
  const [refreshing, setRefreshing] = useState(false);
  const { setLoading, setError } = useUIStore();
  const navigation = useNavigation<NativeStackNavigationProp<HomeStackParamList>>();
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(20)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 600,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 600,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
    ]).start();
  }, [fadeAnim, slideAnim]);

  const loadMetrics = async () => {
    setLoading(true);
    try {
      const data = await metricsService.dashboard();
      setMetrics(data);
    } catch (error) {
      setError('Não foi possível carregar as métricas do dashboard.');
    } finally {
      setLoading(false);
    }
  };

  const refresh = async () => {
    setRefreshing(true);
    try {
      await loadMetrics();
    } finally {
      setRefreshing(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      loadMetrics();
    }, [])
  );

  useEffect(() => {
    navigation.getParent()?.setOptions({
      headerShown: false,
    });
  }, [navigation]);

  const latestMood = metrics?.moodTrend.length ? metrics.moodTrend[metrics.moodTrend.length - 1].value : undefined;

  return (
    <ScreenContainer>
      <Animated.View style={{ flex: 1, opacity: fadeAnim, transform: [{ translateY: slideAnim }] }}>
        <ScrollView refreshControl={<RefreshControl refreshing={refreshing} onRefresh={refresh} />}>
          <LinearGradient colors={palette.gradientPrimary} style={styles.hero}>
            <View style={styles.heroContent}>
              <Text style={styles.heroKicker}>RESUMO DIÁRIO</Text>
              <Text style={styles.heroTitle}>Como sua equipe está hoje</Text>
              <Text style={styles.heroSubtitle}>
                Indicadores combinam sentimento dos check-ins, engajamento no chat e previsões de burnout.
              </Text>
            </View>
          </LinearGradient>

          <View style={styles.metricsRow}>
            <MetricCard
              title="Risco de burnout"
              value={`${metrics?.burnoutRiskScore ?? '--'}%`}
              variationLabel="Status"
              variationValue={metrics ? riskLabel(metrics.burnoutRiskScore) : '--'}
            />
            <MetricCard
              title="Produtividade"
              value={metrics?.productivityIndex ?? '--'}
              variationLabel="Semana"
              variationValue="+4%"
            />
          </View>

          <View style={styles.metricsRow}>
            <MetricCard
              title="Engajamento"
              value={metrics?.engagementLevel ?? '--'}
              variationLabel="Equipe"
              variationValue="Estável"
            />
            <MetricCard
              title="Humor"
              value={latestMood !== undefined ? `${latestMood}/100` : '--'}
              variationLabel="Últimos 7 dias"
              variationValue={metrics ? `${moodTrend(metrics)}` : '--'}
            />
          </View>

          {metrics?.alerts.length ? (
            <Surface style={styles.alertsCard}>
              <SectionHeader title="Alertas" subtitle="Acompanhamento em tempo real" />
              <View style={styles.alertsList}>
                {metrics.alerts.map((alert) => (
                  <StatusBanner
                    key={alert.id}
                    title={alert.message}
                    description={`Emitido em ${new Date(alert.createdAt).toLocaleString()}`}
                    type={alertType(alert.type)}
                  />
                ))}
              </View>
            </Surface>
          ) : null}

          <Surface style={styles.quickLinks}>
            <SectionHeader title="Próximas ações" subtitle="Direcione seu foco para o que importa" />
            <View style={styles.quickList}>
              <View style={styles.quickItem}>
                <Text style={styles.quickTitle}>Time WorkWell</Text>
                <Text style={styles.quickDescription}>
                  Monitore bem-estar individual e combine agendas inteligentes.
                </Text>
                <Text style={styles.quickAnchor} onPress={() => navigation.navigate(HomeStackRoutes.Team)}>
                  Abrir visão de time →
                </Text>
              </View>
              <View style={styles.divider} />
              <View style={styles.quickItem}>
                <Text style={styles.quickTitle}>Sobre o app</Text>
                <Text style={styles.quickDescription}>
                  Confira versão, hash de commit e transparência de publicação.
                </Text>
                <Text style={styles.quickAnchor} onPress={() => navigation.navigate(HomeStackRoutes.About)}>
                  Acessar informações →
                </Text>
              </View>
            </View>
          </Surface>
        </ScrollView>
      </Animated.View>
    </ScreenContainer>
  );
};

const riskLabel = (score: number) => {
  if (score >= 75) return 'Alta atenção';
  if (score >= 50) return 'Moderado';
  return 'Saudável';
};

const moodTrend = (metrics: DashboardMetrics) => {
  if (!metrics.moodTrend.length) return '--';
  const start = metrics.moodTrend[0].value;
  const end = metrics.moodTrend[metrics.moodTrend.length - 1].value;
  const delta = end - start;
  if (delta > 0) return `+${delta}`;
  if (delta < 0) return `${delta}`;
  return 'Estável';
};

const alertType = (type: string) => {
  switch (type) {
    case 'risk_high':
      return 'danger' as const;
    case 'risk_moderate':
      return 'warning' as const;
    default:
      return 'info' as const;
  }
};

const styles = StyleSheet.create({
  hero: {
    borderRadius: radii['2xl'],
    padding: spacing['2xl'],
    marginBottom: spacing['2xl'],
  },
  heroContent: {
    gap: spacing.md,
  },
  heroKicker: {
    fontFamily: typography.semibold,
    fontSize: typography.sizes.xs,
    textTransform: 'uppercase',
    color: 'rgba(255,255,255,0.95)',
    letterSpacing: typography.letterSpacing.wide,
  },
  heroTitle: {
    fontSize: typography.sizes['3xl'],
    fontFamily: typography.bold,
    color: '#FFFFFF',
    letterSpacing: typography.letterSpacing.tighter,
    lineHeight: typography.sizes['3xl'] * typography.lineHeights.tight,
  },
  heroSubtitle: {
    fontSize: typography.sizes.base,
    fontFamily: typography.regular,
    color: 'rgba(255,255,255,0.92)',
    lineHeight: typography.sizes.base * typography.lineHeights.relaxed,
  },
  metricsRow: {
    flexDirection: 'row',
    gap: spacing.base,
    marginBottom: spacing.base,
  },
  alertsCard: {
    gap: spacing.base,
    marginTop: spacing['2xl'],
  },
  alertsList: {
    gap: spacing.md,
  },
  quickLinks: {
    gap: spacing.base,
    marginTop: spacing['2xl'],
    marginBottom: spacing['2xl'],
  },
  quickList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.base,
  },
  quickItem: {
    flex: 1,
    gap: spacing.sm,
  },
  divider: {
    width: 1.5,
    backgroundColor: palette.borderLight,
  },
  quickTitle: {
    fontSize: typography.sizes.lg,
    fontFamily: typography.semibold,
    color: palette.text,
    letterSpacing: typography.letterSpacing.tight,
  },
  quickDescription: {
    fontSize: typography.sizes.sm,
    fontFamily: typography.regular,
    color: palette.textSecondary,
    lineHeight: typography.sizes.sm * typography.lineHeights.relaxed,
  },
  quickAnchor: {
    fontSize: typography.sizes.sm,
    fontFamily: typography.bold,
    color: palette.primary,
    marginTop: spacing.xs,
  },
});
