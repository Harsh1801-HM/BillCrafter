import React from 'react';
import { View, Text } from 'react-native';
import { Button } from './Button';

interface EmptyStateProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  actionTitle?: string;
  onAction?: () => void;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  icon,
  title,
  description,
  actionTitle,
  onAction,
}) => {
  return (
    <View className="items-center justify-center p-8 bg-white rounded-2xl border border-border mt-4">
      <View className="w-16 h-16 rounded-full bg-slate-50 items-center justify-center mb-4">
        {icon}
      </View>
      <Text className="text-lg font-bold text-textPrimary text-center mb-1.5">
        {title}
      </Text>
      <Text className="text-sm text-textSecondary text-center mb-6 leading-5">
        {description}
      </Text>
      {actionTitle && onAction && (
        <Button
          title={actionTitle}
          variant="primary"
          size="sm"
          onPress={onAction}
        />
      )}
    </View>
  );
};
