import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  RefreshControl,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { useQuery } from '@tanstack/react-query';
import {
  FilePlus,
  UserPlus,
  PackagePlus,
  FileSpreadsheet,
  ReceiptText,
  TrendingUp,
  CreditCard,
  Clock,
  ArrowRight,
} from 'lucide-react-native';
import { Header } from '../../src/components/Header';
import { Card } from '../../src/components/Card';
import { Badge } from '../../src/components/Badge';
import { EmptyState } from '../../src/components/EmptyState';
import { LoadingSkeleton } from '../../src/components/LoadingSkeleton';
import { dashboardService } from '../../src/services/dashboard.service';
import { useBusinessStore } from '../../src/store/businessStore';

export default function DashboardScreen() {
  const activeBusiness = useBusinessStore((s) => s.activeBusiness);

  const {
    data: metrics,
    isLoading,
    refetch,
    isRefetching,
  } = useQuery({
    queryKey: ['dashboard', activeBusiness?.id],
    queryFn: () => {
      if (!activeBusiness?.id) return null;
      return dashboardService.getDashboardMetrics(activeBusiness.id);
    },
    enabled: !!activeBusiness?.id,
  });

  const currencySymbol = metrics?.currencySymbol || activeBusiness?.settings?.currencySymbol || '₹';

  return (
    <SafeAreaView edges={['top']} className="flex-1 bg-background">
      <Header />

      <ScrollView
        contentContainerClassName="px-4 py-4 pb-12"
        refreshControl={
          <RefreshControl refreshing={isRefetching} onRefresh={refetch} tintColor="#2563EB" />
        }
      >
        {!activeBusiness ? (
          <EmptyState
            icon={<ReceiptText size={32} color="#2563EB" />}
            title="No Active Business Profile"
            description="Create your first business profile to manage invoices, clients, and catalog items."
            actionTitle="Setup Business"
            onAction={() => router.push('/business-setup')}
          />
        ) : isLoading ? (
          <LoadingSkeleton count={4} />
        ) : (
          <>
            {/* Financial Overview Cards */}
            <View className="mb-4">
              <Text className="text-xs font-bold text-textSecondary uppercase tracking-wider mb-2.5">
                Financial Overview
              </Text>

              <View className="flex-row gap-3 mb-3">
                <Card className="flex-1 bg-white mb-0 border-l-4 border-l-secondary">
                  <View className="flex-row items-center justify-between mb-1">
                    <Text className="text-xs font-semibold text-textSecondary">
                      Total Revenue
                    </Text>
                    <TrendingUp size={16} color="#2563EB" />
                  </View>
                  <Text className="text-xl font-black text-textPrimary">
                    {currencySymbol}
                    {(metrics?.totalRevenue || 0).toLocaleString(undefined, {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2,
                    })}
                  </Text>
                </Card>

                <Card className="flex-1 bg-white mb-0 border-l-4 border-l-emerald-500">
                  <View className="flex-row items-center justify-between mb-1">
                    <Text className="text-xs font-semibold text-textSecondary">
                      Collected
                    </Text>
                    <CreditCard size={16} color="#10B981" />
                  </View>
                  <Text className="text-xl font-black text-emerald-600">
                    {currencySymbol}
                    {(metrics?.amountCollected || 0).toLocaleString(undefined, {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2,
                    })}
                  </Text>
                </Card>
              </View>

              <View className="flex-row gap-3">
                <Card className="flex-1 bg-white mb-0 border-l-4 border-l-amber-500">
                  <View className="flex-row items-center justify-between mb-1">
                    <Text className="text-xs font-semibold text-textSecondary">
                      Outstanding
                    </Text>
                    <Clock size={16} color="#F59E0B" />
                  </View>
                  <Text className="text-xl font-black text-amber-600">
                    {currencySymbol}
                    {(metrics?.outstandingPayments || 0).toLocaleString(undefined, {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2,
                    })}
                  </Text>
                </Card>

                <Card className="flex-1 bg-white mb-0 border-l-4 border-l-slate-700">
                  <View className="flex-row items-center justify-between mb-1">
                    <Text className="text-xs font-semibold text-textSecondary">
                      Invoices
                    </Text>
                    <ReceiptText size={16} color="#334155" />
                  </View>
                  <Text className="text-xl font-black text-slate-800">
                    {metrics?.totalInvoices || 0}
                  </Text>
                </Card>
              </View>
            </View>

            {/* Quick Actions */}
            <View className="mb-5">
              <Text className="text-xs font-bold text-textSecondary uppercase tracking-wider mb-2.5">
                Quick Actions
              </Text>

              <View className="flex-row gap-2.5">
                <TouchableOpacity
                  activeOpacity={0.7}
                  onPress={() => router.push('/(tabs)/create')}
                  className="flex-1 bg-white p-3 rounded-2xl border border-border items-center justify-center shadow-sm"
                >
                  <View className="w-10 h-10 rounded-xl bg-blue-50 items-center justify-center mb-1.5">
                    <FilePlus size={20} color="#2563EB" />
                  </View>
                  <Text className="text-xs font-bold text-textPrimary text-center">
                    New Invoice
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity
                  activeOpacity={0.7}
                  onPress={() => router.push('/customer/add')}
                  className="flex-1 bg-white p-3 rounded-2xl border border-border items-center justify-center shadow-sm"
                >
                  <View className="w-10 h-10 rounded-xl bg-teal-50 items-center justify-center mb-1.5">
                    <UserPlus size={20} color="#14B8A6" />
                  </View>
                  <Text className="text-xs font-bold text-textPrimary text-center">
                    Add Client
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity
                  activeOpacity={0.7}
                  onPress={() => router.push('/product/add')}
                  className="flex-1 bg-white p-3 rounded-2xl border border-border items-center justify-center shadow-sm"
                >
                  <View className="w-10 h-10 rounded-xl bg-purple-50 items-center justify-center mb-1.5">
                    <PackagePlus size={20} color="#7C3AED" />
                  </View>
                  <Text className="text-xs font-bold text-textPrimary text-center">
                    Add Item
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity
                  activeOpacity={0.7}
                  onPress={() => router.push('/product')}
                  className="flex-1 bg-white p-3 rounded-2xl border border-border items-center justify-center shadow-sm"
                >
                  <View className="w-10 h-10 rounded-xl bg-slate-100 items-center justify-center mb-1.5">
                    <FileSpreadsheet size={20} color="#334155" />
                  </View>
                  <Text className="text-xs font-bold text-textPrimary text-center">
                    Catalog
                  </Text>
                </TouchableOpacity>
              </View>
            </View>

            {/* Business Counts Breakdown */}
            <Card className="bg-white mb-5">
              <View className="flex-row items-center justify-between">
                <View className="flex-1 items-center border-r border-border py-1">
                  <Text className="text-xs text-textSecondary font-medium">Clients</Text>
                  <Text className="text-lg font-extrabold text-textPrimary mt-0.5">
                    {metrics?.totalCustomers || 0}
                  </Text>
                </View>
                <View className="flex-1 items-center border-r border-border py-1">
                  <Text className="text-xs text-textSecondary font-medium">Catalog Items</Text>
                  <Text className="text-lg font-extrabold text-textPrimary mt-0.5">
                    {metrics?.totalProducts || 0}
                  </Text>
                </View>
                <View className="flex-1 items-center py-1">
                  <Text className="text-xs text-textSecondary font-medium">Prefix</Text>
                  <Text className="text-lg font-extrabold text-secondary mt-0.5">
                    {activeBusiness?.settings?.invoicePrefix || 'INV-'}
                  </Text>
                </View>
              </View>
            </Card>

            {/* Recent Activity */}
            <View>
              <View className="flex-row items-center justify-between mb-2.5">
                <Text className="text-xs font-bold text-textSecondary uppercase tracking-wider">
                  Recent Invoices
                </Text>
                <TouchableOpacity onPress={() => router.push('/(tabs)/invoices')}>
                  <Text className="text-xs font-semibold text-secondary">View All</Text>
                </TouchableOpacity>
              </View>

              {(!metrics?.recentInvoices || metrics.recentInvoices.length === 0) ? (
                <EmptyState
                  icon={<ReceiptText size={28} color="#64748B" />}
                  title="No Invoices Issued Yet"
                  description="Start by creating your first tax-compliant invoice for a customer."
                  actionTitle="Create Invoice"
                  onAction={() => router.push('/(tabs)/create')}
                />
              ) : (
                metrics.recentInvoices.map((invoice) => (
                  <TouchableOpacity
                    key={invoice.id}
                    activeOpacity={0.7}
                    onPress={() => router.push('/invoice/details')}
                  >
                    <Card className="flex-row items-center justify-between p-3.5 mb-2.5">
                      <View className="flex-1">
                        <View className="flex-row items-center mb-1">
                          <Text className="text-sm font-bold text-textPrimary mr-2">
                            {invoice.invoiceNumber}
                          </Text>
                          <Badge status={invoice.status} />
                        </View>
                        <Text className="text-xs text-textSecondary font-medium">
                          {invoice.customerName} • {invoice.issueDate}
                        </Text>
                      </View>

                      <View className="items-end">
                        <Text className="text-sm font-extrabold text-textPrimary">
                          {currencySymbol}
                          {(invoice.totalAmount || 0).toLocaleString(undefined, {
                            minimumFractionDigits: 2,
                            maximumFractionDigits: 2,
                          })}
                        </Text>
                        <ArrowRight size={14} color="#94A3B8" className="mt-1" />
                      </View>
                    </Card>
                  </TouchableOpacity>
                ))
              )}
            </View>
          </>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}
