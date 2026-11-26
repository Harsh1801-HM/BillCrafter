import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { MailCheck, ArrowLeft } from 'lucide-react-native';
import { Input } from '../../src/components/Input';
import { Button } from '../../src/components/Button';
import { authService } from '../../src/services/auth.service';

export default function VerifyEmailScreen() {
  const [token, setToken] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleVerify = async () => {
    if (!token.trim()) {
      setError('Please enter the verification code/token');
      return;
    }

    try {
      setLoading(true);
      setError(null);
      await authService.verifyEmail(token.trim());
      Alert.alert('Verified', 'Email successfully verified!', [
        { text: 'Continue', onPress: () => router.replace('/(tabs)') },
      ]);
    } catch (err: any) {
      const msg = err.response?.data?.message || 'Verification failed';
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-surface px-6 py-6 justify-between">
      <View>
        <TouchableOpacity
          onPress={() => router.back()}
          className="w-10 h-10 rounded-full bg-slate-100 items-center justify-center mb-6"
        >
          <ArrowLeft size={20} color="#111827" />
        </TouchableOpacity>

        <View className="items-center mb-8">
          <View className="w-16 h-16 rounded-2xl bg-teal-50 items-center justify-center mb-4">
            <MailCheck size={32} color="#14B8A6" />
          </View>
          <Text className="text-2xl font-extrabold text-textPrimary text-center">
            Verify Email Address
          </Text>
          <Text className="text-sm text-textSecondary text-center mt-2 px-4 leading-5">
            Enter the verification code or token sent to your email to activate all features.
          </Text>
        </View>

        {error && (
          <View className="bg-red-50 border border-red-200 rounded-xl p-3 mb-4">
            <Text className="text-sm text-danger font-medium">{error}</Text>
          </View>
        )}

        <Input
          label="Verification Code / Token"
          placeholder="Paste token here"
          value={token}
          onChangeText={(t) => {
            setToken(t);
            setError(null);
          }}
        />

        <Button
          title="Confirm Verification"
          onPress={handleVerify}
          loading={loading}
        />
      </View>

      <TouchableOpacity
        onPress={() => router.replace('/(tabs)')}
        className="py-3 items-center"
      >
        <Text className="text-sm font-semibold text-textSecondary">
          Skip for now
        </Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}
