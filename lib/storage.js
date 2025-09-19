import AsyncStorage from '@react-native-async-storage/async-storage';

// Storage keys
export const storageKeys = {
  USER_PROGRESS: 'user_progress',
  BOOKMARKS: 'bookmarks', 
  NOTES: 'user_notes',
  SETTINGS: 'app_settings',
  COMPLETED_TOPICS: 'completed_topics',
  QUIZ_RESULTS: 'quiz_results',
  ONBOARDING_COMPLETED: 'onboarding_completed',
  DOWNLOADED_CONTENT: 'downloaded_content',
  RECENT_SEARCHES: 'recent_searches',
  STUDY_STREAK: 'study_streak',
  LAST_ACCESS_DATE: 'last_access_date'
};

// Default values
export const defaultValues = {
  userProgress: {
    subjects: {},
    totalHours: 0,
    totalLessons: 0,
    completedLessons: 0,
    streak: 0,
    accuracy: 0,
  },
  bookmarks: [],
  notes: [],
  settings: {
    theme: 'light',
    fontSize: 'medium',
    notifications: true,
    autoDownload: false,
    apiServices: {
      khanAcademy: true,
      freeCodeCamp: true,
      openStax: true,
      coursera: false,
      edx: false
    }
  },
  completedTopics: [],
  quizResults: [],
  onboardingCompleted: false,
  downloadedContent: [],
  recentSearches: [],
  studyStreak: {
    current: 0,
    lastStudyDate: null,
    longest: 0
  },
  lastAccessDate: null
};

// Storage service class
class StorageService {
  // Get data from storage
  static async getItem(key) {
    try {
      const value = await AsyncStorage.getItem(key);
      return value ? JSON.parse(value) : defaultValues[key] || null;
    } catch (error) {
      console.error(`Error getting item ${key}:`, error);
      return defaultValues[key] || null;
    }
  }

  // Set data to storage
  static async setItem(key, value) {
    try {
      await AsyncStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (error) {
      console.error(`Error setting item ${key}:`, error);
      return false;
    }
  }

  // Remove item from storage
  static async removeItem(key) {
    try {
      await AsyncStorage.removeItem(key);
      return true;
    } catch (error) {
      console.error(`Error removing item ${key}:`, error);
      return false;
    }
  }

  // Clear all storage
  static async clearAll() {
    try {
      await AsyncStorage.clear();
      return true;
    } catch (error) {
      console.error('Error clearing storage:', error);
      return false;
    }
  }

  // User Progress Methods
  static async getUserProgress() {
    return this.getItem(storageKeys.USER_PROGRESS);
  }

  static async updateUserProgress(progress) {
    const currentProgress = await this.getUserProgress();
    const updatedProgress = { ...currentProgress, ...progress };
    return this.setItem(storageKeys.USER_PROGRESS, updatedProgress);
  }

  static async addCompletedLesson(subjectId, topicId, lessonId) {
    const progress = await this.getUserProgress();
    
    if (!progress.subjects[subjectId]) {
      progress.subjects[subjectId] = {
        completedLessons: [],
        totalLessons: 0,
        progress: 0
      };
    }

    const lessonKey = `${topicId}-${lessonId}`;
    if (!progress.subjects[subjectId].completedLessons.includes(lessonKey)) {
      progress.subjects[subjectId].completedLessons.push(lessonKey);
      progress.completedLessons += 1;
    }

    return this.setItem(storageKeys.USER_PROGRESS, progress);
  }

  // Bookmarks Methods
  static async getBookmarks() {
    return this.getItem(storageKeys.BOOKMARKS);
  }

  static async addBookmark(content) {
    const bookmarks = await this.getBookmarks();
    const newBookmark = {
      id: Date.now().toString(),
      ...content,
      createdAt: new Date().toISOString()
    };
    
    bookmarks.push(newBookmark);
    return this.setItem(storageKeys.BOOKMARKS, bookmarks);
  }

  static async removeBookmark(bookmarkId) {
    const bookmarks = await this.getBookmarks();
    const updatedBookmarks = bookmarks.filter(b => b.id !== bookmarkId);
    return this.setItem(storageKeys.BOOKMARKS, updatedBookmarks);
  }

  static async isBookmarked(contentId) {
    const bookmarks = await this.getBookmarks();
    return bookmarks.some(b => b.contentId === contentId);
  }

  // Notes Methods
  static async getNotes() {
    return this.getItem(storageKeys.NOTES);
  }

  static async addNote(note) {
    const notes = await this.getNotes();
    const newNote = {
      id: Date.now().toString(),
      ...note,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    
    notes.push(newNote);
    return this.setItem(storageKeys.NOTES, notes);
  }

  static async updateNote(noteId, updates) {
    const notes = await this.getNotes();
    const noteIndex = notes.findIndex(n => n.id === noteId);
    
    if (noteIndex !== -1) {
      notes[noteIndex] = {
        ...notes[noteIndex],
        ...updates,
        updatedAt: new Date().toISOString()
      };
      return this.setItem(storageKeys.NOTES, notes);
    }
    
    return false;
  }

  static async deleteNote(noteId) {
    const notes = await this.getNotes();
    const updatedNotes = notes.filter(n => n.id !== noteId);
    return this.setItem(storageKeys.NOTES, updatedNotes);
  }

  // Quiz Results Methods
  static async getQuizResults() {
    return this.getItem(storageKeys.QUIZ_RESULTS);
  }

  static async addQuizResult(quizResult) {
    const quizResults = await this.getQuizResults();
    const newResult = {
      id: Date.now().toString(),
      ...quizResult,
      completedAt: new Date().toISOString()
    };
    
    quizResults.push(newResult);
    return this.setItem(storageKeys.QUIZ_RESULTS, quizResults);
  }

  // Study Streak Methods
  static async getStudyStreak() {
    return this.getItem(storageKeys.STUDY_STREAK);
  }

  static async updateStudyStreak() {
    const streak = await this.getStudyStreak();
    const today = new Date().toDateString();
    const lastStudy = streak.lastStudyDate ? new Date(streak.lastStudyDate).toDateString() : null;
    
    if (lastStudy === today) {
      // Already studied today
      return streak;
    }
    
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    const yesterdayString = yesterday.toDateString();
    
    if (lastStudy === yesterdayString) {
      // Consecutive day
      streak.current += 1;
      if (streak.current > streak.longest) {
        streak.longest = streak.current;
      }
    } else if (lastStudy !== today) {
      // Streak broken or first time
      streak.current = 1;
    }
    
    streak.lastStudyDate = new Date().toISOString();
    
    return this.setItem(storageKeys.STUDY_STREAK, streak);
  }

  // Settings Methods
  static async getSettings() {
    return this.getItem(storageKeys.SETTINGS);
  }

  static async updateSettings(newSettings) {
    const currentSettings = await this.getSettings();
    const updatedSettings = { ...currentSettings, ...newSettings };
    return this.setItem(storageKeys.SETTINGS, updatedSettings);
  }

  // Downloaded Content Methods
  static async getDownloadedContent() {
    return this.getItem(storageKeys.DOWNLOADED_CONTENT);
  }

  static async addDownloadedContent(content) {
    const downloadedContent = await this.getDownloadedContent();
    const newContent = {
      id: Date.now().toString(),
      ...content,
      downloadedAt: new Date().toISOString()
    };
    
    downloadedContent.push(newContent);
    return this.setItem(storageKeys.DOWNLOADED_CONTENT, downloadedContent);
  }

  static async removeDownloadedContent(contentId) {
    const downloadedContent = await this.getDownloadedContent();
    const updatedContent = downloadedContent.filter(c => c.id !== contentId);
    return this.setItem(storageKeys.DOWNLOADED_CONTENT, updatedContent);
  }

  // Recent Searches Methods
  static async getRecentSearches() {
    return this.getItem(storageKeys.RECENT_SEARCHES);
  }

  static async addRecentSearch(searchTerm) {
    const recentSearches = await this.getRecentSearches();
    
    // Remove if already exists
    const filtered = recentSearches.filter(s => s !== searchTerm);
    
    // Add to beginning and limit to 10
    const updated = [searchTerm, ...filtered].slice(0, 10);
    
    return this.setItem(storageKeys.RECENT_SEARCHES, updated);
  }

  static async clearRecentSearches() {
    return this.setItem(storageKeys.RECENT_SEARCHES, []);
  }

  // Onboarding Methods
  static async isOnboardingCompleted() {
    const completed = await this.getItem(storageKeys.ONBOARDING_COMPLETED);
    return completed === true;
  }

  static async setOnboardingCompleted() {
    return this.setItem(storageKeys.ONBOARDING_COMPLETED, true);
  }

  // Utility Methods
  static async exportData() {
    try {
      const allData = {};
      
      for (const key in storageKeys) {
        const storageKey = storageKeys[key];
        allData[key] = await this.getItem(storageKey);
      }
      
      return JSON.stringify(allData, null, 2);
    } catch (error) {
      console.error('Error exporting data:', error);
      return null;
    }
  }

  static async importData(jsonData) {
    try {
      const data = JSON.parse(jsonData);
      
      for (const key in data) {
        const storageKey = storageKeys[key];
        if (storageKey) {
          await this.setItem(storageKey, data[key]);
        }
      }
      
      return true;
    } catch (error) {
      console.error('Error importing data:', error);
      return false;
    }
  }

  static async getStorageInfo() {
    try {
      const keys = await AsyncStorage.getAllKeys();
      let totalSize = 0;
      
      for (const key of keys) {
        const value = await AsyncStorage.getItem(key);
        totalSize += value ? value.length : 0;
      }
      
      return {
        totalKeys: keys.length,
        totalSize: totalSize,
        sizeInMB: (totalSize / 1024 / 1024).toFixed(2)
      };
    } catch (error) {
      console.error('Error getting storage info:', error);
      return null;
    }
  }
}

export default StorageService;