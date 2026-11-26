import React from 'react';
import { View, Text, ScrollView, Alert } from 'react-native';
import { useLocalSearchParams, router } from 'expo-router';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { Package, Tag, Hash, FileText, Trash2, Edit } from 'lucide-react-native';
import { Card } from '../../src/components/Card';
import { Button } from '../../src/components/Button';
import { LoadingSkeleton } from '../../src/components/LoadingSkeleton';
import { productService } from '../../src/services/product.service';
import { useBusinessStore } from '../../src/store/businessStore';

export default function ProductDetailsScreen() {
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

  const currencySymbol = activeBusiness?.settings?.currencySymbol || '₹';

  const handleArchive = () => {
    Alert.alert(
      'Archive Item',
      'Are you sure you want to archive this product / service from catalog?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Archive',
          style: 'destructive',
          onPress: async () => {
            if (!activeBusiness?.id || !id) return;
            try {
              await productService.archiveProduct(activeBusiness.id, id);
              queryClient.invalidateQueries({ queryKey: ['products', activeBusiness.id] });
              queryClient.invalidateQueries({ queryKey: ['dashboard', activeBusiness.id] });
              router.back();
            } catch {
              Alert.alert('Error', 'Failed to archive item');
            }
          },
        },
      ]
    );
  };

  if (isLoading || !product) {
    return (
      <View className="flex-1 bg-background p-4">
        <LoadingSkeleton count={3} />
      </View>
    );
  }

  return (
    <ScrollView contentContainerClassName="p-4 pb-12 bg-background">
      <Card className="items-center py-6 mb-4">
        <View className="w-16 h-16 rounded-2xl bg-purple-50 items-center justify-center mb-3">
          <Package size={32} color="#7C3AED" />
        </View>
        <Text className="text-xl font-extrabold text-textPrimary text-center">
          {product.name}
        </Text>
        <View className="flex-row items-center mt-1">
          <Tag size={13} color="#64748B" className="mr-1" />
          <Text className="text-xs font-semibold text-textSecondary">
            SKU: {product.sku}
          </Text>
        </View>
      </Card>

      <Card className="mb-4">
        <Text className="text-xs font-bold text-textSecondary uppercase tracking-wider mb-3">
          Pricing & Tax Structure
        </Text>

        <View className="gap-2.5">
          <View className="flex-row justify-between items-center">
            <Text className="text-sm text-textSecondary">Selling Price</Text>
            <Text className="text-lg font-black text-textPrimary">
              {currencySymbol}
              {Number(product.sellingPrice).toFixed(2)} / {product.unit}
            </Text>
          </View>

          <View className="flex-row justify-between items-center">
            <Text className="text-sm text-textSecondary">Tax Rate</Text>
            <Text className="text-sm font-bold text-blue-600">{product.taxRate}% GST</Text>
          </View>

          {product.hsnSac && (
            <View className="flex-row justify-between items-center">
              <Text className="text-sm text-textSecondary">HSN / SAC</Text>
              <Text className="text-sm font-bold text-textPrimary">{product.hsnSac}</Text>
            </View>
          )}

          {product.stockQuantity !== null && product.stockQuantity !== undefined && (
            <View className="flex-row justify-between items-center">
              <Text className="text-sm text-textSecondary">Current Stock</Text>
              <Text className="text-sm font-bold text-textPrimary">
                {product.stockQuantity} {product.unit}
              </Text>
            </View>
          )}
        </View>
      </Card>

      {product.description && (
        <Card className="mb-6">
          <Text className="text-xs font-bold text-textSecondary uppercase tracking-wider mb-2">
            Description
          </Text>
          <Text className="text-sm text-textPrimary leading-5">{product.description}</Text>
        </Card>
      )}

      <Button
        title="Archive Product"
        variant="outline"
        onPress={handleArchive}
        leftIcon={<Trash2 size={16} color="#EF4444" />}
        className="border-red-200"
        style={{ borderColor: '#FECACA' }}
      />
    </ScrollView>
  );
}
