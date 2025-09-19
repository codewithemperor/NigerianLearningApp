import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import {
  Calculator,
  Code,
  FlaskConical,
  BookOpen,
  Globe,
  Palette,
} from "lucide-react-native";

export const SubjectCard = ({ subject, onPress, className = "", ...props }) => {
  const getIcon = () => {
    const iconMap = {
      Mathematics: Calculator,
      Programming: Code,
      Science: FlaskConical,
      English: BookOpen,
      Geography: Globe,
      Arts: Palette,
    };

    return iconMap[subject.name] || BookOpen;
  };

  const Icon = getIcon();

  return (
    <TouchableOpacity
      onPress={onPress}
      className={`bg-white rounded-xl shadow-sm p-4 mb-3 ${className}`}
      {...props}
    >
      <View className="flex-row items-start">
        <View
          className={`${subject.color} w-12 h-12 rounded-xl items-center justify-center mr-3`}
        >
          <Icon size={24} color="white" />
        </View>

        <View className="flex-1">
          <View className="flex-row justify-between items-start">
            <View className="flex-1">
              <Text className="text-lg font-semibold text-primary-900">
                {subject.name}
              </Text>
              <Text className="text-sm text-secondary mt-1">
                {subject.description}
              </Text>
              <View className="flex-row items-center mt-2 gap-x-2">
                <Text className="text-xs bg-gray-100 px-2 py-1 rounded text-gray-600">
                  {subject.source}
                </Text>
                {subject.level?.map((level, index) => (
                  <Text
                    key={index}
                    className="text-xs bg-primary-100 px-2 py-1 rounded text-primary-700 ml-1"
                  >
                    {level}
                  </Text>
                ))}
              </View>
            </View>
          </View>

          {/* Progress Section */}
          <View className="mt-3">
            <View className="flex-row justify-between items-center mb-1">
              <Text className="text-xs text-secondary">
                {subject.completedTopics}/{subject.totalTopics} topics
              </Text>
              <Text className="text-xs text-secondary">
                {subject.progress}%
              </Text>
            </View>
            <View className="w-full bg-gray-200 rounded-full h-2">
              <View
                className="bg-primary-600 h-2 rounded-full"
                style={{ width: `${subject.progress}%` }}
              />
            </View>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};

export const TopicCard = ({
  topic,
  onPress,
  onDownload,
  downloaded = false,
  className = "",
  ...props
}) => {
  return (
    <TouchableOpacity
      onPress={onPress}
      className={`bg-white rounded-xl shadow-sm p-4 mb-3 ${className}`}
      {...props}
    >
      <View className="flex-row items-start">
        <View className="w-12 h-12 bg-gray-100 rounded-xl items-center justify-center mr-3">
          <Text className="text-xl">{topic.icon}</Text>
        </View>

        <View className="flex-1">
          <View className="flex-row justify-between items-start">
            <View className="flex-1">
              <Text className="text-lg font-semibold text-primary-900">
                {topic.title}
              </Text>
              <Text className="text-sm text-secondary mt-1">
                {topic.description}
              </Text>
              <View className="flex-row items-center mt-2 gap-x-2">
                <Text className="text-xs bg-gray-100 px-2 py-1 rounded text-gray-600">
                  {topic.difficulty}
                </Text>
                <Text className="text-xs bg-blue-100 px-2 py-1 rounded text-blue-700">
                  {topic.type === "video"
                    ? "Video"
                    : topic.type === "interactive"
                    ? "Interactive"
                    : "Mixed"}
                </Text>
              </View>
            </View>
            <View className="flex-row items-center gap-x-2">
              {onDownload && (
                <TouchableOpacity onPress={onDownload}>
                  <View
                    className={`w-8 h-8 rounded-full items-center justify-center ${
                      downloaded ? "bg-green-100" : "bg-gray-100"
                    }`}
                  >
                    <Text
                      className={
                        downloaded ? "text-green-600" : "text-gray-600"
                      }
                    >
                      {downloaded ? "✓" : "↓"}
                    </Text>
                  </View>
                </TouchableOpacity>
              )}
            </View>
          </View>

          {/* Progress Section */}
          <View className="mt-3">
            <View className="flex-row justify-between items-center mb-1">
              <View className="flex-row items-center">
                <Text className="text-xs text-secondary">
                  {topic.estimatedTime}
                </Text>
              </View>
              <Text className="text-xs text-secondary">{topic.progress}%</Text>
            </View>
            <View className="w-full bg-gray-200 rounded-full h-2">
              <View
                className="bg-primary-600 h-2 rounded-full"
                style={{ width: `${topic.progress}%` }}
              />
            </View>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};
