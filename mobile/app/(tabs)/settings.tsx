import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import {
  User,
  Building2,
  DollarSign,
  Shield,
  Bell,
  HelpCircle,
  FileCheck2,
  LogOut,
  ChevronRight,
  Plus,
} from 'lucide-react-native';
import { Card } from '../../src/components/Card';
import { Button } from '../../src/components/Button';
import { useAuthStore } from '../../src/store/authStore';
import { useBusinessStore } from '../../src/store/businessStore';
import { authService } from '../../src/services/auth.service';

export default function SettingsScreen() {
  const { user, logout, refreshToken } = useAuthStore();
  const { businesses, activeBusiness, setActiveBusiness, clear: clearBusinesses } =
    useBusinessStore();

  const handleLogout = () => {
    Alert.alert('Sign Out', 'Are you sure you want to sign out from BillCrafter?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Sign Out',
        style: 'destructive',
        onPress: async () => {
          try {
            await authService.logout(refreshToken || undefined);
          } catch {
            // Ignore network errors on logout
          }
          logout();
          clearBusinesses();
          router.replace('/(auth)/login');
        },
      },
    ]);
  };

  return (
    <SafeAreaView edges={['top']} className="flex-1 bg-background">
      <ScrollView contentContainerClassName="px-4 py-4 pb-16">
        <View className="mb-4">
          <Text className="text-2xl font-extrabold text-textPrimary">Settings</Text>
          <Text className="text-xs text-textSecondary mt-0.5">
            Manage your account, businesses, security, and preferences.
          </Text>
        </View>

        {/* Profile Card */}
        <Card className="flex-row items-center p-4 mb-4">
          <View className="w-14 h-14 rounded-full bg-primary items-center justify-center mr-3.5">
            <Text className="text-white text-lg font-bold">
              {user?.fullName?.slice(0, 2).toUpperCase() || 'BC'}
            </Text>
          </View>
          <View className="flex-1">
            <Text className="text-base font-bold text-textPrimary">{user?.fullName}</Text>
            <Text className="text-xs text-textSecondary">{user?.email}</Text>
            <View className="mt-1 self-start bg-emerald-50 px-2 py-0.5 rounded">
              <Text className="text-[10px] font-bold text-emerald-700">
                {user?.role === 'ROLE_USER' ? 'Standard Account' : user?.role}
              </Text>
            </View>
          </View>
        </Card>

        {/* Business Profiles Switcher */}
        <View className="mb-4">
          <View className="flex-row items-center justify-between mb-2">
            <Text className="text-xs font-bold text-textSecondary uppercase tracking-wider">
              Business Profiles ({businesses.length})
            </Text>
            <TouchableOpacity
              onPress={() => router.push('/business-setup')}
              className="flex-row items-center"
            >
              <Plus size={14} color="#2563EB" />
              <Text className="text-xs font-bold text-secondary ml-1">New Profile</Text>
            </TouchableOpacity>
          </View>

          {businesses.map((biz) => (
            <TouchableOpacity
              key={biz.id}
              activeOpacity={0.7}
              onPress={() => setActiveBusiness(biz)}
            >
              <Card
                className={`p-3.5 mb-2 ${
                  activeBusiness?.id === biz.id
                    ? 'border-secondary bg-blue-50/20'
                    : 'border-border'
                }`}
              >
                <View className="flex-row items-center justify-between">
                  <View className="flex-row items-center flex-1">
                    <Building2
                      size={20}
                      color={activeBusiness?.id === biz.id ? '#2563EB' : '#64748B'}
                      className="mr-3"
                    />
                    <View className="flex-1">
                      <Text
                        className={`text-sm font-bold ${
                          activeBusiness?.id === biz.id
                            ? 'text-secondary'
                            : 'text-textPrimary'
                        }`}
                      >
                        {biz.businessName}
                      </Text>
                      <Text className="text-xs text-textSecondary">
                        {biz.city}, {biz.country} • Currency: {biz.settings?.currency || 'INR'}
                      </Text>
                    </View>
                  </View>

                  {activeBusiness?.id === biz.id && (
                    <View className="bg-secondary px-2 py-0.5 rounded-full">
                      <Text className="text-[10px] font-bold text-white">Active</Text>
                    </View>
                  )}
                </View>
              </Card>
            </TouchableOpacity>
          ))}
        </View>

        {/* Preferences */}
        <Card className="p-2 mb-4">
          <TouchableOpacity
            className="flex-row items-center justify-between p-3 border-b border-slate-100"
            onPress={() => router.push('/business-setup')}
          >
            <View className="flex-row items-center">
              <DollarSign size={18} color="#64748B" className="mr-3" />
              <Text className="text-sm font-semibold text-textPrimary">
                Currency & Tax Settings
              </Text>
            </View>
            <ChevronRight size={18} color="#94A3B8" />
          </TouchableOpacity>

          <TouchableOpacity
            className="flex-row items-center justify-between p-3 border-b border-slate-100"
            onPress={() => Alert.alert('Security', 'Your session uses stateless cryptographic JWT rotation.')}
          >
            <View className="flex-row items-center">
              <Shield size={18} color="#64748B" className="mr-3" />
              <Text className="text-sm font-semibold text-textPrimary">
                Security & Passwords
              </Text>
            </View>
            <ChevronRight size={18} color="#94A3B8" />
          </TouchableOpacity>

          <TouchableOpacity
            className="flex-row items-center justify-between p-3"
            onPress={() => Alert.alert('Notifications', 'Push notifications enabled for invoice dues.')}
          >
            <View className="flex-row items-center">
              <Bell size={18} color="#64748B" className="mr-3" />
              <Text className="text-sm font-semibold text-textPrimary">
                Notification Preferences
              </Text>
            </View>
            <ChevronRight size={18} color="#94A3B8" />
          </TouchableOpacity>
        </Card>

        {/* Legal & Info */}
        <Card className="p-2 mb-6">
          <TouchableOpacity
            className="flex-row items-center justify-between p-3 border-b border-slate-100"
            onPress={() =>
              Alert.alert(
                'About BillCrafter',
                'BillCrafter v1.0.0\nUniversal Invoice Generator & Business Management\nTagline: Create. Customize. Calculate. Get Paid.'
              )
            }
          >
            <View className="flex-row items-center">
              <HelpCircle size={18} color="#64748B" className="mr-3" />
              <Text className="text-sm font-semibold text-textPrimary">About BillCrafter</Text>
            </View>
            <ChevronRight size={18} color="#94A3B8" />
          </TouchableOpacity>

          <TouchableOpacity
            className="flex-row items-center justify-between p-3 border-b border-slate-100"
            onPress={() => Alert.alert('Terms of Service', 'Standard SaaS Enterprise Terms and End User License.')}
          >
            <View className="flex-row items-center">
              <FileCheck2 size={18} color="#64748B" className="mr-3" />
              <Text className="text-sm font-semibold text-textPrimary">Terms of Service</Text>
            </View>
            <ChevronRight size={18} color="#94A3B8" />
          </TouchableOpacity>

          <TouchableOpacity
            className="flex-row items-center justify-between p-3"
            onPress={() => Alert.alert('Privacy Policy', 'Zero data sharing. Strict multi-tenant isolation.')}
          >
            <View className="flex-row items-center">
              <Shield size={18} color="#64748B" className="mr-3" />
              <Text className="text-sm font-semibold text-textPrimary">Privacy Policy</Text>
            </View>
            <ChevronRight size={18} color="#94A3B8" />
          </TouchableOpacity>
        </Card>

        {/* Logout Button */}
        <Button
          title="Sign Out"
          variant="outline"
          onPress={handleLogout}
          leftIcon={<LogOut size={18} color="#EF4444" />}
          className="border-red-200"
          style={{ borderColor: '#FECACA' }}
        />
      </ScrollView>
    </SafeAreaView>
  );
}
