import { Badge } from '@/components/ui/badge';
import { AssignmentStatus } from '@/types';
import { CheckCircle2, Clock, Mic, XCircle, FileText } from 'lucide-react';

interface StatusBadgeProps {
  status: AssignmentStatus;
  score?: number;
}

export function StatusBadge({ status, score }: StatusBadgeProps) {
  const config = {
    not_started: {
      label: 'Not Started',
      className: 'bg-slate-100 text-slate-700 hover:bg-slate-100',
      icon: FileText,
    },
    reading: {
      label: 'In Progress',
      className: 'bg-blue-100 text-blue-700 hover:bg-blue-100',
      icon: Clock,
    },
    recorded: {
      label: 'Pending Review',
      className: 'bg-amber-100 text-amber-700 hover:bg-amber-100',
      icon: Mic,
    },
    passed: {
      label: score ? `Passed (${score}%)` : 'Passed',
      className: 'bg-green-100 text-green-700 hover:bg-green-100',
      icon: CheckCircle2,
    },
    failed: {
      label: score ? `Failed (${score}%)` : 'Failed - Retry',
      className: 'bg-red-100 text-red-700 hover:bg-red-100',
      icon: XCircle,
    },
  };

  const { label, className, icon: Icon } = config[status];

  return (
    <Badge className={className}>
      <Icon className="w-3 h-3 mr-1" />
      {label}
    </Badge>
  );
}
