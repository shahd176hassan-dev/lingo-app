import { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  TextInput,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  Calculator,
  TrendingDown,
  TrendingUp,
  Utensils,
  Droplets,
  Apple,
  Carrot,
  Fish,
  Nut,
  IceCream2,
} from 'lucide-react-native';
import { colors, typography, spacing, radius } from '@/lib/theme';
import { ScreenHeader } from '@/components/ScreenHeader';
import { useLanguage } from '@/lib/LanguageContext';
import type { TranslationKey } from '@/lib/i18n';

type Activity = 'low' | 'moderate' | 'high';
type Goal = 'lose' | 'maintain' | 'gain';

const activityMultipliers: Record<Activity, number> = {
  low: 1.3,
  moderate: 1.55,
  high: 1.725,
};

export default function NutritionScreen() {
  const { t } = useLanguage();
  const [weight, setWeight] = useState('');
  const [height, setHeight] = useState('');
  const [age, setAge] = useState('');
  const [activity, setActivity] = useState<Activity>('moderate');
  const [goal, setGoal] = useState<Goal>('maintain');
  const [result, setResult] = useState<number | null>(null);

  const calculate = () => {
    const w = parseFloat(weight);
    const h = parseFloat(height);
    const a = parseInt(age, 10);
    if (!w || !h || !a) return;

    const bmr = 10 * w + 6.25 * h - 5 * a - 161;
    const tdee = bmr * activityMultipliers[activity];

    let target = tdee;
    if (goal === 'lose') target = tdee - 500;
    if (goal === 'gain') target = tdee + 400;

    setResult(Math.round(target));
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'web' ? undefined : 'padding'}
        style={{ flex: 1 }}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}>
          <ScreenHeader title={t('nutrition.title')} subtitle={t('nutrition.subtitle')} />

          <View style={styles.card}>
            <View style={styles.cardHeaderRow}>
              <Calculator size={20} color={colors.pink[400]} strokeWidth={2} />
              <Text style={styles.cardTitle}>{t('nutrition.calculator')}</Text>
            </View>
            <Text style={styles.cardDescription}>{t('nutrition.calculatorDesc')}</Text>

            <View style={styles.inputRow}>
              <InputField label={t('nutrition.weight')} value={weight} onChange={setWeight} />
              <InputField label={t('nutrition.height')} value={height} onChange={setHeight} />
              <InputField label={t('nutrition.age')} value={age} onChange={setAge} />
            </View>

            <Text style={styles.fieldLabel}>{t('nutrition.activityLevel')}</Text>
            <View style={styles.optionRow}>
              <OptionChip label={t('nutrition.low')} active={activity === 'low'} onPress={() => setActivity('low')} />
              <OptionChip label={t('nutrition.moderate')} active={activity === 'moderate'} onPress={() => setActivity('moderate')} />
              <OptionChip label={t('nutrition.high')} active={activity === 'high'} onPress={() => setActivity('high')} />
            </View>

            <Text style={styles.fieldLabel}>{t('nutrition.yourGoal')}</Text>
            <View style={styles.optionRow}>
              <GoalChip
                label={t('nutrition.lose')}
                icon={<TrendingDown size={14} color={colors.textPrimary} strokeWidth={2} />}
                active={goal === 'lose'}
                onPress={() => setGoal('lose')}
              />
              <GoalChip
                label={t('nutrition.maintain')}
                icon={<Utensils size={14} color={colors.textPrimary} strokeWidth={2} />}
                active={goal === 'maintain'}
                onPress={() => setGoal('maintain')}
              />
              <GoalChip
                label={t('nutrition.gain')}
                icon={<TrendingUp size={14} color={colors.textPrimary} strokeWidth={2} />}
                active={goal === 'gain'}
                onPress={() => setGoal('gain')}
              />
            </View>

            <Pressable style={styles.calcButton} onPress={calculate}>
              <Text style={styles.calcButtonText}>{t('nutrition.calculate')}</Text>
            </Pressable>

            {result !== null && (
              <View style={styles.resultBox}>
                <Text style={styles.resultLabel}>{t('nutrition.dailyTarget')}</Text>
                <Text style={styles.resultValue}>
                  {result.toLocaleString()} {t('unit.kcalShort')}
                </Text>
                <Text style={styles.resultHint}>
                  {goal === 'lose'
                    ? t('nutrition.loseHint')
                    : goal === 'gain'
                      ? t('nutrition.gainHint')
                      : t('nutrition.maintainHint')}
                </Text>
              </View>
            )}
          </View>

          <Text style={styles.sectionHeading}>{t('nutrition.dietGuides')}</Text>

          <DietGuideCard
            title={t('nutrition.weightLoss')}
            subtitle={t('nutrition.weightLossSub')}
            icon={<TrendingDown size={18} color={colors.pink[400]} strokeWidth={2} />}
            meals={[
              { icon: 'apple', nameKey: 'nutrition.breakfast', textKey: 'meal.wlBreakfast' },
              { icon: 'fish', nameKey: 'nutrition.lunch', textKey: 'meal.wlLunch' },
              { icon: 'carrot', nameKey: 'nutrition.snack', textKey: 'meal.wlSnack' },
              { icon: 'fish', nameKey: 'nutrition.dinner', textKey: 'meal.wlDinner' },
            ]}
          />

          <DietGuideCard
            title={t('nutrition.weightGain')}
            subtitle={t('nutrition.weightGainSub')}
            icon={<TrendingUp size={18} color={colors.pink[400]} strokeWidth={2} />}
            meals={[
              { icon: 'nut', nameKey: 'nutrition.breakfast', textKey: 'meal.wgBreakfast' },
              { icon: 'fish', nameKey: 'nutrition.lunch', textKey: 'meal.wgLunch' },
              { icon: 'ice', nameKey: 'nutrition.snack', textKey: 'meal.wgSnack' },
              { icon: 'fish', nameKey: 'nutrition.dinner', textKey: 'meal.wgDinner' },
            ]}
          />

          <View style={{ height: 40 }} />
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

function InputField({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <View style={styles.inputWrap}>
      <Text style={styles.inputLabel}>{label}</Text>
      <TextInput
        style={styles.input}
        value={value}
        onChangeText={onChange}
        keyboardType="numeric"
        placeholder="--"
        placeholderTextColor={colors.dark[400]}
      />
    </View>
  );
}

function OptionChip({
  label,
  active,
  onPress,
}: {
  label: string;
  active: boolean;
  onPress: () => void;
}) {
  return (
    <Pressable style={[styles.chip, active && styles.chipActive]} onPress={onPress}>
      <Text style={[styles.chipText, active && styles.chipTextActive]}>{label}</Text>
    </Pressable>
  );
}

function GoalChip({
  label,
  icon,
  active,
  onPress,
}: {
  label: string;
  icon: React.ReactNode;
  active: boolean;
  onPress: () => void;
}) {
  return (
    <Pressable style={[styles.goalChip, active && styles.goalChipActive]} onPress={onPress}>
      {icon}
      <Text style={[styles.chipText, active && styles.chipTextActive]}>{label}</Text>
    </Pressable>
  );
}

function DietGuideCard({
  title,
  subtitle,
  icon,
  meals,
}: {
  title: string;
  subtitle: string;
  icon: React.ReactNode;
  meals: { icon: string; nameKey: TranslationKey; textKey: TranslationKey }[];
}) {
  const { t } = useLanguage();
  const iconMap: Record<string, React.ReactNode> = {
    apple: <Apple size={16} color={colors.pink[400]} strokeWidth={2} />,
    carrot: <Carrot size={16} color={colors.pink[400]} strokeWidth={2} />,
    fish: <Fish size={16} color={colors.pink[400]} strokeWidth={2} />,
    nut: <Nut size={16} color={colors.pink[400]} strokeWidth={2} />,
    ice: <IceCream2 size={16} color={colors.pink[400]} strokeWidth={2} />,
  };

  return (
    <View style={styles.card}>
      <View style={styles.cardHeaderRow}>
        {icon}
        <View>
          <Text style={styles.cardTitle}>{title}</Text>
          <Text style={styles.cardDescriptionSmall}>{subtitle}</Text>
        </View>
      </View>

      <View style={styles.mealList}>
        {meals.map((meal, i) => (
          <View key={i} style={styles.mealItem}>
            <View style={styles.mealIcon}>{iconMap[meal.icon]}</View>
            <View style={styles.mealInfo}>
              <Text style={styles.mealName}>{t(meal.nameKey)}</Text>
              <Text style={styles.mealText}>{t(meal.textKey)}</Text>
            </View>
          </View>
        ))}
      </View>

      <View style={styles.tipRow}>
        <Droplets size={14} color={colors.pink[400]} strokeWidth={2} />
        <Text style={styles.tipText}>{t('nutrition.waterTip')}</Text>
      </View>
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
    marginBottom: spacing.xs,
  },
  cardTitle: {
    fontFamily: typography.fontFamilyBold,
    fontSize: typography.h4.fontSize,
    color: colors.textPrimary,
  },
  cardDescription: {
    fontFamily: typography.fontFamilyRegular,
    fontSize: typography.caption.fontSize,
    color: colors.textSecondary,
    marginBottom: spacing.md,
  },
  cardDescriptionSmall: {
    fontFamily: typography.fontFamilyRegular,
    fontSize: typography.caption.fontSize,
    color: colors.textSecondary,
  },
  inputRow: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginBottom: spacing.md,
  },
  inputWrap: {
    flex: 1,
  },
  inputLabel: {
    fontFamily: typography.fontFamilyMedium,
    fontSize: typography.caption.fontSize,
    color: colors.textSecondary,
    marginBottom: 6,
  },
  input: {
    backgroundColor: colors.dark[800],
    borderRadius: radius.md,
    paddingVertical: 12,
    paddingHorizontal: spacing.md,
    fontFamily: typography.fontFamilyMedium,
    fontSize: typography.body.fontSize,
    color: colors.textPrimary,
    borderWidth: 1,
    borderColor: colors.dark[600],
  },
  fieldLabel: {
    fontFamily: typography.fontFamilyMedium,
    fontSize: typography.caption.fontSize,
    color: colors.textSecondary,
    marginBottom: 8,
  },
  optionRow: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginBottom: spacing.md,
  },
  chip: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: radius.md,
    backgroundColor: colors.dark[800],
    alignItems: 'center',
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
  goalChip: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 10,
    borderRadius: radius.md,
    backgroundColor: colors.dark[800],
    borderWidth: 1,
    borderColor: colors.dark[600],
  },
  goalChipActive: {
    backgroundColor: colors.pink[500],
    borderColor: colors.pink[500],
  },
  calcButton: {
    backgroundColor: colors.pink[500],
    borderRadius: radius.pill,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: spacing.xs,
  },
  calcButtonText: {
    fontFamily: typography.fontFamilyBold,
    fontSize: 15,
    color: colors.textPrimary,
  },
  resultBox: {
    backgroundColor: colors.dark[800],
    borderRadius: radius.lg,
    padding: spacing.md,
    marginTop: spacing.md,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.pink[500],
  },
  resultLabel: {
    fontFamily: typography.fontFamilyRegular,
    fontSize: typography.caption.fontSize,
    color: colors.textSecondary,
  },
  resultValue: {
    fontFamily: typography.fontFamilyBold,
    fontSize: 28,
    color: colors.pink[400],
    marginVertical: 4,
  },
  resultHint: {
    fontFamily: typography.fontFamilyRegular,
    fontSize: typography.caption.fontSize,
    color: colors.textSecondary,
  },
  sectionHeading: {
    fontFamily: typography.fontFamilyBold,
    fontSize: typography.h3.fontSize,
    color: colors.textPrimary,
    paddingHorizontal: spacing.lg,
    marginTop: spacing.md,
    marginBottom: spacing.sm,
  },
  mealList: {
    marginTop: spacing.sm,
  },
  mealItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: colors.dark[700],
  },
  mealIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.dark[800],
    alignItems: 'center',
    justifyContent: 'center',
  },
  mealInfo: {
    flex: 1,
  },
  mealName: {
    fontFamily: typography.fontFamilyMedium,
    fontSize: typography.bodySmall.fontSize,
    color: colors.textPrimary,
  },
  mealText: {
    fontFamily: typography.fontFamilyRegular,
    fontSize: typography.caption.fontSize,
    color: colors.textSecondary,
    marginTop: 2,
  },
  tipRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: spacing.md,
  },
  tipText: {
    fontFamily: typography.fontFamilyRegular,
    fontSize: typography.caption.fontSize,
    color: colors.textSecondary,
  },
});
