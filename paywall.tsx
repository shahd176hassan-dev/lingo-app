import { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  Linking,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import {
  X,
  Check,
  Crown,
  Sparkles,
  Dumbbell,
  Apple,
  Headphones,
  ArrowLeft,
} from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, typography, spacing, radius } from '@/lib/theme';
import { useLanguage } from '@/lib/LanguageContext';
import { useSubscription } from '@/lib/SubscriptionContext';

type PlanId = 'monthly' | 'yearly';

export default function PaywallScreen() {
  const { t } = useLanguage();
  const router = useRouter();
  const { isPremium, plan, activatePremium, restorePurchase, loading } = useSubscription();
  const [selectedPlan, setSelectedPlan] = useState<PlanId>('yearly');
  const [purchasing, setPurchasing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const features: { icon: React.ReactNode; key: Parameters<typeof t>[0] }[] = [
    { icon: <X size={16} color={colors.pink[400]} strokeWidth={2} />, key: 'paywall.feature1' },
    { icon: <Dumbbell size={16} color={colors.pink[400]} strokeWidth={2} />, key: 'paywall.feature2' },
    { icon: <Sparkles size={16} color={colors.pink[400]} strokeWidth={2} />, key: 'paywall.feature3' },
    { icon: <Apple size={16} color={colors.pink[400]} strokeWidth={2} />, key: 'paywall.feature4' },
    { icon: <Headphones size={16} color={colors.pink[400]} strokeWidth={2} />, key: 'paywall.feature5' },
  ];

  const handleSubscribe = async () => {
    setError(null);
    setPurchasing(true);
    try {
      // Integration point: replace with real in-app purchase via RevenueCat
      // const { customerInfo } = await Purchases.purchasePackage(packages[selectedPlan]);
      await activatePremium(selectedPlan);
    } catch {
      setError('Purchase failed. Please try again.');
    }
    setPurchasing(false);
  };

  const handleRestore = async () => {
    setError(null);
    await restorePurchase();
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.headerBar}>
        <Pressable style={styles.backBtn} onPress={() => router.back()}>
          <ArrowLeft size={20} color={colors.textPrimary} strokeWidth={2} />
        </Pressable>
        {isPremium && (
          <View style={styles.premiumBadge}>
            <Crown size={13} color={colors.textPrimary} strokeWidth={2} />
            <Text style={styles.premiumBadgeText}>{t('paywall.premiumActive')}</Text>
          </View>
        )}
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}>
        {/* Hero */}
        <View style={styles.heroWrap}>
          <LinearGradient
            colors={[colors.pink[500] + '40', colors.pink[500] + '00']}
            style={styles.heroGlow}
          />
          <View style={styles.crownCircle}>
            <Crown size={32} color={colors.pink[400]} strokeWidth={2} />
          </View>
          <Text style={styles.heroTitle}>{t('paywall.title')}</Text>
          <Text style={styles.heroSubtitle}>{t('paywall.subtitle')}</Text>
        </View>

        {/* Active subscription state */}
        {isPremium && (
          <View style={styles.activeCard}>
            <View style={styles.activeIconRow}>
              <Check size={20} color={colors.success} strokeWidth={2} />
              <Text style={styles.activeTitle}>{t('paywall.thankYou')}</Text>
            </View>
            <View style={styles.activePlanRow}>
              <Text style={styles.activePlanLabel}>{t('paywall.currentPlan')}</Text>
              <Text style={styles.activePlanValue}>
                {plan === 'yearly' ? t('paywall.yearlyPlanLabel') : t('paywall.monthlyPlanLabel')}
              </Text>
            </View>
            <Pressable style={styles.manageBtn} onPress={() => router.back()}>
              <Text style={styles.manageBtnText}>{t('paywall.manage')}</Text>
            </Pressable>
          </View>
        )}

        {/* Features list */}
        {!isPremium && (
          <View style={styles.featuresCard}>
            {features.map((f, i) => (
              <View key={i} style={styles.featureRow}>
                <View style={styles.featureIconWrap}>{f.icon}</View>
                <Text style={styles.featureText}>{t(f.key)}</Text>
                <Check size={16} color={colors.success} strokeWidth={2.5} />
              </View>
            ))}
          </View>
        )}

        {/* Plan selection */}
        {!isPremium && (
          <>
            <Text style={styles.sectionLabel}>{t('paywall.upgradePrompt')}</Text>

            <Pressable
              style={[
                styles.planCard,
                selectedPlan === 'yearly' && styles.planCardActive,
              ]}
              onPress={() => setSelectedPlan('yearly')}>
              {selectedPlan === 'yearly' && (
                <LinearGradient
                  colors={[colors.pink[500] + '22', colors.pink[500] + '00']}
                  style={styles.planCardGlow}
                />
              )}
              <View style={styles.planLeft}>
                <View style={styles.planRadio}>
                  {selectedPlan === 'yearly' && (
                    <View style={styles.planRadioDot} />
                  )}
                </View>
                <View>
                  <Text style={styles.planName}>{t('paywall.yearlyPlan')}</Text>
                  <Text style={styles.planEquivalent}>{t('paywall.yearlyEquivalent')}</Text>
                </View>
              </View>
              <View style={styles.planRight}>
                <View style={styles.saveBadge}>
                  <Text style={styles.saveBadgeText}>{t('paywall.yearlySave')}</Text>
                </View>
                <Text style={styles.planPrice}>{t('paywall.yearlyPrice')}</Text>
                <Text style={styles.planPeriod}>{t('paywall.perYear')}</Text>
              </View>
            </Pressable>

            <Pressable
              style={[
                styles.planCard,
                selectedPlan === 'monthly' && styles.planCardActive,
              ]}
              onPress={() => setSelectedPlan('monthly')}>
              {selectedPlan === 'monthly' && (
                <LinearGradient
                  colors={[colors.pink[500] + '22', colors.pink[500] + '00']}
                  style={styles.planCardGlow}
                />
              )}
              <View style={styles.planLeft}>
                <View style={styles.planRadio}>
                  {selectedPlan === 'monthly' && (
                    <View style={styles.planRadioDot} />
                  )}
                </View>
                <View>
                  <Text style={styles.planName}>{t('paywall.monthlyPlan')}</Text>
                </View>
              </View>
              <View style={styles.planRight}>
                <Text style={styles.planPrice}>{t('paywall.monthlyPrice')}</Text>
                <Text style={styles.planPeriod}>{t('paywall.perMonth')}</Text>
              </View>
            </Pressable>

            {error && (
              <Text style={styles.errorText}>{error}</Text>
            )}

            {/* CTA */}
            <Pressable
              style={[styles.ctaBtn, purchasing && styles.ctaBtnDisabled]}
              onPress={handleSubscribe}
              disabled={purchasing || loading}>
              {purchasing ? (
                <ActivityIndicator size="small" color={colors.textPrimary} />
              ) : (
                <>
                  <Crown size={18} color={colors.textPrimary} strokeWidth={2} />
                  <Text style={styles.ctaBtnText}>{t('paywall.startFreeTrial')}</Text>
                </>
              )}
            </Pressable>

            <Text style={styles.trialNote}>
              {t('paywall.trialNote', { price: selectedPlan === 'yearly' ? '$5' : '$9.99' })}
            </Text>

            <Pressable style={styles.restoreBtn} onPress={handleRestore}>
              <Text style={styles.restoreBtnText}>{t('paywall.restorePurchase')}</Text>
            </Pressable>
          </>
        )}

        {/* Cancel button */}
        <Pressable style={styles.cancelBtn} onPress={() => router.back()}>
          <Text style={styles.cancelBtnText}>{t('paywall.cancel')}</Text>
        </Pressable>

        {/* Legal links */}
        <View style={styles.legalRow}>
          <Pressable onPress={() => Linking.openURL('https://support.bolt.new/legal/terms')}>
            <Text style={styles.legalText}>{t('paywall.terms')}</Text>
          </Pressable>
          <Text style={styles.legalDot}>·</Text>
          <Pressable onPress={() => Linking.openURL('https://support.bolt.new/legal/privacy')}>
            <Text style={styles.legalText}>{t('paywall.privacy')}</Text>
          </Pressable>
        </View>

        <View style={{ height: 40 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  headerBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },
  backBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  premiumBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: colors.pink[500],
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: radius.pill,
  },
  premiumBadgeText: {
    fontFamily: typography.fontFamilyBold,
    fontSize: 11,
    color: colors.textPrimary,
  },
  scrollContent: {
    paddingBottom: spacing.xxl,
  },
  heroWrap: {
    alignItems: 'center',
    paddingVertical: spacing.xl,
    paddingHorizontal: spacing.lg,
  },
  heroGlow: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  crownCircle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: colors.pink[500] + '22',
    borderWidth: 2,
    borderColor: colors.pink[500],
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.md,
  },
  heroTitle: {
    fontFamily: typography.fontFamilyBold,
    fontSize: typography.h1.fontSize,
    lineHeight: typography.h1.lineHeight,
    color: colors.textPrimary,
    textAlign: 'center',
  },
  heroSubtitle: {
    fontFamily: typography.fontFamilyRegular,
    fontSize: typography.bodySmall.fontSize,
    color: colors.textSecondary,
    textAlign: 'center',
    marginTop: spacing.xs,
  },
  activeCard: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: spacing.lg,
    marginHorizontal: spacing.lg,
    marginBottom: spacing.lg,
    borderWidth: 1,
    borderColor: colors.success + '44',
  },
  activeIconRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginBottom: spacing.md,
  },
  activeTitle: {
    fontFamily: typography.fontFamilyBold,
    fontSize: typography.h4.fontSize,
    color: colors.textPrimary,
  },
  activePlanRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: spacing.sm,
    borderTopWidth: 1,
    borderTopColor: colors.dark[700],
  },
  activePlanLabel: {
    fontFamily: typography.fontFamilyRegular,
    fontSize: typography.bodySmall.fontSize,
    color: colors.textSecondary,
  },
  activePlanValue: {
    fontFamily: typography.fontFamilyBold,
    fontSize: typography.bodySmall.fontSize,
    color: colors.pink[400],
  },
  manageBtn: {
    backgroundColor: colors.dark[800],
    borderRadius: radius.md,
    paddingVertical: 12,
    alignItems: 'center',
    marginTop: spacing.md,
  },
  manageBtnText: {
    fontFamily: typography.fontFamilyMedium,
    fontSize: typography.bodySmall.fontSize,
    color: colors.textPrimary,
  },
  featuresCard: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: spacing.md,
    marginHorizontal: spacing.lg,
    marginBottom: spacing.lg,
  },
  featureRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: colors.dark[700],
  },
  featureIconWrap: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: colors.pink[500] + '22',
    alignItems: 'center',
    justifyContent: 'center',
  },
  featureText: {
    flex: 1,
    fontFamily: typography.fontFamilyMedium,
    fontSize: typography.bodySmall.fontSize,
    color: colors.textPrimary,
  },
  sectionLabel: {
    fontFamily: typography.fontFamilyBold,
    fontSize: typography.h4.fontSize,
    color: colors.textPrimary,
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.sm,
  },
  planCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: spacing.md,
    marginHorizontal: spacing.lg,
    marginBottom: spacing.sm,
    borderWidth: 1.5,
    borderColor: colors.dark[600],
    overflow: 'hidden',
  },
  planCardActive: {
    borderColor: colors.pink[500],
  },
  planCardGlow: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  planLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  planRadio: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: colors.dark[500],
    alignItems: 'center',
    justifyContent: 'center',
  },
  planRadioDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: colors.pink[500],
  },
  planName: {
    fontFamily: typography.fontFamilyBold,
    fontSize: typography.body.fontSize,
    color: colors.textPrimary,
  },
  planEquivalent: {
    fontFamily: typography.fontFamilyRegular,
    fontSize: typography.caption.fontSize,
    color: colors.textSecondary,
    marginTop: 2,
  },
  planRight: {
    alignItems: 'flex-end',
  },
  saveBadge: {
    backgroundColor: colors.pink[500],
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: radius.pill,
    marginBottom: 4,
  },
  saveBadgeText: {
    fontFamily: typography.fontFamilyBold,
    fontSize: 10,
    color: colors.textPrimary,
  },
  planPrice: {
    fontFamily: typography.fontFamilyBold,
    fontSize: typography.h3.fontSize,
    color: colors.textPrimary,
  },
  planPeriod: {
    fontFamily: typography.fontFamilyRegular,
    fontSize: typography.caption.fontSize,
    color: colors.textSecondary,
  },
  errorText: {
    fontFamily: typography.fontFamilyRegular,
    fontSize: typography.bodySmall.fontSize,
    color: colors.error,
    textAlign: 'center',
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.sm,
  },
  ctaBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    backgroundColor: colors.pink[500],
    borderRadius: radius.pill,
    paddingVertical: 16,
    marginHorizontal: spacing.lg,
    marginTop: spacing.md,
  },
  ctaBtnDisabled: {
    opacity: 0.6,
  },
  ctaBtnText: {
    fontFamily: typography.fontFamilyBold,
    fontSize: 16,
    color: colors.textPrimary,
  },
  trialNote: {
    fontFamily: typography.fontFamilyRegular,
    fontSize: typography.caption.fontSize,
    color: colors.textMuted,
    textAlign: 'center',
    paddingHorizontal: spacing.xl,
    marginTop: spacing.sm,
  },
  restoreBtn: {
    alignItems: 'center',
    paddingVertical: spacing.sm,
    marginTop: spacing.xs,
  },
  restoreBtnText: {
    fontFamily: typography.fontFamilyMedium,
    fontSize: typography.bodySmall.fontSize,
    color: colors.textSecondary,
  },
  cancelBtn: {
    alignItems: 'center',
    paddingVertical: spacing.md,
    marginTop: spacing.sm,
  },
  cancelBtnText: {
    fontFamily: typography.fontFamilyRegular,
    fontSize: typography.bodySmall.fontSize,
    color: colors.textMuted,
  },
  legalRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    marginTop: spacing.sm,
  },
  legalText: {
    fontFamily: typography.fontFamilyRegular,
    fontSize: typography.caption.fontSize,
    color: colors.textMuted,
  },
  legalDot: {
    fontFamily: typography.fontFamilyRegular,
    fontSize: typography.caption.fontSize,
    color: colors.textMuted,
  },
});
