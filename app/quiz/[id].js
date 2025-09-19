import React, { useState, useEffect } from "react";
import { View, Text, TouchableOpacity, ScrollView, Alert } from "react-native";
import { useRouter, useLocalSearchParams } from "expo-router";
import {
  ArrowLeft,
  Clock,
  CheckCircle,
  XCircle,
  RotateCcw,
  Trophy,
} from "lucide-react-native";
import { SafeAreaView } from "react-native-safe-area-context";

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

  // Mock quiz data
  const quizzesData = {
    "algebra-basics": {
      title: "Algebra Basics",
      subject: "Mathematics",
      timeLimit: 300, // 5 minutes
      questions: [
        {
          id: 1,
          question: "What is the value of x in the equation: 2x + 5 = 13?",
          options: ["x = 3", "x = 4", "x = 5", "x = 6"],
          correctAnswer: 1,
          explanation: "2x + 5 = 13\\n2x = 13 - 5\\n2x = 8\\nx = 4",
        },
        {
          id: 2,
          question: "Which of the following is a variable?",
          options: ["5", "x", "2 + 3", "10"],
          correctAnswer: 1,
          explanation:
            "A variable is a symbol that represents an unknown quantity. In this case, x is a variable.",
        },
        {
          id: 3,
          question: "Solve for y: 3y - 7 = 14",
          options: ["y = 5", "y = 6", "y = 7", "y = 8"],
          correctAnswer: 2,
          explanation: "3y - 7 = 14\\n3y = 14 + 7\\n3y = 21\\ny = 7",
        },
        {
          id: 4,
          question: "What is the coefficient in the term 5x?",
          options: ["x", "5", "5x", "0"],
          correctAnswer: 1,
          explanation:
            "The coefficient is the numerical factor in a term. In 5x, the coefficient is 5.",
        },
        {
          id: 5,
          question:
            'Which equation represents "a number increased by 8 is 20"?',
          options: ["x - 8 = 20", "x + 8 = 20", "8x = 20", "x/8 = 20"],
          correctAnswer: 1,
          explanation:
            '"A number increased by 8" means x + 8, and "is 20" means equals 20. So the equation is x + 8 = 20.',
        },
      ],
    },
    "javascript-fundamentals": {
      title: "JavaScript Fundamentals",
      subject: "Programming",
      timeLimit: 600, // 10 minutes
      questions: [
        {
          id: 1,
          question:
            "Which keyword is used to declare a variable in JavaScript?",
          options: ["var", "variable", "declare", "dim"],
          correctAnswer: 0,
          explanation:
            "In JavaScript, you can declare variables using var, let, or const keywords.",
        },
        {
          id: 2,
          question:
            'What is the correct way to write "Hello World" in JavaScript?',
          options: [
            'echo "Hello World"',
            'console.log("Hello World")',
            'print("Hello World")',
            'document.write("Hello World")',
          ],
          correctAnswer: 1,
          explanation:
            "console.log() is the standard way to output text to the console in JavaScript.",
        },
        {
          id: 3,
          question: "Which of the following is NOT a JavaScript data type?",
          options: ["String", "Boolean", "Float", "Number"],
          correctAnswer: 2,
          explanation:
            "JavaScript has String, Boolean, Number, Undefined, Null, Symbol, and BigInt as data types. Float is not a separate data type; numbers can be integers or floating-point.",
        },
        {
          id: 4,
          question: "What will be the output of: typeof null?",
          options: ["null", "undefined", "object", "number"],
          correctAnswer: 2,
          explanation:
            'In JavaScript, typeof null returns "object". This is a known bug in JavaScript that has been maintained for backward compatibility.',
        },
        {
          id: 5,
          question:
            "Which method is used to add an element to the end of an array?",
          options: ["append()", "push()", "add()", "insert()"],
          correctAnswer: 1,
          explanation:
            "The push() method is used to add one or more elements to the end of an array in JavaScript.",
        },
      ],
    },
  };

  const quiz = quizzesData[id] || quizzesData["algebra-basics"];
  const currentQuestionData = quiz.questions[currentQuestion];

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

  const handleQuizComplete = () => {
    setQuizCompleted(true);
  };

  const handleRetry = () => {
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setIsAnswered(false);
    setScore(0);
    setTimeRemaining(quiz.timeLimit);
    setQuizCompleted(false);
    setUserAnswers([]);
  };

  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds.toString().padStart(2, "0")}`;
  };

  const getScoreColor = () => {
    const percentage = (score / quiz.questions.length) * 100;
    if (percentage >= 80) return "text-green-600";
    if (percentage >= 60) return "text-yellow-600";
    return "text-red-600";
  };

  if (quizCompleted) {
    const percentage = (score / quiz.questions.length) * 100;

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
              {score}/{quiz.questions.length}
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
            {quiz.questions.map((question, index) => {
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
                          {question.options[question.correctAnswer]}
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
                <Text className="text-sm text-secondary">{quiz.subject}</Text>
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
              Question {currentQuestion + 1} of {quiz.questions.length}
            </Text>
            <Text className="text-sm text-secondary">Score: {score}</Text>
          </View>
          <View className="w-full bg-gray-200 rounded-full h-2">
            <View
              className="bg-primary-600 h-2 rounded-full"
              style={{
                width: `${
                  ((currentQuestion + 1) / quiz.questions.length) * 100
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
