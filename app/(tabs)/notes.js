import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  TextInput,
  Alert,
  ActivityIndicator,
} from "react-native";
import { useRouter } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";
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
import {
  getNotesByUser,
  createNote,
  updateNote,
  deleteNote,
} from "../../lib/database";

const NotesScreen = () => {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSubject, setSelectedSubject] = useState("All");
  const [editingNote, setEditingNote] = useState(null);
  const [newNoteTitle, setNewNoteTitle] = useState("");
  const [newNoteContent, setNewNoteContent] = useState("");
  const [newNoteTags, setNewNoteTags] = useState([]);
  const [notes, setNotes] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [userId, setUserId] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState("All");

  const subjects = [
    "All",
    "Mathematics",
    "Programming",
    "Science",
    "English",
    "Geography",
    "Arts",
  ];

  useEffect(() => {
    loadNotes();
  }, []);

  const loadNotes = async () => {
    try {
      // Get user ID from storage
      const storedUserId = await AsyncStorage.getItem("user_id");
      if (!storedUserId) {
        router.replace("/index");
        return;
      }
      setUserId(parseInt(storedUserId));

      // Load notes from database
      const notesData = await getNotesByUser(parseInt(storedUserId));
      setNotes(notesData);
    } catch (error) {
      console.error("Error loading notes:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const getIconComponent = (subject) => {
    switch (subject) {
      case "Mathematics":
        return Calculator;
      case "Programming":
        return Code;
      case "Science":
        return FlaskConical;
      case "English":
        return BookOpen;
      case "Geography":
        return Globe;
      case "Arts":
        return Palette;
      default:
        return BookOpen;
    }
  };

  const getColorClass = (subject) => {
    switch (subject) {
      case "Mathematics":
        return "bg-blue-500";
      case "Programming":
        return "bg-purple-500";
      case "Science":
        return "bg-green-500";
      case "English":
        return "bg-red-500";
      case "Geography":
        return "bg-yellow-500";
      case "Arts":
        return "bg-pink-500";
      default:
        return "bg-gray-500";
    }
  };

  const filteredNotes = notes.filter((note) => {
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
    setNewNoteTitle("");
    setNewNoteContent("");
    setNewNoteTags([]);
  };

  const handleEditNote = (note) => {
    setEditingNote(note.id);
    setNewNoteTitle(note.title);
    setNewNoteContent(note.content);
    setNewNoteTags(note.tags || []);
  };

  const handleSaveNote = async () => {
    if (!newNoteTitle.trim() || !newNoteContent.trim()) {
      Alert.alert("Error", "Please fill in both title and content");
      return;
    }

    try {
      if (editingNote === "new") {
        // Create new note
        await createNote({
          userId: userId,
          subjectId: 1, // Default subject ID
          topicId: 1, // Default topic ID
          lessonId: 1, // Default lesson ID
          title: newNoteTitle.trim(),
          content: newNoteContent.trim(),
          tags: newNoteTags,
        });
        Alert.alert("Success", "Note created successfully!");
      } else {
        // Update existing note
        await updateNote(editingNote, {
          title: newNoteTitle.trim(),
          content: newNoteContent.trim(),
          tags: newNoteTags,
        });
        Alert.alert("Success", "Note updated successfully!");
      }

      // Reload notes
      await loadNotes();
      setEditingNote(null);
      setNewNoteTitle("");
      setNewNoteContent("");
      setNewNoteTags([]);
    } catch (error) {
      console.error("Error saving note:", error);
      Alert.alert("Error", "Failed to save note. Please try again.");
    }
  };

  const handleDeleteNote = async (noteId) => {
    Alert.alert("Delete Note", "Are you sure you want to delete this note?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete",
        style: "destructive",
        onPress: async () => {
          try {
            await deleteNote(noteId);
            Alert.alert("Success", "Note deleted successfully!");
            await loadNotes();
          } catch (error) {
            console.error("Error deleting note:", error);
            Alert.alert("Error", "Failed to delete note. Please try again.");
          }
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

  const NoteCard = ({ note }) => {
    const IconComponent = getIconComponent(note.subject);
    const colorClass = getColorClass(note.subject);

    return (
      <TouchableOpacity className="bg-white rounded-xl shadow-sm p-4 mb-3">
        <View className="flex-row items-start mb-3">
          <View
            className={`${colorClass} w-10 h-10 rounded-lg items-center justify-center mr-3`}
          >
            <IconComponent size={20} color="white" />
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

        <Text
          className="text-primary-900 mb-3 leading-relaxed"
          numberOfLines={3}
        >
          {note.content}
        </Text>

        <View className="flex-row justify-between items-center">
          <View className="flex-row flex-wrap">
            {(note.tags || []).slice(0, 3).map((tag, index) => (
              <Text
                key={index}
                className="text-xs bg-gray-100 px-2 py-1 rounded text-gray-600 mr-1 mb-1"
              >
                #{tag}
              </Text>
            ))}
          </View>
          <Text className="text-xs text-secondary">
            {formatDate(note.created_at)}
          </Text>
        </View>
      </TouchableOpacity>
    );
  };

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
              value={newNoteTitle}
              onChangeText={setNewNoteTitle}
              className="text-lg font-semibold text-primary-900 mb-4 border-b border-gray-200 pb-2"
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
          {isLoading ? (
            <View className="flex-1 items-center justify-center py-12">
              <ActivityIndicator size="large" color="#3b82f6" />
              <Text className="text-lg font-medium text-primary-900 mt-4">
                Loading notes...
              </Text>
            </View>
          ) : filteredNotes.length > 0 ? (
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
