import React, { useEffect, useState } from "react";
import { View, ActivityIndicator } from "react-native";
import { Stack } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { initDatabase, seedDatabase } from "../lib/database"; // adjust path to your db.js
import "../global.css";

export default function RootLayout() {
  const [isOnboardingCompleted, setIsOnboardingCompleted] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const setupApp = async () => {
      try {
        // 1. Initialize SQLite database
        await initDatabase();

        // 2. (Optional) seed once if needed
        // const userId = 1; // replace with real user id after signup/login
        // await seedDatabase(userId);

        // 3. Check onboarding status
        const completed = await AsyncStorage.getItem("onboarding_completed");
        setIsOnboardingCompleted(completed === "true");
      } catch (err) {
        console.error("App setup error:", err);
        setIsOnboardingCompleted(false);
      } finally {
        setIsLoading(false);
      }
    };

    setupApp();
  }, []);

  if (isLoading) {
    return (
      <View className="flex-1 items-center justify-center bg-white">
        <ActivityIndicator size="large" color="#3b82f6" />
      </View>
    );
  }

  return (
    <Stack>
      {!isOnboardingCompleted && (
        <Stack.Screen name="index" options={{ headerShown: false }} />
      )}
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      <Stack.Screen name="subject/[id]" options={{ headerShown: false }} />
      <Stack.Screen
        name="subject/[id]/[topicId]"
        options={{ headerShown: false }}
      />
      <Stack.Screen name="quiz/[id]" options={{ headerShown: false }} />
      <Stack.Screen name="search" options={{ headerShown: false }} />
      <Stack.Screen name="offline" options={{ headerShown: false }} />
    </Stack>
  );
}
