'use client';

import { useAudioRecorder } from '@/hooks/use-audio-recorder';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Mic, Square, RotateCcw } from 'lucide-react';
import { WaveformAnimation } from './waveform-animation';

interface VoiceRecorderProps {
  onSubmit: (audioBlob: Blob, duration: number) => void;
  isSubmitting?: boolean;
}

export function VoiceRecorder({ onSubmit, isSubmitting }: VoiceRecorderProps) {
  const {
    isRecording,
    audioBlob,
    recordingTime,
    error,
    startRecording,
    stopRecording,
    resetRecording,
  } = useAudioRecorder();

  const handleSubmit = () => {
    if (audioBlob) {
      onSubmit(audioBlob, recordingTime);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center space-y-8 max-w-2xl mx-auto">
      {/* Error Message */}
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-800 px-4 py-3 rounded-lg text-sm w-full">
          {error}
        </div>
      )}
      
      {/* Recording Status Card */}
      <Card className="w-full">
        <CardContent className="p-8">
          {isRecording ? (
            <div className="space-y-6">
              <div className="text-center">
                <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-red-500 animate-pulse mb-4">
                  <div className="w-6 h-6 bg-white rounded-full"></div>
                </div>
                <h3 className="text-xl font-semibold text-red-600">Recording...</h3>
                <p className="text-sm text-muted-foreground mt-2">
                  Click "Stop Recording" when you're done
                </p>
              </div>
              <WaveformAnimation />
              <Button 
                onClick={stopRecording} 
                size="lg" 
                variant="destructive"
                className="w-full"
              >
                <Square className="mr-2 h-5 w-5" />
                Stop Recording
              </Button>
            </div>
          ) : audioBlob ? (
            <div className="space-y-6">
              <div className="text-center">
                <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-green-500 mb-4">
                  <svg className="w-10 h-10 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-green-600">Recording Complete!</h3>
                <p className="text-sm text-muted-foreground mt-2">
                  Ready to submit your voice summary
                </p>
              </div>
              <div className="flex gap-3">
                <Button 
                  onClick={resetRecording} 
                  variant="outline"
                  size="lg"
                  className="flex-1"
                  disabled={isSubmitting}
                >
                  <RotateCcw className="mr-2 h-4 w-4" />
                  Re-record
                </Button>
                <Button 
                  onClick={handleSubmit} 
                  size="lg"
                  className="flex-1"
                  disabled={isSubmitting}
                >
                  Submit Summary
                </Button>
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="text-center">
                <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-primary to-purple-600 mb-4">
                  <Mic className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-xl font-semibold">Ready to Record</h3>
                <p className="text-sm text-muted-foreground mt-2">
                  Click below to start recording your voice summary
                </p>
              </div>
              <Button 
                onClick={startRecording} 
                size="lg"
                className="w-full"
              >
                <Mic className="mr-2 h-5 w-5" />
                Start Recording
              </Button>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Instructions */}
      {!isRecording && !audioBlob && (
        <Card className="w-full bg-blue-50 border-blue-200">
          <CardContent className="p-6">
            <h3 className="font-semibold text-blue-900 mb-3">Recording Instructions</h3>
            <ul className="text-sm text-blue-800 space-y-2">
              <li className="flex items-start">
                <span className="mr-2">•</span>
                <span>Summarize the key points from the document</span>
              </li>
              <li className="flex items-start">
                <span className="mr-2">•</span>
                <span>Speak clearly and at a steady pace</span>
              </li>
              <li className="flex items-start">
                <span className="mr-2">•</span>
                <span>Mention specific protocols or procedures</span>
              </li>
              <li className="flex items-start">
                <span className="mr-2">•</span>
                <span>Aim for 1-2 minutes of recording</span>
              </li>
            </ul>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
