import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  Switch,
  Alert,
} from "react-native";
import {
  Settings as SettingsIcon,
  Moon,
  Sun,
  Bell,
  Download,
  Trash2,
  Info,
  Mail,
  Shield,
} from "lucide-react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const SettingsScreen = () => {
  const [darkMode, setDarkMode] = useState(false);
  const [notifications, setNotifications] = useState(true);
  const [autoDownload, setAutoDownload] = useState(false);
  const [fontSize, setFontSize] = useState("medium");
  const [selectedTheme, setSelectedTheme] = useState("light");

  const fontSizes = [
    { id: "small", label: "Small", size: 14 },
    { id: "medium", label: "Medium", size: 16 },
    { id: "large", label: "Large", size: 18 },
    { id: "xlarge", label: "Extra Large", size: 20 },
  ];

  const themes = [
    { id: "light", label: "Light", icon: Sun },
    { id: "dark", label: "Dark", icon: Moon },
    { id: "system", label: "System", icon: SettingsIcon },
  ];

  const apiServices = [
    { id: "khan", name: "Khan Academy", enabled: true },
    { id: "freecodecamp", name: "freeCodeCamp", enabled: true },
    { id: "openstax", name: "OpenStax", enabled: true },
    { id: "coursera", name: "Coursera", enabled: false },
    { id: "edx", name: "edX", enabled: false },
  ];

  const [apiSettings, setApiSettings] = useState(apiServices);

  const toggleApiService = (id) => {
    setApiSettings((prev) =>
      prev.map((service) =>
        service.id === id ? { ...service, enabled: !service.enabled } : service
      )
    );
  };

  const handleClearCache = () => {
    Alert.alert(
      "Clear Cache",
      "Are you sure you want to clear all cached data? This will remove downloaded content and may require re-downloading.",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Clear",
          style: "destructive",
          onPress: () => {
            // Clear cache logic here
            Alert.alert("Success", "Cache cleared successfully!");
          },
        },
      ]
    );
  };

  const handleResetSettings = () => {
    Alert.alert(
      "Reset Settings",
      "Are you sure you want to reset all settings to default?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Reset",
          style: "destructive",
          onPress: () => {
            setDarkMode(false);
            setNotifications(true);
            setAutoDownload(false);
            setFontSize("medium");
            setSelectedTheme("light");
            setApiSettings(apiServices);
            Alert.alert("Success", "Settings reset to default!");
          },
        },
      ]
    );
  };

  const SettingItem = ({
    icon: Icon,
    title,
    subtitle,
    children,
    showBorder = true,
  }) => (
    <View
      className={`bg-white p-4 ${showBorder ? "border-b border-gray-100" : ""}`}
    >
      <View className="flex-row items-center">
        <Icon size={20} color="#1e293b" />
        <View className="flex-1 ml-3">
          <Text className="text-base font-medium text-primary-900">
            {title}
          </Text>
          {subtitle && (
            <Text className="text-sm text-secondary">{subtitle}</Text>
          )}
        </View>
        {children}
      </View>
    </View>
  );

  return (
    <SafeAreaView className="flex-1 bg-background-secondary">
      <ScrollView className="flex-1">
        <View className="px-4 py-6">
          {/* Header */}
          <View className="mb-6">
            <Text className="text-2xl font-bold text-primary-900">
              Settings
            </Text>
            <Text className="text-secondary mt-1">
              Customize your learning experience
            </Text>
          </View>

          {/* Appearance Section */}
          <View className="bg-white rounded-xl shadow-sm mb-6">
            <Text className="text-lg font-semibold text-primary-900 p-4 pb-2">
              Appearance
            </Text>

            <SettingItem
              icon={selectedTheme === "dark" ? Moon : Sun}
              title="Theme"
              subtitle={
                selectedTheme.charAt(0).toUpperCase() + selectedTheme.slice(1)
              }
            >
              <View className="flex-row gap-x-2">
                {themes.map((theme) => {
                  const ThemeIcon = theme.icon;
                  return (
                    <TouchableOpacity
                      key={theme.id}
                      onPress={() => setSelectedTheme(theme.id)}
                      className={`px-3 py-2 rounded-lg ${
                        selectedTheme === theme.id
                          ? "bg-primary-100 border border-primary-500"
                          : "bg-gray-100"
                      }`}
                    >
                      <ThemeIcon
                        size={16}
                        color={
                          selectedTheme === theme.id ? "#22c55e" : "#64748b"
                        }
                      />
                    </TouchableOpacity>
                  );
                })}
              </View>
            </SettingItem>

            <SettingItem
              icon={SettingsIcon}
              title="Font Size"
              subtitle={fontSizes.find((s) => s.id === fontSize)?.label}
            >
              <View className="flex-row gap-x-2">
                {fontSizes.map((size) => (
                  <TouchableOpacity
                    key={size.id}
                    onPress={() => setFontSize(size.id)}
                    className={`px-3 py-2 rounded-lg ${
                      fontSize === size.id
                        ? "bg-primary-100 border border-primary-500"
                        : "bg-gray-100"
                    }`}
                  >
                    <Text
                      className={`${
                        fontSize === size.id
                          ? "text-primary-700"
                          : "text-primary-900"
                      }`}
                      style={{ fontSize: size.size }}
                    >
                      Aa
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </SettingItem>
          </View>

          {/* Notifications Section */}
          <View className="bg-white rounded-xl shadow-sm mb-6">
            <Text className="text-lg font-semibold text-primary-900 p-4 pb-2">
              Notifications
            </Text>

            <SettingItem
              icon={Bell}
              title="Push Notifications"
              subtitle="Receive learning reminders and updates"
            >
              <Switch
                value={notifications}
                onValueChange={setNotifications}
                trackColor={{ false: "#d1d5db", true: "#22c55e" }}
                thumbColor={notifications ? "#ffffff" : "#f3f4f6"}
              />
            </SettingItem>

            <SettingItem
              icon={Download}
              title="Auto-download Content"
              subtitle="Download content when connected to WiFi"
            >
              <Switch
                value={autoDownload}
                onValueChange={setAutoDownload}
                trackColor={{ false: "#d1d5db", true: "#22c55e" }}
                thumbColor={autoDownload ? "#ffffff" : "#f3f4f6"}
              />
            </SettingItem>
          </View>

          {/* API Services Section */}
          <View className="bg-white rounded-xl shadow-sm mb-6">
            <Text className="text-lg font-semibold text-primary-900 p-4 pb-2">
              Content Sources
            </Text>

            {apiSettings.map((service) => (
              <SettingItem
                key={service.id}
                icon={Shield}
                title={service.name}
                subtitle="Educational content provider"
              >
                <Switch
                  value={service.enabled}
                  onValueChange={() => toggleApiService(service.id)}
                  trackColor={{ false: "#d1d5db", true: "#22c55e" }}
                  thumbColor={service.enabled ? "#ffffff" : "#f3f4f6"}
                />
              </SettingItem>
            ))}
          </View>

          {/* Storage Section */}
          <View className="bg-white rounded-xl shadow-sm mb-6">
            <Text className="text-lg font-semibold text-primary-900 p-4 pb-2">
              Storage
            </Text>

            <SettingItem
              icon={Download}
              title="Downloaded Content"
              subtitle="2.3 GB used"
            >
              <TouchableOpacity className="bg-primary-100 px-3 py-2 rounded-lg">
                <Text className="text-primary-700 text-sm">Manage</Text>
              </TouchableOpacity>
            </SettingItem>

            <SettingItem
              icon={Trash2}
              title="Clear Cache"
              subtitle="Remove temporary files and data"
            >
              <TouchableOpacity onPress={handleClearCache}>
                <Text className="text-red-600 text-sm">Clear</Text>
              </TouchableOpacity>
            </SettingItem>
          </View>

          {/* About Section */}
          <View className="bg-white rounded-xl shadow-sm mb-6">
            <Text className="text-lg font-semibold text-primary-900 p-4 pb-2">
              About
            </Text>

            <SettingItem icon={Info} title="Version" subtitle="1.0.0">
              <Text className="text-secondary text-sm">Latest</Text>
            </SettingItem>

            <SettingItem
              icon={Mail}
              title="Contact Support"
              subtitle="Get help or send feedback"
            >
              <TouchableOpacity className="bg-primary-100 px-3 py-2 rounded-lg">
                <Text className="text-primary-700 text-sm">Contact</Text>
              </TouchableOpacity>
            </SettingItem>
          </View>

          {/* Reset Button */}
          <TouchableOpacity
            onPress={handleResetSettings}
            className="bg-red-50 border border-red-200 rounded-xl p-4 mb-6"
          >
            <View className="flex-row items-center justify-center">
              <Trash2 size={20} color="#ef4444" />
              <Text className="text-red-600 font-medium ml-2">
                Reset All Settings
              </Text>
            </View>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default SettingsScreen;
