import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from 'react-native';
import { router } from 'expo-router';
import { useQueryClient } from '@tanstack/react-query';
import { User, Mail, Phone, MapPin, CreditCard, FileText } from 'lucide-react-native';
import { Input } from '../../src/components/Input';
import { Button } from '../../src/components/Button';
import { customerService } from '../../src/services/customer.service';
import { useBusinessStore } from '../../src/store/businessStore';

export default function AddCustomerScreen() {
  const activeBusiness = useBusinessStore((s) => s.activeBusiness);
  const queryClient = useQueryClient();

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

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSave = async () => {
    if (!name.trim()) {
      setError('Customer / Client name is required');
      return;
    }

    if (!activeBusiness?.id) {
      setError('No active business profile selected');
      return;
    }

    try {
      setLoading(true);
      setError(null);
      await customerService.createCustomer(activeBusiness.id, {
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
      queryClient.invalidateQueries({ queryKey: ['dashboard', activeBusiness.id] });

      Alert.alert('Success', 'Customer added successfully!', [
        { text: 'OK', onPress: () => router.back() },
      ]);
    } catch (err: any) {
      const msg = err.response?.data?.message || 'Failed to add customer';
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
          Client Information
        </Text>

        <Input
          label="Customer / Business Name *"
          placeholder="e.g. Reliance Retail / John Doe"
          value={name}
          onChangeText={(t) => {
            setName(t);
            setError(null);
          }}
          leftIcon={<User size={18} color="#64748B" />}
        />

        <Input
          label="Email Address"
          placeholder="contact@client.com"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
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

        <Text className="text-xs font-bold text-textSecondary uppercase tracking-wider mt-3 mb-3">
          Tax & Identification
        </Text>

        <View className="flex-row gap-3">
          <View className="flex-[2]">
            <Input
              label="GSTIN (Optional)"
              placeholder="29ABCDE1234F1Z5"
              value={gstin}
              onChangeText={setGstin}
              autoCapitalize="characters"
              leftIcon={<CreditCard size={18} color="#64748B" />}
            />
          </View>
          <View className="flex-1">
            <Input
              label="State Code"
              placeholder="e.g. 29"
              value={stateCode}
              onChangeText={setStateCode}
              keyboardType="numeric"
            />
          </View>
        </View>

        <Text className="text-xs font-bold text-textSecondary uppercase tracking-wider mt-3 mb-3">
          Billing Address
        </Text>

        <Input
          label="Street Address"
          placeholder="Building, street, suite"
          value={addressLine1}
          onChangeText={setAddressLine1}
          leftIcon={<MapPin size={18} color="#64748B" />}
        />

        <View className="flex-row gap-3">
          <View className="flex-1">
            <Input
              label="City"
              placeholder="City"
              value={city}
              onChangeText={setCity}
            />
          </View>
          <View className="flex-1">
            <Input
              label="State"
              placeholder="State"
              value={state}
              onChangeText={setState}
            />
          </View>
        </View>

        <View className="flex-row gap-3">
          <View className="flex-1">
            <Input
              label="Postal Code"
              placeholder="Postal Code"
              value={postalCode}
              onChangeText={setPostalCode}
              keyboardType="numeric"
            />
          </View>
          <View className="flex-1">
            <Input
              label="Country"
              placeholder="India"
              value={country}
              onChangeText={setCountry}
            />
          </View>
        </View>

        <Input
          label="Internal Notes"
          placeholder="Payment preferences, specific terms, or notes"
          value={notes}
          onChangeText={setNotes}
          multiline
          numberOfLines={3}
          leftIcon={<FileText size={18} color="#64748B" />}
        />

        <Button
          title="Save Customer"
          onPress={handleSave}
          loading={loading}
          style={{ marginTop: 8 }}
        />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
