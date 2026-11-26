import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Alert,
  TouchableOpacity,
} from 'react-native';
import { router } from 'expo-router';
import { useQueryClient } from '@tanstack/react-query';
import { Package, Tag, Hash, FileText } from 'lucide-react-native';
import { Input } from '../../src/components/Input';
import { Button } from '../../src/components/Button';
import { productService } from '../../src/services/product.service';
import { useBusinessStore } from '../../src/store/businessStore';

const POPULAR_UNITS = ['PCS', 'HRS', 'DAYS', 'NOS', 'BOX', 'KG', 'MTR'];
const TAX_RATES = ['0', '5', '12', '18', '28'];

export default function AddProductScreen() {
  const activeBusiness = useBusinessStore((s) => s.activeBusiness);
  const queryClient = useQueryClient();

  const [name, setName] = useState('');
  const [sku, setSku] = useState('');
  const [description, setDescription] = useState('');
  const [hsnSac, setHsnSac] = useState('');
  const [unit, setUnit] = useState('PCS');
  const [sellingPrice, setSellingPrice] = useState('');
  const [taxRate, setTaxRate] = useState('18');
  const [stockQuantity, setStockQuantity] = useState('');

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSave = async () => {
    if (!name.trim()) {
      setError('Product / Service name is required');
      return;
    }
    if (!sku.trim()) {
      setError('SKU / Code is required');
      return;
    }
    if (!sellingPrice.trim() || isNaN(Number(sellingPrice)) || Number(sellingPrice) < 0) {
      setError('Please provide a valid non-negative selling price');
      return;
    }
    if (!activeBusiness?.id) {
      setError('No active business profile');
      return;
    }

    try {
      setLoading(true);
      setError(null);
      await productService.createProduct(activeBusiness.id, {
        name: name.trim(),
        sku: sku.trim().toUpperCase(),
        description: description.trim() || undefined,
        hsnSac: hsnSac.trim() || undefined,
        unit: unit.trim(),
        sellingPrice: Number(sellingPrice),
        taxRate: Number(taxRate) || 0,
        stockQuantity: stockQuantity.trim() ? Number(stockQuantity) : undefined,
      });

      queryClient.invalidateQueries({ queryKey: ['products', activeBusiness.id] });
      queryClient.invalidateQueries({ queryKey: ['dashboard', activeBusiness.id] });

      Alert.alert('Success', 'Product added to catalog!', [
        { text: 'OK', onPress: () => router.back() },
      ]);
    } catch (err: any) {
      const msg = err.response?.data?.message || 'Failed to create product';
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      className="flex-1 bg-surface"
    >
      <ScrollView contentContainerClassName="px-5 py-5 pb-12">
        {error && (
          <View className="bg-red-50 border border-red-200 rounded-xl p-3 mb-4">
            <Text className="text-sm text-danger font-medium">{error}</Text>
          </View>
        )}

        <Text className="text-xs font-bold text-textSecondary uppercase tracking-wider mb-3">
          Item Information
        </Text>

        <Input
          label="Item / Service Name *"
          placeholder="e.g. Website Development / Office Chair"
          value={name}
          onChangeText={(t) => {
            setName(t);
            setError(null);
          }}
          leftIcon={<Package size={18} color="#64748B" />}
        />

        <View className="flex-row gap-3">
          <View className="flex-1">
            <Input
              label="SKU / Item Code *"
              placeholder="e.g. SRV-01"
              value={sku}
              onChangeText={(t) => {
                setSku(t);
                setError(null);
              }}
              autoCapitalize="characters"
              leftIcon={<Tag size={18} color="#64748B" />}
            />
          </View>
          <View className="flex-1">
            <Input
              label="HSN / SAC Code"
              placeholder="e.g. 998314"
              value={hsnSac}
              onChangeText={setHsnSac}
              leftIcon={<Hash size={18} color="#64748B" />}
            />
          </View>
        </View>

        <Text className="text-xs font-bold text-textSecondary uppercase tracking-wider mt-2 mb-2">
          Pricing & Tax
        </Text>

        <View className="flex-row gap-3">
          <View className="flex-1">
            <Input
              label="Selling Price *"
              placeholder="0.00"
              value={sellingPrice}
              onChangeText={(t) => {
                setSellingPrice(t);
                setError(null);
              }}
              keyboardType="decimal-pad"
            />
          </View>
          <View className="flex-1">
            <Input
              label="Stock Quantity (Optional)"
              placeholder="Unlimited"
              value={stockQuantity}
              onChangeText={setStockQuantity}
              keyboardType="numeric"
            />
          </View>
        </View>

        <Text className="text-xs font-semibold text-textPrimary mb-1.5">
          Unit of Measurement
        </Text>
        <View className="flex-row flex-wrap gap-2 mb-4">
          {POPULAR_UNITS.map((u) => (
            <TouchableOpacity
              key={u}
              onPress={() => setUnit(u)}
              className={`px-3 py-1.5 rounded-xl border ${
                unit === u ? 'bg-primary border-primary' : 'bg-white border-border'
              }`}
            >
              <Text
                className={`text-xs font-semibold ${
                  unit === u ? 'text-white' : 'text-textPrimary'
                }`}
              >
                {u}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text className="text-xs font-semibold text-textPrimary mb-1.5">
          Tax Rate (% GST)
        </Text>
        <View className="flex-row flex-wrap gap-2 mb-4">
          {TAX_RATES.map((rate) => (
            <TouchableOpacity
              key={rate}
              onPress={() => setTaxRate(rate)}
              className={`px-4 py-1.5 rounded-xl border ${
                taxRate === rate ? 'bg-secondary border-secondary' : 'bg-white border-border'
              }`}
            >
              <Text
                className={`text-xs font-semibold ${
                  taxRate === rate ? 'text-white' : 'text-textPrimary'
                }`}
              >
                {rate}%
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <Input
          label="Description (Optional)"
          placeholder="Details that will appear on the invoice line item"
          value={description}
          onChangeText={setDescription}
          multiline
          numberOfLines={3}
          leftIcon={<FileText size={18} color="#64748B" />}
        />

        <Button
          title="Save Item to Catalog"
          onPress={handleSave}
          loading={loading}
          style={{ marginTop: 8 }}
        />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
