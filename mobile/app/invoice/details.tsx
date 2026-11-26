import React from 'react';
import { View, Text, ScrollView } from 'react-native';
import { router } from 'expo-router';
import { FileText, Eye, Send, Printer } from 'lucide-react-native';
import { Card } from '../../src/components/Card';
import { Badge } from '../../src/components/Badge';
import { Button } from '../../src/components/Button';
import { useBusinessStore } from '../../src/store/businessStore';

export default function InvoiceDetailsScreen() {
  const activeBusiness = useBusinessStore((s) => s.activeBusiness);
  const currencySymbol = activeBusiness?.settings?.currencySymbol || '₹';

  return (
    <ScrollView contentContainerClassName="p-4 pb-12 bg-background">
      <Card className="p-4 mb-4">
        <View className="flex-row items-center justify-between mb-2">
          <Text className="text-xl font-black text-textPrimary">
            INV-0001
          </Text>
          <Badge status="SENT" />
        </View>

        <Text className="text-xs text-textSecondary font-medium">
          Issued to: Acme Global Inc.
        </Text>
        <Text className="text-xs text-textSecondary font-medium mt-0.5">
          Date: 2026-11-11 • Due: 2026-11-26
        </Text>
      </Card>

      <Card className="p-4 mb-4">
        <Text className="text-xs font-bold text-textSecondary uppercase tracking-wider mb-3">
          Summary & Total
        </Text>

        <View className="gap-2">
          <View className="flex-row justify-between">
            <Text className="text-sm text-textSecondary">Subtotal</Text>
            <Text className="text-sm font-semibold text-textPrimary">{currencySymbol}10,000.00</Text>
          </View>
          <View className="flex-row justify-between">
            <Text className="text-sm text-textSecondary">IGST (18%)</Text>
            <Text className="text-sm font-semibold text-textPrimary">{currencySymbol}1,800.00</Text>
          </View>
          <View className="h-px bg-slate-100 my-1" />
          <View className="flex-row justify-between items-center">
            <Text className="text-base font-bold text-textPrimary">Total Amount</Text>
            <Text className="text-xl font-black text-secondary">{currencySymbol}11,800.00</Text>
          </View>
          <View className="flex-row justify-between items-center">
            <Text className="text-xs text-textSecondary">Amount Paid</Text>
            <Text className="text-sm font-bold text-emerald-600">{currencySymbol}0.00</Text>
          </View>
        </View>
      </Card>

      <View className="flex-row gap-3">
        <Button
          title="Preview"
          variant="outline"
          onPress={() => router.push('/invoice/preview')}
          leftIcon={<Eye size={18} color="#111827" />}
          className="flex-1"
        />
        <Button
          title="Print / Export"
          variant="secondary"
          onPress={() => alert('PDF Generator & Print Engine will activate in Phase 4.')}
          leftIcon={<Printer size={18} color="#FFFFFF" />}
          className="flex-1"
        />
      </View>
    </ScrollView>
  );
}
