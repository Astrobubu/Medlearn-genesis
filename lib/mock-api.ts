import { Assignment, User } from '@/types';
import { getUserByEmail, MOCK_ASSIGNMENTS, getAssignmentById } from './mock-data';

// Simulate API delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// Mock Authentication
export const mockLogin = async (email: string, password: string): Promise<User | null> => {
  await delay(800); // Simulate network delay
  
  const user = getUserByEmail(email);
  
  if (user && user.password === password) {
    // Return user without password
    const { password: _, ...userWithoutPassword } = user;
    return userWithoutPassword as User;
  }
  
  return null;
};

// Mock: Update assignment status
export const mockUpdateAssignmentStatus = async (
  assignmentId: string,
  status: Assignment['status']
): Promise<Assignment | null> => {
  await delay(300);
  
  const assignment = getAssignmentById(assignmentId);
  if (!assignment) return null;
  
  // Update in-memory assignment (in real app, this would be API call)
  assignment.status = status;
  return assignment;
};

// Mock: Submit voice recording and get AI score
export const mockSubmitRecording = async (
  assignmentId: string,
  audioBlob: Blob,
  duration: number // in seconds
): Promise<{ score: number; transcript: string; passed: boolean }> => {
  // Simulate AI processing time
  await delay(3000);
  
  const assignment = getAssignmentById(assignmentId);
  if (!assignment) {
    throw new Error('Assignment not found');
  }
  
  // Mock scoring logic based on recording duration
  // Longer recordings generally indicate better comprehension
  let baseScore = 50;
  
  // Add points based on duration (optimal 60-120 seconds)
  if (duration >= 60 && duration <= 120) {
    baseScore += 25;
  } else if (duration >= 30 && duration < 60) {
    baseScore += 15;
  } else if (duration > 120 && duration <= 180) {
    baseScore += 20;
  }
  
  // Add random variation (±15 points)
  const randomFactor = Math.floor(Math.random() * 30) - 15;
  let finalScore = Math.min(100, Math.max(0, baseScore + randomFactor));
  
  // Round to nearest integer
  finalScore = Math.round(finalScore);
  
  // Mock transcript (in real app, this would be from speech-to-text)
  const mockTranscripts = [
    "In this training, I learned about the updated protocols for patient care. The key points include proper hygiene procedures, medication administration guidelines, and emergency response protocols. It's important to follow the five rights of medication administration and always verify patient identity using two identifiers.",
    "The document covered important safety measures we need to implement. I understand the importance of hand hygiene at the five critical moments and the proper technique for both alcohol-based hand rub and soap and water methods. We must also be vigilant about fall prevention for high-risk patients.",
    "This training emphasized the critical nature of emergency responses. I learned the specific steps for code blue situations, including high-quality CPR techniques, proper AED usage, and the importance of team coordination during resuscitation efforts. Documentation is also crucial throughout the process.",
    "The main takeaways from this protocol are centered around patient safety and quality care delivery. I now understand the enhanced precautions needed for high-alert medications, the importance of independent double-checks, and how to properly document medication administration.",
  ];
  
  const transcript = mockTranscripts[Math.floor(Math.random() * mockTranscripts.length)];
  const passed = finalScore >= assignment.passThreshold;
  
  // Update assignment
  assignment.score = finalScore;
  assignment.status = passed ? 'passed' : 'failed';
  assignment.transcript = transcript;
  assignment.attempts += 1;
  
  if (passed) {
    assignment.completedAt = new Date();
  }
  
  return {
    score: finalScore,
    transcript,
    passed,
  };
};

// Mock: Create new assignment
export const mockCreateAssignment = async (
  assignmentData: Omit<Assignment, 'id' | 'createdAt' | 'status' | 'attempts'>
): Promise<Assignment> => {
  await delay(500);
  
  const newAssignment: Assignment = {
    ...assignmentData,
    id: `assign-${Date.now()}`,
    status: 'not_started',
    attempts: 0,
    createdAt: new Date(),
  };
  
  MOCK_ASSIGNMENTS.push(newAssignment);
  return newAssignment;
};

// Mock: Get dashboard stats for manager
export const mockGetDashboardStats = async (managerId: string) => {
  await delay(400);
  
  // Calculate stats from mock assignments
  const totalStaff = 10; // From MOCK_STAFF
  const totalAssignments = MOCK_ASSIGNMENTS.length;
  const completedAssignments = MOCK_ASSIGNMENTS.filter(
    a => a.status === 'passed'
  ).length;
  const overdueAssignments = MOCK_ASSIGNMENTS.filter(
    a => new Date(a.deadline) < new Date() && a.status !== 'passed'
  ).length;
  
  return {
    totalStaff,
    completionRate: Math.round((completedAssignments / totalAssignments) * 100),
    overdueCount: overdueAssignments,
    activeAssignments: totalAssignments - completedAssignments,
  };
};

// Mock: Get staff performance data
export const mockGetStaffPerformance = async (staffId: string) => {
  await delay(300);
  
  const staffAssignments = MOCK_ASSIGNMENTS.filter(a => a.staffId === staffId);
  const completed = staffAssignments.filter(a => a.status === 'passed').length;
  const failed = staffAssignments.filter(a => a.status === 'failed').length;
  const pending = staffAssignments.filter(
    a => a.status === 'not_started' || a.status === 'reading' || a.status === 'recorded'
  ).length;
  
  return {
    total: staffAssignments.length,
    completed,
    failed,
    pending,
    averageScore: staffAssignments
      .filter(a => a.score !== undefined)
      .reduce((acc, a) => acc + (a.score || 0), 0) / 
      (staffAssignments.filter(a => a.score !== undefined).length || 1),
  };
};
