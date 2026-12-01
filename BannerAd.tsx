import { View, Text, StyleSheet, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import { X, Crown } from 'lucide-react-native';
import { colors, typography, spacing, radius } from '@/lib/theme';
import { useShouldShowAds, AD_UNIT_IDS } from '@/lib/ads';
import { useLanguage } from '@/lib/LanguageContext';

/**
 * Banner ad component with AdMob integration point.
 *
 * To go live, install react-native-google-mobile-ads and replace the mock
 * banner body with:
 *
 *   <BannerAd
 *     unitId={AD_UNIT_IDS.banner!}
 *     size={BannerAdSize.ANCHORED_ADAPTIVE_BANNER}
 *   />
 *
 * The mock renders a styled placeholder so the layout is correct in preview.
 * Premium users see nothing — the component returns null.
 */
export function BannerAd() {
  const showAds = useShouldShowAds();
  const { t } = useLanguage();
  const router = useRouter();

  if (!showAds) return null;

  return (
    <View style={styles.container}>
      <View style={styles.banner}>
        <View style={styles.leftCol}>
          <Text style={styles.sponsoredLabel}>{t('ad.sponsored')}</Text>
          <Text style={styles.adText}>{t('ad.adPlaceholder')}</Text>
          {/* Integration point: replace with <BannerAd unitId={AD_UNIT_IDS.banner!} size={...} /> */}
        </View>
        <Pressable
          style={styles.removeAdsBtn}
          onPress={() => router.push('/paywall')}>
          <Crown size={13} color={colors.textPrimary} strokeWidth={2} />
          <Text style={styles.removeAdsText}>{t('ad.removeAds')}</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.dark[900],
    borderTopWidth: 1,
    borderTopColor: colors.dark[700],
  },
  banner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.md,
    paddingVertical: 10,
    minHeight: 56,
  },
  leftCol: {
    flex: 1,
  },
  sponsoredLabel: {
    fontFamily: typography.fontFamilyMedium,
    fontSize: 9,
    color: colors.dark[400],
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  adText: {
    fontFamily: typography.fontFamilyRegular,
    fontSize: 13,
    color: colors.textSecondary,
    marginTop: 2,
  },
  removeAdsBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: colors.pink[500],
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: radius.pill,
  },
  removeAdsText: {
    fontFamily: typography.fontFamilyBold,
    fontSize: 11,
    color: colors.textPrimary,
  },
});
