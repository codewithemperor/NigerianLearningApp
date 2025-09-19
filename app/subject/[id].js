import React, { useState, useEffect } from "react";
import { View, Text, TouchableOpacity, ScrollView, ActivityIndicator } from "react-native";
import { useRouter, useLocalSearchParams } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";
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
import { 
  getSubjectById, 
  getTopicsBySubject, 
  getSubjectProgress,
  getQuizzesBySubject 
} from '../../lib/database';

const SubjectDetailScreen = () => {
  const router = useRouter();
  const { id } = useLocalSearchParams();

  const [isBookmarked, setIsBookmarked] = useState(false);
  const [downloadedContent, setDownloadedContent] = useState([]);
  const [subject, setSubject] = useState(null);
  const [topics, setTopics] = useState([]);
  const [quizzes, setQuizzes] = useState([]);
  const [userProgress, setUserProgress] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [userId, setUserId] = useState(null);

  useEffect(() => {
    loadData();
  }, [id]);

  const loadData = async () => {
    try {
      // Get user ID from storage
      const storedUserId = await AsyncStorage.getItem('user_id');
      if (!storedUserId) {
        router.replace('/index');
        return;
      }
      setUserId(parseInt(storedUserId));

      const subjectId = parseInt(id);
      
      // Load subject data
      const subjectData = await getSubjectById(subjectId);
      setSubject(subjectData);

      // Load topics
      const topicsData = await getTopicsBySubject(subjectId);
      setTopics(topicsData);

      // Load quizzes
      const quizzesData = await getQuizzesBySubject(subjectId);
      setQuizzes(quizzesData);

      // Load user progress
      const progressData = await getSubjectProgress(parseInt(storedUserId), subjectId);
      setUserProgress(progressData);
    } catch (error) {
      console.error('Error loading subject data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const getTopicProgress = (topicId) => {
    const topicProgress = userProgress.filter(p => p.topic_id === topicId);
    const totalLessons = topicProgress.length;
    const completedLessons = topicProgress.filter(p => p.completed).length;
    const progressPercentage = totalLessons > 0 ? Math.round((completedLessons / totalLessons) * 100) : 0;
    
    return {
      totalLessons,
      completedLessons,
      progressPercentage
    };
  };

  const getTypeIcon = (type) => {
    switch (type) {
      case 'video': return Video;
      case 'interactive': return FileText;
      default: return BookOpen;
    }
  };

  const getTypeText = (type) => {
    switch (type) {
      case 'video': return 'Video';
      case 'interactive': return 'Interactive';
      case 'mixed': return 'Mixed';
      default: return 'Lesson';
    }
  };

  const getSubjectStats = () => {
    const totalTopics = topics.length;
    const completedTopics = topics.filter(topic => {
      const progress = getTopicProgress(topic.id);
      return progress.progressPercentage === 100;
    }).length;
    
    const totalLessons = topics.reduce((sum, topic) => sum + (topic.lessons_count || 0), 0);
    const completedLessons = userProgress.filter(p => p.completed).length;
    
    return {
      totalTopics,
      completedTopics,
      totalLessons,
      completedLessons
    };
  };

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

  const TopicCard = ({ topic }) => {
    const progress = getTopicProgress(topic.id);
    const TypeIcon = getTypeIcon(topic.type);

    return (
      <TouchableOpacity
        onPress={() => router.push(`/subject/${subject.id}/${topic.id}`)}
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
                    {getTypeText(topic.type)}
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
                    {topic.estimated_time}
                  </Text>
                </View>
                <Text className="text-xs text-secondary">{progress.progressPercentage}%</Text>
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

  if (isLoading) {
    return (
      <SafeAreaView className="flex-1 bg-background-secondary">
        <View className="flex-1 items-center justify-center">
          <ActivityIndicator size="large" color="#3b82f6" />
          <Text className="text-lg font-medium text-primary-900 mt-4">
            Loading subject...
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  if (!subject) {
    return (
      <SafeAreaView className="flex-1 bg-background-secondary">
        <View className="flex-1 items-center justify-center px-4">
          <Text className="text-lg font-medium text-primary-900 text-center">
            Subject not found
          </Text>
          <TouchableOpacity
            onPress={() => router.back()}
            className="bg-primary-600 px-6 py-3 rounded-lg mt-4"
          >
            <Text className="text-white font-medium">Go Back</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  const subjectStats = getSubjectStats();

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
              <Text className="text-3xl mr-3">{subject.icon}</Text>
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
                  {subjectStats.totalLessons} lessons
                </Text>
              </View>
              <View className="flex-row items-center">
                <BookOpen size={16} color="white" />
                <Text className="text-white/80 text-sm ml-1">
                  {subjectStats.completedTopics}/{subjectStats.totalTopics} topics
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
                {subjectStats.completedLessons} of {subjectStats.totalLessons} lessons
                completed
              </Text>
              <Text className="text-sm text-secondary">
                {subjectStats.totalLessons > 0 ? Math.round((subjectStats.completedLessons / subjectStats.totalLessons) * 100) : 0}%
              </Text>
            </View>
            <View className="w-full bg-gray-200 rounded-full h-3">
              <View
                className="bg-primary-600 h-3 rounded-full"
                style={{
                  width: `${subjectStats.totalLessons > 0 ? (subjectStats.completedLessons / subjectStats.totalLessons) * 100 : 0}%`,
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
