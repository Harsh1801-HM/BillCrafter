import React from 'react';
import { View, Text, ScrollView } from 'react-native';
import { Card } from '../../src/components/Card';
import { useBusinessStore } from '../../src/store/businessStore';

export default function InvoicePreviewScreen() {
  const activeBusiness = useBusinessStore((s) => s.activeBusiness);
  const currencySymbol = activeBusiness?.settings?.currencySymbol || '₹';

  return (
    <ScrollView contentContainerClassName="p-4 pb-12 bg-background">
      <Card className="p-6 bg-white border border-slate-200 shadow-md">
        {/* Invoice Header */}
        <View className="flex-row justify-between items-start pb-4 border-b border-slate-200">
          <View>
            <Text className="text-xl font-black text-textPrimary">TAX INVOICE</Text>
            <Text className="text-xs text-textSecondary font-bold mt-1">
              {activeBusiness?.businessName || 'BillCrafter Business'}
            </Text>
            <Text className="text-[11px] text-textSecondary mt-0.5">
              {activeBusiness?.addressLine1}, {activeBusiness?.city}
            </Text>
            {activeBusiness?.gstin && (
              <Text className="text-[11px] font-bold text-slate-800 mt-1">
                GSTIN: {activeBusiness.gstin}
              </Text>
            )}
          </View>

          <View className="items-end">
            <Text className="text-sm font-bold text-secondary">INV-0001</Text>
            <Text className="text-xs text-textSecondary mt-0.5">Date: 2026-11-11</Text>
            <Text className="text-xs text-textSecondary">Due: 2026-11-26</Text>
          </View>
        </View>

        {/* Bill To */}
        <View className="py-4 border-b border-slate-200">
          <Text className="text-[10px] font-bold text-textSecondary uppercase tracking-wider mb-1">
            Bill To:
          </Text>
          <Text className="text-sm font-bold text-textPrimary">Acme Global Inc.</Text>
          <Text className="text-xs text-textSecondary">contact@acmeglobal.com</Text>
          <Text className="text-xs text-textSecondary">Bengaluru, Karnataka, India</Text>
        </View>

        {/* Line Items Table */}
        <View className="py-3">
          <View className="flex-row justify-between pb-2 border-b border-slate-200">
            <Text className="text-[11px] font-bold text-textSecondary flex-1">Item Description</Text>
            <Text className="text-[11px] font-bold text-textSecondary w-12 text-center">Qty</Text>
            <Text className="text-[11px] font-bold text-textSecondary w-16 text-right">Rate</Text>
            <Text className="text-[11px] font-bold text-textSecondary w-20 text-right">Amount</Text>
          </View>

          <View className="flex-row justify-between py-2.5 border-b border-slate-100">
            <Text className="text-xs text-textPrimary flex-1 font-medium">
              Professional Software Development & Architecture
            </Text>
            <Text className="text-xs text-textPrimary w-12 text-center">1</Text>
            <Text className="text-xs text-textPrimary w-16 text-right">10,000</Text>
            <Text className="text-xs text-textPrimary w-20 text-right font-bold">10,000.00</Text>
          </View>
        </View>

        {/* Totals */}
        <View className="items-end pt-3">
          <View className="w-48 gap-1.5">
            <View className="flex-row justify-between">
              <Text className="text-xs text-textSecondary">Subtotal</Text>
              <Text className="text-xs font-bold text-textPrimary">{currencySymbol}10,000.00</Text>
            </View>
            <View className="flex-row justify-between">
              <Text className="text-xs text-textSecondary">IGST (18%)</Text>
              <Text className="text-xs font-bold text-textPrimary">{currencySymbol}1,800.00</Text>
            </View>
            <View className="h-px bg-slate-200 my-1" />
            <View className="flex-row justify-between">
              <Text className="text-sm font-bold text-textPrimary">Total</Text>
              <Text className="text-base font-black text-secondary">{currencySymbol}11,800.00</Text>
            </View>
          </View>
        </View>

        {/* Terms */}
        <View className="mt-8 pt-4 border-t border-slate-200">
          <Text className="text-[10px] font-bold text-textSecondary uppercase">Terms & Notes</Text>
          <Text className="text-[11px] text-textSecondary mt-1 leading-4">
            Payment due within 15 days. For inquiries, contact {activeBusiness?.email || 'support@billcrafter.io'}.
          </Text>
        </View>
      </Card>
    </ScrollView>
  );
}
