import React from 'react';
import { View, ViewProps } from 'react-native';

interface CardProps extends ViewProps {
  children: React.ReactNode;
}

export const Card: React.FC<CardProps> = ({ children, className, style, ...props }) => {
  return (
    <View
      className={`bg-white rounded-2xl p-4 border border-border shadow-sm mb-3.5 ${
        className || ''
      }`}
      style={style}
      {...props}
    >
      {children}
    </View>
  );
};
