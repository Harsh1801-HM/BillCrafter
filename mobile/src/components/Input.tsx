import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  TextInputProps,
} from 'react-native';
import { Eye, EyeOff } from 'lucide-react-native';

interface InputProps extends TextInputProps {
  label?: string;
  error?: string;
  isPassword?: boolean;
  leftIcon?: React.ReactNode;
}

export const Input: React.FC<InputProps> = ({
  label,
  error,
  isPassword = false,
  leftIcon,
  className,
  ...props
}) => {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <View className="w-full mb-4">
      {label && (
        <Text className="text-sm font-medium text-textPrimary mb-1.5">
          {label}
        </Text>
      )}

      <View
        className={`flex-row items-center bg-white border rounded-xl px-3.5 py-2.5 ${
          error ? 'border-danger' : 'border-border'
        }`}
      >
        {leftIcon && <View className="mr-2.5">{leftIcon}</View>}

        <TextInput
          placeholderTextColor="#94A3B8"
          secureTextEntry={isPassword && !showPassword}
          className={`flex-1 text-textPrimary text-base ${className || ''}`}
          {...props}
        />

        {isPassword && (
          <TouchableOpacity
            onPress={() => setShowPassword(!showPassword)}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
            className="p-1"
          >
            {showPassword ? (
              <EyeOff size={20} color="#64748B" />
            ) : (
              <Eye size={20} color="#64748B" />
            )}
          </TouchableOpacity>
        )}
      </View>

      {error ? (
        <Text className="text-xs text-danger mt-1 font-medium">{error}</Text>
      ) : null}
    </View>
  );
};
