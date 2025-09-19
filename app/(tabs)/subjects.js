import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  TextInput,
  ActivityIndicator,
} from "react-native";
import { useRouter } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  Search,
  Filter,
  Calculator,
  BookOpen,
  Code,
  FlaskConical,
  Globe,
  Music,
  Palette,
} from "lucide-react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { getSubjects, getUserProgress } from '../../lib/database';

const SubjectsScreen = () => {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [subjects, setSubjects] = useState([]);
  const [userProgress, setUserProgress] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [userId, setUserId] = useState(null);

  const categories = [
    "All",
    "Mathematics",
    "Science",
    "Programming",
    "Languages",
    "Arts",
  ];

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      // Get user ID from storage
      const storedUserId = await AsyncStorage.getItem('user_id');
      if (!storedUserId) {
        router.replace('/index');
        return;
      }
      setUserId(parseInt(storedUserId));

      // Load subjects from database
      const subjectsData = await getSubjects();
      setSubjects(subjectsData);

      // Load user progress
      const progressData = await getUserProgress(parseInt(storedUserId));
      setUserProgress(progressData);
    } catch (error) {
      console.error('Error loading subjects:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const getSubjectProgress = (subjectId) => {
    const subjectProgress = userProgress.filter(p => p.subject_id === subjectId);
    const totalLessons = subjectProgress.length;
    const completedLessons = subjectProgress.filter(p => p.completed).length;
    const progressPercentage = totalLessons > 0 ? Math.round((completedLessons / totalLessons) * 100) : 0;
    
    return {
      totalLessons,
      completedLessons,
      progressPercentage
    };
  };

  const getIconComponent = (icon) => {
    switch (icon) {
      case '📊': return Calculator;
      case '🔬': return FlaskConical;
      case '💻': return Code;
      case '📚': return BookOpen;
      case '🌍': return Globe;
      case '🎨': return Palette;
      case '🎵': return Music;
      default: return BookOpen;
    }
  };

  const filteredSubjects = subjects.filter((subject) => {
    const matchesSearch =
      subject.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      subject.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory =
      selectedCategory === "All" || subject.name === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const SubjectCard = ({ subject }) => {
    const progress = getSubjectProgress(subject.id);
    const IconComponent = getIconComponent(subject.icon);

    return (
      <TouchableOpacity
        onPress={() => router.push(`/subject/${subject.id}`)}
        className="bg-white rounded-xl shadow-sm p-4 mb-3"
      >
        <View className="flex-row items-start">
          <View
            className={`${subject.color} w-12 h-12 rounded-xl items-center justify-center mr-3`}
          >
            {typeof IconComponent === 'function' ? (
              <IconComponent size={24} color="white" />
            ) : (
              <Text className="text-xl">{subject.icon}</Text>
            )}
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
                <View className="flex-row items-center mt-2">
                  <Text className="text-xs bg-gray-100 px-2 py-1 rounded text-gray-600">
                    {subject.source}
                  </Text>
                </View>
              </View>
            </View>

            {/* Progress Section */}
            <View className="mt-3">
              <View className="flex-row justify-between items-center mb-1">
                <Text className="text-xs text-secondary">
                  {progress.completedLessons} lessons
                </Text>
                <Text className="text-xs text-secondary">
                  {progress.progressPercentage}%
                </Text>
              </View>
              <View className="w-full bg-gray-200 rounded-full h-2">
                <View
                  className="bg-primary-600 h-2 rounded-full"
                  style={{ width: `${progress.progressPercentage}%` }}
                />
              </View>
            </View>
          </View>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView className="flex-1 bg-background-secondary">
      <View className="flex-1 px-4 py-6">
        {/* Header */}
        <View className="mb-6">
          <Text className="text-2xl font-bold text-primary-900">Subjects</Text>
          <Text className="text-secondary mt-1">
            Choose a subject to start learning
          </Text>
        </View>

        {/* Search Bar */}
        <View className="flex flex-row items-center bg-white p-2 rounded-xl text-primary-900 border border-gray-200 mb-6">
          <Search size={20} color="#64748b" className="absolute left-3 top-3" />
          <TextInput
            placeholder="Search subjects..."
            value={searchQuery}
            onChangeText={setSearchQuery}
            className="flex-1 rounded-xl ml-3 text-primary-900 "
          />
        </View>

        {/* Category Filter */}
        <View>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            className="mb-4 w-full"
          >
            <View className="flex-row gap-x-2 items-start justify-center">
              {categories.map((category) => (
                <TouchableOpacity
                  key={category}
                  onPress={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-full ${
                    selectedCategory === category
                      ? "bg-primary-600"
                      : "bg-white border border-gray-200"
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
        </View>

        {/* Subjects List */}
        <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
          {isLoading ? (
            <View className="flex-1 items-center justify-center py-12">
              <ActivityIndicator size="large" color="#3b82f6" />
              <Text className="text-lg font-medium text-primary-900 mt-4">
                Loading subjects...
              </Text>
            </View>
          ) : filteredSubjects.length > 0 ? (
            filteredSubjects.map((subject) => (
              <SubjectCard key={subject.id} subject={subject} />
            ))
          ) : (
            <View className="flex-1 items-center justify-center py-12">
              <BookOpen size={48} color="#64748b" />
              <Text className="text-lg font-medium text-primary-900 mt-4">
                No subjects found
              </Text>
              <Text className="text-secondary text-center mt-2">
                Try adjusting your search or filter criteria
              </Text>
            </View>
          )}
        </ScrollView>
      </View>
    </SafeAreaView>
  );
};

export default SubjectsScreen;
