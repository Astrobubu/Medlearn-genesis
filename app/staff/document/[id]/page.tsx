'use client';

import { use, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { getAssignmentById as getMockAssignment, getDocumentById as getMockDocument } from '@/lib/mock-data';
import { getAssignmentById, updateAssignmentStatus, StoredAssignment } from '@/lib/assignment-store';
import { getDocumentById, StoredDocument } from '@/lib/document-store';
import { DocumentViewer } from '@/components/staff/document-viewer';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Mic } from 'lucide-react';
import { toast } from 'sonner';

export default function DocumentPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const router = useRouter();

  // Try real storage first, fallback to mock
  let assignment: StoredAssignment | null = getAssignmentById(id);
  let document: StoredDocument | null = assignment ? getDocumentById(assignment.documentId) : null;
  
  // Fallback to mock if not found
  if (!assignment) {
    const mockAssignment = getMockAssignment(id);
    assignment = mockAssignment ? (mockAssignment as StoredAssignment) : null;
    const mockDoc = assignment ? getMockDocument(assignment.documentId) : null;
    document = mockDoc ? (mockDoc as StoredDocument) : null;
  } else if (!document && assignment) {
    // If assignment exists but document not in storage, try mock
    const mockDoc = getMockDocument(assignment.documentId);
    document = mockDoc ? (mockDoc as StoredDocument) : null;
  }

  useEffect(() => {
    // Update assignment status to 'reading' if not started
    if (assignment && assignment.status === 'not_started') {
      updateAssignmentStatus(assignment.id, 'reading');
    }
  }, [assignment]);

  const handleProceedToRecording = async () => {
    if (!assignment) return;

    try {
      updateAssignmentStatus(assignment.id, 'reading');
      router.push(`/staff/record/${assignment.id}`);
    } catch (error) {
      toast.error('Failed to proceed. Please try again.');
    }
  };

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

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <Button
          variant="ghost"
          onClick={() => router.push('/staff')}
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back
        </Button>
        <div className="text-sm text-muted-foreground">
          Pass Threshold: {assignment.passThreshold}%
        </div>
      </div>

      {/* Document Title */}
      <div>
        <h1 className="text-3xl font-bold">{document.title}</h1>
        <p className="text-muted-foreground mt-1">
          Read the document carefully before proceeding to the voice summary
        </p>
      </div>

      {/* Document Content */}
      <DocumentViewer document={document} />

      {/* Proceed Button */}
      <div className="sticky bottom-0 py-4 bg-background border-t">
        <Button
          size="lg"
          className="w-full"
          onClick={handleProceedToRecording}
        >
          <Mic className="h-5 w-5 mr-2" />
          I've Finished Reading - Record Summary
        </Button>
      </div>
    </div>
  );
}
