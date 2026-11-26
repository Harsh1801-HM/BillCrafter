import React, { useEffect, useState } from 'react';
import { View, Text, ActivityIndicator } from 'react-native';
import { router } from 'expo-router';
import { ReceiptText } from 'lucide-react-native';
import { useAuthStore } from '../src/store/authStore';
import { useBusinessStore } from '../src/store/businessStore';
import { businessService } from '../src/services/business.service';

export default function SplashScreen() {
  const { isAuthenticated, accessToken } = useAuthStore();
  const { setBusinesses, setActiveBusiness } = useBusinessStore();
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    const checkSession = async () => {
      // Simulate splash display minimum duration (1.2s)
      await new Promise((res) => setTimeout(res, 1200));

      if (isAuthenticated && accessToken) {
        try {
          const businesses = await businessService.getUserBusinesses();
          setBusinesses(businesses);
          if (businesses.length > 0) {
            setActiveBusiness(businesses[0]);
            router.replace('/(tabs)');
          } else {
            router.replace('/business-setup');
          }
        } catch {
          router.replace('/(tabs)');
        }
      } else {
        router.replace('/onboarding');
      }
      setChecking(false);
    };

    checkSession();
  }, [isAuthenticated, accessToken]);

  return (
    <View className="flex-1 bg-primary items-center justify-center px-6">
      <View className="w-24 h-24 rounded-3xl bg-secondary items-center justify-center shadow-lg mb-6">
        <ReceiptText size={48} color="#FFFFFF" strokeWidth={2.2} />
      </View>

      <Text className="text-3xl font-extrabold text-white tracking-wider mb-2">
        BillCrafter
      </Text>

      <Text className="text-accent text-sm font-semibold tracking-widest text-center uppercase mb-12">
        Create. Customize. Calculate. Get Paid.
      </Text>

      {checking && (
        <View className="items-center">
          <ActivityIndicator size="small" color="#14B8A6" />
          <Text className="text-xs text-slate-400 mt-3 font-medium">
            Loading secure workspace...
          </Text>
        </View>
      )}
    </View>
  );
}
