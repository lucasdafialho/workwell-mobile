import { useMemo, useState } from 'react';
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { ScreenContainer } from '../../components/layout/ScreenContainer';
import { SectionHeader } from '../../components/layout/SectionHeader';
import { palette, radii, spacing, typography } from '../../styles/theme';
import { Chip } from '../../components/layout/Chip';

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

  const filteredResources = useMemo(() => {
    if (selectedCategory === 'todos') {
      return resources;
    }
    return resources.filter((resource) => resource.category === selectedCategory);
  }, [selectedCategory]);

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
            <TouchableOpacity style={styles.cardButton}>
              <Text style={styles.cardButtonText}>Iniciar agora</Text>
            </TouchableOpacity>
          </LinearGradient>
        )}
      />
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
  cardButtonText: {
    color: '#fff',
    fontFamily: typography.semibold,
  },
});
