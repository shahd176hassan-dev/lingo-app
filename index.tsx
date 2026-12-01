import { useState, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  Modal,
  TextInput,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Search, X, Dumbbell, Flame, Weight, Heart, Activity, Layers } from 'lucide-react-native';
import { colors, typography, spacing, radius } from '@/lib/theme';
import { LanguageToggle } from '@/components/LanguageToggle';
import { ExerciseAnimation } from '@/components/ExerciseAnimation';
import { BannerAd } from '@/components/BannerAd';
import { useLanguage } from '@/lib/LanguageContext';
import {
  exercises,
  muscleGroups,
  goalCategories,
  type Exercise,
  type MuscleGroup,
  type GoalCategory,
} from '@/lib/exerciseData';

const muscleIcons: Record<MuscleGroup, React.ReactNode> = {
  chest: <Dumbbell size={15} color={colors.pink[400]} strokeWidth={2} />,
  abs: <Activity size={15} color={colors.pink[400]} strokeWidth={2} />,
  glutes: <Heart size={15} color={colors.pink[400]} strokeWidth={2} />,
  legs: <Layers size={15} color={colors.pink[400]} strokeWidth={2} />,
  calves: <Weight size={15} color={colors.pink[400]} strokeWidth={2} />,
};

const goalIcons: Record<GoalCategory, React.ReactNode> = {
  fatburn: <Flame size={15} color={colors.pink[400]} strokeWidth={2} />,
  bulk: <Weight size={15} color={colors.pink[400]} strokeWidth={2} />,
  fitness: <Heart size={15} color={colors.pink[400]} strokeWidth={2} />,
  cardio: <Activity size={15} color={colors.pink[400]} strokeWidth={2} />,
};

export default function WorkoutsScreen() {
  const { t } = useLanguage();
  const [muscleFilter, setMuscleFilter] = useState<MuscleGroup | null>(null);
  const [goalFilter, setGoalFilter] = useState<GoalCategory | null>(null);
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState<Exercise | null>(null);

  const filtered = useMemo(() => {
    return exercises.filter((ex) => {
      if (muscleFilter && ex.muscleGroup !== muscleFilter) return false;
      if (goalFilter && !ex.goals.includes(goalFilter)) return false;
      if (search.trim()) {
        const name = t(ex.nameKey).toLowerCase();
        if (!name.includes(search.trim().toLowerCase())) return false;
      }
      return true;
    });
  }, [muscleFilter, goalFilter, search, t]);

  const grouped = useMemo(() => {
    const map = new Map<MuscleGroup, Exercise[]>();
    for (const ex of filtered) {
      const arr = map.get(ex.muscleGroup) ?? [];
      arr.push(ex);
      map.set(ex.muscleGroup, arr);
    }
    return map;
  }, [filtered]);

  const clearFilters = () => {
    setMuscleFilter(null);
    setGoalFilter(null);
    setSearch('');
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled">
        <View style={styles.headerRow}>
          <View style={styles.headerLeft}>
            <Text style={styles.headerTitle}>{t('workouts.title')}</Text>
            <Text style={styles.headerSubtitle}>{t('workouts.subtitle')}</Text>
          </View>
          <LanguageToggle />
        </View>

        {/* Search */}
        <View style={styles.searchWrap}>
          <Search size={16} color={colors.dark[400]} strokeWidth={2} />
          <TextInput
            style={styles.searchInput}
            value={search}
            onChangeText={setSearch}
            placeholder={t('workouts.searchPlaceholder')}
            placeholderTextColor={colors.dark[400]}
          />
          {search.length > 0 && (
            <Pressable onPress={() => setSearch('')}>
              <X size={16} color={colors.dark[400]} strokeWidth={2} />
            </Pressable>
          )}
        </View>

        {/* Muscle group filters */}
        <Text style={styles.filterLabel}>{t('workouts.muscleGroups')}</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filterScroll}>
          <FilterChip
            label={t('workouts.allExercises')}
            active={muscleFilter === null}
            onPress={() => setMuscleFilter(null)}
          />
          {muscleGroups.map((mg) => (
            <FilterChip
              key={mg.id}
              label={t(mg.labelKey)}
              icon={muscleIcons[mg.id]}
              active={muscleFilter === mg.id}
              onPress={() => setMuscleFilter(muscleFilter === mg.id ? null : mg.id)}
            />
          ))}
        </ScrollView>

        {/* Goal category filters */}
        <Text style={styles.filterLabel}>{t('workouts.goalCategories')}</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filterScroll}>
          <FilterChip
            label={t('workouts.allExercises')}
            active={goalFilter === null}
            onPress={() => setGoalFilter(null)}
          />
          {goalCategories.map((gc) => (
            <FilterChip
              key={gc.id}
              label={t(gc.labelKey)}
              icon={goalIcons[gc.id]}
              active={goalFilter === gc.id}
              onPress={() => setGoalFilter(goalFilter === gc.id ? null : gc.id)}
            />
          ))}
        </ScrollView>

        {(muscleFilter || goalFilter || search) && (
          <Pressable style={styles.clearBtn} onPress={clearFilters}>
            <X size={14} color={colors.textSecondary} strokeWidth={2} />
            <Text style={styles.clearBtnText}>Clear filters</Text>
          </Pressable>
        )}

        {/* Results count */}
        <Text style={styles.resultCount}>
          {filtered.length} {filtered.length === 1 ? 'exercise' : 'exercises'}
        </Text>

        {/* Exercise list grouped by muscle */}
        {filtered.length === 0 ? (
          <View style={styles.emptyWrap}>
            <Text style={styles.emptyText}>{t('workouts.noResults')}</Text>
          </View>
        ) : (
          Array.from(grouped.entries()).map(([group, list]) => (
            <View key={group}>
              <View style={styles.groupHeader}>
                {muscleIcons[group]}
                <Text style={styles.groupTitle}>
                  {t(muscleGroups.find((mg) => mg.id === group)!.labelKey)}
                </Text>
                <Text style={styles.groupCount}>{list.length}</Text>
              </View>
              {list.map((ex) => (
                <ExerciseCard key={ex.id} exercise={ex} onPress={() => setSelected(ex)} />
              ))}
            </View>
          ))
        )}

        <View style={{ height: 40 }} />
      </ScrollView>

      <BannerAd />

      <ExerciseDetailModal exercise={selected} onClose={() => setSelected(null)} />
    </SafeAreaView>
  );
}

function FilterChip({
  label,
  icon,
  active,
  onPress,
}: {
  label: string;
  icon?: React.ReactNode;
  active: boolean;
  onPress: () => void;
}) {
  return (
    <Pressable
      style={[styles.chip, active && styles.chipActive]}
      onPress={onPress}>
      {icon}
      <Text style={[styles.chipText, active && styles.chipTextActive]}>{label}</Text>
    </Pressable>
  );
}

function ExerciseCard({
  exercise,
  onPress,
}: {
  exercise: Exercise;
  onPress: () => void;
}) {
  const { t } = useLanguage();

  return (
    <Pressable style={styles.exCard} onPress={onPress}>
      <View style={styles.exAnimationWrap}>
        <ExerciseAnimation type={exercise.movement} size={88} />
      </View>
      <View style={styles.exInfo}>
        <Text style={styles.exName}>{t(exercise.nameKey)}</Text>
        <View style={styles.exGoals}>
          {exercise.goals.slice(0, 3).map((g) => (
            <View key={g} style={styles.goalTag}>
              <Text style={styles.goalTagText}>{t(goalCategories.find((gc) => gc.id === g)!.labelKey)}</Text>
            </View>
          ))}
        </View>
        <Text style={styles.exMeta}>
          {t('workouts.sets', { n: exercise.sets })} · {t(exercise.repsKey)} · {exercise.rest}
        </Text>
      </View>
    </Pressable>
  );
}

function ExerciseDetailModal({
  exercise,
  onClose,
}: {
  exercise: Exercise | null;
  onClose: () => void;
}) {
  const { t } = useLanguage();

  return (
    <Modal
      visible={exercise !== null}
      animationType="slide"
      transparent
      onRequestClose={onClose}>
      <View style={styles.modalOverlay}>
        <View style={styles.modalContainer}>
          {exercise && (
            <>
              <View style={styles.modalBar} />
              <ScrollView showsVerticalScrollIndicator={false} style={styles.modalScroll}>
                <View style={styles.modalBody}>
                  <View style={styles.modalHeaderRow}>
                    <View style={{ flex: 1 }}>
                      <Text style={styles.modalTitle}>{t(exercise.nameKey)}</Text>
                      <View style={styles.modalMuscleRow}>
                        {muscleIcons[exercise.muscleGroup]}
                        <Text style={styles.modalMuscleText}>
                          {t(muscleGroups.find((mg) => mg.id === exercise.muscleGroup)!.labelKey)}
                        </Text>
                      </View>
                    </View>
                    <Pressable style={styles.modalCloseBtn} onPress={onClose}>
                      <X size={18} color={colors.textSecondary} strokeWidth={2} />
                    </Pressable>
                  </View>

                  {/* Large animation preview */}
                  <View style={styles.modalAnimWrap}>
                    <ExerciseAnimation type={exercise.movement} size={200} />
                  </View>

                  {/* Goal tags */}
                  <View style={styles.modalGoalsRow}>
                    {exercise.goals.map((g) => (
                      <View key={g} style={styles.modalGoalTag}>
                        {goalIcons[g]}
                        <Text style={styles.modalGoalTagText}>
                          {t(goalCategories.find((gc) => gc.id === g)!.labelKey)}
                        </Text>
                      </View>
                    ))}
                  </View>

                  {/* Stats */}
                  <View style={styles.statsRow}>
                    <StatBox label={t('workouts.sets', { n: exercise.sets }).replace(` ${exercise.sets}`, '')} value={String(exercise.sets)} />
                    <StatBox label={t('workouts.reps')} value={t(exercise.repsKey)} />
                    <StatBox label={t('workouts.rest')} value={exercise.rest} />
                  </View>

                  {/* How to perform */}
                  <Text style={styles.sectionTitle}>{t('workouts.howTo')}</Text>
                  <Text style={styles.descText}>{t(exercise.descKey)}</Text>

                  <View style={{ height: 40 }} />
                </View>
              </ScrollView>
            </>
          )}
        </View>
      </View>
    </Modal>
  );
}

function StatBox({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.statBox}>
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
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
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.lg,
    paddingBottom: spacing.sm,
  },
  headerLeft: {
    flex: 1,
  },
  headerTitle: {
    fontFamily: typography.fontFamilyBold,
    fontSize: typography.h1.fontSize,
    lineHeight: typography.h1.lineHeight,
    color: colors.textPrimary,
  },
  headerSubtitle: {
    fontFamily: typography.fontFamilyRegular,
    fontSize: typography.bodySmall.fontSize,
    lineHeight: typography.bodySmall.lineHeight,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },
  searchWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    paddingHorizontal: spacing.md,
    paddingVertical: 12,
    marginHorizontal: spacing.lg,
    marginBottom: spacing.md,
    borderWidth: 1,
    borderColor: colors.dark[600],
  },
  searchInput: {
    flex: 1,
    fontFamily: typography.fontFamilyRegular,
    fontSize: typography.bodySmall.fontSize,
    color: colors.textPrimary,
    padding: 0,
  },
  filterLabel: {
    fontFamily: typography.fontFamilyMedium,
    fontSize: typography.caption.fontSize,
    color: colors.textSecondary,
    paddingHorizontal: spacing.lg,
    marginBottom: 8,
  },
  filterScroll: {
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.md,
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: radius.pill,
    backgroundColor: colors.surface,
    marginRight: 8,
    borderWidth: 1,
    borderColor: colors.dark[600],
  },
  chipActive: {
    backgroundColor: colors.pink[500],
    borderColor: colors.pink[500],
  },
  chipText: {
    fontFamily: typography.fontFamilyMedium,
    fontSize: 13,
    color: colors.textSecondary,
  },
  chipTextActive: {
    color: colors.textPrimary,
  },
  clearBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    alignSelf: 'flex-start',
    paddingHorizontal: spacing.lg,
    paddingVertical: 6,
  },
  clearBtnText: {
    fontFamily: typography.fontFamilyMedium,
    fontSize: 12,
    color: colors.textSecondary,
  },
  resultCount: {
    fontFamily: typography.fontFamilyRegular,
    fontSize: typography.caption.fontSize,
    color: colors.textMuted,
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.sm,
  },
  emptyWrap: {
    alignItems: 'center',
    paddingVertical: spacing.xxl,
  },
  emptyText: {
    fontFamily: typography.fontFamilyRegular,
    fontSize: typography.bodySmall.fontSize,
    color: colors.textSecondary,
  },
  groupHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
    paddingBottom: spacing.sm,
  },
  groupTitle: {
    flex: 1,
    fontFamily: typography.fontFamilyBold,
    fontSize: typography.h4.fontSize,
    color: colors.textPrimary,
  },
  groupCount: {
    fontFamily: typography.fontFamilyMedium,
    fontSize: 13,
    color: colors.textMuted,
  },
  exCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: spacing.md,
    marginHorizontal: spacing.lg,
    marginBottom: spacing.sm,
  },
  exAnimationWrap: {
    width: 88,
    height: 88,
    borderRadius: radius.md,
    backgroundColor: colors.dark[800],
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  exInfo: {
    flex: 1,
  },
  exName: {
    fontFamily: typography.fontFamilyBold,
    fontSize: typography.body.fontSize,
    color: colors.textPrimary,
    marginBottom: 6,
  },
  exGoals: {
    flexDirection: 'row',
    gap: 5,
    marginBottom: 6,
    flexWrap: 'wrap',
  },
  goalTag: {
    backgroundColor: colors.pink[500] + '22',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: radius.pill,
  },
  goalTagText: {
    fontFamily: typography.fontFamilyMedium,
    fontSize: 10,
    color: colors.pink[400],
  },
  exMeta: {
    fontFamily: typography.fontFamilyRegular,
    fontSize: typography.caption.fontSize,
    color: colors.textSecondary,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.6)',
    justifyContent: 'flex-end',
  },
  modalContainer: {
    maxHeight: '90%',
    backgroundColor: colors.dark[900],
    borderTopLeftRadius: radius.xl,
    borderTopRightRadius: radius.xl,
    overflow: 'hidden',
  },
  modalBar: {
    width: 40,
    height: 4,
    borderRadius: 2,
    backgroundColor: colors.dark[600],
    alignSelf: 'center',
    marginTop: spacing.sm,
  },
  modalScroll: {
    flex: 1,
  },
  modalBody: {
    padding: spacing.lg,
  },
  modalHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: spacing.md,
  },
  modalTitle: {
    fontFamily: typography.fontFamilyBold,
    fontSize: typography.h2.fontSize,
    lineHeight: typography.h2.lineHeight,
    color: colors.textPrimary,
  },
  modalMuscleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 6,
  },
  modalMuscleText: {
    fontFamily: typography.fontFamilyMedium,
    fontSize: typography.bodySmall.fontSize,
    color: colors.pink[400],
  },
  modalCloseBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalAnimWrap: {
    alignItems: 'center',
    paddingVertical: spacing.lg,
    backgroundColor: colors.dark[800],
    borderRadius: radius.lg,
    marginBottom: spacing.md,
  },
  modalGoalsRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: spacing.md,
    flexWrap: 'wrap',
  },
  modalGoalTag: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: colors.pink[500] + '22',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: radius.pill,
  },
  modalGoalTagText: {
    fontFamily: typography.fontFamilyMedium,
    fontSize: 12,
    color: colors.pink[400],
  },
  statsRow: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginBottom: spacing.md,
  },
  statBox: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    paddingVertical: spacing.md,
  },
  statValue: {
    fontFamily: typography.fontFamilyBold,
    fontSize: 16,
    color: colors.textPrimary,
  },
  statLabel: {
    fontFamily: typography.fontFamilyRegular,
    fontSize: 11,
    color: colors.textSecondary,
    marginTop: 2,
  },
  sectionTitle: {
    fontFamily: typography.fontFamilyBold,
    fontSize: typography.h4.fontSize,
    color: colors.textPrimary,
    marginBottom: spacing.sm,
  },
  descText: {
    fontFamily: typography.fontFamilyRegular,
    fontSize: typography.bodySmall.fontSize,
    lineHeight: typography.bodySmall.lineHeight * 1.5,
    color: colors.textSecondary,
  },
});
