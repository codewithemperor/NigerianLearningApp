import React, { useState, useEffect } from "react";
import { View, Text, TouchableOpacity, ScrollView } from "react-native";
import { useRouter } from "expo-router";
import {
  Home,
  BookOpen,
  Clock,
  Award,
  Search,
  TrendingUp,
} from "lucide-react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const HomeScreen = () => {
  const router = useRouter();
  const [greeting, setGreeting] = useState("");

  useEffect(() => {
    const hour = new Date().getHours();
    if (hour < 12) {
      setGreeting("Good morning");
    } else if (hour < 17) {
      setGreeting("Good afternoon");
    } else {
      setGreeting("Good evening");
    }
  }, []);

  const quickStats = [
    { icon: "📚", title: "5 Subjects", subtitle: "Currently studying" },
    { icon: "⏱️", title: "12 hrs", subtitle: "This week" },
    { icon: "🔥", title: "7 days", subtitle: "Study streak" },
    { icon: "✅", title: "23", subtitle: "Lessons completed" },
  ];

  const featuredContent = [
    {
      id: 1,
      title: "Introduction to Algebra",
      subject: "Mathematics",
      progress: 65,
      source: "Khan Academy",
    },
    {
      id: 2,
      title: "Basic JavaScript",
      subject: "Programming",
      progress: 40,
      source: "freeCodeCamp",
    },
    {
      id: 3,
      title: "Cell Biology",
      subject: "Science",
      progress: 80,
      source: "OpenStax",
    },
  ];

  const quickActions = [
    {
      icon: BookOpen,
      title: "Continue Learning",
      color: "bg-primary-500",
      route: "/subjects",
    },
    {
      icon: Search,
      title: "Search Content",
      color: "bg-secondary-500",
      route: "/search",
    },
    {
      icon: TrendingUp,
      title: "View Progress",
      color: "bg-blue-500",
      route: "/progress",
    },
    {
      icon: Award,
      title: "Achievements",
      color: "bg-purple-500",
      route: "/progress",
    },
  ];

  return (
    <SafeAreaView className="flex-1 bg-background-secondary">
      <ScrollView className="flex-1 px-4 py-6">
        {/* Header */}
        <View className="mb-6">
          <Text className="text-2xl font-bold text-primary-900">
            {greeting}, Student! 👋
          </Text>
          <Text className="text-secondary mt-1">
            Ready to continue your learning journey?
          </Text>
        </View>

        {/* Quick Stats */}
        <View className="mb-6">
          <Text className="text-lg font-semibold text-primary-900 mb-3">
            Your Progress
          </Text>
          <View className="flex flex-row gap-y-3 flex-wrap justify-between">
            {quickStats.map((stat, index) => (
              <View
                key={index}
                className="bg-white p-4 rounded-xl shadow-sm w-[49%]"
              >
                <Text className="text-2xl mb-1">{stat.icon}</Text>
                <Text className="text-lg font-semibold text-primary-900">
                  {stat.title}
                </Text>
                <Text className="text-sm text-secondary">{stat.subtitle}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Quick Actions */}
        <View className="mb-6">
          <Text className="text-lg font-semibold text-primary-900 mb-3">
            Quick Actions
          </Text>
          <View className="flex flex-row gap-y-3 flex-wrap justify-between ">
            {quickActions.map((action, index) => (
              <TouchableOpacity
                key={index}
                onPress={() => router.push(action.route)}
                className={`${action.color} p-4 rounded-xl shadow-sm w-[49%]`}
              >
                <action.icon size={24} color="white" />
                <Text className="text-white font-medium mt-2">
                  {action.title}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Featured Content */}
        <View className="mb-6">
          <View className="flex-row justify-between items-center mb-3">
            <Text className="text-lg font-semibold text-primary-900">
              Continue Learning
            </Text>
            <TouchableOpacity onPress={() => router.push("/subjects")}>
              <Text className="text-primary-600 text-sm">View All</Text>
            </TouchableOpacity>
          </View>

          <View className="gap-y-3">
            {featuredContent.map((item) => (
              <TouchableOpacity
                key={item.id}
                onPress={() =>
                  router.push(`/subject/${item.subject.toLowerCase()}`)
                }
                className="bg-white p-4 rounded-xl shadow-sm"
              >
                <View className="flex-row justify-between items-start mb-2">
                  <View className="flex-1">
                    <Text className="font-semibold text-primary-900 text-base">
                      {item.title}
                    </Text>
                    <Text className="text-sm text-secondary mt-1">
                      {item.subject} • {item.source}
                    </Text>
                  </View>
                  <TouchableOpacity>
                    <BookOpen size={20} color="#64748b" />
                  </TouchableOpacity>
                </View>

                {/* Progress Bar */}
                <View className="mt-3">
                  <View className="flex-row justify-between items-center mb-1">
                    <Text className="text-xs text-secondary">Progress</Text>
                    <Text className="text-xs text-secondary">
                      {item.progress}%
                    </Text>
                  </View>
                  <View className="w-full bg-gray-200 rounded-full h-2">
                    <View
                      className="bg-primary-600 h-2 rounded-full"
                      style={{ width: `${item.progress}%` }}
                    />
                  </View>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Daily Challenge */}
        <View className="mb-6">
          <View className="bg-gradient-to-r from-primary-500 to-primary-600 p-4 rounded-xl">
            <View className="flex-row items-center justify-between">
              <View className="flex-1">
                <Text className="text-white font-semibold text-lg">
                  Daily Challenge
                </Text>
                <Text className="text-white/80 text-sm mt-1">
                  Complete 3 lessons today to maintain your streak!
                </Text>
                <TouchableOpacity
                  onPress={() => router.push("/subjects")}
                  className="bg-white/20 mt-3 px-4 py-2 rounded-lg self-start"
                >
                  <Text className="text-white font-medium text-sm">
                    Start Now
                  </Text>
                </TouchableOpacity>
              </View>
              <View className="text-4xl">🎯</View>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default HomeScreen;
