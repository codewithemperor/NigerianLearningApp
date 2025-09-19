import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { ArrowLeft } from 'lucide-react-native';

export const Header = ({ 
  title, 
  subtitle, 
  onBack,
  rightAction,
  className = '',
  ...props 
}) => {
  return (
    <View className={`bg-white px-4 py-4 border-b border-gray-200 ${className}`} {...props}>
      <View className="flex-row items-center justify-between">
        <View className="flex-row items-center flex-1">
          {onBack && (
            <TouchableOpacity onPress={onBack} className="mr-3">
              <ArrowLeft size={24} color="#1e293b" />
            </TouchableOpacity>
          )}
          <View className="flex-1">
            <Text className="text-xl font-bold text-primary-900">
              {title}
            </Text>
            {subtitle && (
              <Text className="text-sm text-secondary">
                {subtitle}
              </Text>
            )}
          </View>
        </View>
        {rightAction}
      </View>
    </View>
  );
};

export const SectionHeader = ({ 
  title, 
  action,
  className = '',
  ...props 
}) => {
  return (
    <View className={`mb-4 ${className}`} {...props}>
      <View className="flex-row justify-between items-center">
        <Text className="text-lg font-semibold text-primary-900">
          {title}
        </Text>
        {action}
      </View>
    </View>
  );
};