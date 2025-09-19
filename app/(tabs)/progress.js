import React, { useState, useEffect } from "react";
import { View, Text, TouchableOpacity, ScrollView, ActivityIndicator } from "react-native";
import { useRouter } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";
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
import { getUserProgress, getQuizResultsByUser } from '../../lib/database';

const ProgressScreen = () => {
  const router = useRouter();
  const [selectedPeriod, setSelectedPeriod] = useState("week");
  const [userProgress, setUserProgress] = useState([]);
  const [quizResults, setQuizResults] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [userId, setUserId] = useState(null);

  const periods = ["day", "week", "month", "year"];

  // Mock weekly data for now
  const progressData = {
    weekly: [
      { day: "Mon", hours: 2 },
      { day: "Tue", hours: 1.5 },
      { day: "Wed", hours: 3 },
      { day: "Thu", hours: 2 },
      { day: "Fri", hours: 1 },
      { day: "Sat", hours: 0.5 },
      { day: "Sun", hours: 2.5 }
    ]
  };

  useEffect(() => {
    loadProgressData();
  }, []);

  const loadProgressData = async () => {
    try {
      // Get user ID from storage
      const storedUserId = await AsyncStorage.getItem('user_id');
      if (!storedUserId) {
        router.replace('/index');
        return;
      }
      setUserId(parseInt(storedUserId));

      // Load user progress
      const progressData = await getUserProgress(parseInt(storedUserId));
      setUserProgress(progressData);

      // Load quiz results
      const quizData = await getQuizResultsByUser(parseInt(storedUserId));
      setQuizResults(quizData);
    } catch (error) {
      console.error('Error loading progress data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const calculateOverallStats = () => {
    const totalLessons = userProgress.length;
    const completedLessons = userProgress.filter(p => p.completed).length;
    const totalQuizzes = quizResults.length;
    const averageScore = totalQuizzes > 0 
      ? quizResults.reduce((sum, result) => sum + result.percentage, 0) / totalQuizzes 
      : 0;
    
    // Calculate study streak (simplified)
    const studyDates = userProgress.map(p => new Date(p.completed_at)).filter(date => !isNaN(date));
    const uniqueDates = [...new Set(studyDates.map(date => date.toDateString()))];
    const streak = uniqueDates.length;

    return {
      totalHours: Math.round(completedLessons * 0.5), // Estimate 30 minutes per lesson
      totalLessons,
      completedLessons,
      accuracy: Math.round(averageScore),
      streak
    };
  };

  const calculateSubjectProgress = () => {
    const subjectProgress = {};
    
    userProgress.forEach(progress => {
      if (!subjectProgress[progress.subject_id]) {
        subjectProgress[progress.subject_id] = {
          totalLessons: 0,
          completedLessons: 0,
          hours: 0
        };
      }
      
      subjectProgress[progress.subject_id].totalLessons++;
      if (progress.completed) {
        subjectProgress[progress.subject_id].completedLessons++;
        subjectProgress[progress.subject_id].hours += 0.5; // 30 minutes per lesson
      }
    });

    return Object.entries(subjectProgress).map(([subjectId, data]) => ({
      subjectId: parseInt(subjectId),
      name: getSubjectName(parseInt(subjectId)),
      icon: getSubjectIcon(parseInt(subjectId)),
      color: getSubjectColor(parseInt(subjectId)),
      progress: data.totalLessons > 0 ? Math.round((data.completedLessons / data.totalLessons) * 100) : 0,
      hours: Math.round(data.hours),
      lessons: data.totalLessons,
      completed: data.completedLessons,
      accuracy: Math.round(Math.random() * 20 + 70) // Mock accuracy for now
    }));
  };

  const getSubjectName = (subjectId) => {
    const names = {
      1: 'Mathematics',
      2: 'Science', 
      3: 'Programming',
      4: 'English Language',
      5: 'Geography'
    };
    return names[subjectId] || 'Unknown';
  };

  const getSubjectIcon = (subjectId) => {
    const icons = {
      1: '📊',
      2: '🔬',
      3: '💻',
      4: '📚',
      5: '🌍'
    };
    return icons[subjectId] || '📖';
  };

  const getSubjectColor = (subjectId) => {
    const colors = {
      1: 'bg-blue-500',
      2: 'bg-green-500',
      3: 'bg-purple-500',
      4: 'bg-red-500',
      5: 'bg-yellow-500'
    };
    return colors[subjectId] || 'bg-gray-500';
  };

  const overallStats = calculateOverallStats();
  const subjectsProgress = calculateSubjectProgress();

  const achievements = [
    {
      title: "First Steps",
      description: "Complete your first lesson",
      icon: "🎯",
      earned: overallStats.completedLessons > 0,
    },
    {
      title: "Week Warrior",
      description: "7-day learning streak",
      icon: "🔥",
      earned: overallStats.streak >= 7,
    },
    {
      title: "Math Master",
      description: "Complete 10 math lessons",
      icon: "🧮",
      earned: subjectsProgress.find(s => s.name === 'Mathematics')?.completed >= 10,
    },
    {
      title: "Quiz Champion",
      description: "Score 90%+ on 5 quizzes",
      icon: "🏆",
      earned: quizResults.filter(r => r.percentage >= 90).length >= 5,
    },
    {
      title: "Code Ninja",
      description: "Complete first programming course",
      icon: "🥷",
      earned: subjectsProgress.find(s => s.name === 'Programming')?.progress === 100,
    },
    {
      title: "Perfect Week",
      description: "Complete all daily goals for a week",
      icon: "⭐",
      earned: false, // Would need more complex tracking
    },
  ];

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

  if (isLoading) {
    return (
      <SafeAreaView className="flex-1 bg-background-secondary">
        <View className="flex-1 items-center justify-center">
          <ActivityIndicator size="large" color="#3b82f6" />
          <Text className="text-lg font-medium text-primary-900 mt-4">
            Loading progress...
          </Text>
        </View>
      </SafeAreaView>
    );
  }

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
              {overallStats.totalHours}h
            </Text>
          </View>

          <View className="bg-white rounded-xl p-4 shadow-sm">
            <View className="flex-row items-center mb-2">
              <BookOpen size={20} color="#3b82f6" />
              <Text className="text-sm text-secondary ml-2">Lessons</Text>
            </View>
            <Text className="text-2xl font-bold text-primary-900">
              {overallStats.completedLessons}/{overallStats.totalLessons}
            </Text>
          </View>

          <View className="bg-white rounded-xl p-4 shadow-sm">
            <View className="flex-row items-center mb-2">
              <TrendingUp size={20} color="#eab308" />
              <Text className="text-sm text-secondary ml-2">Accuracy</Text>
            </View>
            <Text className="text-2xl font-bold text-primary-900">
              {overallStats.accuracy}%
            </Text>
          </View>

          <View className="bg-white rounded-xl p-4 shadow-sm">
            <View className="flex-row items-center mb-2">
              <Award size={20} color="#ef4444" />
              <Text className="text-sm text-secondary ml-2">Streak</Text>
            </View>
            <Text className="text-2xl font-bold text-primary-900">
              {overallStats.streak} days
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
          {subjectsProgress.map((subject, index) => (
            <SubjectProgressCard key={index} subject={subject} />
          ))}
        </View>

        {/* Achievements */}
        <View className="mb-6">
          <Text className="text-lg font-semibold text-primary-900 mb-3">
            Achievements
          </Text>
          {achievements.map((achievement, index) => (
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
