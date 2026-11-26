import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, Alert, KeyboardAvoidingView, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { Building2, User, Mail, Phone, MapPin, Globe, CreditCard } from 'lucide-react-native';
import { Input } from '../src/components/Input';
import { Button } from '../src/components/Button';
import { businessService } from '../src/services/business.service';
import { useBusinessStore } from '../src/store/businessStore';
import { useAuthStore } from '../src/store/authStore';

const BUSINESS_TYPES = [
  { id: 'INDIVIDUAL', label: 'Individual' },
  { id: 'SOLE_PROPRIETORSHIP', label: 'Sole Proprietorship' },
  { id: 'PARTNERSHIP', label: 'Partnership' },
  { id: 'COMPANY', label: 'Company' },
  { id: 'OTHER', label: 'Other' },
];

export default function BusinessSetupScreen() {
  const user = useAuthStore((s) => s.user);
  const { addBusiness } = useBusinessStore();

  const [businessName, setBusinessName] = useState('');
  const [ownerName, setOwnerName] = useState(user?.fullName || '');
  const [businessType, setBusinessType] = useState('INDIVIDUAL');
  const [email, setEmail] = useState(user?.email || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [addressLine1, setAddressLine1] = useState('');
  const [city, setCity] = useState('');
  const [state, setState] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [country, setCountry] = useState('India');
  const [currency, setCurrency] = useState('INR');
  const [currencySymbol, setCurrencySymbol] = useState('₹');
  const [gstin, setGstin] = useState('');
  const [website, setWebsite] = useState('');
  const [logoUrl, setLogoUrl] = useState('');

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSave = async () => {
    if (!businessName.trim()) {
      setError('Business name is required');
      return;
    }
    if (!ownerName.trim()) {
      setError('Owner name is required');
      return;
    }
    if (!email.trim()) {
      setError('Business email is required');
      return;
    }
    if (!phone.trim()) {
      setError('Phone number is required');
      return;
    }
    if (!addressLine1.trim() || !city.trim() || !state.trim() || !postalCode.trim()) {
      setError('Please provide complete address details (Address Line 1, City, State, Postal Code)');
      return;
    }

    try {
      setLoading(true);
      setError(null);
      const newBusiness = await businessService.createBusiness({
        businessName: businessName.trim(),
        ownerName: ownerName.trim(),
        businessType,
        email: email.trim(),
        phone: phone.trim(),
        addressLine1: addressLine1.trim(),
        city: city.trim(),
        state: state.trim(),
        postalCode: postalCode.trim(),
        country: country.trim(),
        currency,
        currencySymbol,
        gstin: gstin.trim() || undefined,
        website: website.trim() || undefined,
        logoUrl: logoUrl.trim() || undefined,
      });

      addBusiness(newBusiness);
      Alert.alert('Success', 'Business profile created successfully!', [
        { text: 'Go to Dashboard', onPress: () => router.replace('/(tabs)') },
      ]);
    } catch (err: any) {
      const msg = err.response?.data?.message || 'Failed to create business profile';
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-surface">
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        className="flex-1"
      >
        <ScrollView contentContainerClassName="px-6 py-6 pb-12">
          <View className="mb-6">
            <Text className="text-2xl font-extrabold text-textPrimary">
              Business Profile Setup
            </Text>
            <Text className="text-sm text-textSecondary mt-1 leading-5">
              Set up your business identity for invoices, customers, and payment receipts.
            </Text>
          </View>

          {error && (
            <View className="bg-red-50 border border-red-200 rounded-xl p-3 mb-4">
              <Text className="text-sm text-danger font-medium">{error}</Text>
            </View>
          )}

          <Text className="text-sm font-bold text-textPrimary mb-3 uppercase tracking-wider">
            General Information
          </Text>

          <Input
            label="Business Name *"
            placeholder="e.g. Acme Studio / Yadav Enterprises"
            value={businessName}
            onChangeText={(t) => {
              setBusinessName(t);
              setError(null);
            }}
            leftIcon={<Building2 size={20} color="#64748B" />}
          />

          <Input
            label="Owner / Contact Person *"
            placeholder="e.g. Shyam Yadav"
            value={ownerName}
            onChangeText={(t) => {
              setOwnerName(t);
              setError(null);
            }}
            leftIcon={<User size={20} color="#64748B" />}
          />

          <Text className="text-sm font-medium text-textPrimary mb-2">
            Business Structure
          </Text>
          <View className="flex-row flex-wrap gap-2 mb-4">
            {BUSINESS_TYPES.map((bt) => (
              <TouchableOpacity
                key={bt.id}
                onPress={() => setBusinessType(bt.id)}
                className={`px-3.5 py-2 rounded-xl border ${
                  businessType === bt.id
                    ? 'bg-primary border-primary'
                    : 'bg-white border-border'
                }`}
              >
                <Text
                  className={`text-xs font-semibold ${
                    businessType === bt.id ? 'text-white' : 'text-textPrimary'
                  }`}
                >
                  {bt.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          <Input
            label="Business Email *"
            placeholder="billing@company.com"
            value={email}
            onChangeText={(t) => {
              setEmail(t);
              setError(null);
            }}
            keyboardType="email-address"
            autoCapitalize="none"
            leftIcon={<Mail size={20} color="#64748B" />}
          />

          <Input
            label="Phone Number *"
            placeholder="+91 9876543210"
            value={phone}
            onChangeText={(t) => {
              setPhone(t);
              setError(null);
            }}
            keyboardType="phone-pad"
            leftIcon={<Phone size={20} color="#64748B" />}
          />

          <Text className="text-sm font-bold text-textPrimary mt-4 mb-3 uppercase tracking-wider">
            Billing Address
          </Text>

          <Input
            label="Address Line 1 *"
            placeholder="Street address, building, suite"
            value={addressLine1}
            onChangeText={(t) => {
              setAddressLine1(t);
              setError(null);
            }}
            leftIcon={<MapPin size={20} color="#64748B" />}
          />

          <View className="flex-row gap-3">
            <View className="flex-1">
              <Input
                label="City *"
                placeholder="City"
                value={city}
                onChangeText={(t) => {
                  setCity(t);
                  setError(null);
                }}
              />
            </View>
            <View className="flex-1">
              <Input
                label="State *"
                placeholder="State"
                value={state}
                onChangeText={(t) => {
                  setState(t);
                  setError(null);
                }}
              />
            </View>
          </View>

          <View className="flex-row gap-3">
            <View className="flex-1">
              <Input
                label="Postal Code *"
                placeholder="560001"
                value={postalCode}
                onChangeText={(t) => {
                  setPostalCode(t);
                  setError(null);
                }}
                keyboardType="numeric"
              />
            </View>
            <View className="flex-1">
              <Input
                label="Country *"
                placeholder="India"
                value={country}
                onChangeText={setCountry}
              />
            </View>
          </View>

          <Text className="text-sm font-bold text-textPrimary mt-4 mb-3 uppercase tracking-wider">
            Tax & Optional Details
          </Text>

          <Input
            label="GSTIN (Optional)"
            placeholder="e.g. 29ABCDE1234F1Z5"
            value={gstin}
            onChangeText={setGstin}
            autoCapitalize="characters"
            leftIcon={<CreditCard size={20} color="#64748B" />}
          />

          <Input
            label="Website (Optional)"
            placeholder="https://mybusiness.com"
            value={website}
            onChangeText={setWebsite}
            autoCapitalize="none"
            leftIcon={<Globe size={20} color="#64748B" />}
          />

          <Button
            title="Save & Launch Dashboard"
            onPress={handleSave}
            loading={loading}
            style={{ marginTop: 12 }}
          />
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
