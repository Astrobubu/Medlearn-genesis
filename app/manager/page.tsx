'use client';

import { useEffect, useState } from 'react';
import { StatsCards } from '@/components/manager/stats-cards';
import { StaffTable } from '@/components/manager/staff-table';
import { Button } from '@/components/ui/button';
import { Plus, Upload } from 'lucide-react';
import { mockGetDashboardStats } from '@/lib/mock-api';
import { DashboardStats } from '@/types';
import { useAuth } from '@/hooks/use-mock-auth';
import { UploadDocumentDialog } from '@/components/manager/upload-document-dialog';
import { AssignDocumentDialog } from '@/components/manager/assign-document-dialog';

export default function ManagerDashboard() {
  const { user } = useAuth();
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [uploadDialogOpen, setUploadDialogOpen] = useState(false);
  const [assignDialogOpen, setAssignDialogOpen] = useState(false);

  useEffect(() => {
    const fetchStats = async () => {
      if (user) {
        const data = await mockGetDashboardStats(user.id);
        setStats(data);
        setIsLoading(false);
      }
    };

    fetchStats();
  }, [user]);

  if (isLoading || !stats) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Dashboard</h2>
          <p className="text-muted-foreground">
            Monitor staff training compliance and progress
          </p>
        </div>
        <div className="flex gap-2">
          <Button onClick={() => setUploadDialogOpen(true)} variant="default">
            <Upload className="h-4 w-4 mr-2" />
            Upload Document
          </Button>
          <Button onClick={() => setAssignDialogOpen(true)} variant="outline">
            <Plus className="h-4 w-4 mr-2" />
            Assign Document
          </Button>
        </div>
      </div>

      <StatsCards stats={stats} />

      <div className="space-y-4">
        <h3 className="text-xl font-semibold">Staff Overview</h3>
        <StaffTable />
      </div>

      <UploadDocumentDialog 
        open={uploadDialogOpen} 
        onOpenChange={setUploadDialogOpen}
      />

      <AssignDocumentDialog 
        open={assignDialogOpen} 
        onOpenChange={setAssignDialogOpen}
      />
    </div>
  );
}
