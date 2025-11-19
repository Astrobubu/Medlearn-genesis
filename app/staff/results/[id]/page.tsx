'use client';

import { use } from 'react';
import { useRouter } from 'next/navigation';
import { getAssignmentById as getMockAssignment, getDocumentById as getMockDocument } from '@/lib/mock-data';
import { getAssignmentById, StoredAssignment } from '@/lib/assignment-store';
import { getDocumentById, StoredDocument } from '@/lib/document-store';
import { ResultsDisplay } from '@/components/staff/results-display';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';

export default function ResultsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const router = useRouter();

  // Try real storage first, fallback to mock
  let assignment: StoredAssignment | null = getAssignmentById(id);
  let document: StoredDocument | null = assignment ? getDocumentById(assignment.documentId) : null;
  
  if (!assignment) {
    const mockAssignment = getMockAssignment(id);
    assignment = mockAssignment ? (mockAssignment as StoredAssignment) : null;
    const mockDoc = assignment ? getMockDocument(assignment.documentId) : null;
    document = mockDoc ? (mockDoc as StoredDocument) : null;
  } else if (!document && assignment) {
    const mockDoc = getMockDocument(assignment.documentId);
    document = mockDoc ? (mockDoc as StoredDocument) : null;
  }

  if (!assignment || !document) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px]">
        <p className="text-lg text-muted-foreground">Assignment not found</p>
        <Button
          variant="outline"
          className="mt-4"
          onClick={() => router.push('/staff')}
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Portal
        </Button>
      </div>
    );
  }

  // Check if assignment has been graded
  if (!assignment.score) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px]">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mb-4"></div>
        <p className="text-lg text-muted-foreground">Processing your results...</p>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-2xl font-bold">{document.title}</h1>
        <p className="text-sm text-muted-foreground mt-1">Training Results</p>
      </div>

      {/* Results Display */}
      <ResultsDisplay assignment={assignment} documentTitle={document.title} />
    </div>
  );
}
