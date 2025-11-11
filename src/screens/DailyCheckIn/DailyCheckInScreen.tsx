import { useState } from 'react';
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { ScreenContainer } from '../../components/layout/ScreenContainer';
import { SectionHeader } from '../../components/layout/SectionHeader';
import { useCheckIns } from '../../hooks/useCheckIns';
import { palette, radii, spacing, typography } from '../../styles/theme';
import { Surface } from '../../components/layout/Surface';
import { Chip } from '../../components/layout/Chip';
import { PrimaryButton } from '../../components/buttons/PrimaryButton';

const moods = [20, 40, 60, 80, 100];
const activities = [
  'Foquei nas prioridades',
  'Participei de reuniões',
  'Realizei pausas',
  'Completei exercícios',
  'Compartilhei feedback',
];

export const DailyCheckInScreen = () => {
  const { createCheckIn } = useCheckIns();
  const [mood, setMood] = useState<number | null>(80);
  const [energyLevel, setEnergyLevel] = useState<number | null>(60);
  const [notes, setNotes] = useState('');
  const [selectedActivities, setSelectedActivities] = useState<string[]>(['Foquei nas prioridades']);
  const [submitted, setSubmitted] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');

  const toggleActivity = (activity: string) => {
    setSelectedActivities((prev) =>
      prev.includes(activity) ? prev.filter((item) => item !== activity) : [...prev, activity]
    );
  };

  const isValid = mood !== null && energyLevel !== null;

  const handleSubmit = async () => {
    if (!isValid) {
      setSubmitted(true);
      return;
    }

    await createCheckIn({
      mood: mood as number,
      energyLevel: energyLevel as number,
      notes,
      activitiesCompleted: selectedActivities,
    });

    setMood(80);
    setEnergyLevel(60);
    setNotes('');
    setSelectedActivities(['Foquei nas prioridades']);
    setSubmitted(false);
    setSuccessMessage('Check-in registrado com sucesso!');
    setTimeout(() => setSuccessMessage(''), 4000);
  };

  return (
    <ScreenContainer scrollable>
      <SectionHeader
        title="Como você está hoje?"
        subtitle="Leva menos de um minuto para compartilhar seu estado e receber recomendações da IA"
      />

      <Surface style={styles.card}>
        <Text style={styles.sectionTitle}>Humor geral</Text>
        <Text style={styles.sectionSubtitle}>Escolha o nível que melhor representa como você está se sentindo.</Text>
        <View style={styles.chipRow}>
          {moods.map((option) => (
            <Chip
              key={option}
              label={`${option}`}
              active={mood === option}
              onPress={() => setMood(option)}
            />
          ))}
        </View>
        {submitted && mood === null ? <Text style={styles.validation}>Selecione seu humor de hoje.</Text> : null}
      </Surface>

      <Surface style={styles.card}>
        <Text style={styles.sectionTitle}>Nível de energia</Text>
        <Text style={styles.sectionSubtitle}>Como está sua disposição para as próximas horas?</Text>
        <View style={styles.chipRow}>
          {moods.map((option) => (
            <Chip
              key={option}
              label={`${option}`}
              active={energyLevel === option}
              onPress={() => setEnergyLevel(option)}
            />
          ))}
        </View>
        {submitted && energyLevel === null ? <Text style={styles.validation}>Conte-nos seu nível de energia.</Text> : null}
      </Surface>

      <Surface style={styles.card}>
        <Text style={styles.sectionTitle}>Atividades completadas</Text>
        <Text style={styles.sectionSubtitle}>Sinalize o que ajudou na sua rotina hoje.</Text>
        <View style={styles.activityList}>
          {activities.map((activity) => (
            <TouchableOpacity
              key={activity}
              style={[styles.activityRow, selectedActivities.includes(activity) && styles.activityRowSelected]}
              onPress={() => toggleActivity(activity)}
            >
              <View style={[styles.checkbox, selectedActivities.includes(activity) && styles.checkboxSelected]} />
              <Text style={styles.activityLabel}>{activity}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </Surface>

      <Surface style={styles.card}>
        <Text style={styles.sectionTitle}>Observações</Text>
        <TextInput
          style={styles.textArea}
          multiline
          numberOfLines={4}
          placeholder="Compartilhe algo que a equipe ou a IA deva saber."
          placeholderTextColor={palette.muted}
          value={notes}
          onChangeText={setNotes}
        />
      </Surface>

      {successMessage ? <Text style={styles.success}>{successMessage}</Text> : null}

      <PrimaryButton title="Enviar check-in" onPress={handleSubmit} />
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  card: {
    gap: spacing.base,
  },
  sectionTitle: {
    fontFamily: typography.bold,
    fontSize: typography.sizes.lg,
    color: palette.text,
    letterSpacing: typography.letterSpacing.tight,
  },
  sectionSubtitle: {
    fontFamily: typography.regular,
    fontSize: typography.sizes.sm,
    color: palette.textSecondary,
    lineHeight: typography.sizes.sm * typography.lineHeights.relaxed,
  },
  chipRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  activityList: {
    gap: spacing.sm,
  },
  activityRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    padding: spacing.base,
    borderRadius: radii.lg,
    borderWidth: 1.5,
    borderColor: palette.border,
    backgroundColor: palette.surface,
  },
  activityRowSelected: {
    borderColor: palette.primary,
    backgroundColor: palette.primaryLight + '10',
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: radii.sm,
    borderWidth: 2,
    borderColor: palette.border,
  },
  checkboxSelected: {
    backgroundColor: palette.primary,
    borderColor: palette.primary,
  },
  activityLabel: {
    flex: 1,
    fontFamily: typography.medium,
    fontSize: typography.sizes.sm,
    color: palette.text,
  },
  textArea: {
    minHeight: 140,
    borderRadius: radii.lg,
    borderWidth: 2,
    borderColor: palette.border,
    padding: spacing.base,
    backgroundColor: palette.surface,
    textAlignVertical: 'top',
    fontFamily: typography.regular,
    fontSize: typography.sizes.base,
    color: palette.text,
    lineHeight: typography.sizes.base * typography.lineHeights.relaxed,
  },
  validation: {
    color: palette.danger,
    fontFamily: typography.semibold,
    fontSize: typography.sizes.xs,
  },
  success: {
    color: palette.success,
    fontFamily: typography.bold,
    fontSize: typography.sizes.base,
    textAlign: 'center',
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.base,
    backgroundColor: palette.success + '15',
    borderRadius: radii.lg,
    borderWidth: 1,
    borderColor: palette.success + '30',
  },
});
