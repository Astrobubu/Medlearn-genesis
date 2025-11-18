'use client';

import { useAudioRecorder } from '@/hooks/use-audio-recorder';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Mic, Square, Play, RotateCcw } from 'lucide-react';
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
    startRecording,
    stopRecording,
    resetRecording,
  } = useAudioRecorder();

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleSubmit = () => {
    if (audioBlob) {
      onSubmit(audioBlob, recordingTime);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center space-y-8">
      {/* Microphone Button */}
      <div className="relative">
        <button
          onClick={isRecording ? stopRecording : (audioBlob ? resetRecording : startRecording)}
          disabled={isSubmitting}
          className={`
            relative w-40 h-40 rounded-full flex items-center justify-center
            transition-all duration-300 shadow-lg
            ${isRecording 
              ? 'bg-red-500 hover:bg-red-600 animate-pulse' 
              : audioBlob
              ? 'bg-green-500 hover:bg-green-600'
              : 'bg-gradient-to-br from-primary to-purple-600 hover:scale-105'
            }
            disabled:opacity-50 disabled:cursor-not-allowed
          `}
        >
          {isRecording ? (
            <Square className="w-16 h-16 text-white" fill="white" />
          ) : audioBlob ? (
            <Play className="w-16 h-16 text-white" />
          ) : (
            <Mic className="w-16 h-16 text-white" />
          )}
        </button>
        
        {/* Ripple effect when recording */}
        {isRecording && (
          <div className="absolute inset-0 rounded-full border-4 border-red-500 animate-ping opacity-75" />
        )}
      </div>

      {/* Waveform or Status */}
      <Card className="w-full max-w-md">
        <CardContent className="p-6">
          {isRecording ? (
            <div className="space-y-4">
              <WaveformAnimation />
              <div className="text-center">
                <div className="text-3xl font-bold text-primary">
                  {formatTime(recordingTime)}
                </div>
                <p className="text-sm text-muted-foreground mt-1">
                  Recording in progress...
                </p>
              </div>
            </div>
          ) : audioBlob ? (
            <div className="text-center space-y-3">
              <div className="text-2xl font-bold">
                {formatTime(recordingTime)}
              </div>
              <p className="text-sm text-muted-foreground">
                Recording completed
              </p>
              <div className="flex gap-2 justify-center pt-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={resetRecording}
                  disabled={isSubmitting}
                >
                  <RotateCcw className="h-4 w-4 mr-2" />
                  Re-record
                </Button>
                <Button
                  size="sm"
                  onClick={handleSubmit}
                  disabled={isSubmitting}
                >
                  Submit Summary
                </Button>
              </div>
            </div>
          ) : (
            <div className="text-center space-y-2">
              <p className="font-medium">Ready to Record</p>
              <p className="text-sm text-muted-foreground">
                Click the microphone to start recording your summary
              </p>
              <p className="text-xs text-muted-foreground">
                Aim for 1-2 minutes
              </p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Instructions */}
      {!isRecording && !audioBlob && (
        <div className="text-center max-w-md space-y-2">
          <h3 className="font-semibold">Recording Instructions</h3>
          <ul className="text-sm text-muted-foreground space-y-1">
            <li>• Summarize the key points from the document</li>
            <li>• Speak clearly and at a steady pace</li>
            <li>• Mention specific protocols or procedures</li>
            <li>• Keep your summary between 1-2 minutes</li>
          </ul>
        </div>
      )}
    </div>
  );
}
