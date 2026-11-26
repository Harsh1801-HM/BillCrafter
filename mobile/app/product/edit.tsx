import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from 'react-native';
import { useLocalSearchParams, router } from 'expo-router';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { Package, Tag, Hash, FileText } from 'lucide-react-native';
import { Input } from '../../src/components/Input';
import { Button } from '../../src/components/Button';
import { LoadingSkeleton } from '../../src/components/LoadingSkeleton';
import { productService } from '../../src/services/product.service';
import { useBusinessStore } from '../../src/store/businessStore';

export default function EditProductScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const activeBusiness = useBusinessStore((s) => s.activeBusiness);
  const queryClient = useQueryClient();

  const { data: product, isLoading } = useQuery({
    queryKey: ['product', activeBusiness?.id, id],
    queryFn: () => {
      if (!activeBusiness?.id || !id) return null;
      return productService.getProductById(activeBusiness.id, id);
    },
    enabled: !!activeBusiness?.id && !!id,
  });

  const [name, setName] = useState('');
  const [sku, setSku] = useState('');
  const [description, setDescription] = useState('');
  const [hsnSac, setHsnSac] = useState('');
  const [unit, setUnit] = useState('PCS');
  const [sellingPrice, setSellingPrice] = useState('');
  const [taxRate, setTaxRate] = useState('18');
  const [stockQuantity, setStockQuantity] = useState('');

  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (product) {
      setName(product.name || '');
      setSku(product.sku || '');
      setDescription(product.description || '');
      setHsnSac(product.hsnSac || '');
      setUnit(product.unit || 'PCS');
      setSellingPrice(product.sellingPrice?.toString() || '');
      setTaxRate(product.taxRate?.toString() || '18');
      setStockQuantity(product.stockQuantity !== null && product.stockQuantity !== undefined ? product.stockQuantity.toString() : '');
    }
  }, [product]);

  const handleUpdate = async () => {
    if (!name.trim()) {
      setError('Product name is required');
      return;
    }
    if (!sku.trim()) {
      setError('SKU is required');
      return;
    }
    if (!sellingPrice.trim() || isNaN(Number(sellingPrice))) {
      setError('Valid selling price is required');
      return;
    }
    if (!activeBusiness?.id || !id) return;

    try {
      setSaving(true);
      setError(null);
      await productService.updateProduct(activeBusiness.id, id, {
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
      queryClient.invalidateQueries({ queryKey: ['product', activeBusiness.id, id] });

      Alert.alert('Success', 'Product updated successfully!', [
        { text: 'OK', onPress: () => router.back() },
      ]);
    } catch (err: any) {
      const msg = err.response?.data?.message || 'Failed to update product';
      setError(msg);
    } finally {
      setSaving(false);
    }
  };

  if (isLoading) {
    return (
      <View className="flex-1 bg-surface p-4">
        <LoadingSkeleton count={3} />
      </View>
    );
  }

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

        <Input
          label="Item / Service Name *"
          value={name}
          onChangeText={setName}
          leftIcon={<Package size={18} color="#64748B" />}
        />

        <View className="flex-row gap-3">
          <View className="flex-1">
            <Input
              label="SKU / Code *"
              value={sku}
              onChangeText={setSku}
              autoCapitalize="characters"
              leftIcon={<Tag size={18} color="#64748B" />}
            />
          </View>
          <View className="flex-1">
            <Input
              label="HSN / SAC"
              value={hsnSac}
              onChangeText={setHsnSac}
              leftIcon={<Hash size={18} color="#64748B" />}
            />
          </View>
        </View>

        <View className="flex-row gap-3">
          <View className="flex-1">
            <Input
              label="Selling Price *"
              value={sellingPrice}
              onChangeText={setSellingPrice}
              keyboardType="decimal-pad"
            />
          </View>
          <View className="flex-1">
            <Input
              label="Tax Rate (%)"
              value={taxRate}
              onChangeText={setTaxRate}
              keyboardType="decimal-pad"
            />
          </View>
        </View>

        <Input
          label="Stock Quantity"
          value={stockQuantity}
          onChangeText={setStockQuantity}
          keyboardType="numeric"
        />

        <Input
          label="Description"
          value={description}
          onChangeText={setDescription}
          multiline
          numberOfLines={3}
          leftIcon={<FileText size={18} color="#64748B" />}
        />

        <Button
          title="Save Changes"
          onPress={handleUpdate}
          loading={saving}
          style={{ marginTop: 8 }}
        />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
