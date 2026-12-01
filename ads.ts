import { Platform } from 'react-native';
import { useSubscription } from '@/lib/SubscriptionContext';

/**
 * AdMob integration module.
 *
 * INTEGRATION POINTS — to go live, install react-native-google-mobile-ads and
 * replace the mock bodies below with the real SDK calls:
 *
 *   npm install react-native-google-mobile-ads
 *
 * Then in app.json add the plugin:
 *   "react-native-google-mobile-ads": { "androidAppId": "ca-app-pub-xxx", "iosAppId": "ca-app-pub-xxx" }
 *
 * Banner:
 *   import { BannerAd, BannerAdSize } from 'react-native-google-mobile-ads';
 *   <BannerAd unitId={adUnitId} size={BannerAdSize.ANCHORED_ADAPTIVE_BANNER} />
 *
 * Interstitial:
 *   const interstitial = await InterstitialAd.createForAdRequest(interstitialUnitId);
 *   await interstitial.load();
 *   await interstitial.show();
 */

export const AD_UNIT_IDS = {
  banner: Platform.select({
    android: 'ca-app-pub-3940256099942544/6300978111',
    ios: 'ca-app-pub-3940256099942544/2934735716',
    default: 'ca-app-pub-3940256099942544/6300978111',
  }),
  interstitial: Platform.select({
    android: 'ca-app-pub-3940256099942544/1033173712',
    ios: 'ca-app-pub-3940256099942544/4411468910',
    default: 'ca-app-pub-3940256099942544/1033173712',
  }),
};

/**
 * Whether banner ads should be visible. Returns false for premium users.
 */
export function useShouldShowAds(): boolean {
  const { isPremium } = useSubscription();
  return !isPremium;
}

/**
 * Show an interstitial ad. No-ops for premium users.
 * Call this at natural transition points (e.g. after completing a workout,
 * before opening a detail view, or on tab switch after N actions).
 *
 * Integration point: replace the mock with:
 *   const ad = await InterstitialAd.createForAdRequest(AD_UNIT_IDS.interstitial!);
 *   await ad.load();
 *   await ad.show();
 */
export async function showInterstitialAd(): Promise<void> {
  // Integration point: check premium status via the subscription context.
  // This function is called outside React render, so callers should guard
  // with useShouldShowAds() before calling if needed.
  if (__DEV__) {
    console.log('[AdMob] Interstitial ad would show here');
  }
}
