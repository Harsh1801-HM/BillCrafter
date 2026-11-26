import React from 'react';
import { View } from 'react-native';

export const LoadingSkeleton: React.FC<{ count?: number }> = ({ count = 3 }) => {
  return (
    <View className="w-full">
      {Array.from({ length: count }).map((_, index) => (
        <View
          key={index}
          className="bg-white rounded-2xl p-4 border border-border mb-3 opacity-60"
        >
          <View className="flex-row items-center justify-between mb-3">
            <View className="w-36 h-4 bg-slate-200 rounded" />
            <View className="w-16 h-4 bg-slate-200 rounded-full" />
          </View>
          <View className="w-24 h-3 bg-slate-100 rounded mb-2" />
          <View className="w-48 h-3 bg-slate-100 rounded" />
        </View>
      ))}
    </View>
  );
};
