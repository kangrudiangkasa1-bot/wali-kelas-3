
export interface TeacherProfile {
  name: string;
  nip: string;
  ttl: string;
  address: string;
  contact: string;
  email: string;
  photoUrl: string;
}

export interface Attachment {
  type: 'pdf' | 'image' | 'video';
  url: string;
  name: string;
}

export interface Material {
  id: string;
  subject: string;
  title: string;
  type: 'pdf' | 'image' | 'video';
  url: string;
  date: string;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  deadline: string;
  category: 'PR' | 'Program Wali Kelas' | 'Literasi' | 'Karakter' | 'P5' | 'Kokurikuler';
  attachment?: Attachment;
}

export interface Announcement {
  id: string;
  title: string;
  content: string;
  date: string;
  priority: 'low' | 'medium' | 'high';
  attachment?: Attachment;
}

export interface GalleryItem {
  id: string;
  url: string;
  title: string;
  description: string;
}

export interface QuizQuestion {
  id: string;
  subject: string;
  question: string;
  options: string[];
  correctAnswer: number;
}

export interface GlobalState {
  profile: TeacherProfile;
  materials: Material[];
  tasks: Task[];
  announcements: Announcement[];
  gallery: GalleryItem[];
  quizzes: QuizQuestion[];
  isAdmin: boolean;
}
