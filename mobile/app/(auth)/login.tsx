import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, Alert, KeyboardAvoidingView, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { Mail, Lock, ReceiptText } from 'lucide-react-native';
import { Input } from '../../src/components/Input';
import { Button } from '../../src/components/Button';
import { authService } from '../../src/services/auth.service';
import { businessService } from '../../src/services/business.service';
import { useAuthStore } from '../../src/store/authStore';
import { useBusinessStore } from '../../src/store/businessStore';

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const { setAuth } = useAuthStore();
  const { setBusinesses, setActiveBusiness } = useBusinessStore();

  const handleLogin = async () => {
    if (!email.trim() || !password) {
      setError('Please enter both email and password');
      return;
    }

    try {
      setLoading(true);
      setError(null);
      const authData = await authService.login({
        email: email.trim(),
        password,
        deviceInfo: 'BillCrafter Mobile App',
      });

      setAuth(authData);

      // Fetch user's existing businesses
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
        router.replace('/business-setup');
      }
    } catch (err: any) {
      const msg = err.response?.data?.message || 'Invalid email or password';
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-surface">
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        className="flex-1"
      >
        <ScrollView contentContainerClassName="px-6 py-8 justify-center flex-grow">
          <View className="items-center mb-8">
            <View className="w-16 h-16 rounded-2xl bg-primary items-center justify-center shadow-md mb-4">
              <ReceiptText size={32} color="#14B8A6" strokeWidth={2.2} />
            </View>
            <Text className="text-2xl font-extrabold text-textPrimary text-center">
              Sign In to BillCrafter
            </Text>
            <Text className="text-sm text-textSecondary text-center mt-1">
              Your Business. Your Identity. Your Invoices.
            </Text>
          </View>

          {error && (
            <View className="bg-red-50 border border-red-200 rounded-xl p-3 mb-4">
              <Text className="text-sm text-danger font-medium">{error}</Text>
            </View>
          )}

          <Input
            label="Email Address"
            placeholder="name@company.com"
            value={email}
            onChangeText={(t) => {
              setEmail(t);
              setError(null);
            }}
            keyboardType="email-address"
            autoCapitalize="none"
            leftIcon={<Mail size={20} color="#64748B" />}
          />

          <Input
            label="Password"
            placeholder="••••••••"
            value={password}
            onChangeText={(t) => {
              setPassword(t);
              setError(null);
            }}
            isPassword
            leftIcon={<Lock size={20} color="#64748B" />}
          />

          <View className="flex-row justify-end mb-6">
            <TouchableOpacity onPress={() => router.push('/(auth)/forgot-password')}>
              <Text className="text-sm font-semibold text-secondary">
                Forgot Password?
              </Text>
            </TouchableOpacity>
          </View>

          <Button
            title="Sign In"
            onPress={handleLogin}
            loading={loading}
          />

          <View className="flex-row items-center justify-center mt-8">
            <Text className="text-sm text-textSecondary">
              Don't have an account?{' '}
            </Text>
            <TouchableOpacity onPress={() => router.push('/(auth)/register')}>
              <Text className="text-sm font-bold text-secondary">
                Create Account
              </Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
