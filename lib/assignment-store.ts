/**
 * Assignment Storage System
 * Manages staff assignments linked to uploaded documents
 */

import { Assignment } from '@/types';

const ASSIGNMENTS_KEY = 'medlearn_assignments';

export interface StoredAssignment extends Assignment {
  comprehensionResults?: {
    comprehension_score: number;
    passed: boolean;
    score_percentage: string;
    key_points_covered: string[];
    missing_points: string[];
    detailed_feedback: string;
  };
}

// Get all assignments
export function getAllAssignments(): StoredAssignment[] {
  if (typeof window === 'undefined') return [];
  
  const stored = localStorage.getItem(ASSIGNMENTS_KEY);
  if (!stored) return [];
  
  try {
    const assignments = JSON.parse(stored);
    // Convert date strings back to Date objects
    return assignments.map((a: any) => ({
      ...a,
      deadline: new Date(a.deadline),
      createdAt: new Date(a.createdAt),
      completedAt: a.completedAt ? new Date(a.completedAt) : undefined
    }));
  } catch (e) {
    console.error('Error parsing assignments:', e);
    return [];
  }
}

// Get assignments for a specific staff member
export function getStaffAssignments(staffId: string): StoredAssignment[] {
  return getAllAssignments().filter(a => a.staffId === staffId);
}

// Get assignment by ID
export function getAssignmentById(id: string): StoredAssignment | null {
  const assignments = getAllAssignments();
  return assignments.find(a => a.id === id) || null;
}

// Save assignment
export function saveAssignment(assignment: StoredAssignment): void {
  const assignments = getAllAssignments();
  
  // Check if assignment already exists
  const existingIndex = assignments.findIndex(a => a.id === assignment.id);
  
  if (existingIndex >= 0) {
    // Update existing
    assignments[existingIndex] = assignment;
  } else {
    // Add new
    assignments.push(assignment);
  }
  
  localStorage.setItem(ASSIGNMENTS_KEY, JSON.stringify(assignments));
  console.log('✅ Assignment saved:', assignment.id);
}

// Update assignment status
export function updateAssignmentStatus(
  id: string, 
  status: Assignment['status'],
  additionalData?: Partial<StoredAssignment>
): void {
  const assignment = getAssignmentById(id);
  if (!assignment) return;
  
  assignment.status = status;
  
  // Merge additional data
  if (additionalData) {
    Object.assign(assignment, additionalData);
  }
  
  saveAssignment(assignment);
}

// Delete assignment
export function deleteAssignment(id: string): void {
  const assignments = getAllAssignments();
  const filtered = assignments.filter(a => a.id !== id);
  localStorage.setItem(ASSIGNMENTS_KEY, JSON.stringify(filtered));
  console.log('🗑️ Assignment deleted:', id);
}

// Clear all assignments (for testing)
export function clearAllAssignments(): void {
  localStorage.removeItem(ASSIGNMENTS_KEY);
  console.log('🗑️ All assignments cleared');
}
