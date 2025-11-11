import { useMemo } from 'react';
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { AgendaStackParamList } from '../../core/navigation/MainNavigator';
import { AgendaStackRoutes } from '../../core/navigation/routes';
import { ScreenContainer } from '../../components/layout/ScreenContainer';
import { SectionHeader } from '../../components/layout/SectionHeader';
import { palette, radii, spacing, typography } from '../../styles/theme';
import { Surface } from '../../components/layout/Surface';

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

export const AgendaScreen = ({ navigation }: Props) => {
  const nextEvent = useMemo(() => events[0], []);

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

      <TouchableOpacity style={styles.actionButton}>
        <Text style={styles.actionButtonText}>Solicitar pausa sugerida</Text>
      </TouchableOpacity>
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
    backgroundColor: palette.primary,
    borderRadius: radii.lg,
    paddingVertical: spacing.md,
    alignItems: 'center',
  },
  actionButtonText: {
    color: '#fff',
    fontFamily: typography.semibold,
  },
});
