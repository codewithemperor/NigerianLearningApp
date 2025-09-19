import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  Dimensions,
} from "react-native";
import { useRouter } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { SafeAreaView } from "react-native-safe-area-context";
const { width, height } = Dimensions.get("window");

const OnboardingScreen = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const router = useRouter();

  const onboardingData = [
    {
      title: "Welcome to LearnNaija",
      description:
        "Your comprehensive mobile learning platform designed specifically for Nigerian students.",
      icon: "📚",
    },
    {
      title: "Learn Anywhere, Anytime",
      description:
        "Access quality educational content from top providers like Khan Academy, freeCodeCamp, and more.",
      icon: "🌍",
    },
    {
      title: "Track Your Progress",
      description:
        "Monitor your learning journey with detailed progress tracking and achievement badges.",
      icon: "📊",
    },
    {
      title: "Offline Learning",
      description:
        "Download content and learn even without internet connection. Perfect for areas with limited connectivity.",
      icon: "📱",
    },
  ];

  const handleGetStarted = async () => {
    try {
      await AsyncStorage.setItem("onboarding_completed", "true");
      router.replace("/(tabs)");
    } catch (error) {
      console.error("Error saving onboarding status:", error);
      router.replace("/(tabs)");
    }
  };

  const handleSkip = async () => {
    try {
      await AsyncStorage.setItem("onboarding_completed", "true");
      router.replace("/(tabs)");
    } catch (error) {
      console.error("Error saving onboarding status:", error);
      router.replace("/(tabs)");
    }
  };

  const handleNext = () => {
    if (currentIndex < onboardingData.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      handleGetStarted();
    }
  };

  const handlePrevious = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-white">
      <ScrollView className="flex-1">
        <View className="flex-1 items-center justify-center px-6 py-8">
          {/* Skip Button */}
          <View className="w-full flex-row justify-end mb-8">
            <TouchableOpacity onPress={handleSkip}>
              <Text className="text-primary-600 font-medium">Skip</Text>
            </TouchableOpacity>
          </View>

          {/* Icon */}
          <Text className="text-6xl mb-8">
            {onboardingData[currentIndex].icon}
          </Text>

          {/* Title */}
          <Text className="text-3xl font-bold text-center text-primary-900 mb-4">
            {onboardingData[currentIndex].title}
          </Text>

          {/* Description */}
          <Text className="text-lg text-center text-secondary mb-12 px-4">
            {onboardingData[currentIndex].description}
          </Text>

          {/* Pagination Dots */}
          <View className="flex-row justify-center mb-12">
            {onboardingData.map((_, index) => (
              <View
                key={index}
                className={`w-2 h-2 rounded-full mx-1 ${
                  index === currentIndex ? "bg-primary-600" : "bg-gray-300"
                }`}
              />
            ))}
          </View>

          {/* Navigation Buttons */}
          <View className="w-full gap-y-4">
            {currentIndex > 0 && (
              <TouchableOpacity
                onPress={handlePrevious}
                className="w-full bg-gray-200 py-4 rounded-xl items-center"
              >
                <Text className="text-gray-700 font-medium">Previous</Text>
              </TouchableOpacity>
            )}

            <TouchableOpacity
              onPress={handleNext}
              className="w-full bg-primary-600 py-4 rounded-xl items-center"
            >
              <Text className="text-white font-medium text-lg">
                {currentIndex === onboardingData.length - 1
                  ? "Get Started"
                  : "Next"}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default OnboardingScreen;
