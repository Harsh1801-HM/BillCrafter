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
import { Search, FilePlus, ReceiptText, ChevronRight, Filter } from 'lucide-react-native';
import { Header } from '../../src/components/Header';
import { Card } from '../../src/components/Card';
import { Badge } from '../../src/components/Badge';
import { EmptyState } from '../../src/components/EmptyState';
import { LoadingSkeleton } from '../../src/components/LoadingSkeleton';
import { dashboardService } from '../../src/services/dashboard.service';
import { useBusinessStore } from '../../src/store/businessStore';

const STATUS_FILTERS = ['ALL', 'DRAFT', 'SENT', 'PAID', 'OVERDUE'];

export default function InvoicesScreen() {
  const activeBusiness = useBusinessStore((s) => s.activeBusiness);
  const [activeFilter, setActiveFilter] = useState('ALL');
  const [search, setSearch] = useState('');

  const { data: metrics, isLoading, refetch, isRefetching } = useQuery({
    queryKey: ['dashboard', activeBusiness?.id],
    queryFn: () => {
      if (!activeBusiness?.id) return null;
      return dashboardService.getDashboardMetrics(activeBusiness.id);
    },
    enabled: !!activeBusiness?.id,
  });

  const currencySymbol = activeBusiness?.settings?.currencySymbol || '₹';
  const allInvoices = metrics?.recentInvoices || [];

  const filteredInvoices = allInvoices.filter((inv) => {
    const matchStatus = activeFilter === 'ALL' || inv.status === activeFilter;
    const matchSearch =
      !search.trim() ||
      inv.invoiceNumber.toLowerCase().includes(search.toLowerCase()) ||
      inv.customerName.toLowerCase().includes(search.toLowerCase());
    return matchStatus && matchSearch;
  });

  return (
    <SafeAreaView edges={['top']} className="flex-1 bg-background">
      <Header />

      <View className="px-4 py-3 bg-white border-b border-border">
        <View className="flex-row items-center gap-2 mb-3">
          <View className="flex-1 flex-row items-center bg-slate-50 border border-border rounded-xl px-3 py-2">
            <Search size={18} color="#94A3B8" className="mr-2" />
            <TextInput
              placeholder="Search invoice number, client..."
              placeholderTextColor="#94A3B8"
              value={search}
              onChangeText={setSearch}
              className="flex-1 text-sm text-textPrimary"
            />
          </View>

          <TouchableOpacity
            activeOpacity={0.8}
            onPress={() => router.push('/(tabs)/create')}
            className="bg-primary w-10 h-10 rounded-xl items-center justify-center shadow-sm"
          >
            <FilePlus size={18} color="#FFFFFF" />
          </TouchableOpacity>
        </View>

        <View className="flex-row gap-2">
          {STATUS_FILTERS.map((filter) => (
            <TouchableOpacity
              key={filter}
              onPress={() => setActiveFilter(filter)}
              className={`px-3 py-1 rounded-full border ${
                activeFilter === filter
                  ? 'bg-secondary border-secondary'
                  : 'bg-white border-border'
              }`}
            >
              <Text
                className={`text-xs font-semibold ${
                  activeFilter === filter ? 'text-white' : 'text-textSecondary'
                }`}
              >
                {filter}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <View className="flex-1 px-4 pt-3">
        {isLoading ? (
          <LoadingSkeleton count={4} />
        ) : (
          <FlatList
            data={filteredInvoices}
            keyExtractor={(item) => item.id}
            contentContainerClassName="pb-16"
            refreshControl={
              <RefreshControl refreshing={isRefetching} onRefresh={refetch} tintColor="#2563EB" />
            }
            renderItem={({ item }) => (
              <TouchableOpacity
                activeOpacity={0.7}
                onPress={() => router.push('/invoice/details')}
              >
                <Card className="flex-row items-center justify-between p-4 mb-3">
                  <View className="flex-1 mr-2">
                    <View className="flex-row items-center mb-1">
                      <Text className="text-base font-bold text-textPrimary mr-2">
                        {item.invoiceNumber}
                      </Text>
                      <Badge status={item.status} />
                    </View>
                    <Text className="text-xs text-textSecondary font-medium">
                      {item.customerName} • Issued: {item.issueDate}
                    </Text>
                  </View>

                  <View className="items-end">
                    <Text className="text-base font-extrabold text-textPrimary">
                      {currencySymbol}
                      {Number(item.totalAmount).toFixed(2)}
                    </Text>
                    <ChevronRight size={16} color="#94A3B8" className="mt-1" />
                  </View>
                </Card>
              </TouchableOpacity>
            )}
            ListEmptyComponent={
              <EmptyState
                icon={<ReceiptText size={32} color="#64748B" />}
                title="No Invoices Found"
                description={
                  search
                    ? `No invoices match "${search}".`
                    : 'Create and customize your business invoices to get paid promptly.'
                }
                actionTitle="Create Invoice"
                onAction={() => router.push('/(tabs)/create')}
              />
            }
          />
        )}
      </View>
    </SafeAreaView>
  );
}
