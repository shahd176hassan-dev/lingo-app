import { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Droplets, Dumbbell, Plus, Minus, Check, Flame, Trophy } from 'lucide-react-native';
import { colors, typography, spacing, radius } from '@/lib/theme';
import { ScreenHeader } from '@/components/ScreenHeader';
import { supabase, type DailyProgress } from '@/lib/supabase';
import { useLanguage } from '@/lib/LanguageContext';

function todayStr() {
  return new Date().toISOString().split('T')[0];
}

export default function RoutineScreen() {
  const { t } = useLanguage();
  const [progress, setProgress] = useState<DailyProgress | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadProgress = useCallback(async () => {
    const today = todayStr();
    const { data, error } = await supabase
      .from('daily_progress')
      .select('*')
      .eq('date', today)
      .maybeSingle();

    if (error) {
      setError(t('routine.errorLoad'));
      setLoading(false);
      return;
    }

    if (data) {
      setProgress(data as DailyProgress);
      setLoading(false);
      return;
    }

    const { data: created, error: createError } = await supabase
      .from('daily_progress')
      .insert({ date: today })
      .select()
      .single();

    if (createError) {
      setError(t('routine.errorStart'));
      setLoading(false);
      return;
    }

    setProgress(created as DailyProgress);
    setLoading(false);
  }, [t]);

  useEffect(() => {
    loadProgress();
  }, [loadProgress]);

  const updateProgress = async (patch: Partial<DailyProgress>) => {
    if (!progress) return;
    const { data, error } = await supabase
      .from('daily_progress')
      .update(patch)
      .eq('id', progress.id)
      .select()
      .single();
    if (error) {
      setError(t('routine.errorSave'));
      return;
    }
    setProgress(data as DailyProgress);
  };

  const adjustWater = (delta: number) => {
    if (!progress) return;
    const next = Math.max(0, Math.min(progress.water_goal, progress.water_cups + delta));
    updateProgress({ water_cups: next });
  };

  const toggleWorkout = () => {
    if (!progress) return;
    updateProgress({ workout_done: !progress.workout_done });
  };

  const advanceChallenge = () => {
    if (!progress) return;
    if (progress.challenge_day < 30) {
      updateProgress({ challenge_day: progress.challenge_day + 1 });
    }
  };

  if (loading) {
    return (
      <SafeAreaView style={styles.container} edges={['top']}>
        <ScreenHeader title={t('routine.title')} subtitle={t('routine.subtitle')} />
        <View style={styles.loadingWrap}>
          <ActivityIndicator size="large" color={colors.pink[400]} />
        </View>
      </SafeAreaView>
    );
  }

  const challengeComplete = progress?.challenge_day === 30;

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        <ScreenHeader title={t('routine.title')} subtitle={t('routine.subtitle')} />

        {error && (
          <View style={styles.errorBox}>
            <Text style={styles.errorText}>{error}</Text>
          </View>
        )}

        {progress && (
          <>
            <View style={styles.card}>
              <View style={styles.challengeHeader}>
                <View style={styles.challengeHeaderLeft}>
                  <Flame size={20} color={colors.pink[400]} strokeWidth={2} />
                  <Text style={styles.cardTitle}>{t('routine.challenge')}</Text>
                </View>
                <Text style={styles.challengeDay}>
                  {t('routine.dayFormat', { day: progress.challenge_day, total: 30 })}
                </Text>
              </View>

              <View style={styles.progressTrack}>
                <View
                  style={[
                    styles.progressFill,
                    { width: `${(progress.challenge_day / 30) * 100}%` },
                  ]}
                />
              </View>

              <View style={styles.dayGrid}>
                {Array.from({ length: 30 }, (_, i) => i + 1).map((day) => (
                  <View
                    key={day}
                    style={[
                      styles.dayCell,
                      day <= progress.challenge_day && styles.dayCellDone,
                      day === progress.challenge_day && styles.dayCellCurrent,
                    ]}>
                    {day <= progress.challenge_day ? (
                      <Check size={10} color={colors.textPrimary} strokeWidth={3} />
                    ) : (
                      <Text
                        style={[
                          styles.dayCellText,
                          day === progress.challenge_day && styles.dayCellTextCurrent,
                        ]}>
                        {day}
                      </Text>
                    )}
                  </View>
                ))}
              </View>

              {challengeComplete ? (
                <View style={styles.completeBox}>
                  <Trophy size={20} color={colors.pink[400]} strokeWidth={2} />
                  <Text style={styles.completeText}>{t('routine.challengeComplete')}</Text>
                </View>
              ) : (
                <Pressable style={styles.advanceButton} onPress={advanceChallenge}>
                  <Text style={styles.advanceButtonText}>{t('routine.markComplete')}</Text>
                  <Check size={16} color={colors.textPrimary} strokeWidth={2} />
                </Pressable>
              )}
            </View>

            <View style={styles.card}>
              <View style={styles.cardHeaderRow}>
                <Droplets size={20} color={colors.pink[400]} strokeWidth={2} />
                <Text style={styles.cardTitle}>{t('routine.waterIntake')}</Text>
              </View>
              <Text style={styles.cardDescription}>
                {progress.water_cups >= progress.water_goal
                  ? t('routine.goalReached')
                  : t('routine.cupsToGo', { n: progress.water_goal - progress.water_cups })}
              </Text>

              <View style={styles.waterRow}>
                <Pressable style={styles.waterBtn} onPress={() => adjustWater(-1)}>
                  <Minus size={18} color={colors.textPrimary} strokeWidth={2} />
                </Pressable>

                <View style={styles.waterDisplay}>
                  <Text style={styles.waterCount}>{progress.water_cups}</Text>
                  <Text style={styles.waterGoal}>
                    {t('routine.cupsCount', { n: progress.water_goal })}
                  </Text>
                </View>

                <Pressable style={styles.waterBtn} onPress={() => adjustWater(1)}>
                  <Plus size={18} color={colors.textPrimary} strokeWidth={2} />
                </Pressable>
              </View>

              <View style={styles.cupRow}>
                {Array.from({ length: progress.water_goal }, (_, i) => (
                  <View
                    key={i}
                    style={[
                      styles.cup,
                      i < progress.water_cups && styles.cupFilled,
                    ]}
                  />
                ))}
              </View>
            </View>

            <View style={styles.card}>
              <View style={styles.cardHeaderRow}>
                <Dumbbell size={20} color={colors.pink[400]} strokeWidth={2} />
                <Text style={styles.cardTitle}>{t('routine.workout')}</Text>
              </View>
              <Text style={styles.cardDescription}>
                {progress.workout_done
                  ? t('routine.workoutDone')
                  : t('routine.workoutPending')}
              </Text>

              <Pressable
                style={[styles.workoutToggle, progress.workout_done && styles.workoutToggleDone]}
                onPress={toggleWorkout}>
                <Text style={styles.workoutToggleText}>
                  {progress.workout_done ? t('routine.markComplete') : t('routine.markAsDone')}
                </Text>
                {progress.workout_done && (
                  <Check size={18} color={colors.textPrimary} strokeWidth={2} />
                )}
              </Pressable>
            </View>

            <View style={{ height: 40 }} />
          </>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scrollContent: {
    paddingBottom: spacing.xxl,
  },
  loadingWrap: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: spacing.xxl,
  },
  errorBox: {
    marginHorizontal: spacing.lg,
    marginBottom: spacing.md,
    backgroundColor: colors.error + '22',
    borderRadius: radius.md,
    padding: spacing.md,
  },
  errorText: {
    fontFamily: typography.fontFamilyRegular,
    fontSize: typography.bodySmall.fontSize,
    color: colors.error,
  },
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: spacing.md,
    marginHorizontal: spacing.lg,
    marginBottom: spacing.md,
  },
  cardHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginBottom: 4,
  },
  challengeHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  challengeHeaderLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  cardTitle: {
    fontFamily: typography.fontFamilyBold,
    fontSize: typography.h4.fontSize,
    color: colors.textPrimary,
  },
  challengeDay: {
    fontFamily: typography.fontFamilyBold,
    fontSize: 13,
    color: colors.pink[400],
  },
  cardDescription: {
    fontFamily: typography.fontFamilyRegular,
    fontSize: typography.caption.fontSize,
    color: colors.textSecondary,
    marginBottom: spacing.md,
  },
  progressTrack: {
    height: 6,
    backgroundColor: colors.dark[800],
    borderRadius: radius.pill,
    marginBottom: spacing.md,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: colors.pink[500],
    borderRadius: radius.pill,
  },
  dayGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    marginBottom: spacing.md,
  },
  dayCell: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: colors.dark[800],
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: colors.dark[600],
  },
  dayCellDone: {
    backgroundColor: colors.pink[500],
    borderColor: colors.pink[500],
  },
  dayCellCurrent: {
    borderColor: colors.pink[400],
    borderWidth: 2,
  },
  dayCellText: {
    fontFamily: typography.fontFamilyMedium,
    fontSize: 10,
    color: colors.dark[300],
  },
  dayCellTextCurrent: {
    color: colors.pink[400],
  },
  advanceButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    backgroundColor: colors.pink[500],
    borderRadius: radius.pill,
    paddingVertical: 12,
  },
  advanceButtonText: {
    fontFamily: typography.fontFamilyBold,
    fontSize: 14,
    color: colors.textPrimary,
  },
  completeBox: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    backgroundColor: colors.pink[500] + '22',
    borderRadius: radius.pill,
    paddingVertical: 12,
  },
  completeText: {
    fontFamily: typography.fontFamilyBold,
    fontSize: 14,
    color: colors.pink[400],
  },
  waterRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.md,
  },
  waterBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.pink[500],
    alignItems: 'center',
    justifyContent: 'center',
  },
  waterDisplay: {
    alignItems: 'center',
  },
  waterCount: {
    fontFamily: typography.fontFamilyBold,
    fontSize: 32,
    color: colors.textPrimary,
  },
  waterGoal: {
    fontFamily: typography.fontFamilyRegular,
    fontSize: typography.caption.fontSize,
    color: colors.textSecondary,
  },
  cupRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  cup: {
    width: 18,
    height: 24,
    borderRadius: radius.sm,
    borderWidth: 1,
    borderColor: colors.dark[600],
    backgroundColor: colors.dark[800],
  },
  cupFilled: {
    backgroundColor: colors.pink[400],
    borderColor: colors.pink[400],
  },
  workoutToggle: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    backgroundColor: colors.dark[800],
    borderRadius: radius.pill,
    paddingVertical: 14,
    borderWidth: 1,
    borderColor: colors.dark[600],
  },
  workoutToggleDone: {
    backgroundColor: colors.pink[500],
    borderColor: colors.pink[500],
  },
  workoutToggleText: {
    fontFamily: typography.fontFamilyBold,
    fontSize: 15,
    color: colors.textPrimary,
  },
});
