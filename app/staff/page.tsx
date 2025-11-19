'use client';

import { useAuth } from '@/hooks/use-mock-auth';
import { DocumentCard } from '@/components/staff/document-card';
import { getAssignmentsForStaff as getMockAssignments, getDocumentById as getMockDocument } from '@/lib/mock-data';
import { getStaffAssignments } from '@/lib/assignment-store';
import { getDocumentById, StoredDocument } from '@/lib/document-store';

export default function StaffPortal() {
  const { user } = useAuth();
  
  if (!user) {
    return null;
  }

  // Get both real and mock assignments
  const realAssignments = getStaffAssignments(user.id);
  const mockAssignments = getMockAssignments(user.id);
  
  // Combine both (real assignments take priority)
  const allAssignmentIds = new Set([...realAssignments.map(a => a.id), ...mockAssignments.map(a => a.id)]);
  const assignments = Array.from(allAssignmentIds).map(id => {
    const real = realAssignments.find(a => a.id === id);
    return real || mockAssignments.find(a => a.id === id)!;
  });
  
  // Sort assignments: overdue first, then by deadline
  const sortedAssignments = [...assignments].sort((a, b) => {
    const now = new Date();
    const aOverdue = new Date(a.deadline) < now && a.status !== 'passed';
    const bOverdue = new Date(b.deadline) < now && b.status !== 'passed';
    
    if (aOverdue && !bOverdue) return -1;
    if (!aOverdue && bOverdue) return 1;
    
    return new Date(a.deadline).getTime() - new Date(b.deadline).getTime();
  });

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">
          Welcome back, {user.name.split(' ')[0]}!
        </h2>
        <p className="text-muted-foreground mt-1">
          Complete your assigned training documents to stay compliant
        </p>
      </div>

      {assignments.length === 0 ? (
        <div className="flex flex-col items-center justify-center min-h-[400px] text-center">
          <div className="p-4 rounded-full bg-muted mb-4">
            <svg
              className="w-12 h-12 text-muted-foreground"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
              />
            </svg>
          </div>
          <h3 className="text-lg font-semibold">No Assignments Yet</h3>
          <p className="text-sm text-muted-foreground mt-2">
            You'll see your training documents here when they're assigned by your manager
          </p>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {sortedAssignments.map((assignment) => {
            // Try real storage first, fallback to mock
            let document: StoredDocument | null = getDocumentById(assignment.documentId);
            if (!document) {
              const mockDoc = getMockDocument(assignment.documentId);
              document = mockDoc ? (mockDoc as StoredDocument) : null;
            }
            if (!document) return null;
            
            return (
              <DocumentCard
                key={assignment.id}
                assignment={assignment}
                document={document}
              />
            );
          })}
        </div>
      )}
    </div>
  );
}
