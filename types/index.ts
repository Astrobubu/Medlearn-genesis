// User Types
export type UserRole = 'manager' | 'staff';

export interface User {
  id: string;
  name: string;
  email: string;
  password: string; // Mock only - never do this in production!
  role: UserRole;
  department: string;
  avatar?: string;
}

// Document Types
export type DocumentType = 'pdf' | 'markdown';

export interface Document {
  id: string;
  title: string;
  type: DocumentType;
  url: string; // Mock URL or base64
  content?: string; // For markdown
  createdBy: string; // User ID
  createdAt: Date;
}

// Assignment Types
export type AssignmentStatus = 'not_started' | 'reading' | 'recorded' | 'passed' | 'failed';

export interface Assignment {
  id: string;
  documentId: string;
  staffId: string;
  assignedBy: string; // Manager ID
  deadline: Date;
  passThreshold: number; // 0-100
  status: AssignmentStatus;
  score?: number;
  audioUrl?: string;
  transcript?: string;
  attempts: number;
  completedAt?: Date;
  createdAt: Date;
}

// Auth Context Types
export interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
  isAuthenticated: boolean;
}

// Stats Types for Manager Dashboard
export interface DashboardStats {
  totalStaff: number;
  completionRate: number;
  overdueCount: number;
  activeAssignments: number;
}
