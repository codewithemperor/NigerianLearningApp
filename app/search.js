import React, { useState, useEffect } from "react";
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
  Clock,
  BookOpen,
  Video,
  FileText,
  Calculator,
  Code,
  FlaskConical,
  Globe,
} from "lucide-react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const SearchScreen = () => {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedFilter, setSelectedFilter] = useState("All");
  const [selectedSource, setSelectedSource] = useState("All");
  const [recentSearches, setRecentSearches] = useState([]);
  const [searchResults, setSearchResults] = useState([]);

  const filters = ["All", "Videos", "Articles", "Interactive", "Quizzes"];
  const sources = [
    "All",
    "Khan Academy",
    "freeCodeCamp",
    "OpenStax",
    "Coursera",
  ];

  // Mock search results data
  const mockResults = [
    {
      id: 1,
      title: "Introduction to Algebra",
      description: "Learn the basics of algebraic expressions and equations",
      type: "video",
      source: "Khan Academy",
      subject: "Mathematics",
      duration: "15 min",
      difficulty: "Beginner",
      icon: Calculator,
      color: "bg-blue-500",
    },
    {
      id: 2,
      title: "JavaScript Variables and Data Types",
      description:
        "Understanding variables, data types, and scope in JavaScript",
      type: "interactive",
      source: "freeCodeCamp",
      subject: "Programming",
      duration: "30 min",
      difficulty: "Beginner",
      icon: Code,
      color: "bg-purple-500",
    },
    {
      id: 3,
      title: "Cell Biology Fundamentals",
      description: "Explore the structure and function of cells",
      type: "article",
      source: "OpenStax",
      subject: "Science",
      duration: "20 min",
      difficulty: "Intermediate",
      icon: FlaskConical,
      color: "bg-green-500",
    },
    {
      id: 4,
      title: "World Geography: Continents",
      description: "Learn about the seven continents and their features",
      type: "video",
      source: "Khan Academy",
      subject: "Geography",
      duration: "25 min",
      difficulty: "Beginner",
      icon: Globe,
      color: "bg-yellow-500",
    },
    {
      id: 5,
      title: "Algebra Basics Quiz",
      description: "Test your knowledge of basic algebra concepts",
      type: "quiz",
      source: "Khan Academy",
      subject: "Mathematics",
      duration: "10 min",
      difficulty: "Beginner",
      icon: Calculator,
      color: "bg-blue-500",
    },
  ];

  useEffect(() => {
    // Load recent searches from AsyncStorage (mock for now)
    setRecentSearches(["algebra", "javascript", "biology", "geography"]);
  }, []);

  const handleSearch = (query) => {
    setSearchQuery(query);

    if (query.trim()) {
      // Filter results based on search query
      const filtered = mockResults.filter(
        (result) =>
          result.title.toLowerCase().includes(query.toLowerCase()) ||
          result.description.toLowerCase().includes(query.toLowerCase()) ||
          result.subject.toLowerCase().includes(query.toLowerCase())
      );

      setSearchResults(filtered);

      // Add to recent searches
      if (!recentSearches.includes(query.toLowerCase())) {
        setRecentSearches((prev) => [query.toLowerCase(), ...prev.slice(0, 4)]);
      }
    } else {
      setSearchResults([]);
    }
  };

  const handleRecentSearch = (search) => {
    setSearchQuery(search);
    handleSearch(search);
  };

  const clearRecentSearches = () => {
    setRecentSearches([]);
  };

  const getTypeIcon = (type) => {
    switch (type) {
      case "video":
        return Video;
      case "article":
        return FileText;
      case "interactive":
        return Code;
      case "quiz":
        return BookOpen;
      default:
        return BookOpen;
    }
  };

  const filteredResults = searchResults.filter((result) => {
    const matchesFilter =
      selectedFilter === "All" ||
      result.type === selectedFilter.toLowerCase().slice(0, -1);
    const matchesSource =
      selectedSource === "All" || result.source === selectedSource;
    return matchesFilter && matchesSource;
  });

  const ResultCard = ({ result }) => {
    const TypeIcon = getTypeIcon(result.type);

    return (
      <TouchableOpacity
        onPress={() => {
          if (result.type === "quiz") {
            router.push(`/quiz/${result.subject.toLowerCase()}-basics`);
          } else {
            router.push(`/subject/${result.subject.toLowerCase()}`);
          }
        }}
        className="bg-white rounded-xl shadow-sm p-4 mb-3"
      >
        <View className="flex-row items-start">
          <View
            className={`${result.color} w-12 h-12 rounded-xl items-center justify-center mr-3`}
          >
            <result.icon size={24} color="white" />
          </View>

          <View className="flex-1">
            <View className="flex-row justify-between items-start mb-2">
              <View className="flex-1">
                <Text className="text-lg font-semibold text-primary-900">
                  {result.title}
                </Text>
                <Text className="text-sm text-secondary mt-1">
                  {result.description}
                </Text>
              </View>
              <TypeIcon size={20} color="#64748b" />
            </View>

            <View className="flex-row items-center gap-x-3 mt-2">
              <View className="flex-row items-center">
                <Clock size={14} color="#64748b" />
                <Text className="text-xs text-secondary ml-1">
                  {result.duration}
                </Text>
              </View>
              <Text className="text-xs bg-gray-100 px-2 py-1 rounded text-gray-600">
                {result.source}
              </Text>
              <Text className="text-xs bg-primary-100 px-2 py-1 rounded text-primary-700">
                {result.difficulty}
              </Text>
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
        <View className="flex-row items-center mb-6">
          <TouchableOpacity onPress={() => router.back()} className="mr-4">
            <Text className="text-primary-600 font-medium">Cancel</Text>
          </TouchableOpacity>
          <Text className="text-2xl font-bold text-primary-900 flex-1">
            Search
          </Text>
        </View>

        {/* Search Bar */}

        <View className="flex flex-row items-center bg-white p-2 rounded-xl text-primary-900 border border-gray-200 mb-6">
          <Search size={20} color="#64748b" className="absolute left-3 top-3" />
          <TextInput
            placeholder="Search lessons, subjects, topics..."
            value={searchQuery}
            onChangeText={handleSearch}
            className="flex-1 rounded-xl ml-3 text-primary-900 "
          />
        </View>

        {/* Filters */}
        <View className="mb-4">
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <View className="flex-row gap-x-2">
              {filters.map((filter) => (
                <TouchableOpacity
                  key={filter}
                  onPress={() => setSelectedFilter(filter)}
                  className={`px-4 py-2 rounded-full ${
                    selectedFilter === filter
                      ? "bg-primary-600"
                      : "bg-white border border-gray-200"
                  }`}
                >
                  <Text
                    className={`text-sm font-medium ${
                      selectedFilter === filter
                        ? "text-white"
                        : "text-primary-900"
                    }`}
                  >
                    {filter}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </ScrollView>
        </View>

        {/* Source Filters */}
        <View className="mb-4">
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <View className="flex-row gap-x-2">
              {sources.map((source) => (
                <TouchableOpacity
                  key={source}
                  onPress={() => setSelectedSource(source)}
                  className={`px-4 py-2 rounded-full ${
                    selectedSource === source
                      ? "bg-secondary-500"
                      : "bg-white border border-gray-200"
                  }`}
                >
                  <Text
                    className={`text-sm font-medium ${
                      selectedSource === source
                        ? "text-white"
                        : "text-primary-900"
                    }`}
                  >
                    {source}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </ScrollView>
        </View>

        {/* Content */}
        <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
          {searchQuery ? (
            // Search Results
            filteredResults.length > 0 ? (
              <View>
                <Text className="text-lg font-semibold text-primary-900 mb-3">
                  Search Results ({filteredResults.length})
                </Text>
                {filteredResults.map((result) => (
                  <ResultCard key={result.id} result={result} />
                ))}
              </View>
            ) : (
              <View className="flex-1 items-center justify-center py-12">
                <Search size={48} color="#64748b" />
                <Text className="text-lg font-medium text-primary-900 mt-4">
                  No results found
                </Text>
                <Text className="text-secondary text-center mt-2">
                  Try different keywords or check your spelling
                </Text>
              </View>
            )
          ) : (
            // Recent Searches
            <View>
              <View className="flex-row justify-between items-center mb-3">
                <Text className="text-lg font-semibold text-primary-900">
                  Recent Searches
                </Text>
                {recentSearches.length > 0 && (
                  <TouchableOpacity onPress={clearRecentSearches}>
                    <Text className="text-primary-600 text-sm">Clear All</Text>
                  </TouchableOpacity>
                )}
              </View>

              {recentSearches.length > 0 ? (
                <View className="gap-y-2">
                  {recentSearches.map((search, index) => (
                    <TouchableOpacity
                      key={index}
                      onPress={() => handleRecentSearch(search)}
                      className="bg-white rounded-lg p-3 flex-row items-center"
                    >
                      <Clock size={16} color="#64748b" />
                      <Text className="text-primary-900 ml-3">{search}</Text>
                    </TouchableOpacity>
                  ))}
                </View>
              ) : (
                <View className="items-center justify-center py-8">
                  <Clock size={32} color="#64748b" />
                  <Text className="text-secondary text-center mt-4">
                    No recent searches
                  </Text>
                </View>
              )}
            </View>
          )}

          {/* Popular Searches */}
          {!searchQuery && (
            <View className="mt-6">
              <Text className="text-lg font-semibold text-primary-900 mb-3">
                Popular Searches
              </Text>
              <View className="flex-row flex-wrap">
                {[
                  "Algebra",
                  "JavaScript",
                  "Biology",
                  "Geography",
                  "Chemistry",
                  "Physics",
                  "English",
                  "Programming",
                ].map((topic, index) => (
                  <TouchableOpacity
                    key={index}
                    onPress={() => handleSearch(topic)}
                    className="bg-gray-100 px-3 py-2 rounded-lg mr-2 mb-2"
                  >
                    <Text className="text-primary-900 text-sm">{topic}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          )}
        </ScrollView>
      </View>
    </SafeAreaView>
  );
};

export default SearchScreen;
