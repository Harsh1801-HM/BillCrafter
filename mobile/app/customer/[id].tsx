import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { useLocalSearchParams, router } from 'expo-router';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import {
  User,
  Mail,
  Phone,
  MapPin,
  CreditCard,
  FileText,
  Edit,
  Trash2,
} from 'lucide-react-native';
import { Card } from '../../src/components/Card';
import { Button } from '../../src/components/Button';
import { LoadingSkeleton } from '../../src/components/LoadingSkeleton';
import { customerService } from '../../src/services/customer.service';
import { useBusinessStore } from '../../src/store/businessStore';

export default function CustomerDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const activeBusiness = useBusinessStore((s) => s.activeBusiness);
  const queryClient = useQueryClient();

  const { data: customer, isLoading } = useQuery({
    queryKey: ['customer', activeBusiness?.id, id],
    queryFn: () => {
      if (!activeBusiness?.id || !id) return null;
      return customerService.getCustomerById(activeBusiness.id, id);
    },
    enabled: !!activeBusiness?.id && !!id,
  });

  const handleArchive = () => {
    Alert.alert(
      'Archive Customer',
      'Are you sure you want to archive this customer profile?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Archive',
          style: 'destructive',
          onPress: async () => {
            if (!activeBusiness?.id || !id) return;
            try {
              await customerService.archiveCustomer(activeBusiness.id, id);
              queryClient.invalidateQueries({ queryKey: ['customers', activeBusiness.id] });
              queryClient.invalidateQueries({ queryKey: ['dashboard', activeBusiness.id] });
              router.back();
            } catch {
              Alert.alert('Error', 'Failed to archive customer');
            }
          },
        },
      ]
    );
  };

  if (isLoading || !customer) {
    return (
      <View className="flex-1 bg-background p-4">
        <LoadingSkeleton count={3} />
      </View>
    );
  }

  return (
    <ScrollView contentContainerClassName="p-4 pb-12 bg-background">
      <Card className="items-center py-6 mb-4">
        <View className="w-16 h-16 rounded-full bg-slate-100 items-center justify-center mb-3">
          <User size={32} color="#2563EB" />
        </View>
        <Text className="text-xl font-extrabold text-textPrimary text-center">
          {customer.name}
        </Text>
        {customer.email && (
          <Text className="text-sm text-textSecondary text-center mt-1">
            {customer.email}
          </Text>
        )}
      </Card>

      <Card className="mb-4">
        <Text className="text-xs font-bold text-textSecondary uppercase tracking-wider mb-3">
          Contact Details
        </Text>

        <View className="gap-3">
          <View className="flex-row items-center">
            <Phone size={16} color="#64748B" className="mr-3" />
            <Text className="text-sm font-semibold text-textPrimary">
              {customer.phone || 'No phone provided'}
            </Text>
          </View>

          <View className="flex-row items-center">
            <Mail size={16} color="#64748B" className="mr-3" />
            <Text className="text-sm font-semibold text-textPrimary">
              {customer.email || 'No email provided'}
            </Text>
          </View>

          <View className="flex-row items-start">
            <MapPin size={16} color="#64748B" className="mr-3 mt-0.5" />
            <Text className="text-sm font-semibold text-textPrimary flex-1 leading-5">
              {[customer.addressLine1, customer.city, customer.state, customer.postalCode, customer.country]
                .filter(Boolean)
                .join(', ') || 'No address provided'}
            </Text>
          </View>
        </View>
      </Card>

      <Card className="mb-6">
        <Text className="text-xs font-bold text-textSecondary uppercase tracking-wider mb-3">
          Tax & Identification
        </Text>

        <View className="gap-2.5">
          <View className="flex-row justify-between">
            <Text className="text-sm text-textSecondary">GSTIN</Text>
            <Text className="text-sm font-bold text-textPrimary">
              {customer.gstin || 'Not Provided'}
            </Text>
          </View>
          <View className="flex-row justify-between">
            <Text className="text-sm text-textSecondary">State Code</Text>
            <Text className="text-sm font-bold text-textPrimary">
              {customer.stateCode || 'N/A'}
            </Text>
          </View>
          {customer.notes && (
            <View className="mt-2 pt-2 border-t border-border">
              <Text className="text-xs text-textSecondary font-medium">Notes</Text>
              <Text className="text-sm text-textPrimary mt-1">{customer.notes}</Text>
            </View>
          )}
        </View>
      </Card>

      <View className="flex-row gap-3">
        <Button
          title="Archive Customer"
          variant="outline"
          onPress={handleArchive}
          leftIcon={<Trash2 size={16} color="#EF4444" />}
          className="flex-1 border-red-200"
          style={{ borderColor: '#FECACA' }}
        />
      </View>
    </ScrollView>
  );
}
