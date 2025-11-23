import { useEffect, useMemo, useRef, useState } from 'react';
import { Animated, FlatList, Modal, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { ScreenContainer } from '../../components/layout/ScreenContainer';
import { SectionHeader } from '../../components/layout/SectionHeader';
import { palette, radii, spacing, typography, shadows } from '../../styles/theme';
import { Chip } from '../../components/layout/Chip';
import * as Haptics from 'expo-haptics';

const resources = [
  {
    id: 'meditation-1',
    title: 'Meditação guiada de 5 minutos',
    category: 'mindfulness',
    duration: '5 min',
    description: 'Respiração consciente para reduzir o estresse entre reuniões.',
  },
  {
    id: 'stretch-1',
    title: 'Alongamento de pausas ativas',
    category: 'movimento',
    duration: '8 min',
    description: 'Sequência leve para aliviar tensões e melhorar postura.',
  },
  {
    id: 'focus-1',
    title: 'Técnica Pomodoro WorkWell',
    category: 'produtividade',
    duration: '25 min',
    description: 'Bloco de foco com lembrete de pausa ativa ao final.',
  },
  {
    id: 'breathing-1',
    title: 'Respiração 4-7-8',
    category: 'mindfulness',
    duration: '3 min',
    description: 'Exercício rápido para regular batimentos e ansiedade.',
  },
];

const categories = ['todos', 'mindfulness', 'movimento', 'produtividade'];

export const WellnessScreen = () => {
  const [selectedCategory, setSelectedCategory] = useState('todos');
  const [activeResource, setActiveResource] = useState<{ id: string; title: string; duration: number } | null>(null);
  const [timeRemaining, setTimeRemaining] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const modalScale = useRef(new Animated.Value(0)).current;
  const modalOpacity = useRef(new Animated.Value(0)).current;
  const circleProgress = useRef(new Animated.Value(0)).current;

  const filteredResources = useMemo(() => {
    if (selectedCategory === 'todos') {
      return resources;
    }
    return resources.filter((resource) => resource.category === selectedCategory);
  }, [selectedCategory]);

  const parseDuration = (durationStr: string): number => {
    const match = durationStr.match(/(\d+)/);
    if (match) {
      const minutes = parseInt(match[1], 10);
      return minutes * 60;
    }
    return 300;
  };

  useEffect(() => {
    if (activeResource) {
      Animated.parallel([
        Animated.spring(modalScale, {
          toValue: 1,
          tension: 50,
          friction: 7,
          useNativeDriver: true,
        }),
        Animated.timing(modalOpacity, {
          toValue: 1,
          duration: 300,
          useNativeDriver: true,
        }),
      ]).start();
    } else {
      modalScale.setValue(0);
      modalOpacity.setValue(0);
    }
  }, [activeResource, modalScale, modalOpacity]);

  useEffect(() => {
    if (!activeResource) {
      return;
    }

    if (isPaused) {
      return;
    }

    const interval = setInterval(() => {
      setTimeRemaining((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          handleComplete();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      clearInterval(interval);
    };
  }, [activeResource, isPaused]);

  useEffect(() => {
    if (activeResource && !isPaused) {
      const duration = activeResource.duration;
      const progressValue = 1 - (timeRemaining / duration);
      circleProgress.setValue(Math.max(0, Math.min(1, progressValue)));
    }
  }, [timeRemaining, activeResource, isPaused]);

  const handleStartResource = async (resourceId: string, title: string, duration: string) => {
    try {
      await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
      const durationSeconds = parseDuration(duration);
      setActiveResource({ id: resourceId, title, duration: durationSeconds });
      setTimeRemaining(durationSeconds);
      setIsPaused(false);
      circleProgress.setValue(0);
    } catch (error) {
    }
  };

  const handleComplete = () => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    setTimeout(() => {
      setActiveResource(null);
      setIsPaused(false);
      setTimeRemaining(0);
    }, 1000);
  };

  const handleClose = () => {
    setActiveResource(null);
    setIsPaused(false);
    setTimeRemaining(0);
    circleProgress.setValue(0);
  };

  const togglePause = () => {
    setIsPaused(!isPaused);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <ScreenContainer>
      <SectionHeader title="Bem-estar" subtitle="Conteúdos curados pela IA para equilibrar sua rotina" />

      <View style={styles.filters}>
        {categories.map((category) => (
          <Chip
            key={category}
            label={category.charAt(0).toUpperCase() + category.slice(1)}
            active={selectedCategory === category}
            onPress={() => setSelectedCategory(category)}
          />
        ))}
      </View>

      <FlatList
        data={filteredResources}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => (
          <LinearGradient colors={palette.gradientSurface} style={styles.card}>
            <View style={styles.cardHeader}>
              <Text style={styles.cardCategory}>{item.category}</Text>
              <Text style={styles.cardDuration}>{item.duration}</Text>
            </View>
            <Text style={styles.cardTitle}>{item.title}</Text>
            <Text style={styles.cardDescription}>{item.description}</Text>
            <TouchableOpacity
              style={[
                styles.cardButton,
                activeResource?.id === item.id && styles.cardButtonActive,
              ]}
              onPress={() => handleStartResource(item.id, item.title, item.duration)}
              activeOpacity={0.8}
              disabled={activeResource?.id === item.id}
            >
              <Text style={styles.cardButtonText}>
                {activeResource?.id === item.id ? 'Em andamento...' : 'Iniciar agora'}
              </Text>
            </TouchableOpacity>
          </LinearGradient>
        )}
      />

      <Modal
        visible={!!activeResource}
        transparent
        animationType="none"
        onRequestClose={handleClose}
      >
        <Animated.View
          style={[
            styles.modalBackdrop,
            {
              opacity: modalOpacity,
            },
          ]}
        >
          <TouchableOpacity
            style={StyleSheet.absoluteFill}
            activeOpacity={1}
            onPress={handleClose}
          />
          <Animated.View
            style={[
              styles.modalContent,
              {
                transform: [{ scale: modalScale }],
              },
            ]}
          >
            <TouchableOpacity style={styles.modalCloseButton} onPress={handleClose}>
              <Ionicons name="close" size={24} color={palette.text} />
            </TouchableOpacity>

            <LinearGradient colors={palette.gradientPrimary} style={styles.modalHeader}>
              <Text style={styles.modalTitle}>{activeResource?.title}</Text>
              <Text style={styles.modalSubtitle}>Tempo restante</Text>
            </LinearGradient>

            <View style={styles.timerContainer}>
              <View style={styles.circleContainer}>
                <View style={styles.circleOuter}>
                  <Animated.View
                    style={[
                      styles.circleProgressBg,
                      {
                        opacity: circleProgress.interpolate({
                          inputRange: [0, 1],
                          outputRange: [0.2, 1],
                        }),
                      },
                    ]}
                  />
                </View>
                <View style={styles.circleInner}>
                  <Text style={styles.timerText}>{formatTime(timeRemaining)}</Text>
                  <Text style={styles.timerLabel}>
                    {isPaused ? 'Pausado' : 'Em andamento'}
                  </Text>
                  <View style={styles.progressBarContainer}>
                    <Animated.View
                      style={[
                        styles.progressBar,
                        {
                          width: circleProgress.interpolate({
                            inputRange: [0, 1],
                            outputRange: ['0%', '100%'],
                          }),
                        },
                      ]}
                    />
                  </View>
                </View>
              </View>
            </View>

            <View style={styles.modalActions}>
              <TouchableOpacity
                style={[styles.actionButton, styles.pauseButton]}
                onPress={togglePause}
                activeOpacity={0.8}
              >
                <Ionicons
                  name={isPaused ? 'play' : 'pause'}
                  size={24}
                  color={palette.primary}
                />
                <Text style={styles.actionButtonText}>
                  {isPaused ? 'Continuar' : 'Pausar'}
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.actionButton, styles.completeButton]}
                onPress={handleComplete}
                activeOpacity={0.8}
              >
                <Ionicons name="checkmark-circle" size={24} color="#fff" />
                <Text style={[styles.actionButtonText, { color: '#fff' }]}>
                  Concluir
                </Text>
              </TouchableOpacity>
            </View>
          </Animated.View>
        </Animated.View>
      </Modal>
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  filters: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
    marginBottom: spacing.lg,
  },
  listContent: {
    gap: spacing.lg,
    paddingBottom: spacing.xl,
  },
  card: {
    borderRadius: radii.lg,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: palette.border,
    gap: spacing.md,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  cardCategory: {
    textTransform: 'capitalize',
    fontFamily: typography.medium,
    color: palette.primary,
  },
  cardDuration: {
    fontFamily: typography.regular,
    color: palette.textSecondary,
  },
  cardTitle: {
    fontSize: 18,
    fontFamily: typography.semibold,
    color: palette.text,
  },
  cardDescription: {
    fontFamily: typography.regular,
    color: palette.textSecondary,
    lineHeight: 20,
  },
  cardButton: {
    alignSelf: 'flex-start',
    backgroundColor: palette.primary,
    borderRadius: radii.lg,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
  },
  cardButtonActive: {
    backgroundColor: palette.success,
  },
  cardButtonText: {
    color: '#fff',
    fontFamily: typography.semibold,
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: spacing.xl,
  },
  modalContent: {
    width: '100%',
    maxWidth: 400,
    backgroundColor: palette.surface,
    borderRadius: radii['3xl'],
    overflow: 'hidden',
    ...shadows['2xl'],
  },
  modalCloseButton: {
    position: 'absolute',
    top: spacing.md,
    right: spacing.md,
    zIndex: 10,
    width: 40,
    height: 40,
    borderRadius: radii.full,
    backgroundColor: palette.surface,
    alignItems: 'center',
    justifyContent: 'center',
    ...shadows.sm,
  },
  modalHeader: {
    padding: spacing.xl,
    paddingTop: spacing['2xl'],
    alignItems: 'center',
  },
  modalTitle: {
    fontSize: 22,
    fontFamily: typography.bold,
    color: '#fff',
    textAlign: 'center',
    marginBottom: spacing.xs,
  },
  modalSubtitle: {
    fontSize: 14,
    fontFamily: typography.medium,
    color: 'rgba(255, 255, 255, 0.9)',
  },
  timerContainer: {
    padding: spacing['2xl'],
    alignItems: 'center',
    justifyContent: 'center',
  },
  circleContainer: {
    width: 220,
    height: 220,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  circleOuter: {
    position: 'absolute',
    width: 220,
    height: 220,
    borderRadius: 110,
    backgroundColor: palette.primary + '15',
  },
  circleProgressBg: {
    position: 'absolute',
    width: 220,
    height: 220,
    borderRadius: 110,
    backgroundColor: palette.primary,
  },
  circleInner: {
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: palette.surface,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 2,
    padding: spacing.lg,
    ...shadows.md,
  },
  progressBarContainer: {
    width: '100%',
    height: 6,
    backgroundColor: palette.borderLight,
    borderRadius: radii.full,
    marginTop: spacing.md,
    overflow: 'hidden',
  },
  progressBar: {
    height: '100%',
    backgroundColor: palette.primary,
    borderRadius: radii.full,
  },
  timerText: {
    fontSize: 48,
    fontFamily: typography.bold,
    color: palette.primary,
    marginBottom: spacing.xs,
  },
  timerLabel: {
    fontSize: 14,
    fontFamily: typography.medium,
    color: palette.textSecondary,
  },
  modalActions: {
    flexDirection: 'row',
    gap: spacing.md,
    padding: spacing.xl,
    paddingTop: 0,
  },
  actionButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.md,
    borderRadius: radii.xl,
    gap: spacing.xs,
  },
  pauseButton: {
    backgroundColor: palette.surface,
    borderWidth: 2,
    borderColor: palette.primary,
  },
  completeButton: {
    backgroundColor: palette.success,
  },
  actionButtonText: {
    fontFamily: typography.semibold,
    fontSize: 16,
    color: palette.primary,
  },
});
