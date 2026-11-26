import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { Mail, ArrowLeft, CheckCircle } from 'lucide-react-native';
import { Input } from '../../src/components/Input';
import { Button } from '../../src/components/Button';
import { authService } from '../../src/services/auth.service';

export default function ForgotPasswordScreen() {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async () => {
    if (!email.trim()) {
      setError('Please enter your email address');
      return;
    }

    try {
      setLoading(true);
      setError(null);
      await authService.forgotPassword(email.trim());
      setSubmitted(true);
    } catch (err: any) {
      const msg = err.response?.data?.message || 'Failed to submit request';
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-surface px-6 py-6">
      <TouchableOpacity
        onPress={() => router.back()}
        className="w-10 h-10 rounded-full bg-slate-100 items-center justify-center mb-6"
      >
        <ArrowLeft size={20} color="#111827" />
      </TouchableOpacity>

      <ScrollView contentContainerClassName="flex-grow justify-center pb-8">
        {submitted ? (
          <View className="items-center px-4">
            <CheckCircle size={56} color="#10B981" />
            <Text className="text-2xl font-bold text-textPrimary text-center mt-4 mb-2">
              Check Your Inbox
            </Text>
            <Text className="text-sm text-textSecondary text-center mb-8 leading-5">
              If an account is associated with {email}, we've sent password reset instructions.
            </Text>
            <Button
              title="Return to Sign In"
              onPress={() => router.replace('/(auth)/login')}
              variant="outline"
            />
            <TouchableOpacity
              onPress={() => router.push('/(auth)/reset-password')}
              className="mt-4 py-2"
            >
              <Text className="text-sm font-semibold text-secondary text-center">
                Have a reset token? Enter it here
              </Text>
            </TouchableOpacity>
          </View>
        ) : (
          <View>
            <Text className="text-2xl font-extrabold text-textPrimary mb-2">
              Reset Password
            </Text>
            <Text className="text-sm text-textSecondary mb-6 leading-5">
              Enter your registered email address and we'll send you instructions to reset your password.
            </Text>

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

            <Button
              title="Send Reset Link"
              onPress={handleSubmit}
              loading={loading}
            />
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}
