import { useEffect, useState } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { teamService, TeamMember } from '../../services/modules/teamService';
import { ScreenContainer } from '../../components/layout/ScreenContainer';
import { SectionHeader } from '../../components/layout/SectionHeader';
import { palette, radii, spacing, typography, shadows } from '../../styles/theme';
import { useUIStore } from '../../store/uiStore';
import { Surface } from '../../components/layout/Surface';

export const TeamScreen = () => {
  const [members, setMembers] = useState<TeamMember[]>([]);
  const { setLoading, setError } = useUIStore();

  useEffect(() => {
    const fetchMembers = async () => {
      setLoading(true);
      try {
        const data = await teamService.members();
        setMembers(data);
      } catch (error) {
        setError('Não foi possível carregar os integrantes do time.');
      } finally {
        setLoading(false);
      }
    };

    fetchMembers();
  }, [setError, setLoading]);

  const renderItem = ({ item }: { item: TeamMember }) => (
    <Surface style={styles.card} elevation="sm">
      <LinearGradient
        colors={['#F8FAFC', '#EFF6FF']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.avatarPlaceholder}
      >
        <Text style={styles.avatarText}>{item.name.charAt(0).toUpperCase()}</Text>
      </LinearGradient>
      <View style={styles.info}>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.role}>{item.role}</Text>
        {item.wellbeingIndex !== undefined ? (
          <View style={styles.wellbeingContainer}>
            <View style={styles.wellbeingBar}>
              <View
                style={[
                  styles.wellbeingProgress,
                  { width: `${item.wellbeingIndex}%`, backgroundColor: getWellbeingColor(item.wellbeingIndex) },
                ]}
              />
            </View>
            <Text style={styles.wellbeing}>{item.wellbeingIndex}/100</Text>
          </View>
        ) : null}
      </View>
      <View style={[styles.statusDot, statusColor(item.status)]} />
    </Surface>
  );

  return (
    <ScreenContainer>
      <SectionHeader title="Time WorkWell" subtitle="Visão geral dos colegas e alertas de bem-estar" />
      <FlatList
        data={members}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.listContent}
      />
    </ScreenContainer>
  );
};

const statusColor = (status?: TeamMember['status']) => {
  switch (status) {
    case 'online':
      return { backgroundColor: palette.success };
    case 'busy':
      return { backgroundColor: palette.warning };
    default:
      return { backgroundColor: palette.muted };
  }
};

const getWellbeingColor = (index: number) => {
  if (index >= 75) return palette.success;
  if (index >= 50) return palette.warning;
  return palette.danger;
};

const styles = StyleSheet.create({
  listContent: {
    gap: spacing.md,
    paddingBottom: spacing['3xl'],
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.base,
  },
  avatarPlaceholder: {
    width: 60,
    height: 60,
    borderRadius: radii.lg,
    alignItems: 'center',
    justifyContent: 'center',
    ...shadows.sm,
  },
  avatarText: {
    fontSize: typography.sizes['2xl'],
    fontFamily: typography.bold,
    color: palette.primary,
  },
  info: {
    flex: 1,
    gap: spacing.xs,
  },
  name: {
    fontSize: typography.sizes.base,
    fontFamily: typography.bold,
    color: palette.text,
    letterSpacing: typography.letterSpacing.tight,
  },
  role: {
    fontSize: typography.sizes.sm,
    color: palette.textSecondary,
    fontFamily: typography.medium,
  },
  wellbeingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginTop: spacing.xxs,
  },
  wellbeingBar: {
    flex: 1,
    height: 6,
    backgroundColor: palette.backgroundAlt,
    borderRadius: radii.full,
    overflow: 'hidden',
  },
  wellbeingProgress: {
    height: '100%',
    borderRadius: radii.full,
  },
  wellbeing: {
    fontSize: typography.sizes.xs,
    color: palette.text,
    fontFamily: typography.bold,
    minWidth: 42,
  },
  statusDot: {
    width: 14,
    height: 14,
    borderRadius: radii.full,
    borderWidth: 2,
    borderColor: palette.surface,
    ...shadows.xs,
  },
});
