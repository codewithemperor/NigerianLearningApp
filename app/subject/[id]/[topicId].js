import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  TextInput,
} from "react-native";
import { useRouter, useLocalSearchParams } from "expo-router";
import {
  ArrowLeft,
  Play,
  Pause,
  CheckCircle,
  Bookmark,
  BookOpen,
  Clock,
  ChevronLeft,
  ChevronRight,
} from "lucide-react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const LearningContentScreen = () => {
  const router = useRouter();
  const { id, topicId } = useLocalSearchParams();

  const [isBookmarked, setIsBookmarked] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentLesson, setCurrentLesson] = useState(0);
  const [notes, setNotes] = useState("");
  const [showNotes, setShowNotes] = useState(false);

  // Mock data for different topics
  const topicsData = {
    algebra: {
      title: "Algebra",
      subject: "Mathematics",
      lessons: [
        {
          id: 1,
          title: "Introduction to Variables",
          content: `# Introduction to Variables\n\nIn algebra, a variable is a symbol (usually a letter) that represents an unknown quantity or a value that can change.\n\n## What are Variables?\n\nVariables are fundamental to algebra and mathematics in general. They allow us to:\n\n- Represent unknown numbers\n- Express general mathematical relationships\n- Solve equations and inequalities\n- Model real-world situations\n\n## Common Variables\n\nThe most commonly used variables are:\n\n- **x, y, z**: Often used for unknown quantities in equations\n- **a, b, c**: Frequently used for constants or known values\n- **n, m**: Often used for counting numbers or integers\n\n## Example\n\nConsider the equation: 2x + 3 = 7\n\nHere, x is the variable. We need to find what value of x makes this equation true.\n\n## Real-World Applications\n\nVariables help us solve real problems:\n\n- **Business**: Calculating profit, costs, and revenue\n- **Science**: Describing physical laws and relationships\n- **Engineering**: Designing structures and systems\n- **Everyday Life**: Budgeting, planning, and decision-making`,
          type: "text",
          duration: "15 min",
          completed: false,
        },
        {
          id: 2,
          title: "Solving Linear Equations",
          content: `# Solving Linear Equations\n\nLinear equations are the foundation of algebra. Let's learn how to solve them step by step.\n\n## What is a Linear Equation?\n\nA linear equation is an equation where the highest power of the variable is 1. It has the form:\n\n**ax + b = c**\n\nWhere:\n- a, b, c are constants\n- x is the variable\n- a ≠ 0\n\n## Solving Methods\n\n### Method 1: Addition/Subtraction Property\n\n**Goal**: Isolate the variable\n\n**Example**: Solve x + 5 = 12\n\n1. Subtract 5 from both sides\n   x + 5 - 5 = 12 - 5\n2. Simplify\n   x = 7\n\n### Method 2: Multiplication/Division Property\n\n**Example**: Solve 3x = 15\n\n1. Divide both sides by 3\n   3x ÷ 3 = 15 ÷ 3\n2. Simplify\n   x = 5\n\n### Method 3: Combined Operations\n\n**Example**: Solve 2x + 3 = 11\n\n1. Subtract 3 from both sides\n   2x + 3 - 3 = 11 - 3\n   2x = 8\n2. Divide both sides by 2\n   2x ÷ 2 = 8 ÷ 2\n   x = 4\n\n## Practice Problems\n\n1. x + 7 = 15\n2. 4x = 20\n3. 2x - 5 = 9\n4. 3x + 2 = 14`,
          type: "text",
          duration: "20 min",
          completed: false,
        },
        {
          id: 3,
          title: "Interactive Practice: Variables",
          content: "Interactive practice session coming soon...",
          type: "interactive",
          duration: "25 min",
          completed: false,
        },
      ],
    },
    javascript: {
      title: "JavaScript Fundamentals",
      subject: "Programming",
      lessons: [
        {
          id: 1,
          title: "Variables and Data Types",
          content: `# JavaScript Variables and Data Types\n\nIn JavaScript, variables are containers for storing data values.\n\n## Declaring Variables\n\nJavaScript provides three ways to declare variables:\n\n### 1. var (Function Scope)\n\`\`\`javascript\nvar name = \"John\";\nvar age = 25;\n\`\`\`\n\n### 2. let (Block Scope)\n\`\`\`javascript\nlet message = \"Hello World\";\nlet count = 10;\n\`\`\`\n\n### 3. const (Block Scope, Constant)\n\`\`\`javascript\nconst PI = 3.14159;\nconst API_KEY = \"abc123\";\n\`\`\`\n\n## Data Types\n\n### Primitive Types\n\n1. **String**: Text data\n   \`\`\`javascript\n   let text = \"Hello World\";\n   let singleQuote = 'Single quotes';\n   let template = \`Template literals\`;\n   \`\`\`\n\n2. **Number**: Numeric data\n   \`\`\`javascript\n   let integer = 42;\n   let decimal = 3.14;\n   let negative = -17;\n   \`\`\`\n\n3. **Boolean**: True or false\n   \`\`\`javascript\n   let isStudent = true;\n   let isAdult = false;\n   \`\`\`\n\n4. **Undefined**: Variable declared but not assigned\n   \`\`\`javascript\n   let undefinedVar;\n   console.log(undefinedVar); // undefined\n   \`\`\`\n\n5. **Null**: Intentional absence of value\n   \`\`\`javascript\n   let nullVar = null;\n   \`\`\`\n\n6. **Symbol**: Unique identifier\n   \`\`\`javascript\n   let symbol1 = Symbol('id');\n   let symbol2 = Symbol('id');\n   console.log(symbol1 === symbol2); // false\n   \`\`\`\n\n7. **BigInt**: Large integers\n   \`\`\`javascript\n   let bigNumber = 9007199254740991n;\n   \`\`\`\n\n## Best Practices\n\n- Use \`const\` by default\n- Use \`let\` when you need to reassign\n- Avoid \`var\` in modern JavaScript\n- Use meaningful variable names\n- Follow naming conventions (camelCase)`,
          type: "code",
          duration: "30 min",
          completed: false,
        },
        {
          id: 2,
          title: "Functions and Scope",
          content: `# JavaScript Functions and Scope\n\nFunctions are reusable blocks of code that perform specific tasks.\n\n## Function Declarations\n\n### 1. Function Declaration\n\`\`\`javascript\nfunction greet(name) {\n  return \"Hello, \" + name + \"!\";\n}\n\nconsole.log(greet(\"Alice\")); // \"Hello, Alice!\"\n\`\`\`\n\n### 2. Function Expression\n\`\`\`javascript\nconst greet = function(name) {\n  return \"Hello, \" + name + \"!\";\n};\n\`\`\`\n\n### 3. Arrow Function (ES6)\n\`\`\`javascript\nconst greet = (name) => {\n  return \"Hello, \" + name + \"!\";\n};\n\n// Short form\nconst greet = name => \"Hello, \" + name + \"!\";\n\`\`\`\n\n## Function Parameters\n\n### Default Parameters\n\`\`\`javascript\nfunction greet(name = \"Guest\") {\n  return \"Hello, \" + name + \"!\";\n}\n\`\`\`\n\n### Rest Parameters\n\`\`\`javascript\nfunction sum(...numbers) {\n  return numbers.reduce((a, b) => a + b, 0);\n}\n\nconsole.log(sum(1, 2, 3, 4)); // 10\n\`\`\`\n\n## Scope\n\n### Global Scope\n\`\`\`javascript\nlet globalVar = \"I'm global\";\n\nfunction showGlobal() {\n  console.log(globalVar); // Can access\n}\n\`\`\`\n\n### Function Scope\n\`\`\`javascript\nfunction outer() {\n  let outerVar = \"I'm outer\";\n  \n  function inner() {\n    console.log(outerVar); // Can access\n  }\n  \n  inner();\n}\n\`\`\`\n\n### Block Scope\n\`\`\`javascript\nif (true) {\n  let blockVar = \"I'm block scoped\";\n  const blockConst = \"Me too\";\n  // var would be function scoped\n}\n\nconsole.log(blockVar); // Error: blockVar is not defined\n\`\`\`\n\n## Closures\n\`\`\`javascript\nfunction createCounter() {\n  let count = 0;\n  \n  return {\n    increment: () => ++count,\n    decrement: () => --count,\n    getCount: () => count\n  };\n}\n\nconst counter = createCounter();\nconsole.log(counter.increment()); // 1\nconsole.log(counter.increment()); // 2\nconsole.log(counter.getCount()); // 2\n\`\`\``,
          type: "code",
          duration: "35 min",
          completed: false,
        },
      ],
    },
  };

  const topic = topicsData[topicId] || topicsData.algebra;
  const currentLessonData = topic.lessons[currentLesson];

  const toggleBookmark = () => {
    setIsBookmarked(!isBookmarked);
  };

  const togglePlay = () => {
    setIsPlaying(!isPlaying);
  };

  const nextLesson = () => {
    if (currentLesson < topic.lessons.length - 1) {
      setCurrentLesson(currentLesson + 1);
    }
  };

  const prevLesson = () => {
    if (currentLesson > 0) {
      setCurrentLesson(currentLesson - 1);
    }
  };

  const markComplete = () => {
    // Mark lesson as completed
    console.log("Lesson completed:", currentLessonData.title);
  };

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
                  {topic.title}
                </Text>
                <Text className="text-sm text-secondary">{topic.subject}</Text>
              </View>
            </View>
            <TouchableOpacity onPress={toggleBookmark}>
              <Bookmark
                size={24}
                color={isBookmarked ? "#eab308" : "#64748b"}
                fill={isBookmarked ? "#eab308" : "none"}
              />
            </TouchableOpacity>
          </View>
        </View>

        {/* Lesson Navigation */}
        <View className="bg-white px-4 py-3 border-b border-gray-200">
          <View className="flex-row items-center justify-between">
            <TouchableOpacity
              onPress={prevLesson}
              disabled={currentLesson === 0}
              className={`flex-row items-center ${
                currentLesson === 0 ? "opacity-50" : ""
              }`}
            >
              <ChevronLeft size={20} color="#1e293b" />
              <Text className="text-sm text-primary-900 ml-1">Previous</Text>
            </TouchableOpacity>

            <Text className="text-sm text-secondary">
              Lesson {currentLesson + 1} of {topic.lessons.length}
            </Text>

            <TouchableOpacity
              onPress={nextLesson}
              disabled={currentLesson === topic.lessons.length - 1}
              className={`flex-row items-center ${
                currentLesson === topic.lessons.length - 1 ? "opacity-50" : ""
              }`}
            >
              <Text className="text-sm text-primary-900 mr-1">Next</Text>
              <ChevronRight size={20} color="#1e293b" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Content Area */}
        <ScrollView className="flex-1 px-4 py-4">
          {/* Lesson Title and Info */}
          <View className="mb-4">
            <Text className="text-xl font-bold text-primary-900 mb-2">
              {currentLessonData.title}
            </Text>
            <View className="flex-row items-center gap-x-4">
              <View className="flex-row items-center">
                <Clock size={16} color="#64748b" />
                <Text className="text-sm text-secondary ml-1">
                  {currentLessonData.duration}
                </Text>
              </View>
              <View className="flex-row items-center">
                <BookOpen size={16} color="#64748b" />
                <Text className="text-sm text-secondary ml-1">
                  {currentLessonData.type === "text"
                    ? "Reading"
                    : currentLessonData.type === "code"
                    ? "Code"
                    : "Interactive"}
                </Text>
              </View>
            </View>
          </View>

          {/* Content */}
          <View className="bg-white rounded-xl p-4 mb-4">
            {currentLessonData.type === "text" ||
            currentLessonData.type === "code" ? (
              <Text className="text-primary-900 leading-relaxed">
                {currentLessonData.content}
              </Text>
            ) : (
              <View className="items-center justify-center py-8">
                <Play size={48} color="#22c55e" />
                <Text className="text-lg font-semibold text-primary-900 mt-4">
                  Interactive Content
                </Text>
                <Text className="text-secondary text-center mt-2">
                  This is an interactive lesson. Tap play to begin.
                </Text>
              </View>
            )}
          </View>

          {/* Notes Section */}
          {showNotes && (
            <View className="bg-white rounded-xl p-4 mb-4">
              <Text className="text-lg font-semibold text-primary-900 mb-3">
                Your Notes
              </Text>
              <TextInput
                multiline
                numberOfLines={6}
                value={notes}
                onChangeText={setNotes}
                placeholder="Add your notes here..."
                className="bg-gray-50 p-3 rounded-lg text-primary-900 border border-gray-200"
                textAlignVertical="top"
              />
            </View>
          )}
        </ScrollView>

        {/* Bottom Actions */}
        <View className="bg-white px-4 py-4 border-t border-gray-200">
          <View className="flex-row gap-x-3">
            <TouchableOpacity
              onPress={() => setShowNotes(!showNotes)}
              className="flex-1 bg-gray-100 py-3 rounded-xl items-center"
            >
              <BookOpen size={20} color="#1e293b" />
              <Text className="text-primary-900 font-medium mt-1">
                {showNotes ? "Hide Notes" : "Show Notes"}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={markComplete}
              className="flex-1 bg-primary-600 py-3 rounded-xl items-center"
            >
              <CheckCircle size={20} color="white" />
              <Text className="text-white font-medium mt-1">Mark Complete</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default LearningContentScreen;
