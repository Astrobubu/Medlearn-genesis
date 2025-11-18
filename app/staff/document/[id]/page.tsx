'use client';

import { use, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { getAssignmentById, getDocumentById } from '@/lib/mock-data';
import { DocumentViewer } from '@/components/staff/document-viewer';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { ArrowLeft, Mic } from 'lucide-react';
import { mockUpdateAssignmentStatus } from '@/lib/mock-api';
import { toast } from 'sonner';

export default function DocumentPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const router = useRouter();
  const [readingProgress, setReadingProgress] = useState(0);
  const [canProceed, setCanProceed] = useState(false);

  const assignment = getAssignmentById(id);
  const document = assignment ? getDocumentById(assignment.documentId) : null;

  useEffect(() => {
    // Update assignment status to 'reading' if not started
    if (assignment && assignment.status === 'not_started') {
      mockUpdateAssignmentStatus(assignment.id, 'reading');
    }

    // Simulate reading progress
    const interval = setInterval(() => {
      setReadingProgress((prev) => {
        if (prev >= 100) {
          setCanProceed(true);
          clearInterval(interval);
          return 100;
        }
        return prev + 10;
      });
    }, 3000); // Increment every 3 seconds

    return () => clearInterval(interval);
  }, [assignment]);

  const handleProceedToRecording = async () => {
    if (!assignment) return;

    try {
      await mockUpdateAssignmentStatus(assignment.id, 'reading');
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

      {/* Reading Progress */}
      <div className="space-y-2">
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">Reading Progress</span>
          <span className="font-semibold">{readingProgress}%</span>
        </div>
        <Progress value={readingProgress} className="h-2" />
        {!canProceed && (
          <p className="text-xs text-muted-foreground">
            Please read through the entire document (progress will auto-advance)
          </p>
        )}
      </div>

      {/* Document Content */}
      <DocumentViewer document={document} />

      {/* Proceed Button */}
      <div className="sticky bottom-0 py-4 bg-background border-t">
        <Button
          size="lg"
          className="w-full"
          disabled={!canProceed}
          onClick={handleProceedToRecording}
        >
          <Mic className="h-5 w-5 mr-2" />
          I've Finished Reading - Record Summary
        </Button>
      </div>
    </div>
  );
}
