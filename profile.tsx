import { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  TextInput,
  Switch,
  ActivityIndicator,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  User,
  Scale,
  Ruler,
  Target,
  Bell,
  Dumbbell,
  Droplets,
  Settings2,
  Info,
  Check,
  ChevronDown,
} from 'lucide-react-native';
import { colors, typography, spacing, radius } from '@/lib/theme';
import { ScreenHeader } from '@/components/ScreenHeader';
import { supabase, type UserProfile } from '@/lib/supabase';
import { useLanguage } from '@/lib/LanguageContext';
import { useSubscription } from '@/lib/SubscriptionContext';
import type { TranslationKey } from '@/lib/i18n';
import { useRouter } from 'expo-router';
import { Crown, ChevronRight } from 'lucide-react-native';

const goalOptions: { value: string; labelKey: TranslationKey }[] = [
  { value: 'fatburn', labelKey: 'profile.goalFatburn' },
  { value: 'bulk', labelKey: 'profile.goalBulk' },
  { value: 'fitness', labelKey: 'profile.goalFitness' },
  { value: 'cardio', labelKey: 'profile.goalCardio' },
];

export default function ProfileScreen() {
  const { t } = useLanguage();
  const { isPremium, plan } = useSubscription();
  const router = useRouter();
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Local editable fields
  const [name, setName] = useState('');
  const [weight, setWeight] = useState('');
  const [height, setHeight] = useState('');
  const [fitnessGoal, setFitnessGoal] = useState<string | null>(null);
  const [notifEnabled, setNotifEnabled] = useState(true);
  const [workoutReminders, setWorkoutReminders] = useState(true);
  const [waterReminders, setWaterReminders] = useState(true);
  const [unitsMetric, setUnitsMetric] = useState(true);
  const [goalPickerOpen, setGoalPickerOpen] = useState(false);

  const loadProfile = useCallback(async () => {
    const { data, error } = await supabase
      .from('user_profile')
      .select('*')
      .maybeSingle();

    if (error) {
      setError(t('profile.errorLoad'));
      setLoading(false);
      return;
    }

    if (data) {
      const p = data as UserProfile;
      setProfile(p);
      setName(p.name ?? '');
      setWeight(p.weight_kg != null ? String(p.weight_kg) : '');
      setHeight(p.height_cm != null ? String(p.height_cm) : '');
      setFitnessGoal(p.fitness_goal);
      setNotifEnabled(p.notifications_enabled);
      setWorkoutReminders(p.workout_reminders);
      setWaterReminders(p.water_reminders);
      setUnitsMetric(p.units_metric);
      setLoading(false);
      return;
    }

    // Create default profile
    const { data: created, error: createErr } = await supabase
      .from('user_profile')
      .insert({})
      .select()
      .single();

    if (createErr) {
      setError(t('profile.errorLoad'));
      setLoading(false);
      return;
    }

    const p = created as UserProfile;
    setProfile(p);
    setLoading(false);
  }, [t]);

  useEffect(() => {
    loadProfile();
  }, [loadProfile]);

  const save = async () => {
    if (!profile) return;
    setSaving(true);
    setSaved(false);
    setError(null);

    const patch = {
      name: name.trim() || null,
      weight_kg: weight ? parseFloat(weight) : null,
      height_cm: height ? parseFloat(height) : null,
      fitness_goal: fitnessGoal,
      notifications_enabled: notifEnabled,
      workout_reminders: workoutReminders,
      water_reminders: waterReminders,
      units_metric: unitsMetric,
      updated_at: new Date().toISOString(),
    };

    const { data, error } = await supabase
      .from('user_profile')
      .update(patch)
      .eq('id', profile.id)
      .select()
      .single();

    setSaving(false);
    if (error) {
      setError(t('profile.errorSave'));
      return;
    }
    setProfile(data as UserProfile);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  if (loading) {
    return (
      <SafeAreaView style={styles.container} edges={['top']}>
        <ScreenHeader title={t('profile.title')} subtitle={t('profile.subtitle')} />
        <View style={styles.loadingWrap}>
          <ActivityIndicator size="large" color={colors.pink[400]} />
        </View>
      </SafeAreaView>
    );
  }

  const weightUnit = unitsMetric ? t('profile.kg') : t('profile.lb');
  const heightUnit = unitsMetric ? t('profile.cm') : t('profile.ft');
  const goalLabel = fitnessGoal
    ? t(goalOptions.find((g) => g.value === fitnessGoal)?.labelKey ?? 'profile.noGoal')
    : t('profile.noGoal');

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled">
        <ScreenHeader title={t('profile.title')} subtitle={t('profile.subtitle')} />

        {error && (
          <View style={styles.errorBox}>
            <Text style={styles.errorText}>{error}</Text>
          </View>
        )}

        {/* Avatar circle */}
        <View style={styles.avatarWrap}>
          <View style={styles.avatar}>
            <User size={32} color={colors.pink[400]} strokeWidth={2} />
          </View>
          <Text style={styles.avatarName}>{name || t('profile.namePlaceholder')}</Text>
          {isPremium && (
            <View style={styles.premiumTag}>
              <Crown size={11} color={colors.textPrimary} strokeWidth={2} />
              <Text style={styles.premiumTagText}>{t('paywall.premiumBadge')}</Text>
            </View>
          )}
        </View>

        {/* Go Premium card (only for non-premium users) */}
        {!isPremium && (
          <Pressable style={styles.premiumCard} onPress={() => router.push('/paywall')}>
            <View style={styles.premiumCardLeft}>
              <View style={styles.premiumIconWrap}>
                <Crown size={20} color={colors.textPrimary} strokeWidth={2} />
              </View>
              <View>
                <Text style={styles.premiumCardTitle}>{t('paywall.goPremium')}</Text>
                <Text style={styles.premiumCardDesc}>{t('paywall.upgradeDesc')}</Text>
              </View>
            </View>
            <ChevronRight size={20} color={colors.textPrimary} strokeWidth={2} />
          </Pressable>
        )}

        {/* Personal Information */}
        <SectionLabel icon={<User size={15} color={colors.pink[400]} strokeWidth={2} />} text={t('profile.personalInfo')} />
        <View style={styles.card}>
          <FieldRow icon={<User size={16} color={colors.textSecondary} strokeWidth={2} />} label={t('profile.name')}>
            <TextInput
              style={styles.fieldInput}
              value={name}
              onChangeText={setName}
              placeholder={t('profile.namePlaceholder')}
              placeholderTextColor={colors.dark[400]}
            />
          </FieldRow>

          <FieldRow icon={<Scale size={16} color={colors.textSecondary} strokeWidth={2} />} label={t('profile.weight')}>
            <View style={styles.inputWithUnit}>
              <TextInput
                style={styles.fieldInputFlex}
                value={weight}
                onChangeText={setWeight}
                keyboardType="numeric"
                placeholder="--"
                placeholderTextColor={colors.dark[400]}
              />
              <Text style={styles.unitText}>{weightUnit}</Text>
            </View>
          </FieldRow>

          <FieldRow icon={<Ruler size={16} color={colors.textSecondary} strokeWidth={2} />} label={t('profile.height')}>
            <View style={styles.inputWithUnit}>
              <TextInput
                style={styles.fieldInputFlex}
                value={height}
                onChangeText={setHeight}
                keyboardType="numeric"
                placeholder="--"
                placeholderTextColor={colors.dark[400]}
              />
              <Text style={styles.unitText}>{heightUnit}</Text>
            </View>
          </FieldRow>

          {/* Fitness Goal picker */}
          <Pressable
            style={styles.goalRow}
            onPress={() => setGoalPickerOpen((v) => !v)}>
            <View style={styles.goalLeft}>
              <Target size={16} color={colors.textSecondary} strokeWidth={2} />
              <Text style={styles.fieldLabel}>{t('profile.fitnessGoal')}</Text>
            </View>
            <View style={styles.goalRight}>
              <Text style={styles.goalValue}>{goalLabel}</Text>
              <ChevronDown size={16} color={colors.textSecondary} strokeWidth={2} />
            </View>
          </Pressable>

          {goalPickerOpen && (
            <View style={styles.goalOptions}>
              {goalOptions.map((opt) => (
                <Pressable
                  key={opt.value}
                  style={[
                    styles.goalOption,
                    fitnessGoal === opt.value && styles.goalOptionActive,
                  ]}
                  onPress={() => {
                    setFitnessGoal(opt.value);
                    setGoalPickerOpen(false);
                  }}>
                  <Text
                    style={[
                      styles.goalOptionText,
                      fitnessGoal === opt.value && styles.goalOptionTextActive,
                    ]}>
                    {t(opt.labelKey)}
                  </Text>
                  {fitnessGoal === opt.value && (
                    <Check size={15} color={colors.textPrimary} strokeWidth={2} />
                  )}
                </Pressable>
              ))}
              <Pressable
                style={styles.goalOption}
                onPress={() => {
                  setFitnessGoal(null);
                  setGoalPickerOpen(false);
                }}>
                <Text style={styles.goalOptionText}>{t('profile.noGoal')}</Text>
              </Pressable>
            </View>
          )}
        </View>

        {/* Units */}
        <SectionLabel icon={<Settings2 size={15} color={colors.pink[400]} strokeWidth={2} />} text={t('profile.units')} />
        <View style={styles.card}>
          <View style={styles.toggleRow}>
            <Text style={styles.toggleLabel}>{t('profile.metric')}</Text>
            <Switch
              value={unitsMetric}
              onValueChange={setUnitsMetric}
              trackColor={{ false: colors.dark[600], true: colors.pink[500] }}
              thumbColor={colors.textPrimary}
            />
          </View>
          <Text style={styles.toggleDesc}>
            {unitsMetric ? t('profile.metric') : t('profile.imperial')}
          </Text>
        </View>

        {/* Notifications */}
        <SectionLabel icon={<Bell size={15} color={colors.pink[400]} strokeWidth={2} />} text={t('profile.notifications')} />
        <View style={styles.card}>
          <ToggleRow
            icon={<Bell size={16} color={colors.textSecondary} strokeWidth={2} />}
            label={t('profile.pushNotifications')}
            desc={t('profile.pushDesc')}
            value={notifEnabled}
            onValueChange={setNotifEnabled}
          />
          <ToggleRow
            icon={<Dumbbell size={16} color={colors.textSecondary} strokeWidth={2} />}
            label={t('profile.workoutReminders')}
            desc={t('profile.workoutDesc')}
            value={workoutReminders}
            onValueChange={setWorkoutReminders}
          />
          <ToggleRow
            icon={<Droplets size={16} color={colors.textSecondary} strokeWidth={2} />}
            label={t('profile.waterReminders')}
            desc={t('profile.waterDesc')}
            value={waterReminders}
            onValueChange={setWaterReminders}
          />
        </View>

        {/* About */}
        <SectionLabel icon={<Info size={15} color={colors.pink[400]} strokeWidth={2} />} text={t('profile.about')} />
        <View style={styles.card}>
          <View style={styles.aboutRow}>
            <Text style={styles.aboutLabel}>{t('profile.version')}</Text>
            <Text style={styles.aboutValue}>1.0.0</Text>
          </View>
        </View>

        {/* Save button */}
        <Pressable
          style={[styles.saveBtn, saving && styles.saveBtnDisabled]}
          onPress={save}
          disabled={saving}>
          {saving ? (
            <Text style={styles.saveBtnText}>{t('profile.saving')}</Text>
          ) : saved ? (
            <>
              <Check size={18} color={colors.textPrimary} strokeWidth={2} />
              <Text style={styles.saveBtnText}>{t('profile.saved')}</Text>
            </>
          ) : (
            <Text style={styles.saveBtnText}>{t('profile.save')}</Text>
          )}
        </Pressable>

        <View style={{ height: 40 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

function SectionLabel({ icon, text }: { icon: React.ReactNode; text: string }) {
  return (
    <View style={styles.sectionLabelRow}>
      {icon}
      <Text style={styles.sectionLabelText}>{text}</Text>
    </View>
  );
}

function FieldRow({
  icon,
  label,
  children,
}: {
  icon: React.ReactNode;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <View style={styles.fieldRow}>
      <View style={styles.fieldLabelRow}>
        {icon}
        <Text style={styles.fieldLabel}>{label}</Text>
      </View>
      {children}
    </View>
  );
}

function ToggleRow({
  icon,
  label,
  desc,
  value,
  onValueChange,
}: {
  icon: React.ReactNode;
  label: string;
  desc: string;
  value: boolean;
  onValueChange: (v: boolean) => void;
}) {
  return (
    <View style={styles.toggleRowContainer}>
      <View style={styles.toggleLeft}>
        <View style={styles.toggleIconRow}>
          {icon}
          <Text style={styles.toggleLabel}>{label}</Text>
        </View>
        <Text style={styles.toggleDesc}>{desc}</Text>
      </View>
      <Switch
        value={value}
        onValueChange={onValueChange}
        trackColor={{ false: colors.dark[600], true: colors.pink[500] }}
        thumbColor={colors.textPrimary}
      />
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
  avatarWrap: {
    alignItems: 'center',
    paddingVertical: spacing.lg,
  },
  avatar: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: colors.pink[500] + '22',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: colors.pink[500],
  },
  avatarName: {
    fontFamily: typography.fontFamilyBold,
    fontSize: typography.h4.fontSize,
    color: colors.textPrimary,
    marginTop: spacing.sm,
  },
  premiumTag: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: colors.pink[500],
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: radius.pill,
    marginTop: spacing.xs,
  },
  premiumTagText: {
    fontFamily: typography.fontFamilyBold,
    fontSize: 10,
    color: colors.textPrimary,
  },
  premiumCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.pink[500],
    borderRadius: radius.lg,
    padding: spacing.md,
    marginHorizontal: spacing.lg,
    marginBottom: spacing.md,
  },
  premiumCardLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    flex: 1,
  },
  premiumIconWrap: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  premiumCardTitle: {
    fontFamily: typography.fontFamilyBold,
    fontSize: typography.body.fontSize,
    color: colors.textPrimary,
  },
  premiumCardDesc: {
    fontFamily: typography.fontFamilyRegular,
    fontSize: typography.caption.fontSize,
    color: 'rgba(255,255,255,0.85)',
    marginTop: 2,
  },
  sectionLabelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: spacing.lg,
    marginTop: spacing.md,
    marginBottom: spacing.sm,
  },
  sectionLabelText: {
    fontFamily: typography.fontFamilyBold,
    fontSize: typography.h4.fontSize,
    color: colors.textPrimary,
  },
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: spacing.md,
    marginHorizontal: spacing.lg,
    marginBottom: spacing.sm,
  },
  fieldRow: {
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: colors.dark[700],
  },
  fieldLabelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 8,
  },
  fieldLabel: {
    fontFamily: typography.fontFamilyMedium,
    fontSize: typography.bodySmall.fontSize,
    color: colors.textSecondary,
  },
  fieldInput: {
    backgroundColor: colors.dark[800],
    borderRadius: radius.md,
    paddingHorizontal: spacing.md,
    paddingVertical: Platform.OS === 'web' ? 10 : 12,
    fontFamily: typography.fontFamilyRegular,
    fontSize: typography.body.fontSize,
    color: colors.textPrimary,
    borderWidth: 1,
    borderColor: colors.dark[600],
  },
  fieldInputFlex: {
    flex: 1,
    backgroundColor: colors.dark[800],
    borderRadius: radius.md,
    paddingHorizontal: spacing.md,
    paddingVertical: Platform.OS === 'web' ? 10 : 12,
    fontFamily: typography.fontFamilyRegular,
    fontSize: typography.body.fontSize,
    color: colors.textPrimary,
    borderWidth: 1,
    borderColor: colors.dark[600],
  },
  inputWithUnit: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  unitText: {
    fontFamily: typography.fontFamilyMedium,
    fontSize: typography.bodySmall.fontSize,
    color: colors.textSecondary,
    minWidth: 30,
  },
  goalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
  },
  goalLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  goalRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  goalValue: {
    fontFamily: typography.fontFamilyMedium,
    fontSize: typography.bodySmall.fontSize,
    color: colors.textPrimary,
  },
  goalOptions: {
    marginTop: spacing.sm,
    gap: 6,
  },
  goalOption: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.md,
    paddingVertical: 10,
    borderRadius: radius.md,
    backgroundColor: colors.dark[800],
    borderWidth: 1,
    borderColor: colors.dark[600],
  },
  goalOptionActive: {
    backgroundColor: colors.pink[500],
    borderColor: colors.pink[500],
  },
  goalOptionText: {
    fontFamily: typography.fontFamilyMedium,
    fontSize: typography.bodySmall.fontSize,
    color: colors.textSecondary,
  },
  goalOptionTextActive: {
    color: colors.textPrimary,
  },
  toggleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  toggleLabel: {
    fontFamily: typography.fontFamilyMedium,
    fontSize: typography.bodySmall.fontSize,
    color: colors.textPrimary,
  },
  toggleDesc: {
    fontFamily: typography.fontFamilyRegular,
    fontSize: typography.caption.fontSize,
    color: colors.textSecondary,
    marginTop: 4,
  },
  toggleRowContainer: {
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: colors.dark[700],
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: spacing.md,
  },
  toggleLeft: {
    flex: 1,
  },
  toggleIconRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 2,
  },
  aboutRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 4,
  },
  aboutLabel: {
    fontFamily: typography.fontFamilyMedium,
    fontSize: typography.bodySmall.fontSize,
    color: colors.textSecondary,
  },
  aboutValue: {
    fontFamily: typography.fontFamilyBold,
    fontSize: typography.bodySmall.fontSize,
    color: colors.textPrimary,
  },
  saveBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    backgroundColor: colors.pink[500],
    borderRadius: radius.pill,
    paddingVertical: 16,
    marginHorizontal: spacing.lg,
    marginTop: spacing.lg,
  },
  saveBtnDisabled: {
    opacity: 0.6,
  },
  saveBtnText: {
    fontFamily: typography.fontFamilyBold,
    fontSize: 16,
    color: colors.textPrimary,
  },
});
