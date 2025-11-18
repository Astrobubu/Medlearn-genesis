'use client';

import { User, Assignment } from '@/types';
import { MOCK_STAFF, MOCK_ASSIGNMENTS, getDocumentById } from '@/lib/mock-data';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Eye } from 'lucide-react';

export function StaffTable() {
  // Calculate stats for each staff member
  const staffWithStats = MOCK_STAFF.map((staff) => {
    const assignments = MOCK_ASSIGNMENTS.filter((a) => a.staffId === staff.id);
    const completed = assignments.filter((a) => a.status === 'passed').length;
    const total = assignments.length;
    const overdue = assignments.filter(
      (a) => new Date(a.deadline) < new Date() && a.status !== 'passed'
    ).length;

    return {
      ...staff,
      assigned: total,
      completed,
      overdue,
    };
  });

  return (
    <div className="rounded-md border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Staff Member</TableHead>
            <TableHead>Department</TableHead>
            <TableHead className="text-center">Assigned</TableHead>
            <TableHead className="text-center">Completed</TableHead>
            <TableHead className="text-center">Status</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {staffWithStats.map((staff) => {
            const completionRate = staff.assigned > 0
              ? Math.round((staff.completed / staff.assigned) * 100)
              : 0;
            
            let statusBadge = 'bg-green-100 text-green-700';
            let statusText = 'On Track';
            
            if (staff.overdue > 0) {
              statusBadge = 'bg-red-100 text-red-700';
              statusText = 'Overdue';
            } else if (completionRate < 50 && staff.assigned > 0) {
              statusBadge = 'bg-yellow-100 text-yellow-700';
              statusText = 'Needs Attention';
            }

            return (
              <TableRow key={staff.id}>
                <TableCell>
                  <div className="flex items-center gap-3">
                    <Avatar>
                      <AvatarImage src={staff.avatar} alt={staff.name} />
                      <AvatarFallback>
                        {staff.name.split(' ').map((n) => n[0]).join('')}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="font-medium">{staff.name}</div>
                      <div className="text-sm text-muted-foreground">
                        {staff.email}
                      </div>
                    </div>
                  </div>
                </TableCell>
                <TableCell>{staff.department}</TableCell>
                <TableCell className="text-center">
                  <Badge variant="outline">{staff.assigned}</Badge>
                </TableCell>
                <TableCell className="text-center">
                  <Badge variant="outline">
                    {staff.completed} ({completionRate}%)
                  </Badge>
                </TableCell>
                <TableCell className="text-center">
                  <Badge className={statusBadge}>{statusText}</Badge>
                </TableCell>
                <TableCell className="text-right">
                  <Button variant="ghost" size="sm">
                    <Eye className="h-4 w-4 mr-1" />
                    View Details
                  </Button>
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </div>
  );
}
