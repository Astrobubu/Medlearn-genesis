'use client';

import { useRouter } from 'next/navigation';
import { Assignment, Document } from '@/types';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { StatusBadge } from '@/components/shared/status-badge';
import { DeadlineCountdown } from '@/components/shared/deadline-countdown';
import { FileText, PlayCircle, RotateCcw, CheckCircle } from 'lucide-react';

interface DocumentCardProps {
  assignment: Assignment;
  document: Document;
}

export function DocumentCard({ assignment, document }: DocumentCardProps) {
  const router = useRouter();

  const getButtonConfig = () => {
    switch (assignment.status) {
      case 'not_started':
        return {
          label: 'Start Reading',
          icon: PlayCircle,
          variant: 'default' as const,
          onClick: () => router.push(`/staff/document/${assignment.id}`),
        };
      case 'reading':
        return {
          label: 'Continue Reading',
          icon: FileText,
          variant: 'default' as const,
          onClick: () => router.push(`/staff/document/${assignment.id}`),
        };
      case 'recorded':
        return {
          label: 'View Status',
          icon: FileText,
          variant: 'secondary' as const,
          onClick: () => router.push(`/staff/results/${assignment.id}`),
        };
      case 'passed':
        return {
          label: 'View Results',
          icon: CheckCircle,
          variant: 'outline' as const,
          onClick: () => router.push(`/staff/results/${assignment.id}`),
        };
      case 'failed':
        return {
          label: 'Retry',
          icon: RotateCcw,
          variant: 'destructive' as const,
          onClick: () => router.push(`/staff/document/${assignment.id}`),
        };
    }
  };

  const buttonConfig = getButtonConfig();
  const Icon = buttonConfig.icon;

  return (
    <Card className="hover:shadow-lg transition-shadow cursor-pointer group">
      <CardHeader>
        <div className="flex justify-between items-start gap-4">
          <CardTitle className="text-lg leading-tight group-hover:text-primary transition-colors">
            {document.title}
          </CardTitle>
          <StatusBadge status={assignment.status} score={assignment.score} />
        </div>
      </CardHeader>
      
      <CardContent className="space-y-3">
        <DeadlineCountdown deadline={assignment.deadline} />
        
        {assignment.score !== undefined && (
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Score</span>
              <span className="font-semibold">{assignment.score}%</span>
            </div>
            <Progress value={assignment.score} className="h-2" />
          </div>
        )}
        
        {assignment.attempts > 0 && (
          <div className="text-sm text-muted-foreground">
            Attempts: {assignment.attempts}
          </div>
        )}
        
        <div className="text-xs text-muted-foreground">
          Pass Threshold: {assignment.passThreshold}%
        </div>
      </CardContent>
      
      <CardFooter>
        <Button
          className="w-full"
          variant={buttonConfig.variant}
          onClick={buttonConfig.onClick}
        >
          <Icon className="h-4 w-4 mr-2" />
          {buttonConfig.label}
        </Button>
      </CardFooter>
    </Card>
  );
}
