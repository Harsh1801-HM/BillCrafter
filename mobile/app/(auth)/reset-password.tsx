import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { KeyRound, Lock, ArrowLeft } from 'lucide-react-native';
import { Input } from '../../src/components/Input';
import { Button } from '../../src/components/Button';
import { authService } from '../../src/services/auth.service';

export default function ResetPasswordScreen() {
  const [token, setToken] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleReset = async () => {
    if (!token.trim()) {
      setError('Please provide the reset token');
      return;
    }
    if (newPassword.length < 8) {
      setError('New password must be at least 8 characters');
      return;
    }
    if (newPassword !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    try {
      setLoading(true);
      setError(null);
      await authService.resetPassword({
        token: token.trim(),
        newPassword,
        confirmPassword,
      });

      Alert.alert('Success', 'Password successfully updated! Please sign in.', [
        { text: 'OK', onPress: () => router.replace('/(auth)/login') },
      ]);
    } catch (err: any) {
      const msg = err.response?.data?.message || 'Password reset failed';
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
        <Text className="text-2xl font-extrabold text-textPrimary mb-2">
          Create New Password
        </Text>
        <Text className="text-sm text-textSecondary mb-6">
          Enter the token sent to your email along with your new password.
        </Text>

        {error && (
          <View className="bg-red-50 border border-red-200 rounded-xl p-3 mb-4">
            <Text className="text-sm text-danger font-medium">{error}</Text>
          </View>
        )}

        <Input
          label="Reset Token"
          placeholder="Paste verification token"
          value={token}
          onChangeText={(t) => {
            setToken(t);
            setError(null);
          }}
          leftIcon={<KeyRound size={20} color="#64748B" />}
        />

        <Input
          label="New Password"
          placeholder="••••••••"
          value={newPassword}
          onChangeText={(t) => {
            setNewPassword(t);
            setError(null);
          }}
          isPassword
          leftIcon={<Lock size={20} color="#64748B" />}
        />

        <Input
          label="Confirm New Password"
          placeholder="••••••••"
          value={confirmPassword}
          onChangeText={(t) => {
            setConfirmPassword(t);
            setError(null);
          }}
          isPassword
          leftIcon={<Lock size={20} color="#64748B" />}
        />

        <Button
          title="Update Password"
          onPress={handleReset}
          loading={loading}
        />
      </ScrollView>
    </SafeAreaView>
  );
}
