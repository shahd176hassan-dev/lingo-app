import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  type ReactNode,
} from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const PREMIUM_KEY = 'fitsculpt_premium';
const PLAN_KEY = 'fitsculpt_plan';

export type SubscriptionPlan = 'monthly' | 'yearly' | null;

type SubscriptionContextValue = {
  isPremium: boolean;
  plan: SubscriptionPlan;
  loading: boolean;
  activatePremium: (plan: 'monthly' | 'yearly') => Promise<void>;
  deactivatePremium: () => Promise<void>;
  restorePurchase: () => Promise<void>;
};

const SubscriptionContext = createContext<SubscriptionContextValue | null>(null);

export function SubscriptionProvider({ children }: { children: ReactNode }) {
  const [isPremium, setIsPremium] = useState(false);
  const [plan, setPlan] = useState<SubscriptionPlan>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const stored = await AsyncStorage.getItem(PREMIUM_KEY);
        const storedPlan = await AsyncStorage.getItem(PLAN_KEY);
        if (stored === 'true') {
          setIsPremium(true);
          setPlan(storedPlan as SubscriptionPlan);
        }
      } catch {
        // ignore read errors
      }
      setLoading(false);
    })();
  }, []);

  const activatePremium = useCallback(async (selectedPlan: 'monthly' | 'yearly') => {
    // Integration point: replace with actual RevenueCat / StoreKit purchase call
    // Example with RevenueCat:
    //   await Purchases.purchasePackage(packageObj);
    //   const customerInfo = await Purchases.getCustomerInfo();
    //   setIsPremium(customerInfo.entitlements.active['premium'] !== undefined);
    await AsyncStorage.setItem(PREMIUM_KEY, 'true');
    await AsyncStorage.setItem(PLAN_KEY, selectedPlan);
    setIsPremium(true);
    setPlan(selectedPlan);
  }, []);

  const deactivatePremium = useCallback(async () => {
    // Integration point: call Purchases.restorePurchases() and check entitlements
    await AsyncStorage.removeItem(PREMIUM_KEY);
    await AsyncStorage.removeItem(PLAN_KEY);
    setIsPremium(false);
    setPlan(null);
  }, []);

  const restorePurchase = useCallback(async () => {
    // Integration point:
    //   const customerInfo = await Purchases.restorePurchases();
    //   const entitlement = customerInfo.entitlements.active['premium'];
    //   if (entitlement) { setIsPremium(true); setPlan(...) }
    // For now, check AsyncStorage (simulated restore)
    try {
      const stored = await AsyncStorage.getItem(PREMIUM_KEY);
      const storedPlan = await AsyncStorage.getItem(PLAN_KEY);
      if (stored === 'true') {
        setIsPremium(true);
        setPlan(storedPlan as SubscriptionPlan);
      }
    } catch {
      // ignore
    }
  }, []);

  return (
    <SubscriptionContext.Provider
      value={{
        isPremium,
        plan,
        loading,
        activatePremium,
        deactivatePremium,
        restorePurchase,
      }}>
      {children}
    </SubscriptionContext.Provider>
  );
}

export function useSubscription() {
  const ctx = useContext(SubscriptionContext);
  if (!ctx) throw new Error('useSubscription must be used within SubscriptionProvider');
  return ctx;
}
