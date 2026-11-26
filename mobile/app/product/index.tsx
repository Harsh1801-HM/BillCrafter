import React, { useState } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  TextInput,
  RefreshControl,
} from 'react-native';
import { router } from 'expo-router';
import { useQuery } from '@tanstack/react-query';
import { Search, Plus, Package, Tag, ArrowRight } from 'lucide-react-native';
import { Card } from '../../src/components/Card';
import { EmptyState } from '../../src/components/EmptyState';
import { LoadingSkeleton } from '../../src/components/LoadingSkeleton';
import { productService } from '../../src/services/product.service';
import { useBusinessStore } from '../../src/store/businessStore';
import { Product } from '../../src/types/product';

export default function ProductListScreen() {
  const activeBusiness = useBusinessStore((s) => s.activeBusiness);
  const [search, setSearch] = useState('');

  const {
    data: pagedData,
    isLoading,
    refetch,
    isRefetching,
  } = useQuery({
    queryKey: ['products', activeBusiness?.id, search],
    queryFn: () => {
      if (!activeBusiness?.id) return null;
      return productService.getProducts(activeBusiness.id, {
        search: search.trim() || undefined,
        size: 50,
      });
    },
    enabled: !!activeBusiness?.id,
  });

  const products = pagedData?.content || [];
  const currencySymbol = activeBusiness?.settings?.currencySymbol || '₹';

  const renderProductItem = ({ item }: { item: Product }) => (
    <TouchableOpacity
      activeOpacity={0.7}
      onPress={() => router.push({ pathname: '/product/[id]', params: { id: item.id } })}
    >
      <Card className="p-4 mb-3">
        <View className="flex-row items-start justify-between mb-1.5">
          <View className="flex-1 mr-2">
            <Text className="text-base font-bold text-textPrimary" numberOfLines={1}>
              {item.name}
            </Text>
            <View className="flex-row items-center mt-0.5">
              <Tag size={12} color="#64748B" className="mr-1" />
              <Text className="text-xs font-semibold text-textSecondary">
                SKU: {item.sku}
              </Text>
            </View>
          </View>

          <View className="items-end">
            <Text className="text-base font-black text-textPrimary">
              {currencySymbol}
              {Number(item.sellingPrice).toFixed(2)}
            </Text>
            <Text className="text-[10px] text-textSecondary font-medium">
              per {item.unit}
            </Text>
          </View>
        </View>

        {item.description ? (
          <Text className="text-xs text-textSecondary mb-2" numberOfLines={2}>
            {item.description}
          </Text>
        ) : null}

        <View className="flex-row items-center justify-between pt-2 border-t border-slate-100">
          <View className="flex-row items-center gap-2">
            <View className="bg-blue-50 px-2 py-0.5 rounded">
              <Text className="text-[10px] font-bold text-blue-700">
                Tax: {item.taxRate}%
              </Text>
            </View>
            {item.hsnSac && (
              <View className="bg-slate-100 px-2 py-0.5 rounded">
                <Text className="text-[10px] font-bold text-slate-600">
                  HSN/SAC: {item.hsnSac}
                </Text>
              </View>
            )}
          </View>

          {item.stockQuantity !== null && item.stockQuantity !== undefined && (
            <Text className="text-xs font-semibold text-textSecondary">
              Stock: {item.stockQuantity} {item.unit}
            </Text>
          )}
        </View>
      </Card>
    </TouchableOpacity>
  );

  return (
    <View className="flex-1 bg-background">
      <View className="px-4 py-3 flex-row items-center gap-2.5 bg-white border-b border-border">
        <View className="flex-1 flex-row items-center bg-slate-50 border border-border rounded-xl px-3 py-2">
          <Search size={18} color="#94A3B8" className="mr-2" />
          <TextInput
            placeholder="Search items by name, SKU..."
            placeholderTextColor="#94A3B8"
            value={search}
            onChangeText={setSearch}
            className="flex-1 text-sm text-textPrimary"
          />
        </View>

        <TouchableOpacity
          activeOpacity={0.8}
          onPress={() => router.push('/product/add')}
          className="bg-primary w-10 h-10 rounded-xl items-center justify-center shadow-sm"
        >
          <Plus size={20} color="#FFFFFF" />
        </TouchableOpacity>
      </View>

      <View className="flex-1 px-4 pt-3">
        {isLoading ? (
          <LoadingSkeleton count={4} />
        ) : (
          <FlatList
            data={products}
            keyExtractor={(item) => item.id}
            renderItem={renderProductItem}
            contentContainerClassName="pb-12"
            refreshControl={
              <RefreshControl refreshing={isRefetching} onRefresh={refetch} tintColor="#2563EB" />
            }
            ListEmptyComponent={
              <EmptyState
                icon={<Package size={32} color="#64748B" />}
                title={search ? 'No Matching Products' : 'No Items in Catalog'}
                description={
                  search
                    ? `No items found matching "${search}".`
                    : 'Add products and services to speed up invoice creation with pre-set prices and tax rates.'
                }
                actionTitle="Add New Item"
                onAction={() => router.push('/product/add')}
              />
            }
          />
        )}
      </View>
    </View>
  );
}
