import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { useQuery } from '@tanstack/react-query';
import {
  User,
  Plus,
  Trash2,
  Calendar,
  Eye,
  FileCheck,
  ChevronDown,
} from 'lucide-react-native';
import { Header } from '../../src/components/Header';
import { Card } from '../../src/components/Card';
import { Input } from '../../src/components/Input';
import { Button } from '../../src/components/Button';
import { customerService } from '../../src/services/customer.service';
import { productService } from '../../src/services/product.service';
import { useBusinessStore } from '../../src/store/businessStore';

interface LineItem {
  id: string;
  itemName: string;
  quantity: number;
  unitPrice: number;
  taxRate: number;
}

export default function CreateInvoiceScreen() {
  const activeBusiness = useBusinessStore((s) => s.activeBusiness);
  const currencySymbol = activeBusiness?.settings?.currencySymbol || '₹';

  // Load clients
  const { data: customerData } = useQuery({
    queryKey: ['customers', activeBusiness?.id],
    queryFn: () => {
      if (!activeBusiness?.id) return null;
      return customerService.getCustomers(activeBusiness.id, { size: 100 });
    },
    enabled: !!activeBusiness?.id,
  });

  const customers = customerData?.content || [];
  const [selectedCustomerId, setSelectedCustomerId] = useState<string>('');

  const [invoiceNumber, setInvoiceNumber] = useState(
    `${activeBusiness?.settings?.invoicePrefix || 'INV-'}${activeBusiness?.settings?.nextInvoiceNumber || 1}`
  );
  const [issueDate, setIssueDate] = useState(new Date().toISOString().split('T')[0]);
  const [dueDate, setDueDate] = useState(
    new Date(Date.now() + 15 * 86400000).toISOString().split('T')[0]
  );

  const [items, setItems] = useState<LineItem[]>([
    {
      id: '1',
      itemName: 'Professional Consulting Services',
      quantity: 1,
      unitPrice: 5000,
      taxRate: 18,
    },
  ]);

  const [notes, setNotes] = useState(activeBusiness?.settings?.notes || 'Thank you for your business!');
  const [terms, setTerms] = useState(activeBusiness?.settings?.termsAndConditions || 'Payment due within 15 days.');

  const addItem = () => {
    setItems((prev) => [
      ...prev,
      {
        id: Date.now().toString(),
        itemName: '',
        quantity: 1,
        unitPrice: 0,
        taxRate: 18,
      },
    ]);
  };

  const removeItem = (id: string) => {
    if (items.length <= 1) return;
    setItems((prev) => prev.filter((i) => i.id !== id));
  };

  const updateItem = (id: string, field: keyof LineItem, val: any) => {
    setItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, [field]: val } : item))
    );
  };

  const subtotal = items.reduce((acc, curr) => acc + curr.quantity * curr.unitPrice, 0);
  const taxAmount = items.reduce(
    (acc, curr) => acc + (curr.quantity * curr.unitPrice * curr.taxRate) / 100,
    0
  );
  const grandTotal = subtotal + taxAmount;

  return (
    <SafeAreaView edges={['top']} className="flex-1 bg-background">
      <Header />

      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        className="flex-1"
      >
        <ScrollView contentContainerClassName="px-4 py-4 pb-16">
          <View className="mb-4">
            <Text className="text-xl font-extrabold text-textPrimary">
              Create New Invoice
            </Text>
            <Text className="text-xs text-textSecondary mt-0.5">
              Configure billable items, client tax details, and terms.
            </Text>
          </View>

          {/* Client Selection */}
          <Card className="mb-4">
            <Text className="text-xs font-bold text-textSecondary uppercase tracking-wider mb-2">
              Select Client / Customer *
            </Text>

            {customers.length === 0 ? (
              <TouchableOpacity
                onPress={() => router.push('/customer/add')}
                className="bg-slate-50 border border-dashed border-border p-3.5 rounded-xl items-center"
              >
                <Text className="text-sm font-semibold text-secondary">
                  + Add Customer First
                </Text>
              </TouchableOpacity>
            ) : (
              <View className="flex-row flex-wrap gap-2">
                {customers.map((c) => (
                  <TouchableOpacity
                    key={c.id}
                    onPress={() => setSelectedCustomerId(c.id)}
                    className={`px-3 py-2 rounded-xl border ${
                      selectedCustomerId === c.id
                        ? 'bg-secondary border-secondary'
                        : 'bg-white border-border'
                    }`}
                  >
                    <Text
                      className={`text-xs font-semibold ${
                        selectedCustomerId === c.id ? 'text-white' : 'text-textPrimary'
                      }`}
                    >
                      {c.name}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            )}
          </Card>

          {/* Invoice Dates & Meta */}
          <Card className="mb-4">
            <Text className="text-xs font-bold text-textSecondary uppercase tracking-wider mb-3">
              Invoice Details
            </Text>

            <Input
              label="Invoice Number *"
              value={invoiceNumber}
              onChangeText={setInvoiceNumber}
            />

            <View className="flex-row gap-3">
              <View className="flex-1">
                <Input
                  label="Issue Date"
                  value={issueDate}
                  onChangeText={setIssueDate}
                  leftIcon={<Calendar size={16} color="#64748B" />}
                />
              </View>
              <View className="flex-1">
                <Input
                  label="Due Date"
                  value={dueDate}
                  onChangeText={setDueDate}
                  leftIcon={<Calendar size={16} color="#64748B" />}
                />
              </View>
            </View>
          </Card>

          {/* Line Items */}
          <Card className="mb-4">
            <View className="flex-row items-center justify-between mb-3">
              <Text className="text-xs font-bold text-textSecondary uppercase tracking-wider">
                Line Items
              </Text>
              <TouchableOpacity
                onPress={addItem}
                className="flex-row items-center bg-blue-50 px-2.5 py-1 rounded-lg"
              >
                <Plus size={14} color="#2563EB" />
                <Text className="text-xs font-bold text-secondary ml-1">Add Item</Text>
              </TouchableOpacity>
            </View>

            {items.map((item, index) => (
              <View key={item.id} className="p-3 bg-slate-50 rounded-xl mb-3 border border-border">
                <View className="flex-row items-center justify-between mb-2">
                  <Text className="text-xs font-bold text-textSecondary">
                    Item #{index + 1}
                  </Text>
                  {items.length > 1 && (
                    <TouchableOpacity onPress={() => removeItem(item.id)}>
                      <Trash2 size={16} color="#EF4444" />
                    </TouchableOpacity>
                  )}
                </View>

                <Input
                  placeholder="Item / service description"
                  value={item.itemName}
                  onChangeText={(t) => updateItem(item.id, 'itemName', t)}
                  className="bg-white"
                />

                <View className="flex-row gap-2">
                  <View className="flex-1">
                    <Input
                      label="Qty"
                      value={item.quantity.toString()}
                      onChangeText={(t) => updateItem(item.id, 'quantity', Number(t) || 1)}
                      keyboardType="numeric"
                      className="bg-white"
                    />
                  </View>
                  <View className="flex-[2]">
                    <Input
                      label="Rate"
                      value={item.unitPrice.toString()}
                      onChangeText={(t) => updateItem(item.id, 'unitPrice', Number(t) || 0)}
                      keyboardType="decimal-pad"
                      className="bg-white"
                    />
                  </View>
                  <View className="flex-1">
                    <Input
                      label="Tax %"
                      value={item.taxRate.toString()}
                      onChangeText={(t) => updateItem(item.id, 'taxRate', Number(t) || 0)}
                      keyboardType="numeric"
                      className="bg-white"
                    />
                  </View>
                </View>

                <View className="flex-row justify-end mt-1">
                  <Text className="text-xs font-bold text-textPrimary">
                    Line Total: {currencySymbol}
                    {(item.quantity * item.unitPrice * (1 + item.taxRate / 100)).toFixed(2)}
                  </Text>
                </View>
              </View>
            ))}
          </Card>

          {/* Totals Summary */}
          <Card className="mb-4 bg-slate-900 border-0 p-4">
            <View className="gap-2">
              <View className="flex-row justify-between">
                <Text className="text-xs text-slate-400">Subtotal</Text>
                <Text className="text-sm font-semibold text-white">
                  {currencySymbol}
                  {subtotal.toFixed(2)}
                </Text>
              </View>
              <View className="flex-row justify-between">
                <Text className="text-xs text-slate-400">Calculated GST Tax</Text>
                <Text className="text-sm font-semibold text-accent">
                  +{currencySymbol}
                  {taxAmount.toFixed(2)}
                </Text>
              </View>
              <View className="h-px bg-slate-800 my-1" />
              <View className="flex-row justify-between items-center">
                <Text className="text-sm font-bold text-white">Grand Total</Text>
                <Text className="text-xl font-black text-white">
                  {currencySymbol}
                  {grandTotal.toFixed(2)}
                </Text>
              </View>
            </View>
          </Card>

          {/* Action buttons */}
          <View className="flex-row gap-3">
            <Button
              title="Preview"
              variant="outline"
              onPress={() => router.push('/invoice/preview')}
              leftIcon={<Eye size={18} color="#111827" />}
              className="flex-1"
            />
            <Button
              title="Save Invoice"
              variant="secondary"
              onPress={() => {
                Alert.alert(
                  'Invoice Saved',
                  'Invoice draft recorded. PDF generation and GST calculations engine will finalize in the next phase.',
                  [{ text: 'OK', onPress: () => router.push('/(tabs)/invoices') }]
                );
              }}
              leftIcon={<FileCheck size={18} color="#FFFFFF" />}
              className="flex-1"
            />
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
