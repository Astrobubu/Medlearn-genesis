'use client';

import { useState, useRef, useCallback } from 'react';

export function useAudioRecorder() {
  const [isRecording, setIsRecording] = useState(false);
  const [audioBlob, setAudioBlob] = useState<Blob | null>(null);
  const [recordingTime, setRecordingTime] = useState(0);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const startRecording = useCallback(async () => {
    try {
      setError(null);
      
      // REAL audio recording - Request microphone access
      const stream = await navigator.mediaDevices.getUserMedia({ 
        audio: {
          echoCancellation: true,
          noiseSuppression: true,
          sampleRate: 44100
        } 
      });
      
      streamRef.current = stream;
      chunksRef.current = [];
      
      // Create MediaRecorder with format supported by OpenAI
      let mimeType = 'audio/webm';
      let mediaRecorder: MediaRecorder;
      
      // Try different formats in order of preference
      if (MediaRecorder.isTypeSupported('audio/webm;codecs=opus')) {
        mimeType = 'audio/webm;codecs=opus';
        mediaRecorder = new MediaRecorder(stream, { mimeType });
      } else if (MediaRecorder.isTypeSupported('audio/webm')) {
        mimeType = 'audio/webm';
        mediaRecorder = new MediaRecorder(stream, { mimeType });
      } else if (MediaRecorder.isTypeSupported('audio/mp4')) {
        mimeType = 'audio/mp4';
        mediaRecorder = new MediaRecorder(stream, { mimeType });
      } else {
        // Fallback to default
        mediaRecorder = new MediaRecorder(stream);
        mimeType = 'audio/webm'; // Assume webm as default
      }
      
      console.log('🎙️ Recording with mimeType:', mimeType);
      mediaRecorderRef.current = mediaRecorder;
      
      // Collect audio data
      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          chunksRef.current.push(event.data);
        }
      };
      
      // Handle recording stop
      mediaRecorder.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: mimeType });
        console.log('✅ Audio blob created:', {
          type: blob.type,
          size: blob.size,
          sizeKB: (blob.size / 1024).toFixed(2) + ' KB'
        });
        setAudioBlob(blob);
        
        const url = URL.createObjectURL(blob);
        setAudioUrl(url);
        
        // Stop all tracks
        if (streamRef.current) {
          streamRef.current.getTracks().forEach(track => track.stop());
          streamRef.current = null;
        }
      };
      
      // Start recording
      mediaRecorder.start();
      setIsRecording(true);
      setRecordingTime(0);
      
      // Start timer
      timerRef.current = setInterval(() => {
        setRecordingTime((prev) => prev + 1);
      }, 1000);
      
    } catch (error) {
      console.error('Error starting recording:', error);
      setError('Could not access microphone. Please check permissions.');
      setIsRecording(false);
    }
  }, []);

  const stopRecording = useCallback(() => {
    console.log('🛑 stopRecording() called');
    console.log('📊 mediaRecorderRef.current exists:', !!mediaRecorderRef.current);
    
    if (!mediaRecorderRef.current) {
      console.log('❌ No media recorder found');
      return;
    }

    console.log('📊 Media recorder state:', mediaRecorderRef.current.state);
    console.log('📊 Timer exists:', !!timerRef.current);
    
    // Clear timer FIRST
    if (timerRef.current) {
      console.log('⏹️ Clearing timer...');
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    
    // Stop MediaRecorder
    if (mediaRecorderRef.current.state === 'recording') {
      console.log('⏹️ Stopping media recorder (state: recording)...');
      try {
        mediaRecorderRef.current.stop();
        console.log('✅ Media recorder stopped successfully');
      } catch (error) {
        console.error('❌ Error stopping recorder:', error);
      }
    } else {
      console.log('⚠️ Media recorder not in recording state:', mediaRecorderRef.current.state);
    }
    
    // Update state
    console.log('⏹️ Setting isRecording to false...');
    setIsRecording(false);
    
  }, []); // Remove isRecording dependency to avoid stale closure

  const resetRecording = useCallback(() => {
    if (audioUrl) {
      URL.revokeObjectURL(audioUrl);
    }
    setAudioBlob(null);
    setAudioUrl(null);
    setRecordingTime(0);
    setError(null);
    chunksRef.current = [];
  }, [audioUrl]);

  return {
    isRecording,
    audioBlob,
    audioUrl,
    recordingTime,
    error,
    startRecording,
    stopRecording,
    resetRecording,
  };
}
