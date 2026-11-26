import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { ChevronDown, Bell, Building2 } from 'lucide-react-native';
import { useAuthStore } from '../store/authStore';
import { useBusinessStore } from '../store/businessStore';
import { router } from 'expo-router';

interface HeaderProps {
  onPressBusinessSelector?: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onPressBusinessSelector }) => {
  const user = useAuthStore((s) => s.user);
  const activeBusiness = useBusinessStore((s) => s.activeBusiness);

  const getInitials = (name?: string) => {
    if (!name) return 'BC';
    const parts = name.trim().split(' ');
    if (parts.length >= 2) return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
    return name.slice(0, 2).toUpperCase();
  };

  return (
    <View className="flex-row items-center justify-between py-3 px-4 bg-white border-b border-border">
      <View className="flex-1 mr-3">
        <Text className="text-xs text-textSecondary font-medium">
          Welcome back, {user?.fullName?.split(' ')[0] || 'User'}
        </Text>

        <TouchableOpacity
          activeOpacity={0.7}
          onPress={onPressBusinessSelector || (() => router.push('/business-setup'))}
          className="flex-row items-center mt-0.5"
        >
          <Building2 size={15} color="#2563EB" />
          <Text className="text-base font-bold text-textPrimary ml-1.5 mr-1" numberOfLines={1}>
            {activeBusiness?.businessName || 'Select / Create Business'}
          </Text>
          <ChevronDown size={16} color="#64748B" />
        </TouchableOpacity>
      </View>

      <View className="flex-row items-center">
        <TouchableOpacity
          activeOpacity={0.7}
          className="w-10 h-10 rounded-full bg-slate-100 items-center justify-center mr-2.5"
        >
          <Bell size={18} color="#111827" />
        </TouchableOpacity>

        <TouchableOpacity
          activeOpacity={0.7}
          onPress={() => router.push('/(tabs)/settings')}
          className="w-10 h-10 rounded-full bg-primary items-center justify-center"
        >
          <Text className="text-white text-sm font-bold">
            {getInitials(user?.fullName)}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};
