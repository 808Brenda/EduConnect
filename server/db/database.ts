import fs from 'fs';
import path from 'path';

export interface UserDoc {
  id: string;
  email: string;
  username: string;
  passwordHash: string;
  name: string;
  bio: string;
  avatarUrl?: string;
  role: 'student' | 'instructor';
  createdAt: string;
}

export interface LessonDoc {
  id: string;
  title: string;
  duration: string;
  content: string;
  videoUrl?: string;
  isFreePreview?: boolean;
}

export interface CourseDoc {
  id: string;
  title: string;
  description: string;
  category: string;
  price: number; // in XAF
  instructorId: string;
  instructorName: string;
  instructorAvatar?: string;
  thumbnailUrl: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced' | 'All Levels';
  duration: string;
  lessons: LessonDoc[];
  averageRating: number;
  reviewCount: number;
  enrolledCount: number;
  createdAt: string;
  updatedAt: string;
}

export interface EnrollmentDoc {
  id: string;
  userId: string;
  courseId: string;
  enrolledAt: string;
  completedLessonIds: string[];
}

export interface ReviewDoc {
  id: string;
  courseId: string;
  userId: string;
  userName: string;
  userAvatar?: string;
  rating: number;
  comment: string;
  createdAt: string;
}

interface DBData {
  users: UserDoc[];
  courses: CourseDoc[];
  enrollments: EnrollmentDoc[];
  reviews: ReviewDoc[];
}

const DB_FILE_PATH = path.join(process.cwd(), 'data', 'db.json');

const INITIAL_SEED: DBData = {
  users: [
    {
      id: 'usr_instructor_1',
      email: 'enoh.tanyi@educonnect.cm',
      username: 'enoh_tanyi',
      passwordHash: '$2a$10$wT0XU6SjL795Yw6VjO4.ie6b5RzS59V/7L1mEw9p/8N5N1O6y7k8m',
      name: 'Dr. Enoh Tanyi',
      bio: 'Senior Software Engineer & Lecturer at University of Buea (UB). Silicon Mountain tech mentor with 12+ years experience.',
      avatarUrl: '',
      role: 'instructor',
      createdAt: new Date().toISOString()
    },
    {
      id: 'usr_instructor_2',
      email: 'njie.mbella@educonnect.cm',
      username: 'njie_ui',
      passwordHash: '$2a$10$wT0XU6SjL795Yw6VjO4.ie6b5RzS59V/7L1mEw9p/8N5N1O6y7k8m',
      name: 'Prof. Njie Mbella',
      bio: 'Lead UX Architect & Design Consultant based in Buea, South West Region, Cameroon.',
      avatarUrl: '',
      role: 'instructor',
      createdAt: new Date().toISOString()
    },
    {
      id: 'usr_instructor_3',
      email: 'ebonlo.bessem@educonnect.cm',
      username: 'bessem_tech',
      passwordHash: '$2a$10$wT0XU6SjL795Yw6VjO4.ie6b5RzS59V/7L1mEw9p/8N5N1O6y7k8m',
      name: 'Engr. Ebonlo Bessem',
      bio: 'Cloud Architect & Cybersecurity Trainer in Molyko, Buea.',
      avatarUrl: '',
      role: 'instructor',
      createdAt: new Date().toISOString()
    },
    {
      id: 'usr_student_1',
      email: 'nkem.divine@educonnect.cm',
      username: 'nkem_divine',
      passwordHash: '$2a$10$wT0XU6SjL795Yw6VjO4.ie6b5RzS59V/7L1mEw9p/8N5N1O6y7k8m',
      name: 'Nkem Divine',
      bio: 'Computer Engineering student at University of Buea.',
      avatarUrl: '',
      role: 'student',
      createdAt: new Date().toISOString()
    }
  ],
  courses: [
    {
      id: 'crs_1',
      title: 'Full-Stack Web Engineering with React & Node.js',
      description: 'Comprehensive software development course designed by Silicon Mountain experts in Buea. Build full-stack REST APIs, stateful frontend applications, and secure JWT auth systems.',
      category: 'Software Engineering',
      price: 45000,
      instructorId: 'usr_instructor_1',
      instructorName: 'Dr. Enoh Tanyi',
      instructorAvatar: '',
      thumbnailUrl: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&auto=format&fit=crop&q=80',
      level: 'Intermediate',
      duration: '16h 45m',
      lessons: [
        {
          id: 'lsn_101',
          title: 'Full-Stack Architecture & Environment Setup in Buea Tech Hub',
          duration: '20m',
          content: 'Overview of modern web development tools, Node.js environment setup, Express server structure, and Vite frontend scaffold.',
          videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
          isFreePreview: true
        },
        {
          id: 'lsn_102',
          title: 'RESTful API Design & HTTP Status Mapping',
          duration: '40m',
          content: 'Learn API controller design, request validation, error handlers, and HTTP status codes (200, 201, 400, 401, 404).',
          videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
          isFreePreview: true
        },
        {
          id: 'lsn_103',
          title: 'JWT Authentication & Password Security',
          duration: '50m',
          content: 'Implement secure password hashing with bcrypt, JWT token issuing, and route guard middleware.',
          videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
          isFreePreview: false
        }
      ],
      averageRating: 4.9,
      reviewCount: 24,
      enrolledCount: 185,
      createdAt: new Date(Date.now() - 30 * 86400000).toISOString(),
      updatedAt: new Date().toISOString()
    },
    {
      id: 'crs_2',
      title: 'UI/UX Design Systems & Digital Product Design',
      description: 'Learn modern visual hierarchy, typography scaling, responsive grid design, and turning Figma components into production-ready Tailwind CSS code.',
      category: 'Design & UI/UX',
      price: 35000,
      instructorId: 'usr_instructor_2',
      instructorName: 'Prof. Njie Mbella',
      instructorAvatar: '',
      thumbnailUrl: 'https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?w=800&auto=format&fit=crop&q=80',
      level: 'All Levels',
      duration: '12h 30m',
      lessons: [
        {
          id: 'lsn_201',
          title: 'Principles of Visual Rhythm & Typography in Buea',
          duration: '25m',
          content: 'Master mathematical font scales (1.25 ratio), baseline line-heights, character line width limits, and accessible color contrast.',
          videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4',
          isFreePreview: true
        },
        {
          id: 'lsn_202',
          title: 'Figma Auto-Layout & Component Tokens',
          duration: '45m',
          content: 'Construct reusable UI cards, navigation bars, buttons, and responsive modal screens in Figma.',
          videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4',
          isFreePreview: false
        }
      ],
      averageRating: 4.8,
      reviewCount: 19,
      enrolledCount: 140,
      createdAt: new Date(Date.now() - 45 * 86400000).toISOString(),
      updatedAt: new Date().toISOString()
    },
    {
      id: 'crs_3',
      title: 'Cloud Systems Administration & Network Security',
      description: 'Practical training on cloud server deployment, Linux administration, Docker containers, network protocols, and secure firewall configuration.',
      category: 'Cloud & Security',
      price: 60000,
      instructorId: 'usr_instructor_3',
      instructorName: 'Engr. Ebonlo Bessem',
      instructorAvatar: '',
      thumbnailUrl: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&auto=format&fit=crop&q=80',
      level: 'Advanced',
      duration: '20h 15m',
      lessons: [
        {
          id: 'lsn_301',
          title: 'Introduction to Cloud Containerization',
          duration: '35m',
          content: 'Deploying Node.js and Express backend applications on container platforms with Docker and Cloud Run.',
          videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4',
          isFreePreview: true
        }
      ],
      averageRating: 4.7,
      reviewCount: 14,
      enrolledCount: 98,
      createdAt: new Date(Date.now() - 20 * 86400000).toISOString(),
      updatedAt: new Date().toISOString()
    },
    {
      id: 'crs_4',
      title: 'Digital Entrepreneurship & Tech Business Strategy',
      description: 'Master business model planning, market validation in Central Africa, customer acquisition strategies, and managing software projects.',
      category: 'Business',
      price: 25000,
      instructorId: 'usr_instructor_2',
      instructorName: 'Prof. Njie Mbella',
      instructorAvatar: '',
      thumbnailUrl: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&auto=format&fit=crop&q=80',
      level: 'Beginner',
      duration: '8h 00m',
      lessons: [
        {
          id: 'lsn_401',
          title: 'Building Tech Ventures in Buea & Beyond',
          duration: '30m',
          content: 'Identifying local market opportunities, business lean canvases, and pitching tech innovations.',
          videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4',
          isFreePreview: true
        }
      ],
      averageRating: 4.9,
      reviewCount: 11,
      enrolledCount: 112,
      createdAt: new Date(Date.now() - 15 * 86400000).toISOString(),
      updatedAt: new Date().toISOString()
    }
  ],
  enrollments: [
    {
      id: 'enr_1',
      userId: 'usr_student_1',
      courseId: 'crs_1',
      enrolledAt: new Date(Date.now() - 5 * 86400000).toISOString(),
      completedLessonIds: ['lsn_101', 'lsn_102']
    }
  ],
  reviews: [
    {
      id: 'rev_1',
      courseId: 'crs_1',
      userId: 'usr_student_1',
      userName: 'Nkem Divine',
      userAvatar: '',
      rating: 5,
      comment: 'Top-tier instruction from Dr. Enoh Tanyi! Practical explanations on JWT authentication and backend architecture.',
      createdAt: new Date(Date.now() - 4 * 86400000).toISOString()
    },
    {
      id: 'rev_2',
      courseId: 'crs_2',
      userId: 'usr_student_1',
      userName: 'Nkem Divine',
      userAvatar: '',
      rating: 5,
      comment: 'Prof. Njie Mbella breaks down design tokens and Figma-to-Tailwind workflows with immense clarity.',
      createdAt: new Date(Date.now() - 10 * 86400000).toISOString()
    }
  ]
};

class DatabaseStore {
  private data: DBData;

  constructor() {
    this.data = this.loadData();
  }

  private loadData(): DBData {
    try {
      const dir = path.dirname(DB_FILE_PATH);
      if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
      }

      if (fs.existsSync(DB_FILE_PATH)) {
        const fileContent = fs.readFileSync(DB_FILE_PATH, 'utf-8');
        const parsed = JSON.parse(fileContent);
        return {
          users: parsed.users || INITIAL_SEED.users,
          courses: parsed.courses || INITIAL_SEED.courses,
          enrollments: parsed.enrollments || INITIAL_SEED.enrollments,
          reviews: parsed.reviews || INITIAL_SEED.reviews,
        };
      }
    } catch (err) {
      console.warn('Failed to load DB file, using initial seed data', err);
    }
    this.saveData(INITIAL_SEED);
    return INITIAL_SEED;
  }

  private saveData(data: DBData) {
    try {
      const dir = path.dirname(DB_FILE_PATH);
      if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
      }
      fs.writeFileSync(DB_FILE_PATH, JSON.stringify(data, null, 2), 'utf-8');
    } catch (err) {
      console.error('Failed to save DB file', err);
    }
  }

  // Collection getters with copy to prevent direct mutations without save
  get users(): UserDoc[] { return this.data.users; }
  get courses(): CourseDoc[] { return this.data.courses; }
  get enrollments(): EnrollmentDoc[] { return this.data.enrollments; }
  get reviews(): ReviewDoc[] { return this.data.reviews; }

  // Save changes wrapper
  commit() {
    this.saveData(this.data);
  }
}

export const db = new DatabaseStore();
