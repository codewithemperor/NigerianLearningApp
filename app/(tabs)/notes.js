import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  TextInput,
  Alert,
} from "react-native";
import { useRouter } from "expo-router";
import {
  Plus,
  Search,
  Trash2,
  Edit,
  BookOpen,
  Calculator,
  Code,
  FlaskConical,
  Globe,
  Palette,
} from "lucide-react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const NotesScreen = () => {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSubject, setSelectedSubject] = useState("All");
  const [editingNote, setEditingNote] = useState(null);
  const [newNoteContent, setNewNoteContent] = useState("");
  const [selectedCategory, setSelectedCategory] = useState([]);
  // Mock notes data
  const notesData = [
    {
      id: 1,
      title: "Algebra Basics",
      content:
        "Variables are symbols that represent unknown quantities. In the equation 2x + 5 = 13, x is the variable...",
      subject: "Mathematics",
      icon: Calculator,
      color: "bg-blue-500",
      date: "2024-01-15",
      tags: ["algebra", "equations", "variables"],
    },
    {
      id: 2,
      title: "JavaScript Variables",
      content:
        "JavaScript has three ways to declare variables: var, let, and const. Use const by default, let when you need to reassign...",
      subject: "Programming",
      icon: Code,
      color: "bg-purple-500",
      date: "2024-01-14",
      tags: ["javascript", "variables", "programming"],
    },
    {
      id: 3,
      title: "Cell Structure",
      content:
        "Cells are the basic building blocks of life. All cells have a cell membrane, cytoplasm, and genetic material...",
      subject: "Science",
      icon: FlaskConical,
      color: "bg-green-500",
      date: "2024-01-13",
      tags: ["biology", "cells", "science"],
    },
    {
      id: 4,
      title: "English Grammar Rules",
      content:
        "Subject-verb agreement: The subject and verb must agree in number. Singular subjects take singular verbs...",
      subject: "English",
      icon: BookOpen,
      color: "bg-red-500",
      date: "2024-01-12",
      tags: ["english", "grammar", "writing"],
    },
    {
      id: 5,
      title: "Geography: African Continent",
      content:
        "Africa is the second-largest continent. It has 54 countries and diverse ecosystems from deserts to rainforests...",
      subject: "Geography",
      icon: Globe,
      color: "bg-yellow-500",
      date: "2024-01-11",
      tags: ["geography", "africa", "continents"],
    },
  ];

  const subjects = [
    "All",
    "Mathematics",
    "Programming",
    "Science",
    "English",
    "Geography",
    "Arts",
  ];

  const filteredNotes = notesData.filter((note) => {
    const matchesSearch =
      note.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      note.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
      note.tags.some((tag) =>
        tag.toLowerCase().includes(searchQuery.toLowerCase())
      );
    const matchesSubject =
      selectedSubject === "All" || note.subject === selectedSubject;
    return matchesSearch && matchesSubject;
  });

  const handleAddNote = () => {
    setEditingNote("new");
    setNewNoteContent("");
  };

  const handleEditNote = (note) => {
    setEditingNote(note.id);
    setNewNoteContent(note.content);
  };

  const handleSaveNote = () => {
    if (newNoteContent.trim()) {
      // Save note logic here
      Alert.alert("Success", "Note saved successfully!");
      setEditingNote(null);
      setNewNoteContent("");
    }
  };

  const handleDeleteNote = (noteId) => {
    Alert.alert("Delete Note", "Are you sure you want to delete this note?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete",
        style: "destructive",
        onPress: () => {
          // Delete note logic here
          Alert.alert("Success", "Note deleted successfully!");
        },
      },
    ]);
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  const NoteCard = ({ note }) => (
    <TouchableOpacity className="bg-white rounded-xl shadow-sm p-4 mb-3">
      <View className="flex-row items-start mb-3">
        <View
          className={`${note.color} w-10 h-10 rounded-lg items-center justify-center mr-3`}
        >
          <note.icon size={20} color="white" />
        </View>
        <View className="flex-1">
          <View className="flex-row justify-between items-start">
            <View className="flex-1">
              <Text className="text-lg font-semibold text-primary-900">
                {note.title}
              </Text>
              <Text className="text-sm text-secondary mt-1">
                {note.subject}
              </Text>
            </View>
            <View className="flex-row gap-x-2">
              <TouchableOpacity onPress={() => handleEditNote(note)}>
                <Edit size={18} color="#64748b" />
              </TouchableOpacity>
              <TouchableOpacity onPress={() => handleDeleteNote(note.id)}>
                <Trash2 size={18} color="#ef4444" />
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </View>

      <Text className="text-primary-900 mb-3 leading-relaxed" numberOfLines={3}>
        {note.content}
      </Text>

      <View className="flex-row justify-between items-center">
        <View className="flex-row flex-wrap">
          {note.tags.slice(0, 3).map((tag, index) => (
            <Text
              key={index}
              className="text-xs bg-gray-100 px-2 py-1 rounded text-gray-600 mr-1 mb-1"
            >
              #{tag}
            </Text>
          ))}
        </View>
        <Text className="text-xs text-secondary">{formatDate(note.date)}</Text>
      </View>
    </TouchableOpacity>
  );

  if (editingNote) {
    return (
      <SafeAreaView className="flex-1 bg-background-secondary">
        <View className="flex-1 px-4 py-6">
          {/* Header */}
          <View className="flex-row items-center mb-6">
            <TouchableOpacity
              onPress={() => setEditingNote(null)}
              className="mr-4"
            >
              <Text className="text-primary-600 font-medium">Cancel</Text>
            </TouchableOpacity>
            <Text className="text-2xl font-bold text-primary-900 flex-1">
              {editingNote === "new" ? "New Note" : "Edit Note"}
            </Text>
            <TouchableOpacity onPress={handleSaveNote}>
              <Text className="text-primary-600 font-medium">Save</Text>
            </TouchableOpacity>
          </View>

          {/* Note Form */}
          <View className="bg-white rounded-xl p-4">
            <TextInput
              placeholder="Note title..."
              className="text-lg font-semibold text-primary-900 mb-4 border-b border-gray-200 pb-2"
              defaultValue={
                editingNote === "new"
                  ? ""
                  : notesData.find((n) => n.id === editingNote)?.title
              }
            />

            <TextInput
              multiline
              numberOfLines={10}
              value={newNoteContent}
              onChangeText={setNewNoteContent}
              placeholder="Write your note here..."
              className="text-primary-900 leading-relaxed"
              textAlignVertical="top"
              style={{ minHeight: 200 }}
            />

            <View className="mt-4">
              <Text className="text-sm font-medium text-primary-900 mb-2">
                Subject
              </Text>
              <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                <View className="flex-row gap-x-2">
                  {subjects.slice(1).map((subject) => (
                    <TouchableOpacity
                      key={subject}
                      className="bg-gray-100 px-3 py-2 rounded-lg"
                    >
                      <Text className="text-sm text-primary-900">
                        {subject}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </ScrollView>
            </View>
          </View>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-background-secondary">
      <View className="flex-1 px-4 py-6">
        {/* Header */}
        <View className="mb-6">
          <View className="flex-row justify-between items-center mb-4">
            <Text className="text-2xl font-bold text-primary-900">
              My Notes
            </Text>
            <TouchableOpacity
              onPress={handleAddNote}
              className="bg-primary-600 px-4 py-2 rounded-lg"
            >
              <Plus size={20} color="white" />
            </TouchableOpacity>
          </View>
          <Text className="text-secondary">{filteredNotes.length} notes</Text>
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

        {/* Subject Filter */}
        <View>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          className="mb-4"
        >
          <View className="flex-row gap-x-2 items-start justify-center">
            {subjects.map((subject) => (
              <TouchableOpacity
                key={subject}
                onPress={() => setSelectedSubject(subject)}
                className={`px-4 py-2 rounded-full ${
                  selectedSubject === subject
                    ? "bg-primary-600"
                    : "bg-white border border-gray-200"
                }`}
              >
                <Text
                  className={`text-sm font-medium ${
                    selectedCategory === subject
                      ? "text-white"
                      : "text-primary-900"
                  }`}
                >
                  {subject}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </ScrollView>

        </View>

        {/* Notes List */}
        <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
          {filteredNotes.length > 0 ? (
            filteredNotes.map((note) => <NoteCard key={note.id} note={note} />)
          ) : (
            <View className="flex-1 items-center justify-center py-12">
              <BookOpen size={48} color="#64748b" />
              <Text className="text-lg font-medium text-primary-900 mt-4">
                No notes found
              </Text>
              <Text className="text-secondary text-center mt-2">
                {searchQuery || selectedSubject !== "All"
                  ? "Try adjusting your search or filter criteria"
                  : "Start by creating your first note"}
              </Text>
              {!searchQuery && selectedSubject === "All" && (
                <TouchableOpacity
                  onPress={handleAddNote}
                  className="bg-primary-600 px-6 py-3 rounded-lg mt-4"
                >
                  <Text className="text-white font-medium">Create Note</Text>
                </TouchableOpacity>
              )}
            </View>
          )}
        </ScrollView>
      </View>
    </SafeAreaView>
  );
};

export default NotesScreen;
