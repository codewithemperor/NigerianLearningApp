import React, { useState, useEffect } from "react";
import { View, Text, TouchableOpacity, ScrollView, Alert, ActivityIndicator } from "react-native";
import { useRouter, useLocalSearchParams } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  ArrowLeft,
  Clock,
  CheckCircle,
  XCircle,
  RotateCcw,
  Trophy,
} from "lucide-react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { getQuizById, getQuizQuestions, saveQuizResult } from '../../lib/database';

const QuizScreen = () => {
  const router = useRouter();
  const { id } = useLocalSearchParams();

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [timeRemaining, setTimeRemaining] = useState(300); // 5 minutes
  const [quizCompleted, setQuizCompleted] = useState(false);
  const [userAnswers, setUserAnswers] = useState([]);
  const [quiz, setQuiz] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [userId, setUserId] = useState(null);

  useEffect(() => {
    loadQuizData();
  }, [id]);

  const loadQuizData = async () => {
    try {
      // Get user ID from storage
      const storedUserId = await AsyncStorage.getItem('user_id');
      if (!storedUserId) {
        router.replace('/index');
        return;
      }
      setUserId(parseInt(storedUserId));

      const quizId = parseInt(id);
      
      // Load quiz data
      const quizData = await getQuizById(quizId);
      setQuiz(quizData);

      // Load questions
      const questionsData = await getQuizQuestions(quizId);
      setQuestions(questionsData);

      // Set time limit
      if (quizData && quizData.time_limit) {
        setTimeRemaining(quizData.time_limit);
      }
    } catch (error) {
      console.error('Error loading quiz data:', error);
      Alert.alert('Error', 'Failed to load quiz. Please try again.');
      router.back();
    } finally {
      setIsLoading(false);
    }
  };

  // Timer effect
  useEffect(() => {
    if (quizCompleted) return;

    const timer = setInterval(() => {
      setTimeRemaining((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          handleQuizComplete();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [quizCompleted]);

  const handleAnswerSelect = (answerIndex) => {
    if (isAnswered) return;

    setSelectedAnswer(answerIndex);
    setIsAnswered(true);

    const isCorrect = answerIndex === currentQuestionData.correctAnswer;
    if (isCorrect) {
      setScore((prev) => prev + 1);
    }

    // Save user answer
    setUserAnswers((prev) => [
      ...prev,
      {
        questionId: currentQuestionData.id,
        selectedAnswer: answerIndex,
        isCorrect: isCorrect,
      },
    ]);
  };

  const handleNextQuestion = () => {
    if (currentQuestion < quiz.questions.length - 1) {
      setCurrentQuestion((prev) => prev + 1);
      setSelectedAnswer(null);
      setIsAnswered(false);
    } else {
      handleQuizComplete();
    }
  };

  const handleQuizComplete = async () => {
    try {
      // Save quiz result to database
      if (userId && quiz) {
        const percentage = questions.length > 0 ? (score / questions.length) * 100 : 0;
        await saveQuizResult({
          userId: userId,
          quizId: parseInt(id),
          score: score,
          totalQuestions: questions.length,
          percentage: percentage,
          answers: userAnswers
        });
      }
    } catch (error) {
      console.error('Error saving quiz result:', error);
    }
    setQuizCompleted(true);
  };

  const handleRetry = () => {
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setIsAnswered(false);
    setScore(0);
    setTimeRemaining(quiz ? quiz.time_limit : 300);
    setQuizCompleted(false);
    setUserAnswers([]);
  };

  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds.toString().padStart(2, "0")}`;
  };

  const getScoreColor = () => {
    const percentage = questions.length > 0 ? (score / questions.length) * 100 : 0;
    if (percentage >= 80) return "text-green-600";
    if (percentage >= 60) return "text-yellow-600";
    return "text-red-600";
  };

  if (isLoading) {
    return (
      <SafeAreaView className="flex-1 bg-background-secondary">
        <View className="flex-1 items-center justify-center">
          <ActivityIndicator size="large" color="#3b82f6" />
          <Text className="text-lg font-medium text-primary-900 mt-4">
            Loading quiz...
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  if (!quiz || questions.length === 0) {
    return (
      <SafeAreaView className="flex-1 bg-background-secondary">
        <View className="flex-1 items-center justify-center px-4">
          <Text className="text-lg font-medium text-primary-900 text-center">
            Quiz not found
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

  const currentQuestionData = questions[currentQuestion];

  if (quizCompleted) {
    const percentage = questions.length > 0 ? (score / questions.length) * 100 : 0;

    return (
      <SafeAreaView className="flex-1 bg-background-secondary">
        <ScrollView className="flex-1 px-4 py-6">
          {/* Header */}
          <View className="flex-row items-center mb-6">
            <TouchableOpacity onPress={() => router.back()} className="mr-4">
              <ArrowLeft size={24} color="#1e293b" />
            </TouchableOpacity>
            <Text className="text-2xl font-bold text-primary-900">
              Quiz Completed
            </Text>
          </View>

          {/* Results */}
          <View className="bg-white rounded-xl p-6 mb-6 items-center">
            <Trophy size={64} color="#eab308" />
            <Text className="text-3xl font-bold text-primary-900 mt-4">
              {score}/{questions.length}
            </Text>
            <Text className={`text-xl font-semibold ${getScoreColor()} mt-2`}>
              {percentage.toFixed(0)}%
            </Text>
            <Text className="text-secondary text-center mt-2">
              {percentage >= 80
                ? "Excellent work!"
                : percentage >= 60
                ? "Good job!"
                : "Keep practicing!"}
            </Text>
          </View>

          {/* Question Review */}
          <View className="bg-white rounded-xl p-4 mb-6">
            <Text className="text-lg font-semibold text-primary-900 mb-4">
              Question Review
            </Text>
            {questions.map((question, index) => {
              const userAnswer = userAnswers.find(
                (a) => a.questionId === question.id
              );
              const isCorrect = userAnswer?.isCorrect || false;

              return (
                <View
                  key={question.id}
                  className="mb-4 pb-4 border-b border-gray-100"
                >
                  <View className="flex-row items-start">
                    {isCorrect ? (
                      <CheckCircle
                        size={20}
                        color="#10b981"
                        className="mr-2 mt-1"
                      />
                    ) : (
                      <XCircle
                        size={20}
                        color="#ef4444"
                        className="mr-2 mt-1"
                      />
                    )}
                    <View className="flex-1">
                      <Text className="font-medium text-primary-900">
                        {index + 1}. {question.question}
                      </Text>
                      <Text className="text-sm text-secondary mt-1">
                        Your answer:{" "}
                        {question.options[userAnswer?.selectedAnswer || 0]}
                      </Text>
                      {!isCorrect && (
                        <Text className="text-sm text-green-600 mt-1">
                          Correct answer:{" "}
                          {question.options[question.correct_answer]}
                        </Text>
                      )}
                    </View>
                  </View>
                </View>
              );
            })}
          </View>

          {/* Action Buttons */}
          <View className="gap-y-3">
            <TouchableOpacity
              onPress={handleRetry}
              className="bg-primary-600 py-4 rounded-xl items-center"
            >
              <RotateCcw size={20} color="white" />
              <Text className="text-white font-medium ml-2">Retry Quiz</Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => router.back()}
              className="bg-gray-200 py-4 rounded-xl items-center"
            >
              <Text className="text-primary-900 font-medium">
                Back to Subject
              </Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-background-secondary">
      <View className="flex-1">
        {/* Header */}
        <View className="bg-white px-4 py-4 border-b border-gray-200">
          <View className="flex-row items-center justify-between">
            <View className="flex-row items-center">
              <TouchableOpacity onPress={() => router.back()} className="mr-3">
                <ArrowLeft size={24} color="#1e293b" />
              </TouchableOpacity>
              <View className="flex-1">
                <Text className="text-lg font-semibold text-primary-900">
                  {quiz.title}
                </Text>
                <Text className="text-sm text-secondary">Quiz</Text>
              </View>
            </View>
            <View className="flex-row items-center">
              <Clock size={20} color="#64748b" />
              <Text className="text-sm text-secondary ml-1">
                {formatTime(timeRemaining)}
              </Text>
            </View>
          </View>
        </View>

        {/* Progress Bar */}
        <View className="bg-white px-4 py-3 border-b border-gray-200">
          <View className="flex-row justify-between items-center mb-2">
            <Text className="text-sm text-secondary">
              Question {currentQuestion + 1} of {questions.length}
            </Text>
            <Text className="text-sm text-secondary">Score: {score}</Text>
          </View>
          <View className="w-full bg-gray-200 rounded-full h-2">
            <View
              className="bg-primary-600 h-2 rounded-full"
              style={{
                width: `${
                  ((currentQuestion + 1) / questions.length) * 100
                }%`,
              }}
            />
          </View>
        </View>

        {/* Question */}
        <ScrollView className="flex-1 px-4 py-6">
          <View className="bg-white rounded-xl p-4 mb-4">
            <Text className="text-lg font-semibold text-primary-900 mb-4">
              {currentQuestion + 1}. {currentQuestionData.question}
            </Text>

            {/* Options */}
            <View className="gap-y-3">
              {currentQuestionData.options.map((option, index) => {
                const isSelected = selectedAnswer === index;
                const isCorrect = index === currentQuestionData.correctAnswer;

                let optionStyle = "bg-white border border-gray-200";
                if (isAnswered) {
                  if (isCorrect) {
                    optionStyle = "bg-green-50 border-green-500";
                  } else if (isSelected && !isCorrect) {
                    optionStyle = "bg-red-50 border-red-500";
                  }
                } else if (isSelected) {
                  optionStyle = "bg-primary-50 border-primary-500";
                }

                return (
                  <TouchableOpacity
                    key={index}
                    onPress={() => handleAnswerSelect(index)}
                    disabled={isAnswered}
                    className={`${optionStyle} p-4 rounded-xl`}
                  >
                    <View className="flex-row items-center">
                      <View
                        className={`w-6 h-6 rounded-full border-2 mr-3 items-center justify-center ${
                          isSelected
                            ? "bg-primary-600 border-primary-600"
                            : "border-gray-300"
                        }`}
                      >
                        {isSelected && (
                          <Text className="text-white text-sm font-bold">
                            {String.fromCharCode(65 + index)}
                          </Text>
                        )}
                      </View>
                      <Text className="flex-1 text-primary-900">{option}</Text>
                      {isAnswered && isCorrect && (
                        <CheckCircle size={20} color="#10b981" />
                      )}
                      {isAnswered && isSelected && !isCorrect && (
                        <XCircle size={20} color="#ef4444" />
                      )}
                    </View>
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>

          {/* Explanation (shown after answering) */}
          {isAnswered && (
            <View className="bg-blue-50 rounded-xl p-4 mb-4">
              <Text className="font-semibold text-blue-900 mb-2">
                Explanation:
              </Text>
              <Text className="text-blue-800">
                {currentQuestionData.explanation}
              </Text>
            </View>
          )}
        </ScrollView>

        {/* Next Button */}
        {isAnswered && (
          <View className="bg-white px-4 py-4 border-t border-gray-200">
            <TouchableOpacity
              onPress={handleNextQuestion}
              className="bg-primary-600 py-4 rounded-xl items-center"
            >
              <Text className="text-white font-medium text-lg">
                {currentQuestion < quiz.questions.length - 1
                  ? "Next Question"
                  : "Finish Quiz"}
              </Text>
            </TouchableOpacity>
          </View>
        )}
      </View>
    </SafeAreaView>
  );
};

export default QuizScreen;
