import React, { useEffect, useState } from 'react';
import { Stack } from 'expo-router';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import '../global.css';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      refetchOnWindowFocus: false,
      staleTime: 1000 * 60 * 2, // 2 minutes
    },
  },
});

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <QueryClientProvider client={queryClient}>
        <StatusBar style="dark" />
        <Stack
          screenOptions={{
            headerShown: false,
            contentStyle: { backgroundColor: '#F8FAFC' },
          }}
        >
          <Stack.Screen name="index" />
          <Stack.Screen name="onboarding" />
          <Stack.Screen name="(auth)" />
          <Stack.Screen name="business-setup" options={{ presentation: 'modal' }} />
          <Stack.Screen name="(tabs)" />
          <Stack.Screen name="customer/add" options={{ headerShown: true, title: 'Add Customer' }} />
          <Stack.Screen name="customer/[id]" options={{ headerShown: true, title: 'Customer Details' }} />
          <Stack.Screen name="customer/edit" options={{ headerShown: true, title: 'Edit Customer' }} />
          <Stack.Screen name="product/index" options={{ headerShown: true, title: 'Products & Services' }} />
          <Stack.Screen name="product/add" options={{ headerShown: true, title: 'Add Product / Service' }} />
          <Stack.Screen name="product/[id]" options={{ headerShown: true, title: 'Product Details' }} />
          <Stack.Screen name="product/edit" options={{ headerShown: true, title: 'Edit Product' }} />
          <Stack.Screen name="invoice/preview" options={{ headerShown: true, title: 'Invoice Preview' }} />
          <Stack.Screen name="invoice/details" options={{ headerShown: true, title: 'Invoice Details' }} />
        </Stack>
      </QueryClientProvider>
    </SafeAreaProvider>
  );
}
