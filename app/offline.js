import React, { useState } from "react";
import { View, Text, TouchableOpacity, ScrollView, Alert } from "react-native";
import { useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  ArrowLeft,
  Download,
  Trash2,
  Wifi,
  WifiOff,
  CheckCircle,
  Clock,
  HardDrive,
  RefreshCw,
} from "lucide-react-native";

const OfflineContentScreen = () => {
  const router = useRouter();
  const [selectedCategory, setSelectedCategory] = useState("All");

  // Mock offline content data
  const offlineContent = [
    {
      id: 1,
      title: "Introduction to Algebra",
      subject: "Mathematics",
      type: "video",
      size: "245 MB",
      duration: "15 min",
      downloaded: true,
      lastAccessed: "2 hours ago",
      progress: 100,
      icon: "📊",
      color: "bg-blue-500",
    },
    {
      id: 2,
      title: "JavaScript Variables",
      subject: "Programming",
      type: "interactive",
      size: "180 MB",
      duration: "30 min",
      downloaded: true,
      lastAccessed: "1 day ago",
      progress: 100,
      icon: "💻",
      color: "bg-purple-500",
    },
    {
      id: 3,
      title: "Cell Biology",
      subject: "Science",
      type: "article",
      size: "95 MB",
      duration: "20 min",
      downloaded: true,
      lastAccessed: "3 days ago",
      progress: 100,
      icon: "🔬",
      color: "bg-green-500",
    },
    {
      id: 4,
      title: "World Geography",
      subject: "Geography",
      type: "video",
      size: "320 MB",
      duration: "25 min",
      downloaded: false,
      progress: 65,
      icon: "🌍",
      color: "bg-yellow-500",
    },
    {
      id: 5,
      title: "English Grammar",
      subject: "English",
      type: "article",
      size: "75 MB",
      duration: "18 min",
      downloaded: false,
      progress: 0,
      icon: "📚",
      color: "bg-red-500",
    },
  ];

  const categories = [
    "All",
    "Mathematics",
    "Programming",
    "Science",
    "English",
    "Geography",
  ];

  const filteredContent = offlineContent.filter((content) => {
    return selectedCategory === "All" || content.subject === selectedCategory;
  });

  const totalSize = offlineContent
    .filter((item) => item.downloaded)
    .reduce((total, item) => {
      const size = parseFloat(item.size);
      const unit = item.size.includes("MB")
        ? 1
        : item.size.includes("GB")
        ? 1024
        : 1;
      return total + size * unit;
    }, 0);

  const handleDeleteContent = (contentId) => {
    Alert.alert(
      "Delete Content",
      "Are you sure you want to delete this content? You will need to download it again to access offline.",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
          style: "destructive",
          onPress: () => {
            // Delete content logic here
            Alert.alert("Success", "Content deleted successfully!");
          },
        },
      ]
    );
  };

  const handleDownloadAll = () => {
    Alert.alert(
      "Download All",
      "This will download all available content for offline access. This may take a while and use significant storage space.",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Download All",
          onPress: () => {
            // Download all logic here
            Alert.alert(
              "Success",
              "Download started for all available content!"
            );
          },
        },
      ]
    );
  };

  const handleClearAll = () => {
    Alert.alert(
      "Clear All Content",
      "Are you sure you want to delete all downloaded content? This action cannot be undone.",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Clear All",
          style: "destructive",
          onPress: () => {
            // Clear all logic here
            Alert.alert("Success", "All offline content cleared!");
          },
        },
      ]
    );
  };

  const ContentCard = ({ content }) => (
    <View className="bg-white rounded-xl shadow-sm p-4 mb-3">
      <View className="flex-row items-start">
        <View
          className={`${content.color} w-12 h-12 rounded-xl items-center justify-center mr-3`}
        >
          <Text className="text-xl">{content.icon}</Text>
        </View>

        <View className="flex-1">
          <View className="flex-row justify-between items-start mb-2">
            <View className="flex-1">
              <Text className="text-lg font-semibold text-primary-900">
                {content.title}
              </Text>
              <Text className="text-sm text-secondary mt-1">
                {content.subject} • {content.type}
              </Text>
            </View>
            <View className="flex-row items-center gap-x-1">
              {content.downloaded ? (
                <CheckCircle size={20} color="#10b981" />
              ) : (
                <WifiOff size={20} color="#ef4444" />
              )}
            </View>
          </View>

          <View className="flex-row items-center justify-between mt-3">
            <View className="flex-row items-center gap-x-3">
              <View className="flex-row items-center">
                <HardDrive size={14} color="#64748b" />
                <Text className="text-xs text-secondary ml-1">
                  {content.size}
                </Text>
              </View>
              <View className="flex-row items-center">
                <Clock size={14} color="#64748b" />
                <Text className="text-xs text-secondary ml-1">
                  {content.duration}
                </Text>
              </View>
            </View>

            <View className="flex-row gap-x-2">
              {content.downloaded ? (
                <TouchableOpacity
                  onPress={() => handleDeleteContent(content.id)}
                  className="bg-red-50 px-3 py-2 rounded-lg"
                >
                  <Trash2 size={16} color="#ef4444" />
                </TouchableOpacity>
              ) : (
                <TouchableOpacity className="bg-primary-100 px-3 py-2 rounded-lg">
                  <Download size={16} color="#22c55e" />
                </TouchableOpacity>
              )}
            </View>
          </View>

          {!content.downloaded && content.progress > 0 && (
            <View className="mt-3">
              <View className="flex-row justify-between items-center mb-1">
                <Text className="text-xs text-secondary">Downloading</Text>
                <Text className="text-xs text-secondary">
                  {content.progress}%
                </Text>
              </View>
              <View className="w-full bg-gray-200 rounded-full h-2">
                <View
                  className="bg-primary-600 h-2 rounded-full"
                  style={{ width: `${content.progress}%` }}
                />
              </View>
            </View>
          )}

          {content.downloaded && (
            <Text className="text-xs text-secondary mt-2">
              Last accessed: {content.lastAccessed}
            </Text>
          )}
        </View>
      </View>
    </View>
  );

  return (
    <SafeAreaView className="flex-1 bg-background-secondary">
      <View className="flex-1">
        {/* Header */}
        <View className="bg-white px-4 py-4 border-b border-gray-200">
          <View className="flex-row items-center">
            <TouchableOpacity onPress={() => router.back()} className="mr-4">
              <ArrowLeft size={24} color="#1e293b" />
            </TouchableOpacity>
            <View className="flex-1">
              <Text className="text-2xl font-bold text-primary-900">
                Offline Content
              </Text>
              <Text className="text-sm text-secondary">
                Manage content for offline learning
              </Text>
            </View>
          </View>
        </View>

        {/* Storage Overview */}
        <View className="bg-white px-4 py-4 border-b border-gray-200">
          <View className="flex-row justify-between items-center mb-3">
            <Text className="text-lg font-semibold text-primary-900">
              Storage Overview
            </Text>
            <Text className="text-sm text-secondary">
              {totalSize.toFixed(1)} MB used
            </Text>
          </View>

          <View className="bg-gray-200 rounded-full h-3 mb-2">
            <View
              className="bg-primary-600 h-3 rounded-full"
              style={{ width: `${(totalSize / 1024) * 100}%` }}
            />
          </View>

          <Text className="text-xs text-secondary">
            1 GB total storage available
          </Text>
        </View>

        {/* Category Filter */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          className="bg-white px-4 py-3 border-b border-gray-200"
        >
          <View className="flex-row gap-x-2">
            {categories.map((category) => (
              <TouchableOpacity
                key={category}
                onPress={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-full ${
                  selectedCategory === category
                    ? "bg-primary-600"
                    : "bg-gray-100"
                }`}
              >
                <Text
                  className={`text-sm font-medium ${
                    selectedCategory === category
                      ? "text-white"
                      : "text-primary-900"
                  }`}
                >
                  {category}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </ScrollView>

        {/* Content List */}
        <ScrollView className="flex-1 px-4 py-4">
          <View className="flex-row justify-between items-center mb-4">
            <Text className="text-lg font-semibold text-primary-900">
              {filteredContent.length} items
            </Text>
            <View className="flex-row gap-x-2">
              <TouchableOpacity
                onPress={handleDownloadAll}
                className="bg-primary-100 px-3 py-2 rounded-lg flex-row items-center"
              >
                <Download size={16} color="#22c55e" />
                <Text className="text-primary-700 text-sm ml-1">
                  Download All
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={handleClearAll}
                className="bg-red-100 px-3 py-2 rounded-lg flex-row items-center"
              >
                <Trash2 size={16} color="#ef4444" />
                <Text className="text-red-700 text-sm ml-1">Clear All</Text>
              </TouchableOpacity>
            </View>
          </View>

          {filteredContent.length > 0 ? (
            filteredContent.map((content) => (
              <ContentCard key={content.id} content={content} />
            ))
          ) : (
            <View className="flex-1 items-center justify-center py-12">
              <WifiOff size={48} color="#64748b" />
              <Text className="text-lg font-medium text-primary-900 mt-4">
                No offline content
              </Text>
              <Text className="text-secondary text-center mt-2">
                Download content to access it offline
              </Text>
              <TouchableOpacity className="bg-primary-600 px-6 py-3 rounded-lg mt-4">
                <Text className="text-white font-medium">Browse Content</Text>
              </TouchableOpacity>
            </View>
          )}
        </ScrollView>

        {/* Sync Status */}
        <View className="bg-white px-4 py-3 border-t border-gray-200">
          <View className="flex-row items-center justify-between">
            <View className="flex-row items-center">
              <RefreshCw size={16} color="#22c55e" />
              <Text className="text-sm text-secondary ml-2">
                Last synced: 2 hours ago
              </Text>
            </View>
            <TouchableOpacity>
              <Text className="text-primary-600 text-sm font-medium">
                Sync Now
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default OfflineContentScreen;
