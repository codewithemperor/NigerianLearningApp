import React, { useState } from "react";
import { View, Text, TouchableOpacity, ScrollView } from "react-native";
import { useRouter, useLocalSearchParams } from "expo-router";
import {
  ArrowLeft,
  Clock,
  Download,
  Star,
  BookOpen,
  Video,
  FileText,
  Calculator,
} from "lucide-react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const SubjectDetailScreen = () => {
  const router = useRouter();
  const { id } = useLocalSearchParams();

  const [isBookmarked, setIsBookmarked] = useState(false);
  const [downloadedContent, setDownloadedContent] = useState([]);

  // Mock data based on subject ID
  const subjectsData = {
    mathematics: {
      name: "Mathematics",
      icon: Calculator,
      color: "bg-blue-500",
      description:
        "Master mathematical concepts from basic arithmetic to advanced calculus",
      level: ["JSS", "SSS"],
      source: "Khan Academy",
      totalTopics: 24,
      completedTopics: 16,
      estimatedTime: "45 hours",
    },
    science: {
      name: "Science",
      icon: "🔬",
      color: "bg-green-500",
      description: "Explore the wonders of biology, chemistry, and physics",
      level: ["JSS", "SSS"],
      source: "OpenStax",
      totalTopics: 18,
      completedTopics: 8,
      estimatedTime: "38 hours",
    },
    programming: {
      name: "Programming",
      icon: "💻",
      color: "bg-purple-500",
      description: "Learn to code with JavaScript, Python, and web development",
      level: ["SSS"],
      source: "freeCodeCamp",
      totalTopics: 32,
      completedTopics: 10,
      estimatedTime: "60 hours",
    },
  };

  const topicsData = {
    mathematics: [
      {
        id: "algebra",
        title: "Algebra",
        description: "Variables, expressions, equations, and functions",
        icon: "📊",
        progress: 80,
        lessons: 8,
        estimatedTime: "6 hours",
        type: "video",
        difficulty: "Intermediate",
      },
      {
        id: "geometry",
        title: "Geometry",
        description: "Shapes, angles, area, volume, and proofs",
        icon: "📐",
        progress: 60,
        lessons: 6,
        estimatedTime: "4 hours",
        type: "interactive",
        difficulty: "Intermediate",
      },
      {
        id: "statistics",
        title: "Statistics & Probability",
        description: "Data analysis, probability, and statistical inference",
        icon: "📈",
        progress: 30,
        lessons: 5,
        estimatedTime: "3 hours",
        type: "mixed",
        difficulty: "Advanced",
      },
      {
        id: "calculus",
        title: "Calculus",
        description: "Limits, derivatives, and integrals",
        icon: "∫",
        progress: 0,
        lessons: 5,
        estimatedTime: "5 hours",
        type: "video",
        difficulty: "Advanced",
      },
    ],
    science: [
      {
        id: "biology",
        title: "Biology",
        description: "Cell structure, genetics, evolution, and ecology",
        icon: "🧬",
        progress: 70,
        lessons: 6,
        estimatedTime: "5 hours",
        type: "mixed",
        difficulty: "Intermediate",
      },
      {
        id: "chemistry",
        title: "Chemistry",
        description: "Atoms, molecules, reactions, and chemical bonds",
        icon: "⚗️",
        progress: 45,
        lessons: 7,
        estimatedTime: "6 hours",
        type: "video",
        difficulty: "Intermediate",
      },
      {
        id: "physics",
        title: "Physics",
        description: "Motion, forces, energy, and waves",
        icon: "⚡",
        progress: 20,
        lessons: 5,
        estimatedTime: "4 hours",
        type: "interactive",
        difficulty: "Advanced",
      },
    ],
    programming: [
      {
        id: "javascript",
        title: "JavaScript Fundamentals",
        description: "Variables, functions, objects, and DOM manipulation",
        icon: "🟨",
        progress: 65,
        lessons: 12,
        estimatedTime: "8 hours",
        type: "interactive",
        difficulty: "Beginner",
      },
      {
        id: "python",
        title: "Python Programming",
        description: "Syntax, data structures, and algorithms",
        icon: "🐍",
        progress: 40,
        lessons: 10,
        estimatedTime: "7 hours",
        type: "mixed",
        difficulty: "Beginner",
      },
      {
        id: "web-dev",
        title: "Web Development",
        description: "HTML, CSS, and responsive design",
        icon: "🌐",
        progress: 85,
        lessons: 10,
        estimatedTime: "6 hours",
        type: "interactive",
        difficulty: "Beginner",
      },
    ],
  };

  const subject = subjectsData[id] || subjectsData.mathematics;
  const topics = topicsData[id] || topicsData.mathematics;

  const toggleBookmark = () => {
    setIsBookmarked(!isBookmarked);
  };

  const toggleDownload = (topicId) => {
    setDownloadedContent((prev) =>
      prev.includes(topicId)
        ? prev.filter((id) => id !== topicId)
        : [...prev, topicId]
    );
  };

  const TopicCard = ({ topic }) => (
    <TouchableOpacity
      onPress={() => router.push(`/subject/${id}/${topic.id}`)}
      className="bg-white rounded-xl shadow-sm p-4 mb-3"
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
              <TouchableOpacity onPress={() => toggleDownload(topic.id)}>
                <Download
                  size={20}
                  color={
                    downloadedContent.includes(topic.id) ? "#22c55e" : "#64748b"
                  }
                />
              </TouchableOpacity>
            </View>
          </View>

          {/* Progress Section */}
          <View className="mt-3">
            <View className="flex-row justify-between items-center mb-1">
              <View className="flex-row items-center">
                <Clock size={14} color="#64748b" />
                <Text className="text-xs text-secondary ml-1">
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

  return (
    <SafeAreaView className="flex-1 bg-background-secondary">
      <ScrollView className="flex-1">
        {/* Header */}
        <View className="px-4 py-6">
          <View className="flex-row items-center mb-6">
            <TouchableOpacity onPress={() => router.back()} className="mr-4">
              <ArrowLeft size={24} color="#1e293b" />
            </TouchableOpacity>
            <Text className="text-2xl font-bold text-primary-900 flex-1">
              {subject.name}
            </Text>
            <TouchableOpacity onPress={toggleBookmark}>
              <Star
                size={24}
                color={isBookmarked ? "#eab308" : "#64748b"}
                fill={isBookmarked ? "#eab308" : "none"}
              />
            </TouchableOpacity>
          </View>

          {/* Subject Info */}
          <View className={`${subject.color} rounded-xl p-4 mb-6`}>
            <View className="flex-row items-center">
              {subject.icon && typeof subject.icon === "function" ? (
                <subject.icon size={32} color="white" />
              ) : (
                <Text className="text-3xl mr-3">{subject.icon}</Text>
              )}
              <View className="flex-1">
                <Text className="text-white text-lg font-semibold">
                  {subject.name}
                </Text>
                <Text className="text-white/80 text-sm">{subject.source}</Text>
              </View>
            </View>
            <Text className="text-white/90 mt-3">{subject.description}</Text>
            <View className="flex-row items-center mt-3 gap-x-4">
              <View className="flex-row items-center">
                <Clock size={16} color="white" />
                <Text className="text-white/80 text-sm ml-1">
                  {subject.estimatedTime}
                </Text>
              </View>
              <View className="flex-row items-center">
                <BookOpen size={16} color="white" />
                <Text className="text-white/80 text-sm ml-1">
                  {subject.completedTopics}/{subject.totalTopics} topics
                </Text>
              </View>
            </View>
          </View>

          {/* Topics Section */}
          <View className="mb-6">
            <Text className="text-xl font-semibold text-primary-900 mb-4">
              Topics ({topics.length})
            </Text>

            {topics.map((topic) => (
              <TopicCard key={topic.id} topic={topic} />
            ))}
          </View>

          {/* Overall Progress */}
          <View className="bg-white rounded-xl p-4 mb-6">
            <Text className="text-lg font-semibold text-primary-900 mb-3">
              Overall Progress
            </Text>
            <View className="flex-row justify-between items-center mb-2">
              <Text className="text-sm text-secondary">
                {subject.completedTopics} of {subject.totalTopics} topics
                completed
              </Text>
              <Text className="text-sm text-secondary">
                {Math.round(
                  (subject.completedTopics / subject.totalTopics) * 100
                )}
                %
              </Text>
            </View>
            <View className="w-full bg-gray-200 rounded-full h-3">
              <View
                className="bg-primary-600 h-3 rounded-full"
                style={{
                  width: `${
                    (subject.completedTopics / subject.totalTopics) * 100
                  }%`,
                }}
              />
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default SubjectDetailScreen;
