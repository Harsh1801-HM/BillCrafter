import React from 'react';
import { View, Text } from 'react-native';

interface BadgeProps {
  status: 'DRAFT' | 'SENT' | 'PAID' | 'OVERDUE' | 'CANCELLED' | string;
}

export const Badge: React.FC<BadgeProps> = ({ status }) => {
  const getBadgeStyle = () => {
    switch (status.toUpperCase()) {
      case 'PAID':
        return {
          bg: 'bg-emerald-50 border-emerald-200',
          text: 'text-emerald-700',
          label: 'Paid',
        };
      case 'SENT':
        return {
          bg: 'bg-blue-50 border-blue-200',
          text: 'text-blue-700',
          label: 'Sent',
        };
      case 'OVERDUE':
        return {
          bg: 'bg-rose-50 border-rose-200',
          text: 'text-rose-700',
          label: 'Overdue',
        };
      case 'CANCELLED':
        return {
          bg: 'bg-slate-100 border-slate-300',
          text: 'text-slate-600',
          label: 'Cancelled',
        };
      case 'DRAFT':
      default:
        return {
          bg: 'bg-amber-50 border-amber-200',
          text: 'text-amber-700',
          label: 'Draft',
        };
    }
  };

  const style = getBadgeStyle();

  return (
    <View
      className={`px-2.5 py-1 rounded-full border flex-row items-center justify-center self-start ${style.bg}`}
    >
      <Text className={`text-xs font-semibold ${style.text}`}>{style.label}</Text>
    </View>
  );
};
