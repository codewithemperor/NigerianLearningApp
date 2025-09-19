import React, { useState } from "react";
import { View, Text, TouchableOpacity, ScrollView } from "react-native";
import {
  BarChart3,
  Clock,
  BookOpen,
  Trophy,
  Target,
  TrendingUp,
  Award,
  Calendar,
} from "lucide-react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const ProgressScreen = () => {
  const [selectedPeriod, setSelectedPeriod] = useState("week");

  // Mock progress data
  const progressData = {
    overall: {
      totalHours: 45,
      totalLessons: 78,
      completedLessons: 45,
      streak: 7,
      accuracy: 82,
    },
    subjects: [
      {
        name: "Mathematics",
        icon: "📊",
        color: "bg-blue-500",
        progress: 65,
        hours: 12,
        lessons: 24,
        completed: 16,
        accuracy: 85,
      },
      {
        name: "Science",
        icon: "🔬",
        color: "bg-green-500",
        progress: 45,
        hours: 8,
        lessons: 18,
        completed: 8,
        accuracy: 78,
      },
      {
        name: "Programming",
        icon: "💻",
        color: "bg-purple-500",
        progress: 30,
        hours: 15,
        lessons: 32,
        completed: 10,
        accuracy: 88,
      },
      {
        name: "English",
        icon: "📚",
        color: "bg-red-500",
        progress: 80,
        hours: 6,
        lessons: 20,
        completed: 16,
        accuracy: 92,
      },
      {
        name: "Geography",
        icon: "🌍",
        color: "bg-yellow-500",
        progress: 55,
        hours: 4,
        lessons: 15,
        completed: 8,
        accuracy: 75,
      },
    ],
    weekly: [
      { day: "Mon", hours: 1.5, lessons: 3 },
      { day: "Tue", hours: 2.0, lessons: 4 },
      { day: "Wed", hours: 1.0, lessons: 2 },
      { day: "Thu", hours: 2.5, lessons: 5 },
      { day: "Fri", hours: 1.5, lessons: 3 },
      { day: "Sat", hours: 3.0, lessons: 6 },
      { day: "Sun", hours: 2.0, lessons: 4 },
    ],
    achievements: [
      {
        title: "First Steps",
        description: "Complete your first lesson",
        icon: "🎯",
        earned: true,
      },
      {
        title: "Week Warrior",
        description: "7-day learning streak",
        icon: "🔥",
        earned: true,
      },
      {
        title: "Math Master",
        description: "Complete 10 math lessons",
        icon: "🧮",
        earned: true,
      },
      {
        title: "Quiz Champion",
        description: "Score 90%+ on 5 quizzes",
        icon: "🏆",
        earned: false,
      },
      {
        title: "Code Ninja",
        description: "Complete first programming course",
        icon: "🥷",
        earned: false,
      },
      {
        title: "Perfect Week",
        description: "Complete all daily goals for a week",
        icon: "⭐",
        earned: false,
      },
    ],
  };

  const periods = ["day", "week", "month", "year"];

  const SubjectProgressCard = ({ subject }) => (
    <View className="bg-white rounded-xl p-4 mb-3 shadow-sm">
      <View className="flex-row items-center mb-3">
        <View
          className={`${subject.color} w-10 h-10 rounded-lg items-center justify-center mr-3`}
        >
          <Text className="text-xl">{subject.icon}</Text>
        </View>
        <View className="flex-1">
          <Text className="text-lg font-semibold text-primary-900">
            {subject.name}
          </Text>
          <Text className="text-sm text-secondary">
            {subject.completed}/{subject.lessons} lessons
          </Text>
        </View>
        <Text className="text-lg font-bold text-primary-900">
          {subject.progress}%
        </Text>
      </View>

      {/* Progress Bar */}
      <View className="w-full bg-gray-200 rounded-full h-2 mb-3">
        <View
          className={`${subject.color.replace("bg-", "bg-")} h-2 rounded-full`}
          style={{ width: `${subject.progress}%` }}
        />
      </View>

      <View className="flex-row justify-between items-center">
        <View className="flex-row items-center">
          <Clock size={14} color="#64748b" />
          <Text className="text-xs text-secondary ml-1">{subject.hours}h</Text>
        </View>
        <View className="flex-row items-center">
          <Target size={14} color="#64748b" />
          <Text className="text-xs text-secondary ml-1">
            {subject.accuracy}% accuracy
          </Text>
        </View>
      </View>
    </View>
  );

  const AchievementCard = ({ achievement }) => (
    <View
      className={`bg-white rounded-xl p-4 mb-3 shadow-sm ${
        achievement.earned ? "" : "opacity-50"
      }`}
    >
      <View className="flex-row items-center">
        <Text className="text-2xl mr-3">{achievement.icon}</Text>
        <View className="flex-1">
          <Text
            className={`font-semibold ${
              achievement.earned ? "text-primary-900" : "text-gray-500"
            }`}
          >
            {achievement.title}
          </Text>
          <Text className="text-sm text-secondary">
            {achievement.description}
          </Text>
        </View>
        {achievement.earned ? (
          <Trophy size={20} color="#eab308" />
        ) : (
          <Trophy size={20} color="#d1d5db" />
        )}
      </View>
    </View>
  );

  return (
    <SafeAreaView className="flex-1 bg-background-secondary">
      <ScrollView className="flex-1 px-4 py-6">
        {/* Header */}
        <View className="mb-6">
          <Text className="text-2xl font-bold text-primary-900">
            Your Progress
          </Text>
          <Text className="text-secondary mt-1">
            Track your learning journey and achievements
          </Text>
        </View>

        {/* Overall Stats */}
        <View className="flex flex-row gap-y-3 flex-wrap justify-between mb-6">
          <View className="bg-white rounded-xl p-4 shadow-sm">
            <View className="flex-row items-center mb-2">
              <Clock size={20} color="#22c55e" />
              <Text className="text-sm text-secondary ml-2">Total Time</Text>
            </View>
            <Text className="text-2xl font-bold text-primary-900">
              {progressData.overall.totalHours}h
            </Text>
          </View>

          <View className="bg-white rounded-xl p-4 shadow-sm">
            <View className="flex-row items-center mb-2">
              <BookOpen size={20} color="#3b82f6" />
              <Text className="text-sm text-secondary ml-2">Lessons</Text>
            </View>
            <Text className="text-2xl font-bold text-primary-900">
              {progressData.overall.completedLessons}/
              {progressData.overall.totalLessons}
            </Text>
          </View>

          <View className="bg-white rounded-xl p-4 shadow-sm">
            <View className="flex-row items-center mb-2">
              <TrendingUp size={20} color="#eab308" />
              <Text className="text-sm text-secondary ml-2">Accuracy</Text>
            </View>
            <Text className="text-2xl font-bold text-primary-900">
              {progressData.overall.accuracy}%
            </Text>
          </View>

          <View className="bg-white rounded-xl p-4 shadow-sm">
            <View className="flex-row items-center mb-2">
              <Award size={20} color="#ef4444" />
              <Text className="text-sm text-secondary ml-2">Streak</Text>
            </View>
            <Text className="text-2xl font-bold text-primary-900">
              {progressData.overall.streak} days
            </Text>
          </View>
        </View>

        {/* Weekly Activity */}
        <View className="bg-white rounded-xl p-4 mb-6 shadow-sm">
          <View className="flex-row justify-between items-center mb-4">
            <Text className="text-lg font-semibold text-primary-900">
              Weekly Activity
            </Text>
            <View className="flex-row gap-x-2">
              {periods.map((period) => (
                <TouchableOpacity
                  key={period}
                  onPress={() => setSelectedPeriod(period)}
                  className={`px-3 py-1 rounded-full ${
                    selectedPeriod === period ? "bg-primary-600" : "bg-gray-100"
                  }`}
                >
                  <Text
                    className={`text-xs font-medium ${
                      selectedPeriod === period
                        ? "text-white"
                        : "text-primary-900"
                    }`}
                  >
                    {period.charAt(0).toUpperCase() + period.slice(1)}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          <View className="gap-y-3">
            {progressData.weekly.map((day, index) => (
              <View key={index} className="flex-row items-center">
                <Text className="text-sm text-secondary w-12">{day.day}</Text>
                <View className="flex-1 mx-3">
                  <View className="bg-gray-200 rounded-full h-2">
                    <View
                      className="bg-primary-600 h-2 rounded-full"
                      style={{ width: `${(day.hours / 3) * 100}%` }}
                    />
                  </View>
                </View>
                <Text className="text-sm text-primary-900 w-16 text-right">
                  {day.hours}h
                </Text>
              </View>
            ))}
          </View>
        </View>

        {/* Subject Progress */}
        <View className="mb-6">
          <Text className="text-lg font-semibold text-primary-900 mb-3">
            Subject Progress
          </Text>
          {progressData.subjects.map((subject, index) => (
            <SubjectProgressCard key={index} subject={subject} />
          ))}
        </View>

        {/* Achievements */}
        <View className="mb-6">
          <Text className="text-lg font-semibold text-primary-900 mb-3">
            Achievements
          </Text>
          {progressData.achievements.map((achievement, index) => (
            <AchievementCard key={index} achievement={achievement} />
          ))}
        </View>

        {/* Learning Goals */}
        <View className="bg-gradient-to-r from-primary-500 to-primary-600 rounded-xl p-4 mb-6">
          <View className="flex-row items-center">
            <Target size={32} color="white" />
            <View className="flex-1 ml-4">
              <Text className="text-white text-lg font-semibold">
                Monthly Goal
              </Text>
              <Text className="text-white/80 text-sm">
                Complete 20 lessons this month
              </Text>
              <View className="mt-2">
                <View className="flex-row justify-between items-center mb-1">
                  <Text className="text-xs text-white/80">Progress</Text>
                  <Text className="text-xs text-white/80">65%</Text>
                </View>
                <View className="w-full bg-white/20 rounded-full h-2">
                  <View
                    className="bg-white h-2 rounded-full"
                    style={{ width: "65%" }}
                  />
                </View>
              </View>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default ProgressScreen;
