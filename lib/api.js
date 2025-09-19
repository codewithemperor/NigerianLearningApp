// API Services Configuration
export const apiServices = {
  khanAcademy: {
    baseUrl: 'https://www.khanacademy.org/api/v1',
    endpoints: {
      subjects: '/topic-tree',
      exercises: '/exercises',
      videos: '/videos',
      articles: '/articles'
    },
    headers: {
      'Content-Type': 'application/json',
    }
  },
  freeCodeCamp: {
    baseUrl: 'https://api.freecodecamp.org',
    endpoints: {
      curriculum: '/curriculum',
      challenges: '/challenges'
    },
    headers: {
      'Content-Type': 'application/json',
    }
  },
  openStax: {
    baseUrl: 'https://openstax.org/api',
    endpoints: {
      books: '/books',
      chapters: '/chapters',
      sections: '/sections'
    },
    headers: {
      'Content-Type': 'application/json',
    }
  },
  coursera: {
    baseUrl: 'https://api.coursera.org/api/courses.v1',
    endpoints: {
      courses: '?q=search&limit=20',
      ondemand: '/ondemand/courses'
    },
    headers: {
      'Content-Type': 'application/json',
    }
  },
  edx: {
    baseUrl: 'https://courses.edx.org/api/courses/v1',
    endpoints: {
      courses: '?search=',
      programs: '/programs'
    },
    headers: {
      'Content-Type': 'application/json',
    }
  }
};

// Mock data for development (since we can't access real APIs without authentication)
export const mockApiData = {
  khanAcademy: {
    subjects: [
      {
        id: 'math',
        title: 'Mathematics',
        description: 'From basic arithmetic to advanced calculus',
        icon: '📊',
        progress: 65,
        topics: [
          {
            id: 'algebra',
            title: 'Algebra',
            description: 'Variables, expressions, equations, and functions',
            lessons: [
              {
                id: 'variables-intro',
                title: 'Introduction to Variables',
                content: 'In algebra, a variable is a symbol that represents an unknown quantity...',
                type: 'video',
                duration: '15 min'
              },
              {
                id: 'linear-equations',
                title: 'Linear Equations',
                content: 'Learn to solve equations with one variable...',
                type: 'interactive',
                duration: '20 min'
              }
            ]
          }
        ]
      },
      {
        id: 'science',
        title: 'Science',
        description: 'Biology, chemistry, physics, and more',
        icon: '🔬',
        progress: 45,
        topics: [
          {
            id: 'biology',
            title: 'Biology',
            description: 'The study of living organisms',
            lessons: [
              {
                id: 'cell-structure',
                title: 'Cell Structure',
                content: 'Cells are the basic building blocks of life...',
                type: 'video',
                duration: '18 min'
              }
            ]
          }
        ]
      }
    ]
  },
  freeCodeCamp: {
    subjects: [
      {
        id: 'web-dev',
        title: 'Web Development',
        description: 'HTML, CSS, JavaScript, and more',
        icon: '💻',
        progress: 30,
        topics: [
          {
            id: 'responsive-web',
            title: 'Responsive Web Design',
            description: 'Build websites that work on all devices',
            lessons: [
              {
                id: 'html-css',
                title: 'HTML and CSS',
                content: 'Learn the building blocks of web development...',
                type: 'interactive',
                duration: '25 min'
              }
            ]
          }
        ]
      }
    ]
  }
};

// API Service Class
class ApiService {
  constructor(serviceName) {
    this.service = apiServices[serviceName];
    this.serviceName = serviceName;
  }

  async request(endpoint, options = {}) {
    try {
      const url = `${this.service.baseUrl}${endpoint}`;
      const response = await fetch(url, {
        headers: this.service.headers,
        ...options
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error(`API Error (${this.serviceName}):`, error);
      // Fallback to mock data for development
      return this.getMockData(endpoint);
    }
  }

  getMockData(endpoint) {
    // Return mock data based on endpoint
    if (endpoint.includes('subjects') || endpoint.includes('topic-tree')) {
      return mockApiData[this.serviceName]?.subjects || [];
    }
    return [];
  }

  // Specific API methods
  async getSubjects() {
    return this.request(this.service.endpoints.subjects);
  }

  async getExercises() {
    return this.request(this.service.endpoints.exercises);
  }

  async getVideos() {
    return this.request(this.service.endpoints.videos);
  }

  async getArticles() {
    return this.request(this.service.endpoints.articles);
  }
}

// Export API service instances
export const khanAcademyApi = new ApiService('khanAcademy');
export const freeCodeCampApi = new ApiService('freeCodeCamp');
export const openStaxApi = new ApiService('openStax');
export const courseraApi = new ApiService('coursera');
export const edxApi = new ApiService('edx');

// Content aggregation service
export class ContentAggregator {
  static async getAllSubjects() {
    try {
      const [khanSubjects, fccSubjects] = await Promise.all([
        khanAcademyApi.getSubjects(),
        freeCodeCampApi.getSubjects()
      ]);

      return [
        ...khanSubjects.map(subject => ({ ...subject, source: 'Khan Academy' })),
        ...fccSubjects.map(subject => ({ ...subject, source: 'freeCodeCamp' }))
      ];
    } catch (error) {
      console.error('Error aggregating subjects:', error);
      return [];
    }
  }

  static async searchContent(query) {
    try {
      const allSubjects = await this.getAllSubjects();
      
      const results = [];
      allSubjects.forEach(subject => {
        if (subject.title.toLowerCase().includes(query.toLowerCase()) ||
            subject.description.toLowerCase().includes(query.toLowerCase())) {
          results.push(subject);
        }
        
        subject.topics?.forEach(topic => {
          if (topic.title.toLowerCase().includes(query.toLowerCase()) ||
              topic.description.toLowerCase().includes(query.toLowerCase())) {
            results.push({
              ...topic,
              subject: subject.title,
              source: subject.source
            });
          }
        });
      });

      return results;
    } catch (error) {
      console.error('Error searching content:', error);
      return [];
    }
  }
}

export default ApiService;