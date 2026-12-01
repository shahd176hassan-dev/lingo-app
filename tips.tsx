import { useState, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  HeartPulse,
  Apple,
  Sparkles,
  Droplets,
  Moon,
  ChevronDown,
  ChevronUp,
  Lightbulb,
} from 'lucide-react-native';
import { colors, typography, spacing, radius } from '@/lib/theme';
import { ScreenHeader } from '@/components/ScreenHeader';
import { BannerAd } from '@/components/BannerAd';
import { useLanguage } from '@/lib/LanguageContext';
import type { TranslationKey } from '@/lib/i18n';

type TipCategory = 'fitness' | 'nutrition' | 'toning' | 'hydration' | 'recovery';

type Tip = {
  id: string;
  category: TipCategory;
  titleKey: TranslationKey;
  bodyKey: TranslationKey;
};

type CategoryMeta = {
  id: TipCategory;
  labelKey: TranslationKey;
  icon: React.ReactNode;
  color: string;
};

const categories: CategoryMeta[] = [
  {
    id: 'fitness',
    labelKey: 'tips.catFitness',
    icon: <HeartPulse size={16} color={colors.textPrimary} strokeWidth={2} />,
    color: colors.pink[500],
  },
  {
    id: 'nutrition',
    labelKey: 'tips.catNutrition',
    icon: <Apple size={16} color={colors.textPrimary} strokeWidth={2} />,
    color: colors.accent[500],
  },
  {
    id: 'toning',
    labelKey: 'tips.catToning',
    icon: <Sparkles size={16} color={colors.textPrimary} strokeWidth={2} />,
    color: colors.pink[400],
  },
  {
    id: 'hydration',
    labelKey: 'tips.catHydration',
    icon: <Droplets size={16} color={colors.textPrimary} strokeWidth={2} />,
    color: '#38BDF8',
  },
  {
    id: 'recovery',
    labelKey: 'tips.catRecovery',
    icon: <Moon size={16} color={colors.textPrimary} strokeWidth={2} />,
    color: '#A78BFA',
  },
];

const allTips: Tip[] = [
  // Fitness
  { id: 'f1', category: 'fitness', titleKey: 'tip.f1.title', bodyKey: 'tip.f1.body' },
  { id: 'f2', category: 'fitness', titleKey: 'tip.f2.title', bodyKey: 'tip.f2.body' },
  { id: 'f3', category: 'fitness', titleKey: 'tip.f3.title', bodyKey: 'tip.f3.body' },
  { id: 'f4', category: 'fitness', titleKey: 'tip.f4.title', bodyKey: 'tip.f4.body' },
  { id: 'f5', category: 'fitness', titleKey: 'tip.f5.title', bodyKey: 'tip.f5.body' },
  { id: 'f6', category: 'fitness', titleKey: 'tip.f6.title', bodyKey: 'tip.f6.body' },
  // Nutrition
  { id: 'n1', category: 'nutrition', titleKey: 'tip.n1.title', bodyKey: 'tip.n1.body' },
  { id: 'n2', category: 'nutrition', titleKey: 'tip.n2.title', bodyKey: 'tip.n2.body' },
  { id: 'n3', category: 'nutrition', titleKey: 'tip.n3.title', bodyKey: 'tip.n3.body' },
  { id: 'n4', category: 'nutrition', titleKey: 'tip.n4.title', bodyKey: 'tip.n4.body' },
  // Toning
  { id: 't1', category: 'toning', titleKey: 'tip.t1.title', bodyKey: 'tip.t1.body' },
  { id: 't2', category: 'toning', titleKey: 'tip.t2.title', bodyKey: 'tip.t2.body' },
  { id: 't3', category: 'toning', titleKey: 'tip.t3.title', bodyKey: 'tip.t3.body' },
  { id: 't4', category: 'toning', titleKey: 'tip.t4.title', bodyKey: 'tip.t4.body' },
  // Hydration
  { id: 'h1', category: 'hydration', titleKey: 'tip.h1.title', bodyKey: 'tip.h1.body' },
  { id: 'h2', category: 'hydration', titleKey: 'tip.h2.title', bodyKey: 'tip.h2.body' },
  { id: 'h3', category: 'hydration', titleKey: 'tip.h3.title', bodyKey: 'tip.h3.body' },
  { id: 'h4', category: 'hydration', titleKey: 'tip.h4.title', bodyKey: 'tip.h4.body' },
  // Recovery
  { id: 'r1', category: 'recovery', titleKey: 'tip.r1.title', bodyKey: 'tip.r1.body' },
  { id: 'r2', category: 'recovery', titleKey: 'tip.r2.title', bodyKey: 'tip.r2.body' },
  { id: 'r3', category: 'recovery', titleKey: 'tip.r3.title', bodyKey: 'tip.r3.body' },
  { id: 'r4', category: 'recovery', titleKey: 'tip.r4.title', bodyKey: 'tip.r4.body' },
  // Posture (fitness category, original)
  { id: 'p1', category: 'fitness', titleKey: 'tip.p1.title', bodyKey: 'tip.p1.body' },
  { id: 'p2', category: 'fitness', titleKey: 'tip.p2.title', bodyKey: 'tip.p2.body' },
  { id: 'p3', category: 'fitness', titleKey: 'tip.p3.title', bodyKey: 'tip.p3.body' },
];

export default function TipsScreen() {
  const { t } = useLanguage();
  const [activeCategory, setActiveCategory] = useState<TipCategory | null>(null);
  const [expanded, setExpanded] = useState<string | null>(null);

  const filtered = useMemo(() => {
    if (!activeCategory) return allTips;
    return allTips.filter((tip) => tip.category === activeCategory);
  }, [activeCategory]);

  // Tip of the day — pick based on date
  const dayOfYear = Math.floor(
    (Date.now() - new Date(new Date().getFullYear(), 0, 0).getTime()) / 86400000,
  );
  const dailyTip = allTips[dayOfYear % allTips.length];
  const dailyCat = categories.find((c) => c.id === dailyTip.category)!;

  const toggle = (id: string) => setExpanded((prev) => (prev === id ? null : id));

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}>
        <ScreenHeader title={t('tips.title')} subtitle={t('tips.subtitle')} />

        {/* Tip of the Day */}
        <View style={styles.dailyCard}>
          <View style={styles.dailyHeader}>
            <View style={[styles.dailyBadge, { backgroundColor: dailyCat.color }]}>
              <Lightbulb size={13} color={colors.textPrimary} strokeWidth={2} />
              <Text style={styles.dailyBadgeText}>{t('tips.dailyTip')}</Text>
            </View>
            <View style={[styles.dailyCatIcon, { backgroundColor: dailyCat.color + '33' }]}>
              {dailyCat.icon}
            </View>
          </View>
          <Text style={styles.dailyTitle}>{t(dailyTip.titleKey)}</Text>
          <Text style={styles.dailyBody} numberOfLines={3}>
            {t(dailyTip.bodyKey)}
          </Text>
          <Pressable
            style={styles.dailyExpandBtn}
            onPress={() => {
              setExpanded(expanded === dailyTip.id ? null : dailyTip.id);
            }}>
            <Text style={styles.dailyExpandText}>
              {expanded === dailyTip.id ? t('tips.readMore') : t('tips.readMore')}
            </Text>
            {expanded === dailyTip.id ? (
              <ChevronUp size={14} color={dailyCat.color} strokeWidth={2} />
            ) : (
              <ChevronDown size={14} color={dailyCat.color} strokeWidth={2} />
            )}
          </Pressable>
          {expanded === dailyTip.id && (
            <Text style={styles.dailyBodyFull}>{t(dailyTip.bodyKey)}</Text>
          )}
        </View>

        {/* Category filters */}
        <Text style={styles.filterLabel}>{t('tips.allCategories')}</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filterScroll}>
          <CategoryChip
            label={t('tips.allCategories')}
            active={activeCategory === null}
            onPress={() => setActiveCategory(null)}
            color={colors.pink[500]}
          />
          {categories.map((cat) => (
            <CategoryChip
              key={cat.id}
              label={t(cat.labelKey)}
              icon={cat.icon}
              active={activeCategory === cat.id}
              onPress={() =>
                setActiveCategory(activeCategory === cat.id ? null : cat.id)
              }
              color={cat.color}
            />
          ))}
        </ScrollView>

        {/* Tips list */}
        {filtered.map((tip) => {
          const cat = categories.find((c) => c.id === tip.category)!;
          return (
            <TipCard
              key={tip.id}
              tip={tip}
              categoryColor={cat.color}
              categoryIcon={cat.icon}
              categoryLabel={t(cat.labelKey)}
              expanded={expanded === tip.id}
              onToggle={() => toggle(tip.id)}
            />
          );
        })}

        <View style={{ height: 40 }} />
      </ScrollView>

      <BannerAd />
    </SafeAreaView>
  );
}

function CategoryChip({
  label,
  icon,
  active,
  onPress,
  color,
}: {
  label: string;
  icon?: React.ReactNode;
  active: boolean;
  onPress: () => void;
  color: string;
}) {
  return (
    <Pressable
      style={[styles.catChip, active && { backgroundColor: color, borderColor: color }]}
      onPress={onPress}>
      {icon}
      <Text style={[styles.catChipText, active && styles.catChipTextActive]}>{label}</Text>
    </Pressable>
  );
}

function TipCard({
  tip,
  categoryColor,
  categoryIcon,
  categoryLabel,
  expanded,
  onToggle,
}: {
  tip: Tip;
  categoryColor: string;
  categoryIcon: React.ReactNode;
  categoryLabel: string;
  expanded: boolean;
  onToggle: () => void;
}) {
  const { t } = useLanguage();

  return (
    <View style={styles.card}>
      <Pressable style={styles.cardPress} onPress={onToggle}>
        <View style={styles.cardHeaderRow}>
          <View style={[styles.tipCategoryIcon, { backgroundColor: categoryColor + '33' }]}>
            {categoryIcon}
          </View>
          <View style={styles.tipTitleWrap}>
            <Text style={styles.tipCategoryLabel} style={{ color: categoryColor }}>
              {categoryLabel}
            </Text>
            <Text style={styles.cardTitle}>{t(tip.titleKey)}</Text>
          </View>
          {expanded ? (
            <ChevronUp size={18} color={colors.textSecondary} strokeWidth={2} />
          ) : (
            <ChevronDown size={18} color={colors.textSecondary} strokeWidth={2} />
          )}
        </View>
        {expanded && <Text style={styles.tipBody}>{t(tip.bodyKey)}</Text>}
      </Pressable>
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
  dailyCard: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: spacing.md,
    marginHorizontal: spacing.lg,
    marginBottom: spacing.md,
    borderWidth: 1,
    borderColor: colors.pink[500] + '44',
  },
  dailyHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  dailyBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: radius.pill,
  },
  dailyBadgeText: {
    fontFamily: typography.fontFamilyBold,
    fontSize: 11,
    color: colors.textPrimary,
  },
  dailyCatIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dailyTitle: {
    fontFamily: typography.fontFamilyBold,
    fontSize: typography.h4.fontSize,
    color: colors.textPrimary,
    marginBottom: 6,
  },
  dailyBody: {
    fontFamily: typography.fontFamilyRegular,
    fontSize: typography.bodySmall.fontSize,
    lineHeight: typography.bodySmall.lineHeight,
    color: colors.textSecondary,
  },
  dailyBodyFull: {
    fontFamily: typography.fontFamilyRegular,
    fontSize: typography.bodySmall.fontSize,
    lineHeight: typography.bodySmall.lineHeight * 1.5,
    color: colors.textSecondary,
    marginTop: spacing.sm,
  },
  dailyExpandBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    marginTop: spacing.sm,
  },
  dailyExpandText: {
    fontFamily: typography.fontFamilyMedium,
    fontSize: 13,
    color: colors.pink[400],
  },
  filterLabel: {
    fontFamily: typography.fontFamilyBold,
    fontSize: typography.h4.fontSize,
    color: colors.textPrimary,
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.sm,
  },
  filterScroll: {
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.md,
  },
  catChip: {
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
  catChipText: {
    fontFamily: typography.fontFamilyMedium,
    fontSize: 13,
    color: colors.textSecondary,
  },
  catChipTextActive: {
    color: colors.textPrimary,
  },
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    marginHorizontal: spacing.lg,
    marginBottom: spacing.sm,
    overflow: 'hidden',
  },
  cardPress: {
    padding: spacing.md,
  },
  cardHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  tipCategoryIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tipTitleWrap: {
    flex: 1,
  },
  tipCategoryLabel: {
    fontFamily: typography.fontFamilyMedium,
    fontSize: 10,
    marginBottom: 2,
  },
  cardTitle: {
    fontFamily: typography.fontFamilyMedium,
    fontSize: typography.body.fontSize,
    color: colors.textPrimary,
  },
  tipBody: {
    fontFamily: typography.fontFamilyRegular,
    fontSize: typography.bodySmall.fontSize,
    lineHeight: typography.bodySmall.lineHeight * 1.5,
    color: colors.textSecondary,
    marginTop: spacing.sm,
    paddingHorizontal: 4,
  },
});
