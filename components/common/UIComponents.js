import React from 'react';
import { TouchableOpacity, Text, ActivityIndicator, View } from 'react-native';

export const Button = ({ 
  title, 
  onPress, 
  variant = 'primary', 
  size = 'medium', 
  disabled = false, 
  loading = false,
  icon: Icon,
  ...props 
}) => {
  const getButtonStyles = () => {
    const baseStyles = 'rounded-xl items-center justify-center flex-row';
    
    const variantStyles = {
      primary: 'bg-primary-600',
      secondary: 'bg-secondary-500',
      outline: 'bg-transparent border-2 border-primary-600',
      ghost: 'bg-transparent',
      destructive: 'bg-red-600'
    };
    
    const sizeStyles = {
      small: 'px-3 py-2',
      medium: 'px-4 py-3',
      large: 'px-6 py-4'
    };
    
    const disabledStyles = disabled || loading ? 'opacity-50' : '';
    
    return `${baseStyles} ${variantStyles[variant]} ${sizeStyles[size]} ${disabledStyles}`;
  };

  const getTextStyles = () => {
    const baseStyles = 'font-medium';
    
    const variantTextStyles = {
      primary: 'text-white',
      secondary: 'text-white',
      outline: 'text-primary-600',
      ghost: 'text-primary-600',
      destructive: 'text-white'
    };
    
    const sizeTextStyles = {
      small: 'text-sm',
      medium: 'text-base',
      large: 'text-lg'
    };
    
    return `${baseStyles} ${variantTextStyles[variant]} ${sizeTextStyles[size]}`;
  };

  return (
    <TouchableOpacity 
      onPress={onPress}
      disabled={disabled || loading}
      className={getButtonStyles()}
      {...props}>
      {loading ? (
        <ActivityIndicator color="white" size="small" />
      ) : (
        <>
          {Icon && <Icon size={20} color="white" className="mr-2" />}
          <Text className={getTextStyles()}>{title}</Text>
        </>
      )}
    </TouchableOpacity>
  );
};

export const Card = ({ 
  children, 
  variant = 'default', 
  className = '',
  ...props 
}) => {
  const getCardStyles = () => {
    const baseStyles = 'rounded-xl shadow-sm';
    
    const variantStyles = {
      default: 'bg-white',
      outlined: 'bg-white border border-gray-200',
      elevated: 'bg-white shadow-md',
      ghost: 'bg-transparent'
    };
    
    return `${baseStyles} ${variantStyles[variant]} ${className}`;
  };

  return (
    <View className={getCardStyles()} {...props}>
      {children}
    </View>
  );
};

export const Badge = ({ 
  children, 
  variant = 'default', 
  size = 'medium',
  className = '',
  ...props 
}) => {
  const getBadgeStyles = () => {
    const baseStyles = 'rounded-full items-center justify-center';
    
    const variantStyles = {
      default: 'bg-gray-100',
      primary: 'bg-primary-100',
      secondary: 'bg-secondary-100',
      success: 'bg-green-100',
      warning: 'bg-yellow-100',
      error: 'bg-red-100'
    };
    
    const sizeStyles = {
      small: 'px-2 py-1',
      medium: 'px-3 py-1.5',
      large: 'px-4 py-2'
    };
    
    return `${baseStyles} ${variantStyles[variant]} ${sizeStyles[size]} ${className}`;
  };

  const getTextStyles = () => {
    const baseStyles = 'font-medium text-center';
    
    const variantTextStyles = {
      default: 'text-gray-700',
      primary: 'text-primary-700',
      secondary: 'text-secondary-700',
      success: 'text-green-700',
      warning: 'text-yellow-700',
      error: 'text-red-700'
    };
    
    const sizeTextStyles = {
      small: 'text-xs',
      medium: 'text-sm',
      large: 'text-base'
    };
    
    return `${baseStyles} ${variantTextStyles[variant]} ${sizeTextStyles[size]}`;
  };

  return (
    <View className={getBadgeStyles()} {...props}>
      <Text className={getTextStyles()}>{children}</Text>
    </View>
  );
};

export const ProgressBar = ({ 
  progress, 
  variant = 'default',
  showLabel = true,
  className = '',
  ...props 
}) => {
  const getBarStyles = () => {
    const baseStyles = 'w-full bg-gray-200 rounded-full h-2';
    
    const variantStyles = {
      default: 'bg-gray-200',
      primary: 'bg-gray-200',
      success: 'bg-green-200',
      warning: 'bg-yellow-200',
      error: 'bg-red-200'
    };
    
    return `${baseStyles} ${variantStyles[variant]} ${className}`;
  };

  const getFillStyles = () => {
    const variantFillStyles = {
      default: 'bg-primary-600',
      primary: 'bg-primary-600',
      success: 'bg-green-600',
      warning: 'bg-yellow-600',
      error: 'bg-red-600'
    };
    
    return variantFillStyles[variant];
  };

  return (
    <View className={className} {...props}>
      {showLabel && (
        <View className="flex-row justify-between items-center mb-1">
          <Text className="text-xs text-gray-600">Progress</Text>
          <Text className="text-xs text-gray-600">{Math.round(progress)}%</Text>
        </View>
      )}
      <View className={getBarStyles()}>
        <View
          className={`${getFillStyles()} h-2 rounded-full`}
          style={{ width: `${progress}%` }}
        />
      </View>
    </View>
  );
};

export const Input = ({ 
  placeholder, 
  value, 
  onChangeText, 
  multiline = false,
  numberOfLines = 1,
  icon: Icon,
  className = '',
  ...props 
}) => {
  return (
    <View className={`relative ${className}`}>
      {Icon && (
        <Icon size={20} color="#64748b" className="absolute left-3 top-3 z-10" />
      )}
      <TextInput
        placeholder={placeholder}
        value={value}
        onChangeText={onChangeText}
        multiline={multiline}
        numberOfLines={numberOfLines}
        className={`bg-white border border-gray-200 rounded-xl text-primary-900 ${
          Icon ? 'pl-10 pr-4' : 'px-4'
        } py-3`}
        textAlignVertical={multiline ? 'top' : 'center'}
        {...props}
      />
    </View>
  );
};

export const ListItem = ({ 
  title, 
  subtitle, 
  leftIcon: LeftIcon,
  rightIcon: RightIcon,
  onPress,
  className = '',
  ...props 
}) => {
  return (
    <TouchableOpacity 
      onPress={onPress}
      className={`bg-white rounded-xl p-4 mb-2 shadow-sm ${className}`}
      {...props}>
      <View className="flex-row items-center">
        {LeftIcon && (
          <LeftIcon size={24} color="#1e293b" className="mr-3" />
        )}
        <View className="flex-1">
          <Text className="text-base font-semibold text-primary-900">
            {title}
          </Text>
          {subtitle && (
            <Text className="text-sm text-secondary mt-1">
              {subtitle}
            </Text>
          )}
        </View>
        {RightIcon && (
          <RightIcon size={20} color="#64748b" />
        )}
      </View>
    </TouchableOpacity>
  );
};

export const Divider = ({ className = '' }) => {
  return (
    <View className={`h-px bg-gray-200 ${className}`} />
  );
};

export const Avatar = ({ 
  source, 
  fallback,
  size = 'medium',
  className = '',
  ...props 
}) => {
  const getSizeStyles = () => {
    const sizeStyles = {
      small: 'w-8 h-8',
      medium: 'w-10 h-10',
      large: 'w-12 h-12'
    };
    
    return `${sizeStyles[size]} rounded-full bg-gray-200 items-center justify-center ${className}`;
  };

  const getTextSize = () => {
    const textSizes = {
      small: 'text-sm',
      medium: 'text-base',
      large: 'text-lg'
    };
    
    return textSizes[size];
  };

  return (
    <View className={getSizeStyles()} {...props}>
      {source ? (
        <Image source={source} className="w-full h-full rounded-full" />
      ) : (
        <Text className={`${getTextSize()} font-semibold text-gray-600`}>
          {fallback?.charAt(0).toUpperCase() || '?'}
        </Text>
      )}
    </View>
  );
};

export const Chip = ({ 
  label, 
  selected = false,
  onPress,
  className = '',
  ...props 
}) => {
  const getChipStyles = () => {
    const baseStyles = 'px-3 py-1.5 rounded-full items-center justify-center';
    
    const selectedStyles = selected 
      ? 'bg-primary-600' 
      : 'bg-gray-100 border border-gray-200';
    
    return `${baseStyles} ${selectedStyles} ${className}`;
  };

  const getTextStyles = () => {
    const baseStyles = 'text-sm font-medium';
    
    return selected 
      ? `${baseStyles} text-white` 
      : `${baseStyles} text-primary-900`;
  };

  return (
    <TouchableOpacity 
      onPress={onPress}
      className={getChipStyles()}
      {...props}>
      <Text className={getTextStyles()}>{label}</Text>
    </TouchableOpacity>
  );
};