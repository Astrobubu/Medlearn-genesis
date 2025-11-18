'use client';

import { use, useState } from 'react';
import { useRouter } from 'next/navigation';
import { getAssignmentById, getDocumentById } from '@/lib/mock-data';
import { VoiceRecorder } from '@/components/staff/voice-recorder';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Loader2 } from 'lucide-react';
import { mockSubmitRecording } from '@/lib/mock-api';
import { toast } from 'sonner';

export default function RecordPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const assignment = getAssignmentById(id);
  const document = assignment ? getDocumentById(assignment.documentId) : null;

  const handleSubmitRecording = async (audioBlob: Blob, duration: number) => {
    if (!assignment) return;

    setIsSubmitting(true);

    try {
      // Submit to mock AI for grading
      const result = await mockSubmitRecording(assignment.id, audioBlob, duration);
      
      toast.success('Recording submitted successfully!');
      
      // Redirect to results page
      router.push(`/staff/results/${assignment.id}`);
    } catch (error) {
      toast.error('Failed to submit recording. Please try again.');
      console.error('Submission error:', error);
      setIsSubmitting(false);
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
    <div className="max-w-3xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <Button
          variant="ghost"
          onClick={() => router.push(`/staff/document/${assignment.id}`)}
          disabled={isSubmitting}
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Document
        </Button>
      </div>

      {/* Page Title */}
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold">Voice Summary</h1>
        <p className="text-muted-foreground">
          {document.title}
        </p>
        <p className="text-sm text-muted-foreground">
          Summarize what you learned from this document
        </p>
      </div>

      {/* Voice Recorder */}
      {isSubmitting ? (
        <div className="flex flex-col items-center justify-center min-h-[400px] space-y-4">
          <Loader2 className="h-12 w-12 animate-spin text-primary" />
          <p className="text-lg font-medium">Analyzing your summary...</p>
          <p className="text-sm text-muted-foreground">
            This may take a few moments
          </p>
        </div>
      ) : (
        <VoiceRecorder onSubmit={handleSubmitRecording} isSubmitting={isSubmitting} />
      )}
    </div>
  );
}
