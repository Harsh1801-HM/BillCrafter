import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, KeyboardAvoidingView, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { User, Mail, Lock, CheckSquare, Square, ReceiptText } from 'lucide-react-native';
import { Input } from '../../src/components/Input';
import { Button } from '../../src/components/Button';
import { authService } from '../../src/services/auth.service';
import { useAuthStore } from '../../src/store/authStore';

export default function RegisterScreen() {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const { setAuth } = useAuthStore();

  const handleRegister = async () => {
    if (!fullName.trim()) {
      setError('Please enter your full name');
      return;
    }
    if (!email.trim()) {
      setError('Please enter a valid email address');
      return;
    }
    if (password.length < 8) {
      setError('Password must be at least 8 characters');
      return;
    }
    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }
    if (!termsAccepted) {
      setError('Please accept the Terms of Service & Privacy Policy');
      return;
    }

    try {
      setLoading(true);
      setError(null);
      const authData = await authService.register({
        fullName: fullName.trim(),
        email: email.trim(),
        password,
        confirmPassword,
        termsAccepted: true,
      });

      setAuth(authData);
      router.replace('/business-setup');
    } catch (err: any) {
      const msg = err.response?.data?.message || 'Registration failed. Please try again.';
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
        <ScrollView contentContainerClassName="px-6 py-6 flex-grow">
          <View className="items-center mb-6">
            <View className="w-14 h-14 rounded-2xl bg-primary items-center justify-center shadow-md mb-3">
              <ReceiptText size={28} color="#14B8A6" strokeWidth={2.2} />
            </View>
            <Text className="text-2xl font-extrabold text-textPrimary text-center">
              Create Account
            </Text>
            <Text className="text-sm text-textSecondary text-center mt-1">
              Start building professional invoices in minutes
            </Text>
          </View>

          {error && (
            <View className="bg-red-50 border border-red-200 rounded-xl p-3 mb-4">
              <Text className="text-sm text-danger font-medium">{error}</Text>
            </View>
          )}

          <Input
            label="Full Name"
            placeholder="Jane Doe"
            value={fullName}
            onChangeText={(t) => {
              setFullName(t);
              setError(null);
            }}
            leftIcon={<User size={20} color="#64748B" />}
          />

          <Input
            label="Email Address"
            placeholder="jane@example.com"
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
            label="Password (min 8 characters)"
            placeholder="••••••••"
            value={password}
            onChangeText={(t) => {
              setPassword(t);
              setError(null);
            }}
            isPassword
            leftIcon={<Lock size={20} color="#64748B" />}
          />

          <Input
            label="Confirm Password"
            placeholder="••••••••"
            value={confirmPassword}
            onChangeText={(t) => {
              setConfirmPassword(t);
              setError(null);
            }}
            isPassword
            leftIcon={<Lock size={20} color="#64748B" />}
          />

          <TouchableOpacity
            activeOpacity={0.8}
            onPress={() => setTermsAccepted(!termsAccepted)}
            className="flex-row items-center mb-6"
          >
            {termsAccepted ? (
              <CheckSquare size={20} color="#2563EB" />
            ) : (
              <Square size={20} color="#64748B" />
            )}
            <Text className="text-xs text-textSecondary ml-2 flex-1">
              I agree to the <Text className="text-secondary font-semibold">Terms of Service</Text> and{' '}
              <Text className="text-secondary font-semibold">Privacy Policy</Text>
            </Text>
          </TouchableOpacity>

          <Button
            title="Create Account"
            onPress={handleRegister}
            loading={loading}
          />

          <View className="flex-row items-center justify-center mt-6">
            <Text className="text-sm text-textSecondary">
              Already have an account?{' '}
            </Text>
            <TouchableOpacity onPress={() => router.push('/(auth)/login')}>
              <Text className="text-sm font-bold text-secondary">
                Sign In
              </Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
