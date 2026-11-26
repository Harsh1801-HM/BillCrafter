import React, { useState } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  TextInput,
  RefreshControl,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { useQuery } from '@tanstack/react-query';
import { Search, UserPlus, Users, Phone, Mail, MapPin, ChevronRight } from 'lucide-react-native';
import { Header } from '../../src/components/Header';
import { Card } from '../../src/components/Card';
import { EmptyState } from '../../src/components/EmptyState';
import { LoadingSkeleton } from '../../src/components/LoadingSkeleton';
import { customerService } from '../../src/services/customer.service';
import { useBusinessStore } from '../../src/store/businessStore';
import { Customer } from '../../src/types/customer';

export default function CustomersScreen() {
  const activeBusiness = useBusinessStore((s) => s.activeBusiness);
  const [search, setSearch] = useState('');

  const {
    data: pagedData,
    isLoading,
    refetch,
    isRefetching,
  } = useQuery({
    queryKey: ['customers', activeBusiness?.id, search],
    queryFn: () => {
      if (!activeBusiness?.id) return null;
      return customerService.getCustomers(activeBusiness.id, {
        search: search.trim() || undefined,
        size: 50,
      });
    },
    enabled: !!activeBusiness?.id,
  });

  const customers = pagedData?.content || [];

  const renderCustomerItem = ({ item }: { item: Customer }) => (
    <TouchableOpacity
      activeOpacity={0.7}
      onPress={() => router.push({ pathname: '/customer/[id]', params: { id: item.id } })}
    >
      <Card className="p-4 mb-3">
        <View className="flex-row items-center justify-between mb-2">
          <Text className="text-base font-bold text-textPrimary" numberOfLines={1}>
            {item.name}
          </Text>
          <ChevronRight size={18} color="#94A3B8" />
        </View>

        <View className="gap-1">
          {item.phone && (
            <View className="flex-row items-center">
              <Phone size={13} color="#64748B" className="mr-1.5" />
              <Text className="text-xs text-textSecondary font-medium">{item.phone}</Text>
            </View>
          )}

          {item.email && (
            <View className="flex-row items-center">
              <Mail size={13} color="#64748B" className="mr-1.5" />
              <Text className="text-xs text-textSecondary font-medium">{item.email}</Text>
            </View>
          )}

          {(item.city || item.state) && (
            <View className="flex-row items-center">
              <MapPin size={13} color="#64748B" className="mr-1.5" />
              <Text className="text-xs text-textSecondary font-medium">
                {[item.city, item.state].filter(Boolean).join(', ')}
              </Text>
            </View>
          )}

          {item.gstin && (
            <View className="mt-1 self-start bg-slate-100 px-2 py-0.5 rounded">
              <Text className="text-[10px] font-bold text-slate-700">
                GSTIN: {item.gstin}
              </Text>
            </View>
          )}
        </View>
      </Card>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView edges={['top']} className="flex-1 bg-background">
      <Header />

      <View className="px-4 py-3 flex-row items-center gap-2.5">
        <View className="flex-1 flex-row items-center bg-white border border-border rounded-xl px-3 py-2">
          <Search size={18} color="#94A3B8" className="mr-2" />
          <TextInput
            placeholder="Search customers by name, email, phone..."
            placeholderTextColor="#94A3B8"
            value={search}
            onChangeText={setSearch}
            className="flex-1 text-sm text-textPrimary"
          />
        </View>

        <TouchableOpacity
          activeOpacity={0.8}
          onPress={() => router.push('/customer/add')}
          className="bg-primary w-10 h-10 rounded-xl items-center justify-center shadow-sm"
        >
          <UserPlus size={18} color="#FFFFFF" />
        </TouchableOpacity>
      </View>

      <View className="flex-1 px-4">
        {isLoading ? (
          <LoadingSkeleton count={4} />
        ) : (
          <FlatList
            data={customers}
            keyExtractor={(item) => item.id}
            renderItem={renderCustomerItem}
            contentContainerClassName="pb-16"
            refreshControl={
              <RefreshControl refreshing={isRefetching} onRefresh={refetch} tintColor="#2563EB" />
            }
            ListEmptyComponent={
              <EmptyState
                icon={<Users size={32} color="#64748B" />}
                title={search ? 'No Matching Customers' : 'No Customers Added Yet'}
                description={
                  search
                    ? `No clients found matching "${search}". Try searching with a different term.`
                    : 'Add your clients to generate invoices with automatic address and GST auto-population.'
                }
                actionTitle="Add New Customer"
                onAction={() => router.push('/customer/add')}
              />
            }
          />
        )}
      </View>
    </SafeAreaView>
  );
}
