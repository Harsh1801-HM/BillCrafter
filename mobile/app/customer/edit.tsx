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
import { User, Mail, Phone, MapPin, CreditCard, FileText } from 'lucide-react-native';
import { Input } from '../../src/components/Input';
import { Button } from '../../src/components/Button';
import { LoadingSkeleton } from '../../src/components/LoadingSkeleton';
import { customerService } from '../../src/services/customer.service';
import { useBusinessStore } from '../../src/store/businessStore';

export default function EditCustomerScreen() {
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

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [gstin, setGstin] = useState('');
  const [stateCode, setStateCode] = useState('');
  const [addressLine1, setAddressLine1] = useState('');
  const [city, setCity] = useState('');
  const [state, setState] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [country, setCountry] = useState('India');
  const [notes, setNotes] = useState('');

  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (customer) {
      setName(customer.name || '');
      setEmail(customer.email || '');
      setPhone(customer.phone || '');
      setGstin(customer.gstin || '');
      setStateCode(customer.stateCode || '');
      setAddressLine1(customer.addressLine1 || '');
      setCity(customer.city || '');
      setState(customer.state || '');
      setPostalCode(customer.postalCode || '');
      setCountry(customer.country || 'India');
      setNotes(customer.notes || '');
    }
  }, [customer]);

  const handleUpdate = async () => {
    if (!name.trim()) {
      setError('Customer name is required');
      return;
    }
    if (!activeBusiness?.id || !id) return;

    try {
      setSaving(true);
      setError(null);
      await customerService.updateCustomer(activeBusiness.id, id, {
        name: name.trim(),
        email: email.trim() || undefined,
        phone: phone.trim() || undefined,
        gstin: gstin.trim() || undefined,
        stateCode: stateCode.trim() || undefined,
        addressLine1: addressLine1.trim() || undefined,
        city: city.trim() || undefined,
        state: state.trim() || undefined,
        postalCode: postalCode.trim() || undefined,
        country: country.trim() || 'India',
        notes: notes.trim() || undefined,
      });

      queryClient.invalidateQueries({ queryKey: ['customers', activeBusiness.id] });
      queryClient.invalidateQueries({ queryKey: ['customer', activeBusiness.id, id] });

      Alert.alert('Success', 'Customer updated successfully!', [
        { text: 'OK', onPress: () => router.back() },
      ]);
    } catch (err: any) {
      const msg = err.response?.data?.message || 'Failed to update customer';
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
          label="Customer / Business Name *"
          placeholder="Client name"
          value={name}
          onChangeText={setName}
          leftIcon={<User size={18} color="#64748B" />}
        />

        <Input
          label="Email Address"
          placeholder="contact@client.com"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          leftIcon={<Mail size={18} color="#64748B" />}
        />

        <Input
          label="Phone Number"
          placeholder="+91 9876543210"
          value={phone}
          onChangeText={setPhone}
          keyboardType="phone-pad"
          leftIcon={<Phone size={18} color="#64748B" />}
        />

        <Input
          label="GSTIN"
          placeholder="29ABCDE1234F1Z5"
          value={gstin}
          onChangeText={setGstin}
          autoCapitalize="characters"
          leftIcon={<CreditCard size={18} color="#64748B" />}
        />

        <Input
          label="Street Address"
          placeholder="Street address"
          value={addressLine1}
          onChangeText={setAddressLine1}
          leftIcon={<MapPin size={18} color="#64748B" />}
        />

        <View className="flex-row gap-3">
          <View className="flex-1">
            <Input label="City" placeholder="City" value={city} onChangeText={setCity} />
          </View>
          <View className="flex-1">
            <Input label="State" placeholder="State" value={state} onChangeText={setState} />
          </View>
        </View>

        <Input
          label="Notes"
          placeholder="Notes..."
          value={notes}
          onChangeText={setNotes}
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
