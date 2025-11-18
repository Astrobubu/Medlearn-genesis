'use client';

import { useEffect, useState } from 'react';
import { formatDistanceToNow } from 'date-fns';
import { Calendar, AlertCircle } from 'lucide-react';

interface DeadlineCountdownProps {
  deadline: Date;
}

export function DeadlineCountdown({ deadline }: DeadlineCountdownProps) {
  const [timeRemaining, setTimeRemaining] = useState('');
  const [isOverdue, setIsOverdue] = useState(false);

  useEffect(() => {
    const updateCountdown = () => {
      const now = new Date();
      const deadlineDate = new Date(deadline);
      const overdue = deadlineDate < now;
      
      setIsOverdue(overdue);
      
      if (overdue) {
        setTimeRemaining(`Overdue by ${formatDistanceToNow(deadlineDate)}`);
      } else {
        setTimeRemaining(`Due in ${formatDistanceToNow(deadlineDate)}`);
      }
    };

    updateCountdown();
    const interval = setInterval(updateCountdown, 60000); // Update every minute

    return () => clearInterval(interval);
  }, [deadline]);

  return (
    <div className={`flex items-center text-sm ${isOverdue ? 'text-destructive' : 'text-muted-foreground'}`}>
      {isOverdue ? (
        <AlertCircle className="w-4 h-4 mr-1" />
      ) : (
        <Calendar className="w-4 h-4 mr-1" />
      )}
      <span className={isOverdue ? 'font-semibold' : ''}>{timeRemaining}</span>
    </div>
  );
}
