'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Confetti from 'react-confetti';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { CheckCircle2, XCircle, RotateCcw, Home } from 'lucide-react';
import { Assignment } from '@/types';

interface ResultsDisplayProps {
  assignment: Assignment;
  documentTitle: string;
}

export function ResultsDisplay({ assignment, documentTitle }: ResultsDisplayProps) {
  const router = useRouter();
  const [showConfetti, setShowConfetti] = useState(false);
  const [windowSize, setWindowSize] = useState({ width: 0, height: 0 });

  const passed = assignment.status === 'passed';
  const score = assignment.score || 0;

  useEffect(() => {
    // Set window size for confetti
    setWindowSize({
      width: window.innerWidth,
      height: window.innerHeight,
    });

    // Show confetti if passed
    if (passed) {
      setShowConfetti(true);
      const timer = setTimeout(() => setShowConfetti(false), 5000);
      return () => clearTimeout(timer);
    }
  }, [passed]);

  // Calculate circle progress
  const circumference = 2 * Math.PI * 88;
  const offset = circumference - (score / 100) * circumference;

  return (
    <div className="flex flex-col items-center justify-center min-h-[600px] space-y-8">
      {showConfetti && (
        <Confetti
          width={windowSize.width}
          height={windowSize.height}
          recycle={false}
          numberOfPieces={500}
        />
      )}

      {/* Score Circle */}
      <div className="relative w-56 h-56">
        <svg className="transform -rotate-90 w-full h-full">
          {/* Background circle */}
          <circle
            cx="112"
            cy="112"
            r="88"
            stroke="currentColor"
            strokeWidth="12"
            fill="none"
            className="text-muted"
          />
          {/* Progress circle */}
          <circle
            cx="112"
            cy="112"
            r="88"
            stroke="currentColor"
            strokeWidth="12"
            fill="none"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            className={passed ? 'text-green-500' : 'text-red-500'}
            style={{
              transition: 'stroke-dashoffset 1s ease-in-out',
            }}
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-5xl font-bold leading-none tracking-tight">{score}%</span>
        </div>
      </div>

      {/* Result Message */}
      <div className="text-center space-y-2 max-w-md">
        <h2 className={`text-3xl font-bold ${passed ? 'text-green-600' : 'text-red-600'}`}>
          {passed ? 'Excellent Work!' : 'Almost There!'}
        </h2>
        <p className="text-lg text-muted-foreground">
          {passed
            ? 'You\'ve successfully completed this training module.'
            : 'You\'re close! Review the material and try again.'}
        </p>
      </div>

      {/* Comprehension Details */}
      {(assignment as any).comprehensionResults && (
        <div className="w-full max-w-2xl space-y-4">
          {/* Key Points Covered */}
          {(assignment as any).comprehensionResults.key_points_covered?.length > 0 && (
            <Card className="bg-green-50 border-green-200">
              <CardContent className="p-6">
                <h3 className="font-semibold text-green-900 mb-3 flex items-center">
                  <CheckCircle2 className="h-5 w-5 mr-2" />
                  Key Points You Covered ({(assignment as any).comprehensionResults.key_points_covered.length})
                </h3>
                <ul className="space-y-2">
                  {(assignment as any).comprehensionResults.key_points_covered.map((point: string, i: number) => (
                    <li key={i} className="text-sm text-green-800 flex items-start">
                      <span className="text-green-600 mr-2">✓</span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          )}

          {/* Missing Points */}
          {(assignment as any).comprehensionResults.missing_points?.length > 0 && (
            <Card className="bg-red-50 border-red-200">
              <CardContent className="p-6">
                <h3 className="font-semibold text-red-900 mb-3 flex items-center">
                  <XCircle className="h-5 w-5 mr-2" />
                  Points to Review ({(assignment as any).comprehensionResults.missing_points.length})
                </h3>
                <ul className="space-y-2">
                  {(assignment as any).comprehensionResults.missing_points.map((point: string, i: number) => (
                    <li key={i} className="text-sm text-red-800 flex items-start">
                      <span className="text-red-600 mr-2">✗</span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          )}

          {/* Detailed Feedback */}
          {(assignment as any).comprehensionResults.detailed_feedback && (
            <Card className="bg-blue-50 border-blue-200">
              <CardContent className="p-6">
                <h3 className="font-semibold text-blue-900 mb-3">AI Feedback</h3>
                <p className="text-sm text-blue-800 leading-relaxed">
                  {(assignment as any).comprehensionResults.detailed_feedback}
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      )}

      {/* Transcript Card */}
      {assignment.transcript && (
        <Card className="w-full max-w-2xl">
          <CardContent className="p-6">
            <h3 className="font-semibold mb-2">Your Summary Transcript</h3>
            <p className="text-sm text-muted-foreground italic">
              "{assignment.transcript}"
            </p>
          </CardContent>
        </Card>
      )}

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 text-center">
        <div>
          <div className="text-2xl font-bold">{score}%</div>
          <div className="text-xs text-muted-foreground">Your Score</div>
        </div>
        <div>
          <div className="text-2xl font-bold">{assignment.passThreshold}%</div>
          <div className="text-xs text-muted-foreground">Required</div>
        </div>
        <div>
          <div className="text-2xl font-bold">{assignment.attempts}</div>
          <div className="text-xs text-muted-foreground">Attempts</div>
        </div>
      </div>

      {/* Actions */}
      <div className="flex gap-3">
        {passed ? (
          <Button size="lg" onClick={() => router.push('/staff')}>
            <Home className="h-5 w-5 mr-2" />
            Back to Dashboard
          </Button>
        ) : (
          <>
            <Button
              size="lg"
              variant="outline"
              onClick={() => router.push('/staff')}
            >
              <Home className="h-5 w-5 mr-2" />
              Dashboard
            </Button>
            <Button
              size="lg"
              onClick={() => router.push(`/staff/document/${assignment.id}`)}
            >
              <RotateCcw className="h-5 w-5 mr-2" />
              Try Again
            </Button>
          </>
        )}
      </div>

      {/* Encouragement for failures */}
      {!passed && (
        <Card className="w-full max-w-md bg-amber-50 border-amber-200">
          <CardContent className="p-4">
            <p className="text-sm text-amber-900">
              <strong>Tip:</strong> Review the document carefully, focusing on key protocols,
              procedures, and requirements. Take your time to understand the material before
              recording your summary.
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
