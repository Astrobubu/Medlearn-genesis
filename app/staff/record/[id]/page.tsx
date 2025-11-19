'use client';

import { use, useState } from 'react';
import { useRouter } from 'next/navigation';
import { getAssignmentById as getMockAssignment, getDocumentById as getMockDocument } from '@/lib/mock-data';
import { getAssignmentById, updateAssignmentStatus, StoredAssignment } from '@/lib/assignment-store';
import { getDocumentById, StoredDocument } from '@/lib/document-store';
import { VoiceRecorder } from '@/components/staff/voice-recorder';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';
import { mockSubmitRecording } from '@/lib/mock-api';
import { toast } from 'sonner';

export default function RecordPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);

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

  const handleSubmitRecording = async (audioBlob: Blob, duration: number) => {
    if (!assignment) return;

    setIsSubmitting(true);

    try {
      // Real API: Transcribe audio using OpenAI Whisper
      toast.loading('Step 1/2: Transcribing your audio...', { id: 'submit' });
      
      // Determine file extension from blob type
      let extension = '.webm';
      if (audioBlob.type.includes('webm')) {
        extension = '.webm';
      } else if (audioBlob.type.includes('mp4')) {
        extension = '.m4a';
      } else if (audioBlob.type.includes('wav')) {
        extension = '.wav';
      } else if (audioBlob.type.includes('ogg')) {
        extension = '.ogg';
      }
      
      console.log('📤 Uploading audio:', {
        type: audioBlob.type,
        size: audioBlob.size,
        extension: extension
      });
      
      const { transcribeAudio } = await import('@/lib/api');
      const { transcription } = await transcribeAudio(audioBlob, `staff-summary${extension}`);
      
      console.log('✅ Transcription received:', transcription);
      console.log('📊 Audio duration:', duration, 'seconds');
      console.log('📝 Transcription length:', transcription.length, 'characters');
      
      toast.loading('Step 2/3: Assessing comprehension...', { id: 'submit' });
      
      // Step 2: Run comprehension assessment
      const { assessComprehension } = await import('@/lib/api');
      
      // Get the document markdown content
      const documentContent = document?.content || '';
      
      console.log('📄 Document content length:', documentContent.length, 'characters');
      console.log('🎯 Pass threshold:', assignment.passThreshold / 100);
      
      const comprehensionResults = await assessComprehension(
        documentContent,
        transcription,
        assignment.passThreshold / 100 // Convert 70 to 0.7
      );
      
      console.log('✅ Comprehension results:', comprehensionResults);
      
      toast.loading('Step 3/3: Saving results...', { id: 'submit' });
      
      // Update assignment with real results
      updateAssignmentStatus(assignment.id, comprehensionResults.passed ? 'passed' : 'failed', {
        transcript: transcription,
        score: Math.round(comprehensionResults.comprehension_score * 100),
        attempts: assignment.attempts + 1,
        completedAt: comprehensionResults.passed ? new Date() : undefined,
        comprehensionResults: comprehensionResults
      });
      
      toast.success(`Assessment complete! Score: ${comprehensionResults.score_percentage}`, { id: 'submit' });
      
      // Redirect to results page
      setTimeout(() => {
        router.push(`/staff/results/${assignment.id}`);
      }, 500);
      
    } catch (error) {
      console.error('❌ Submission error:', error);
      
      const errorMessage = (error as Error).message;
      let userMessage = 'Failed to submit recording: ' + errorMessage;
      
      // Provide more helpful error messages
      if (errorMessage.includes('network') || errorMessage.includes('fetch')) {
        userMessage = 'Network error. Please check your connection and try again.';
      } else if (errorMessage.includes('timeout')) {
        userMessage = 'Request timed out. The audio file may be too large or the server is busy.';
      } else if (errorMessage.includes('API key')) {
        userMessage = 'Server configuration error. Please contact your administrator.';
      }
      
      toast.error(userMessage, { id: 'submit' });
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
      <VoiceRecorder onSubmit={handleSubmitRecording} isSubmitting={isSubmitting} />
    </div>
  );
}
