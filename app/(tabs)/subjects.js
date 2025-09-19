import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  TextInput,
} from "react-native";
import { useRouter } from "expo-router";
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

const SubjectsScreen = () => {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = [
    "All",
    "Mathematics",
    "Science",
    "Programming",
    "Languages",
    "Arts",
  ];

  const subjects = [
    {
      id: "mathematics",
      name: "Mathematics",
      icon: Calculator,
      color: "bg-blue-500",
      description: "Algebra, Geometry, Calculus, Statistics",
      progress: 65,
      totalTopics: 24,
      completedTopics: 16,
      level: ["JSS", "SSS"],
      source: "Khan Academy",
    },
    {
      id: "science",
      name: "Science",
      icon: FlaskConical,
      color: "bg-green-500",
      description: "Biology, Chemistry, Physics",
      progress: 45,
      totalTopics: 18,
      completedTopics: 8,
      level: ["JSS", "SSS"],
      source: "OpenStax",
    },
    {
      id: "programming",
      name: "Programming",
      icon: Code,
      color: "bg-purple-500",
      description: "JavaScript, Python, Web Development",
      progress: 30,
      totalTopics: 32,
      completedTopics: 10,
      level: ["SSS"],
      source: "freeCodeCamp",
    },
    {
      id: "english",
      name: "English Language",
      icon: BookOpen,
      color: "bg-red-500",
      description: "Grammar, Literature, Composition",
      progress: 80,
      totalTopics: 20,
      completedTopics: 16,
      level: ["JSS", "SSS"],
      source: "Khan Academy",
    },
    {
      id: "geography",
      name: "Geography",
      icon: Globe,
      color: "bg-yellow-500",
      description: "Physical Geography, Human Geography",
      progress: 55,
      totalTopics: 15,
      completedTopics: 8,
      level: ["JSS", "SSS"],
      source: "OpenStax",
    },
    {
      id: "arts",
      name: "Arts & Music",
      icon: Palette,
      color: "bg-pink-500",
      description: "Fine Arts, Music Theory, History",
      progress: 25,
      totalTopics: 12,
      completedTopics: 3,
      level: ["JSS", "SSS"],
      source: "Khan Academy",
    },
  ];

  const filteredSubjects = subjects.filter((subject) => {
    const matchesSearch =
      subject.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      subject.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory =
      selectedCategory === "All" || subject.name === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const SubjectCard = ({ subject }) => (
    <TouchableOpacity
      onPress={() => router.push(`/subject/${subject.id}`)}
      className="bg-white rounded-xl shadow-sm p-4 mb-3"
    >
      <View className="flex-row items-start">
        <View
          className={`${subject.color} w-12 h-12 rounded-xl items-center justify-center mr-3`}
        >
          <subject.icon size={24} color="white" />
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
                {subject.level.map((level, index) => (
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
          {filteredSubjects.length > 0 ? (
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
