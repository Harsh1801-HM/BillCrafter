import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { FileText, Users, Briefcase, ArrowRight } from 'lucide-react-native';
import { Button } from '../src/components/Button';

const STEPS = [
  {
    title: 'Create Professional Invoices',
    description:
      'Generate polished, branded, and calculated tax invoices in seconds. Customize to match your exact business identity.',
    icon: <FileText size={56} color="#2563EB" strokeWidth={1.8} />,
  },
  {
    title: 'Manage Customers & Products',
    description:
      'Keep your client directory, GST details, service rates, and catalog items well organized in one unified platform.',
    icon: <Users size={56} color="#14B8A6" strokeWidth={1.8} />,
  },
  {
    title: 'Manage Your Business Anytime',
    description:
      'Run multiple business profiles with complete data isolation, track payments in real time, and get paid faster.',
    icon: <Briefcase size={56} color="#111827" strokeWidth={1.8} />,
  },
];

export default function OnboardingScreen() {
  const [currentStep, setCurrentStep] = useState(0);

  const handleNext = () => {
    if (currentStep < STEPS.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      router.replace('/(auth)/login');
    }
  };

  const handleSkip = () => {
    router.replace('/(auth)/login');
  };

  const current = STEPS[currentStep];

  return (
    <SafeAreaView className="flex-1 bg-surface px-6 justify-between py-6">
      <View className="flex-row justify-end">
        {currentStep < STEPS.length - 1 ? (
          <TouchableOpacity onPress={handleSkip} className="py-2 px-3">
            <Text className="text-sm font-semibold text-textSecondary">Skip</Text>
          </TouchableOpacity>
        ) : (
          <View className="h-8" />
        )}
      </View>

      <View className="items-center px-4">
        <View className="w-28 h-28 rounded-3xl bg-slate-50 items-center justify-center border border-border shadow-sm mb-8">
          {current.icon}
        </View>

        <Text className="text-2xl font-extrabold text-textPrimary text-center mb-3">
          {current.title}
        </Text>

        <Text className="text-base text-textSecondary text-center leading-6">
          {current.description}
        </Text>
      </View>

      <View>
        {/* Step Indicators */}
        <View className="flex-row justify-center items-center mb-8">
          {STEPS.map((_, index) => (
            <View
              key={index}
              className={`h-2 rounded-full mx-1 transition-all ${
                index === currentStep ? 'w-8 bg-secondary' : 'w-2 bg-slate-200'
              }`}
            />
          ))}
        </View>

        <Button
          title={currentStep === STEPS.length - 1 ? 'Get Started' : 'Next'}
          onPress={handleNext}
          rightIcon={<ArrowRight size={18} color="#FFFFFF" />}
        />
      </View>
    </SafeAreaView>
  );
}
