import * as SQLite from "expo-sqlite";
import AsyncStorage from "@react-native-async-storage/async-storage";

// Database connection
let db = null;

// Initialize database connection
export const initDatabase = async () => {
  try {
    db = await SQLite.openDatabaseAsync("learning_app.db");

    // Create tables using execAsync for better performance
    await db.execAsync(`
      PRAGMA journal_mode = WAL;
      
      CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        username TEXT UNIQUE NOT NULL,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
      );
      
      CREATE TABLE IF NOT EXISTS subjects (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        description TEXT,
        icon TEXT,
        color TEXT,
        source TEXT,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
      );
      
      CREATE TABLE IF NOT EXISTS topics (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        subject_id INTEGER,
        title TEXT NOT NULL,
        description TEXT,
        icon TEXT,
        difficulty TEXT,
        type TEXT,
        estimated_time TEXT,
        lessons_count INTEGER DEFAULT 0,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (subject_id) REFERENCES subjects (id)
      );
      
      CREATE TABLE IF NOT EXISTS lessons (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        topic_id INTEGER,
        title TEXT NOT NULL,
        content TEXT,
        type TEXT,
        duration INTEGER,
        order_index INTEGER DEFAULT 0,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (topic_id) REFERENCES topics (id)
      );
      
      CREATE TABLE IF NOT EXISTS user_progress (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        user_id INTEGER,
        subject_id INTEGER,
        topic_id INTEGER,
        lesson_id INTEGER,
        completed BOOLEAN DEFAULT 0,
        progress_percentage INTEGER DEFAULT 0,
        completed_at DATETIME,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (user_id) REFERENCES users (id),
        FOREIGN KEY (subject_id) REFERENCES subjects (id),
        FOREIGN KEY (topic_id) REFERENCES topics (id),
        FOREIGN KEY (lesson_id) REFERENCES lessons (id)
      );
      
      CREATE TABLE IF NOT EXISTS notes (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        user_id INTEGER,
        subject_id INTEGER,
        topic_id INTEGER,
        lesson_id INTEGER,
        title TEXT NOT NULL,
        content TEXT NOT NULL,
        tags TEXT,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (user_id) REFERENCES users (id),
        FOREIGN KEY (subject_id) REFERENCES subjects (id),
        FOREIGN KEY (topic_id) REFERENCES topics (id),
        FOREIGN KEY (lesson_id) REFERENCES lessons (id)
      );
      
      CREATE TABLE IF NOT EXISTS quizzes (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        subject_id INTEGER,
        topic_id INTEGER,
        title TEXT NOT NULL,
        description TEXT,
        time_limit INTEGER,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (subject_id) REFERENCES subjects (id),
        FOREIGN KEY (topic_id) REFERENCES topics (id)
      );
      
      CREATE TABLE IF NOT EXISTS quiz_questions (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        quiz_id INTEGER,
        question TEXT NOT NULL,
        options TEXT NOT NULL,
        correct_answer INTEGER,
        explanation TEXT,
        order_index INTEGER DEFAULT 0,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (quiz_id) REFERENCES quizzes (id)
      );
      
      CREATE TABLE IF NOT EXISTS quiz_results (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        user_id INTEGER,
        quiz_id INTEGER,
        score INTEGER,
        total_questions INTEGER,
        percentage REAL,
        completed_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        answers TEXT,
        FOREIGN KEY (user_id) REFERENCES users (id),
        FOREIGN KEY (quiz_id) REFERENCES quizzes (id)
      );
    `);

    console.log("Database initialized successfully");
    return true;
  } catch (error) {
    console.error("Error initializing database:", error);
    throw error;
  }
};

// Get database instance
export const getDatabase = () => {
  if (!db) {
    throw new Error("Database not initialized. Call initDatabase() first.");
  }
  return db;
};

// User management
export const createUser = async (username) => {
  const database = getDatabase();
  const result = await database.runAsync(
    "INSERT INTO users (username) VALUES (?)",
    [username]
  );
  return result.lastInsertRowId;
};

export const getUserByUsername = async (username) => {
  const database = getDatabase();
  return await database.getFirstAsync(
    "SELECT * FROM users WHERE username = ?",
    [username]
  );
};

// Subject management
export const createSubject = async (subject) => {
  const database = getDatabase();
  const result = await database.runAsync(
    "INSERT INTO subjects (name, description, icon, color, source) VALUES (?, ?, ?, ?, ?)",
    [
      subject.name,
      subject.description,
      subject.icon,
      subject.color,
      subject.source,
    ]
  );
  return result.lastInsertRowId;
};

export const getSubjects = async () => {
  const database = getDatabase();
  return await database.getAllAsync("SELECT * FROM subjects ORDER BY name");
};

export const getSubjectById = async (id) => {
  const database = getDatabase();
  return await database.getFirstAsync("SELECT * FROM subjects WHERE id = ?", [
    id,
  ]);
};

// Topic management
export const createTopic = async (topic) => {
  const database = getDatabase();
  const result = await database.runAsync(
    "INSERT INTO topics (subject_id, title, description, icon, difficulty, type, estimated_time, lessons_count) VALUES (?, ?, ?, ?, ?, ?, ?, ?)",
    [
      topic.subjectId,
      topic.title,
      topic.description,
      topic.icon,
      topic.difficulty,
      topic.type,
      topic.estimatedTime,
      topic.lessonsCount || 0,
    ]
  );
  return result.lastInsertRowId;
};

export const getTopicsBySubject = async (subjectId) => {
  const database = getDatabase();
  return await database.getAllAsync(
    "SELECT * FROM topics WHERE subject_id = ? ORDER BY title",
    [subjectId]
  );
};

export const getTopicById = async (id) => {
  const database = getDatabase();
  return await database.getFirstAsync("SELECT * FROM topics WHERE id = ?", [
    id,
  ]);
};

// Lesson management
export const createLesson = async (lesson) => {
  const database = getDatabase();
  const result = await database.runAsync(
    "INSERT INTO lessons (topic_id, title, content, type, duration, order_index) VALUES (?, ?, ?, ?, ?, ?)",
    [
      lesson.topicId,
      lesson.title,
      lesson.content,
      lesson.type,
      lesson.duration,
      lesson.orderIndex || 0,
    ]
  );
  return result.lastInsertRowId;
};

export const getLessonsByTopic = async (topicId) => {
  const database = getDatabase();
  return await database.getAllAsync(
    "SELECT * FROM lessons WHERE topic_id = ? ORDER BY order_index",
    [topicId]
  );
};

export const getLessonById = async (id) => {
  const database = getDatabase();
  return await database.getFirstAsync("SELECT * FROM lessons WHERE id = ?", [
    id,
  ]);
};

// Progress management
export const updateProgress = async (
  userId,
  subjectId,
  topicId,
  lessonId,
  progressPercentage,
  completed = false
) => {
  const database = getDatabase();
  const result = await database.runAsync(
    `INSERT OR REPLACE INTO user_progress 
     (user_id, subject_id, topic_id, lesson_id, completed, progress_percentage, completed_at) 
     VALUES (?, ?, ?, ?, ?, ?, ?)`,
    [
      userId,
      subjectId,
      topicId,
      lessonId,
      completed,
      progressPercentage,
      completed ? new Date().toISOString() : null,
    ]
  );
  return result.lastInsertRowId;
};

export const getUserProgress = async (userId) => {
  const database = getDatabase();
  return await database.getAllAsync(
    "SELECT * FROM user_progress WHERE user_id = ?",
    [userId]
  );
};

export const getSubjectProgress = async (userId, subjectId) => {
  const database = getDatabase();
  return await database.getAllAsync(
    "SELECT * FROM user_progress WHERE user_id = ? AND subject_id = ?",
    [userId, subjectId]
  );
};

// Notes management
export const createNote = async (note) => {
  const database = getDatabase();
  const result = await database.runAsync(
    "INSERT INTO notes (user_id, subject_id, topic_id, lesson_id, title, content, tags) VALUES (?, ?, ?, ?, ?, ?, ?)",
    [
      note.userId,
      note.subjectId,
      note.topicId,
      note.lessonId,
      note.title,
      note.content,
      JSON.stringify(note.tags || []),
    ]
  );
  return result.lastInsertRowId;
};

export const getNotesByUser = async (userId) => {
  const database = getDatabase();
  const notes = await database.getAllAsync(
    "SELECT * FROM notes WHERE user_id = ? ORDER BY created_at DESC",
    [userId]
  );
  return notes.map((note) => ({
    ...note,
    tags: JSON.parse(note.tags || "[]"),
  }));
};

export const updateNote = async (noteId, updates) => {
  const database = getDatabase();
  const { title, content, tags } = updates;
  const result = await database.runAsync(
    "UPDATE notes SET title = ?, content = ?, tags = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?",
    [title, content, JSON.stringify(tags || []), noteId]
  );
  return result.changes > 0;
};

export const deleteNote = async (noteId) => {
  const database = getDatabase();
  const result = await database.runAsync("DELETE FROM notes WHERE id = ?", [
    noteId,
  ]);
  return result.changes > 0;
};

// Quiz management
export const createQuiz = async (quiz) => {
  const database = getDatabase();
  const result = await database.runAsync(
    "INSERT INTO quizzes (subject_id, topic_id, title, description, time_limit) VALUES (?, ?, ?, ?, ?)",
    [quiz.subjectId, quiz.topicId, quiz.title, quiz.description, quiz.timeLimit]
  );
  return result.lastInsertRowId;
};

export const createQuizQuestion = async (question) => {
  const database = getDatabase();
  const result = await database.runAsync(
    "INSERT INTO quiz_questions (quiz_id, question, options, correct_answer, explanation, order_index) VALUES (?, ?, ?, ?, ?, ?)",
    [
      question.quizId,
      question.question,
      JSON.stringify(question.options),
      question.correctAnswer,
      question.explanation,
      question.orderIndex || 0,
    ]
  );
  return result.lastInsertRowId;
};

export const getQuizzesBySubject = async (subjectId) => {
  const database = getDatabase();
  return await database.getAllAsync(
    "SELECT * FROM quizzes WHERE subject_id = ? ORDER BY title",
    [subjectId]
  );
};

export const getQuizById = async (id) => {
  const database = getDatabase();
  return await database.getFirstAsync("SELECT * FROM quizzes WHERE id = ?", [
    id,
  ]);
};

export const getQuizQuestions = async (quizId) => {
  const database = getDatabase();
  const questions = await database.getAllAsync(
    "SELECT * FROM quiz_questions WHERE quiz_id = ? ORDER BY order_index",
    [quizId]
  );
  return questions.map((q) => ({
    ...q,
    options: JSON.parse(q.options),
  }));
};

export const saveQuizResult = async (result) => {
  const database = getDatabase();
  const dbResult = await database.runAsync(
    "INSERT INTO quiz_results (user_id, quiz_id, score, total_questions, percentage, answers) VALUES (?, ?, ?, ?, ?, ?)",
    [
      result.userId,
      result.quizId,
      result.score,
      result.totalQuestions,
      result.percentage,
      JSON.stringify(result.answers || []),
    ]
  );
  return dbResult.lastInsertRowId;
};

export const getQuizResultsByUser = async (userId) => {
  const database = getDatabase();
  const results = await database.getAllAsync(
    "SELECT * FROM quiz_results WHERE user_id = ? ORDER BY completed_at DESC",
    [userId]
  );
  return results.map((result) => ({
    ...result,
    answers: JSON.parse(result.answers || "[]"),
  }));
};

// Database seeding
export const seedDatabase = async (userId) => {
  try {
    // Create subjects
    const subjects = [
      {
        name: "Mathematics",
        description:
          "Master mathematical concepts from basic arithmetic to advanced calculus",
        icon: "📊",
        color: "bg-blue-500",
        source: "Khan Academy",
      },
      {
        name: "Science",
        description: "Explore the wonders of biology, chemistry, and physics",
        icon: "🔬",
        color: "bg-green-500",
        source: "OpenStax",
      },
      {
        name: "Programming",
        description:
          "Learn to code with JavaScript, Python, and web development",
        icon: "💻",
        color: "bg-purple-500",
        source: "freeCodeCamp",
      },
      {
        name: "English Language",
        description: "Grammar, Literature, Composition",
        icon: "📚",
        color: "bg-red-500",
        source: "Khan Academy",
      },
      {
        name: "Geography",
        description: "Physical Geography, Human Geography",
        icon: "🌍",
        color: "bg-yellow-500",
        source: "OpenStax",
      },
    ];

    const subjectIds = [];
    for (const subject of subjects) {
      const subjectId = await createSubject(subject);
      subjectIds.push({ name: subject.name, id: subjectId });
    }

    // Create topics and lessons for each subject
    for (const subject of subjectIds) {
      if (subject.name === "Mathematics") {
        // Mathematics topics
        const algebraTopicId = await createTopic({
          subjectId: subject.id,
          title: "Algebra",
          description: "Variables, expressions, equations, and functions",
          icon: "📊",
          difficulty: "Intermediate",
          type: "video",
          estimatedTime: "6 hours",
          lessonsCount: 8,
        });

        // Algebra lessons
        const algebraLessons = [
          {
            title: "Introduction to Variables",
            content: "Learn about variables and expressions",
            type: "video",
            duration: 15,
          },
          {
            title: "Solving Linear Equations",
            content: "Master solving basic equations",
            type: "interactive",
            duration: 20,
          },
          {
            title: "Graphing Linear Functions",
            content: "Learn to graph linear equations",
            type: "video",
            duration: 25,
          },
          {
            title: "Systems of Equations",
            content: "Solve systems of linear equations",
            type: "interactive",
            duration: 30,
          },
          {
            title: "Quadratic Equations",
            content: "Introduction to quadratic equations",
            type: "video",
            duration: 35,
          },
          {
            title: "Factoring Polynomials",
            content: "Learn factoring techniques",
            type: "interactive",
            duration: 25,
          },
          {
            title: "Exponents and Radicals",
            content: "Master exponential expressions",
            type: "video",
            duration: 20,
          },
          {
            title: "Rational Expressions",
            content: "Work with rational expressions",
            type: "interactive",
            duration: 30,
          },
        ];

        for (let i = 0; i < algebraLessons.length; i++) {
          await createLesson({
            topicId: algebraTopicId,
            title: algebraLessons[i].title,
            content: algebraLessons[i].content,
            type: algebraLessons[i].type,
            duration: algebraLessons[i].duration,
            orderIndex: i,
          });
        }

        // Create algebra quiz
        const algebraQuizId = await createQuiz({
          subjectId: subject.id,
          topicId: algebraTopicId,
          title: "Algebra Basics",
          description: "Test your knowledge of basic algebra concepts",
          timeLimit: 300,
        });

        const algebraQuestions = [
          {
            question: "What is the value of x in the equation: 2x + 5 = 13?",
            options: ["x = 3", "x = 4", "x = 5", "x = 6"],
            correctAnswer: 1,
            explanation: "2x + 5 = 13\\n2x = 13 - 5\\n2x = 8\\nx = 4",
          },
          {
            question: "Which of the following is a variable?",
            options: ["5", "x", "2 + 3", "10"],
            correctAnswer: 1,
            explanation:
              "A variable is a symbol that represents an unknown quantity. In this case, x is a variable.",
          },
          {
            question: "Solve for y: 3y - 7 = 14",
            options: ["y = 5", "y = 6", "y = 7", "y = 8"],
            correctAnswer: 2,
            explanation: "3y - 7 = 14\\n3y = 14 + 7\\n3y = 21\\ny = 7",
          },
          {
            question: "What is the coefficient in the term 5x?",
            options: ["x", "5", "5x", "0"],
            correctAnswer: 1,
            explanation:
              "The coefficient is the numerical factor in a term. In 5x, the coefficient is 5.",
          },
          {
            question:
              'Which equation represents "a number increased by 8 is 20"?',
            options: ["x - 8 = 20", "x + 8 = 20", "8x = 20", "x/8 = 20"],
            correctAnswer: 1,
            explanation:
              '"A number increased by 8" means x + 8, and "is 20" means equals 20. So the equation is x + 8 = 20.',
          },
        ];

        for (let i = 0; i < algebraQuestions.length; i++) {
          await createQuizQuestion({
            quizId: algebraQuizId,
            question: algebraQuestions[i].question,
            options: algebraQuestions[i].options,
            correctAnswer: algebraQuestions[i].correctAnswer,
            explanation: algebraQuestions[i].explanation,
            orderIndex: i,
          });
        }

        const geometryTopicId = await createTopic({
          subjectId: subject.id,
          title: "Geometry",
          description: "Shapes, angles, area, volume, and proofs",
          icon: "📐",
          difficulty: "Intermediate",
          type: "interactive",
          estimatedTime: "4 hours",
          lessonsCount: 6,
        });

        // Geometry lessons
        const geometryLessons = [
          {
            title: "Points, Lines, and Planes",
            content: "Basic geometric concepts",
            type: "video",
            duration: 15,
          },
          {
            title: "Angles and Their Measures",
            content: "Learn about different types of angles",
            type: "interactive",
            duration: 20,
          },
          {
            title: "Triangles and Properties",
            content: "Study triangle classifications",
            type: "video",
            duration: 25,
          },
          {
            title: "Circles and Circumference",
            content: "Understanding circles",
            type: "interactive",
            duration: 20,
          },
          {
            title: "Area and Perimeter",
            content: "Calculate area and perimeter",
            type: "video",
            duration: 25,
          },
          {
            title: "Volume and Surface Area",
            content: "3D measurements",
            type: "interactive",
            duration: 30,
          },
        ];

        for (let i = 0; i < geometryLessons.length; i++) {
          await createLesson({
            topicId: geometryTopicId,
            title: geometryLessons[i].title,
            content: geometryLessons[i].content,
            type: geometryLessons[i].type,
            duration: geometryLessons[i].duration,
            orderIndex: i,
          });
        }

        const statisticsTopicId = await createTopic({
          subjectId: subject.id,
          title: "Statistics & Probability",
          description: "Data analysis, probability, and statistical inference",
          icon: "📈",
          difficulty: "Advanced",
          type: "mixed",
          estimatedTime: "3 hours",
          lessonsCount: 5,
        });

        // Statistics lessons
        const statisticsLessons = [
          {
            title: "Data Collection Methods",
            content: "Learn how to collect data",
            type: "video",
            duration: 20,
          },
          {
            title: "Measures of Central Tendency",
            content: "Mean, median, and mode",
            type: "interactive",
            duration: 25,
          },
          {
            title: "Probability Basics",
            content: "Introduction to probability",
            type: "video",
            duration: 20,
          },
          {
            title: "Data Visualization",
            content: "Charts and graphs",
            type: "interactive",
            duration: 25,
          },
          {
            title: "Statistical Inference",
            content: "Making predictions from data",
            type: "video",
            duration: 30,
          },
        ];

        for (let i = 0; i < statisticsLessons.length; i++) {
          await createLesson({
            topicId: statisticsTopicId,
            title: statisticsLessons[i].title,
            content: statisticsLessons[i].content,
            type: statisticsLessons[i].type,
            duration: statisticsLessons[i].duration,
            orderIndex: i,
          });
        }

        const calculusTopicId = await createTopic({
          subjectId: subject.id,
          title: "Calculus",
          description: "Limits, derivatives, and integrals",
          icon: "∫",
          difficulty: "Advanced",
          type: "video",
          estimatedTime: "5 hours",
          lessonsCount: 5,
        });

        // Calculus lessons
        const calculusLessons = [
          {
            title: "Limits and Continuity",
            content: "Understanding limits",
            type: "video",
            duration: 30,
          },
          {
            title: "Derivatives",
            content: "Introduction to derivatives",
            type: "video",
            duration: 35,
          },
          {
            title: "Integration",
            content: "Basic integration techniques",
            type: "video",
            duration: 40,
          },
          {
            title: "Applications of Derivatives",
            content: "Real-world applications",
            type: "interactive",
            duration: 35,
          },
          {
            title: "Applications of Integration",
            content: "Using integration in practice",
            type: "interactive",
            duration: 40,
          },
        ];

        for (let i = 0; i < calculusLessons.length; i++) {
          await createLesson({
            topicId: calculusTopicId,
            title: calculusLessons[i].title,
            content: calculusLessons[i].content,
            type: calculusLessons[i].type,
            duration: calculusLessons[i].duration,
            orderIndex: i,
          });
        }
      } else if (subject.name === "Science") {
        // Science topics
        const biologyTopicId = await createTopic({
          subjectId: subject.id,
          title: "Biology",
          description: "Cell structure, genetics, evolution, and ecology",
          icon: "🧬",
          difficulty: "Intermediate",
          type: "mixed",
          estimatedTime: "5 hours",
          lessonsCount: 6,
        });

        // Biology lessons
        const biologyLessons = [
          {
            title: "Cell Structure and Function",
            content: "Study of cells and their components",
            type: "video",
            duration: 25,
          },
          {
            title: "Genetics and DNA",
            content: "Understanding heredity and genetic material",
            type: "video",
            duration: 30,
          },
          {
            title: "Evolution and Natural Selection",
            content: "Theory of evolution",
            type: "interactive",
            duration: 35,
          },
          {
            title: "Ecology and Ecosystems",
            content: "Study of organisms and their environment",
            type: "video",
            duration: 25,
          },
          {
            title: "Human Biology",
            content: "Human body systems",
            type: "interactive",
            duration: 30,
          },
          {
            title: "Biotechnology",
            content: "Modern biological applications",
            type: "video",
            duration: 20,
          },
        ];

        for (let i = 0; i < biologyLessons.length; i++) {
          await createLesson({
            topicId: biologyTopicId,
            title: biologyLessons[i].title,
            content: biologyLessons[i].content,
            type: biologyLessons[i].type,
            duration: biologyLessons[i].duration,
            orderIndex: i,
          });
        }

        const chemistryTopicId = await createTopic({
          subjectId: subject.id,
          title: "Chemistry",
          description: "Atoms, molecules, reactions, and chemical bonds",
          icon: "⚗️",
          difficulty: "Intermediate",
          type: "video",
          estimatedTime: "6 hours",
          lessonsCount: 7,
        });

        // Chemistry lessons
        const chemistryLessons = [
          {
            title: "Atomic Structure",
            content: "Study of atoms and their structure",
            type: "video",
            duration: 25,
          },
          {
            title: "Chemical Bonding",
            content: "Types of chemical bonds",
            type: "video",
            duration: 30,
          },
          {
            title: "Chemical Reactions",
            content: "Understanding chemical reactions",
            type: "interactive",
            duration: 35,
          },
          {
            title: "Periodic Table",
            content: "Organization of elements",
            type: "video",
            duration: 20,
          },
          {
            title: "Acids and Bases",
            content: "pH and chemical properties",
            type: "interactive",
            duration: 25,
          },
          {
            title: "Organic Chemistry Basics",
            content: "Introduction to organic compounds",
            type: "video",
            duration: 30,
          },
          {
            title: "Biochemistry",
            content: "Chemistry in living organisms",
            type: "interactive",
            duration: 35,
          },
        ];

        for (let i = 0; i < chemistryLessons.length; i++) {
          await createLesson({
            topicId: chemistryTopicId,
            title: chemistryLessons[i].title,
            content: chemistryLessons[i].content,
            type: chemistryLessons[i].type,
            duration: chemistryLessons[i].duration,
            orderIndex: i,
          });
        }

        const physicsTopicId = await createTopic({
          subjectId: subject.id,
          title: "Physics",
          description: "Motion, forces, energy, and waves",
          icon: "⚡",
          difficulty: "Advanced",
          type: "interactive",
          estimatedTime: "4 hours",
          lessonsCount: 5,
        });

        // Physics lessons
        const physicsLessons = [
          {
            title: "Mechanics and Motion",
            content: "Study of motion and forces",
            type: "interactive",
            duration: 30,
          },
          {
            title: "Energy and Work",
            content: "Understanding energy concepts",
            type: "video",
            duration: 25,
          },
          {
            title: "Waves and Sound",
            content: "Properties of waves and sound",
            type: "interactive",
            duration: 30,
          },
          {
            title: "Electricity and Magnetism",
            content: "Electrical and magnetic phenomena",
            type: "video",
            duration: 35,
          },
          {
            title: "Modern Physics",
            content: "Quantum mechanics and relativity",
            type: "video",
            duration: 40,
          },
        ];

        for (let i = 0; i < physicsLessons.length; i++) {
          await createLesson({
            topicId: physicsTopicId,
            title: physicsLessons[i].title,
            content: physicsLessons[i].content,
            type: physicsLessons[i].type,
            duration: physicsLessons[i].duration,
            orderIndex: i,
          });
        }
      } else if (subject.name === "Programming") {
        // Programming topics
        const javascriptTopicId = await createTopic({
          subjectId: subject.id,
          title: "JavaScript Fundamentals",
          description: "Variables, functions, objects, and DOM manipulation",
          icon: "🟨",
          difficulty: "Beginner",
          type: "interactive",
          estimatedTime: "8 hours",
          lessonsCount: 12,
        });

        // JavaScript lessons
        const javascriptLessons = [
          {
            title: "Introduction to JavaScript",
            content: "Getting started with JavaScript",
            type: "video",
            duration: 20,
          },
          {
            title: "Variables and Data Types",
            content: "Understanding variables in JS",
            type: "interactive",
            duration: 25,
          },
          {
            title: "Functions and Scope",
            content: "Working with functions",
            type: "interactive",
            duration: 30,
          },
          {
            title: "Objects and Arrays",
            content: "Data structures in JS",
            type: "video",
            duration: 25,
          },
          {
            title: "Control Structures",
            content: "Conditionals and loops",
            type: "interactive",
            duration: 30,
          },
          {
            title: "DOM Manipulation",
            content: "Interacting with web pages",
            type: "interactive",
            duration: 35,
          },
          {
            title: "Event Handling",
            content: "User interactions",
            type: "video",
            duration: 25,
          },
          {
            title: "Asynchronous JavaScript",
            content: "Promises and async/await",
            type: "interactive",
            duration: 40,
          },
          {
            title: "Error Handling",
            content: "Try-catch and error management",
            type: "video",
            duration: 20,
          },
          {
            title: "ES6+ Features",
            content: "Modern JavaScript features",
            type: "interactive",
            duration: 30,
          },
          {
            title: "Working with APIs",
            content: "Fetching data from servers",
            type: "interactive",
            duration: 35,
          },
          {
            title: "JavaScript Best Practices",
            content: "Writing clean JS code",
            type: "video",
            duration: 25,
          },
        ];

        for (let i = 0; i < javascriptLessons.length; i++) {
          await createLesson({
            topicId: javascriptTopicId,
            title: javascriptLessons[i].title,
            content: javascriptLessons[i].content,
            type: javascriptLessons[i].type,
            duration: javascriptLessons[i].duration,
            orderIndex: i,
          });
        }

        // Create JavaScript quiz
        const javascriptQuizId = await createQuiz({
          subjectId: subject.id,
          topicId: javascriptTopicId,
          title: "JavaScript Fundamentals",
          description: "Test your knowledge of JavaScript basics",
          timeLimit: 600,
        });

        const javascriptQuestions = [
          {
            question:
              "Which keyword is used to declare a variable in JavaScript?",
            options: ["var", "variable", "declare", "dim"],
            correctAnswer: 0,
            explanation:
              "In JavaScript, you can declare variables using var, let, or const keywords.",
          },
          {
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
            question: "Which of the following is NOT a JavaScript data type?",
            options: ["String", "Boolean", "Float", "Number"],
            correctAnswer: 2,
            explanation:
              "JavaScript has String, Boolean, Number, Undefined, Null, Symbol, and BigInt as data types. Float is not a separate data type; numbers can be integers or floating-point.",
          },
          {
            question: "What will be the output of: typeof null?",
            options: ["null", "undefined", "object", "number"],
            correctAnswer: 2,
            explanation:
              'In JavaScript, typeof null returns "object". This is a known bug in JavaScript that has been maintained for backward compatibility.',
          },
          {
            question:
              "Which method is used to add an element to the end of an array?",
            options: ["append()", "push()", "add()", "insert()"],
            correctAnswer: 1,
            explanation:
              "The push() method is used to add one or more elements to the end of an array in JavaScript.",
          },
        ];

        for (let i = 0; i < javascriptQuestions.length; i++) {
          await createQuizQuestion({
            quizId: javascriptQuizId,
            question: javascriptQuestions[i].question,
            options: javascriptQuestions[i].options,
            correctAnswer: javascriptQuestions[i].correctAnswer,
            explanation: javascriptQuestions[i].explanation,
            orderIndex: i,
          });
        }

        const pythonTopicId = await createTopic({
          subjectId: subject.id,
          title: "Python Programming",
          description: "Syntax, data structures, and algorithms",
          icon: "🐍",
          difficulty: "Beginner",
          type: "mixed",
          estimatedTime: "7 hours",
          lessonsCount: 10,
        });

        // Python lessons
        const pythonLessons = [
          {
            title: "Python Basics",
            content: "Introduction to Python syntax",
            type: "video",
            duration: 25,
          },
          {
            title: "Data Types and Variables",
            content: "Python data types",
            type: "interactive",
            duration: 30,
          },
          {
            title: "Control Flow",
            content: "Conditionals and loops in Python",
            type: "interactive",
            duration: 35,
          },
          {
            title: "Functions",
            content: "Creating and using functions",
            type: "video",
            duration: 30,
          },
          {
            title: "Lists and Dictionaries",
            content: "Python data structures",
            type: "interactive",
            duration: 35,
          },
          {
            title: "File Handling",
            content: "Working with files",
            type: "video",
            duration: 25,
          },
          {
            title: "Exception Handling",
            content: "Error handling in Python",
            type: "interactive",
            duration: 30,
          },
          {
            title: "Object-Oriented Programming",
            content: "Classes and objects",
            type: "video",
            duration: 40,
          },
          {
            title: "Modules and Packages",
            content: "Using Python libraries",
            type: "interactive",
            duration: 35,
          },
          {
            title: "Python Best Practices",
            content: "Writing clean Python code",
            type: "video",
            duration: 25,
          },
        ];

        for (let i = 0; i < pythonLessons.length; i++) {
          await createLesson({
            topicId: pythonTopicId,
            title: pythonLessons[i].title,
            content: pythonLessons[i].content,
            type: pythonLessons[i].type,
            duration: pythonLessons[i].duration,
            orderIndex: i,
          });
        }

        const webDevTopicId = await createTopic({
          subjectId: subject.id,
          title: "Web Development",
          description: "HTML, CSS, and responsive design",
          icon: "🌐",
          difficulty: "Beginner",
          type: "interactive",
          estimatedTime: "6 hours",
          lessonsCount: 10,
        });

        // Web Development lessons
        const webDevLessons = [
          {
            title: "HTML Fundamentals",
            content: "Basic HTML structure",
            type: "interactive",
            duration: 25,
          },
          {
            title: "CSS Basics",
            content: "Styling web pages",
            type: "interactive",
            duration: 30,
          },
          {
            title: "CSS Layouts",
            content: "Positioning and layout techniques",
            type: "video",
            duration: 35,
          },
          {
            title: "Responsive Design",
            content: "Mobile-first design",
            type: "interactive",
            duration: 40,
          },
          {
            title: "CSS Grid",
            content: "Grid layout system",
            type: "video",
            duration: 30,
          },
          {
            title: "Flexbox",
            content: "Flexible box layout",
            type: "interactive",
            duration: 35,
          },
          {
            title: "JavaScript for Web",
            content: "Client-side scripting",
            type: "interactive",
            duration: 40,
          },
          {
            title: "Web APIs",
            content: "Using browser APIs",
            type: "video",
            duration: 30,
          },
          {
            title: "Web Performance",
            content: "Optimizing web applications",
            type: "video",
            duration: 25,
          },
          {
            title: "Web Accessibility",
            content: "Making websites accessible",
            type: "interactive",
            duration: 35,
          },
        ];

        for (let i = 0; i < webDevLessons.length; i++) {
          await createLesson({
            topicId: webDevTopicId,
            title: webDevLessons[i].title,
            content: webDevLessons[i].content,
            type: webDevLessons[i].type,
            duration: webDevLessons[i].duration,
            orderIndex: i,
          });
        }
      } else if (subject.name === "English Language") {
        // English topics
        const grammarTopicId = await createTopic({
          subjectId: subject.id,
          title: "Grammar",
          description: "Parts of speech, sentence structure, and punctuation",
          icon: "📝",
          difficulty: "Intermediate",
          type: "video",
          estimatedTime: "4 hours",
          lessonsCount: 8,
        });

        // Grammar lessons
        const grammarLessons = [
          {
            title: "Parts of Speech",
            content: "Nouns, verbs, adjectives, etc.",
            type: "video",
            duration: 25,
          },
          {
            title: "Sentence Structure",
            content: "Building proper sentences",
            type: "interactive",
            duration: 30,
          },
          {
            title: "Verb Tenses",
            content: "Past, present, and future tenses",
            type: "video",
            duration: 25,
          },
          {
            title: "Subject-Verb Agreement",
            content: "Matching subjects and verbs",
            type: "interactive",
            duration: 20,
          },
          {
            title: "Punctuation Rules",
            content: "Using commas, periods, etc.",
            type: "video",
            duration: 20,
          },
          {
            title: "Capitalization",
            content: "When to use capital letters",
            type: "interactive",
            duration: 15,
          },
          {
            title: "Common Grammar Mistakes",
            content: "Avoiding frequent errors",
            type: "video",
            duration: 25,
          },
          {
            title: "Advanced Grammar",
            content: "Complex grammatical structures",
            type: "interactive",
            duration: 30,
          },
        ];

        for (let i = 0; i < grammarLessons.length; i++) {
          await createLesson({
            topicId: grammarTopicId,
            title: grammarLessons[i].title,
            content: grammarLessons[i].content,
            type: grammarLessons[i].type,
            duration: grammarLessons[i].duration,
            orderIndex: i,
          });
        }

        const literatureTopicId = await createTopic({
          subjectId: subject.id,
          title: "Literature",
          description: "Literary analysis, poetry, and prose",
          icon: "📖",
          difficulty: "Intermediate",
          type: "mixed",
          estimatedTime: "5 hours",
          lessonsCount: 6,
        });

        // Literature lessons
        const literatureLessons = [
          {
            title: "Introduction to Literature",
            content: "What is literature?",
            type: "video",
            duration: 20,
          },
          {
            title: "Poetry Analysis",
            content: "Understanding poetic devices",
            type: "interactive",
            duration: 30,
          },
          {
            title: "Prose and Fiction",
            content: "Analyzing stories and novels",
            type: "video",
            duration: 35,
          },
          {
            title: "Drama and Plays",
            content: "Understanding dramatic structure",
            type: "interactive",
            duration: 30,
          },
          {
            title: "Literary Devices",
            content: "Metaphors, similes, and more",
            type: "video",
            duration: 25,
          },
          {
            title: "Critical Analysis",
            content: "Writing literary essays",
            type: "interactive",
            duration: 40,
          },
        ];

        for (let i = 0; i < literatureLessons.length; i++) {
          await createLesson({
            topicId: literatureTopicId,
            title: literatureLessons[i].title,
            content: literatureLessons[i].content,
            type: literatureLessons[i].type,
            duration: literatureLessons[i].duration,
            orderIndex: i,
          });
        }

        const compositionTopicId = await createTopic({
          subjectId: subject.id,
          title: "Composition",
          description: "Essay writing and creative writing",
          icon: "✍️",
          difficulty: "Intermediate",
          type: "interactive",
          estimatedTime: "4 hours",
          lessonsCount: 6,
        });

        // Composition lessons
        const compositionLessons = [
          {
            title: "Essay Structure",
            content: "Introduction, body, conclusion",
            type: "video",
            duration: 25,
          },
          {
            title: "Paragraph Development",
            content: "Writing effective paragraphs",
            type: "interactive",
            duration: 30,
          },
          {
            title: "Creative Writing",
            content: "Writing stories and narratives",
            type: "interactive",
            duration: 35,
          },
          {
            title: "Argumentative Writing",
            content: "Writing persuasive essays",
            type: "video",
            duration: 30,
          },
          {
            title: "Research Writing",
            content: "Writing research papers",
            type: "interactive",
            duration: 40,
          },
          {
            title: "Editing and Revision",
            content: "Improving your writing",
            type: "video",
            duration: 25,
          },
        ];

        for (let i = 0; i < compositionLessons.length; i++) {
          await createLesson({
            topicId: compositionTopicId,
            title: compositionLessons[i].title,
            content: compositionLessons[i].content,
            type: compositionLessons[i].type,
            duration: compositionLessons[i].duration,
            orderIndex: i,
          });
        }
      } else if (subject.name === "Geography") {
        // Geography topics
        const physicalTopicId = await createTopic({
          subjectId: subject.id,
          title: "Physical Geography",
          description: "Landforms, climate, and natural processes",
          icon: "🏔️",
          difficulty: "Intermediate",
          type: "video",
          estimatedTime: "4 hours",
          lessonsCount: 6,
        });

        // Physical Geography lessons
        const physicalLessons = [
          {
            title: "Earth's Structure",
            content: "Layers of the Earth",
            type: "video",
            duration: 25,
          },
          {
            title: "Plate Tectonics",
            content: "Continental drift and plate movements",
            type: "video",
            duration: 30,
          },
          {
            title: "Landforms",
            content: "Mountains, valleys, and plains",
            type: "interactive",
            duration: 35,
          },
          {
            title: "Weather and Climate",
            content: "Atmospheric conditions",
            type: "video",
            duration: 30,
          },
          {
            title: "Ecosystems",
            content: "Natural environments",
            type: "interactive",
            duration: 25,
          },
          {
            title: "Natural Resources",
            content: "Earth's resources",
            type: "video",
            duration: 20,
          },
        ];

        for (let i = 0; i < physicalLessons.length; i++) {
          await createLesson({
            topicId: physicalTopicId,
            title: physicalLessons[i].title,
            content: physicalLessons[i].content,
            type: physicalLessons[i].type,
            duration: physicalLessons[i].duration,
            orderIndex: i,
          });
        }

        const humanTopicId = await createTopic({
          subjectId: subject.id,
          title: "Human Geography",
          description: "Population, culture, and urban development",
          icon: "🏙️",
          difficulty: "Intermediate",
          type: "mixed",
          estimatedTime: "4 hours",
          lessonsCount: 5,
        });

        // Human Geography lessons
        const humanLessons = [
          {
            title: "Population Geography",
            content: "Study of human populations",
            type: "video",
            duration: 30,
          },
          {
            title: "Cultural Geography",
            content: "Human cultures and societies",
            type: "interactive",
            duration: 35,
          },
          {
            title: "Urban Geography",
            content: "Cities and urban development",
            type: "video",
            duration: 25,
          },
          {
            title: "Economic Geography",
            content: "Economic activities and trade",
            type: "interactive",
            duration: 30,
          },
          {
            title: "Political Geography",
            content: "Boundaries and territories",
            type: "video",
            duration: 25,
          },
        ];

        for (let i = 0; i < humanLessons.length; i++) {
          await createLesson({
            topicId: humanTopicId,
            title: humanLessons[i].title,
            content: humanLessons[i].content,
            type: humanLessons[i].type,
            duration: humanLessons[i].duration,
            orderIndex: i,
          });
        }

        const regionalTopicId = await createTopic({
          subjectId: subject.id,
          title: "Regional Geography",
          description: "Study of world regions",
          icon: "🗺️",
          difficulty: "Intermediate",
          type: "interactive",
          estimatedTime: "3 hours",
          lessonsCount: 4,
        });

        // Regional Geography lessons
        const regionalLessons = [
          {
            title: "African Geography",
            content: "Geography of the African continent",
            type: "video",
            duration: 35,
          },
          {
            title: "Asian Geography",
            content: "Geography of Asia",
            type: "interactive",
            duration: 30,
          },
          {
            title: "European Geography",
            content: "Geography of Europe",
            type: "video",
            duration: 25,
          },
          {
            title: "Americas Geography",
            content: "Geography of North and South America",
            type: "interactive",
            duration: 35,
          },
        ];

        for (let i = 0; i < regionalLessons.length; i++) {
          await createLesson({
            topicId: regionalTopicId,
            title: regionalLessons[i].title,
            content: regionalLessons[i].content,
            type: regionalLessons[i].type,
            duration: regionalLessons[i].duration,
            orderIndex: i,
          });
        }
      }
    }

    console.log("Database seeded successfully");
    return true;
  } catch (error) {
    console.error("Error seeding database:", error);
    throw error;
  }
};

// Initialize database on app start
export const initializeApp = async () => {
  try {
    await initDatabase();
    console.log("Database initialized successfully");
    return true;
  } catch (error) {
    console.error("Failed to initialize database:", error);
    return false;
  }
};
