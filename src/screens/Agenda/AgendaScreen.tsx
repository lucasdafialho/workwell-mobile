import { useEffect, useMemo, useRef, useState } from 'react';
import { Animated, FlatList, Modal, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { AgendaStackParamList } from '../../core/navigation/MainNavigator';
import { AgendaStackRoutes } from '../../core/navigation/routes';
import { ScreenContainer } from '../../components/layout/ScreenContainer';
import { SectionHeader } from '../../components/layout/SectionHeader';
import { palette, radii, spacing, typography, shadows } from '../../styles/theme';
import { Surface } from '../../components/layout/Surface';
import * as Haptics from 'expo-haptics';

const events = [
  {
    id: 'meeting-1',
    title: '1:1 com lider',
    start: '2025-11-10T14:00:00Z',
    end: '2025-11-10T14:30:00Z',
    type: 'meeting',
    location: 'Microsoft Teams',
  },
  {
    id: 'break-1',
    title: 'Pausa ativa guiada',
    start: '2025-11-10T15:30:00Z',
    end: '2025-11-10T15:40:00Z',
    type: 'break',
    location: 'Sala Virtual Mindfulness',
  },
  {
    id: 'focus-1',
    title: 'Bloco de foco WorkWell',
    start: '2025-11-10T16:00:00Z',
    end: '2025-11-10T16:45:00Z',
    type: 'focus',
    location: 'Ambiente Imersivo Flow',
  },
];

type Props = NativeStackScreenProps<AgendaStackParamList, AgendaStackRoutes.Agenda>;

const breakSuggestions = [
  { id: 'breathing', title: 'Respiração guiada', duration: '3 min', icon: 'leaf' },
  { id: 'stretch', title: 'Alongamento rápido', duration: '5 min', icon: 'fitness' },
  { id: 'walk', title: 'Caminhada curta', duration: '10 min', icon: 'walk' },
  { id: 'meditation', title: 'Meditação rápida', duration: '5 min', icon: 'happy' },
];

export const AgendaScreen = ({ navigation }: Props) => {
  const nextEvent = useMemo(() => events[0], []);
  const [showBreakModal, setShowBreakModal] = useState(false);
  const [selectedBreak, setSelectedBreak] = useState<string | null>(null);
  const [isScheduling, setIsScheduling] = useState(false);
  const modalScale = useRef(new Animated.Value(0)).current;
  const modalOpacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (showBreakModal) {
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
  }, [showBreakModal, modalScale, modalOpacity]);

  const handleRequestBreak = async () => {
    try {
      await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
      setShowBreakModal(true);
    } catch (error) {
    }
  };

  const handleSelectBreak = (breakId: string) => {
    setSelectedBreak(breakId);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
  };

  const handleScheduleBreak = async () => {
    if (!selectedBreak) return;

    try {
      await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
      setIsScheduling(true);

      setTimeout(() => {
        setIsScheduling(false);
        setShowBreakModal(false);
        setSelectedBreak(null);
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      }, 1500);
    } catch (error) {
      setIsScheduling(false);
    }
  };

  const handleCloseModal = () => {
    setShowBreakModal(false);
    setSelectedBreak(null);
  };

  const renderItem = ({ item }: { item: (typeof events)[number] }) => (
    <Surface style={styles.card}>
      <View style={styles.cardHeader}>
        <Text style={styles.cardType}>{labelForType(item.type)}</Text>
        <Text style={styles.cardTime}>{formatTimeRange(item.start, item.end)}</Text>
      </View>
      <Text style={styles.cardTitle}>{item.title}</Text>
      <Text style={styles.cardLocation}>{item.location}</Text>
    </Surface>
  );

  return (
    <ScreenContainer>
      <SectionHeader
        title="Agenda inteligente"
        subtitle={nextEvent ? `Próximo compromisso: ${nextEvent.title}` : 'Você está sem compromissos hoje'}
        action={
          <Text style={styles.link} onPress={() => navigation.navigate(AgendaStackRoutes.Settings)}>
            Preferências
          </Text>
        }
      />

      <FlatList
        data={events}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.listContent}
      />

      <TouchableOpacity
        style={styles.actionButton}
        onPress={handleRequestBreak}
        activeOpacity={0.8}
      >
        <LinearGradient colors={palette.gradientPrimary} style={styles.actionButtonGradient}>
          <Ionicons name="time-outline" size={20} color="#fff" />
          <Text style={styles.actionButtonText}>Solicitar pausa sugerida</Text>
        </LinearGradient>
      </TouchableOpacity>

      <Modal
        visible={showBreakModal}
        transparent
        animationType="none"
        onRequestClose={handleCloseModal}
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
            onPress={handleCloseModal}
          />
          <Animated.View
            style={[
              styles.modalContent,
              {
                transform: [{ scale: modalScale }],
              },
            ]}
          >
            <TouchableOpacity style={styles.modalCloseButton} onPress={handleCloseModal}>
              <Ionicons name="close" size={24} color={palette.text} />
            </TouchableOpacity>

            <LinearGradient colors={palette.gradientAccent} style={styles.modalHeader}>
              <Ionicons name="time" size={32} color="#fff" />
              <Text style={styles.modalTitle}>Solicitar Pausa Sugerida</Text>
              <Text style={styles.modalSubtitle}>
                Escolha o tipo de pausa que melhor se encaixa no seu momento
              </Text>
            </LinearGradient>

            <View style={styles.breaksList}>
              {breakSuggestions.map((breakItem) => (
                <TouchableOpacity
                  key={breakItem.id}
                  style={[
                    styles.breakOption,
                    selectedBreak === breakItem.id && styles.breakOptionSelected,
                  ]}
                  onPress={() => handleSelectBreak(breakItem.id)}
                  activeOpacity={0.7}
                >
                  <View
                    style={[
                      styles.breakIconContainer,
                      selectedBreak === breakItem.id && styles.breakIconContainerSelected,
                    ]}
                  >
                    <Ionicons
                      name={breakItem.icon as any}
                      size={24}
                      color={selectedBreak === breakItem.id ? '#fff' : palette.primary}
                    />
                  </View>
                  <View style={styles.breakContent}>
                    <Text style={styles.breakTitle}>{breakItem.title}</Text>
                    <Text style={styles.breakDuration}>{breakItem.duration}</Text>
                  </View>
                  {selectedBreak === breakItem.id && (
                    <Ionicons name="checkmark-circle" size={24} color={palette.success} />
                  )}
                </TouchableOpacity>
              ))}
            </View>

            <View style={styles.modalActions}>
              <TouchableOpacity
                style={[styles.scheduleButton, !selectedBreak && styles.scheduleButtonDisabled]}
                onPress={handleScheduleBreak}
                activeOpacity={0.8}
                disabled={!selectedBreak || isScheduling}
              >
                {isScheduling ? (
                  <Text style={styles.scheduleButtonText}>Agendando...</Text>
                ) : (
                  <>
                    <Ionicons name="calendar" size={20} color="#fff" />
                    <Text style={styles.scheduleButtonText}>Agendar pausa</Text>
                  </>
                )}
              </TouchableOpacity>
            </View>
          </Animated.View>
        </Animated.View>
      </Modal>
    </ScreenContainer>
  );
};

const labelForType = (type: string) => {
  switch (type) {
    case 'meeting':
      return 'Reunião';
    case 'break':
      return 'Pausa';
    case 'focus':
      return 'Foco';
    default:
      return 'Compromisso';
  }
};

const formatTimeRange = (start: string, end: string) => {
  const startDate = new Date(start);
  const endDate = new Date(end);
  return `${startDate.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} - ${endDate.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`;
};

const styles = StyleSheet.create({
  listContent: {
    gap: spacing.md,
    paddingBottom: spacing.xl,
  },
  card: {
    gap: spacing.xs,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  cardType: {
    color: palette.primary,
    fontFamily: typography.semibold,
  },
  cardTime: {
    color: palette.textSecondary,
    fontFamily: typography.medium,
  },
  cardTitle: {
    fontSize: 18,
    fontFamily: typography.semibold,
    color: palette.text,
  },
  cardLocation: {
    color: palette.textSecondary,
    fontFamily: typography.regular,
  },
  link: {
    color: palette.primary,
    fontFamily: typography.semibold,
  },
  actionButton: {
    marginTop: spacing.lg,
    borderRadius: radii.xl,
    overflow: 'hidden',
    ...shadows.md,
  },
  actionButtonGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.md,
    gap: spacing.sm,
  },
  actionButtonText: {
    color: '#fff',
    fontFamily: typography.semibold,
    fontSize: 16,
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
    gap: spacing.sm,
  },
  modalTitle: {
    fontSize: 24,
    fontFamily: typography.bold,
    color: '#fff',
    textAlign: 'center',
  },
  modalSubtitle: {
    fontSize: 14,
    fontFamily: typography.medium,
    color: 'rgba(255, 255, 255, 0.9)',
    textAlign: 'center',
    lineHeight: 20,
  },
  breaksList: {
    padding: spacing.xl,
    gap: spacing.md,
  },
  breakOption: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.md,
    borderRadius: radii.xl,
    borderWidth: 2,
    borderColor: palette.border,
    backgroundColor: palette.surface,
    gap: spacing.md,
  },
  breakOptionSelected: {
    borderColor: palette.primary,
    backgroundColor: palette.primary + '10',
  },
  breakIconContainer: {
    width: 50,
    height: 50,
    borderRadius: radii.lg,
    backgroundColor: palette.primary + '20',
    alignItems: 'center',
    justifyContent: 'center',
  },
  breakIconContainerSelected: {
    backgroundColor: palette.primary,
  },
  breakContent: {
    flex: 1,
  },
  breakTitle: {
    fontSize: 16,
    fontFamily: typography.semibold,
    color: palette.text,
    marginBottom: spacing.xxs,
  },
  breakDuration: {
    fontSize: 13,
    fontFamily: typography.regular,
    color: palette.textSecondary,
  },
  modalActions: {
    padding: spacing.xl,
    paddingTop: 0,
  },
  scheduleButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: palette.success,
    borderRadius: radii.xl,
    paddingVertical: spacing.md,
    gap: spacing.sm,
    ...shadows.md,
  },
  scheduleButtonDisabled: {
    backgroundColor: palette.textMuted,
    opacity: 0.5,
  },
  scheduleButtonText: {
    color: '#fff',
    fontFamily: typography.semibold,
    fontSize: 16,
  },
});
