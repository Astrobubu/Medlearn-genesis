'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { toast } from 'sonner';
import { getAllDocuments } from '@/lib/document-store';
import { saveAssignment } from '@/lib/assignment-store';
import { MOCK_STAFF } from '@/lib/mock-data';

interface AssignDocumentDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function AssignDocumentDialog({ open, onOpenChange }: AssignDocumentDialogProps) {
  const [selectedDocument, setSelectedDocument] = useState('');
  const [selectedStaff, setSelectedStaff] = useState('');
  const [passThreshold, setPassThreshold] = useState('70');
  const [deadlineDays, setDeadlineDays] = useState('7');
  const [submitting, setSubmitting] = useState(false);

  const documents = getAllDocuments();
  const staffMembers = MOCK_STAFF.filter(s => s.role === 'staff');

  const handleSubmit = async () => {
    if (!selectedDocument || !selectedStaff) {
      toast.error('Please select both a document and staff member');
      return;
    }

    const threshold = parseInt(passThreshold);
    if (threshold < 1 || threshold > 100) {
      toast.error('Pass threshold must be between 1 and 100');
      return;
    }

    const days = parseInt(deadlineDays);
    if (days < 1) {
      toast.error('Deadline must be at least 1 day');
      return;
    }

    setSubmitting(true);

    try {
      const deadline = new Date();
      deadline.setDate(deadline.getDate() + days);

      const newAssignment = {
        id: `assign-${Date.now()}`,
        documentId: selectedDocument,
        staffId: selectedStaff,
        assignedBy: 'manager-1', // TODO: Get from auth context
        deadline: deadline,
        passThreshold: threshold,
        status: 'not_started' as const,
        attempts: 0,
        createdAt: new Date()
      };

      saveAssignment(newAssignment);

      const doc = documents.find(d => d.id === selectedDocument);
      const staff = staffMembers.find(s => s.id === selectedStaff);

      toast.success(`Assigned "${doc?.title}" to ${staff?.name}!`);

      // Reset form
      setSelectedDocument('');
      setSelectedStaff('');
      setPassThreshold('70');
      setDeadlineDays('7');
      
      onOpenChange(false);
    } catch (error) {
      console.error('Assignment error:', error);
      toast.error('Failed to create assignment');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Assign Training Document</DialogTitle>
          <DialogDescription>
            Assign a document to a staff member with a deadline and pass threshold.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">
          {/* Document Selection */}
          <div className="space-y-2">
            <Label htmlFor="document">Training Document</Label>
            <Select value={selectedDocument} onValueChange={setSelectedDocument}>
              <SelectTrigger id="document" className="w-full">
                <SelectValue placeholder="Select a document" />
              </SelectTrigger>
              <SelectContent className="max-w-[90vw] w-full">
                {documents.length === 0 ? (
                  <div className="p-4 text-sm text-muted-foreground text-center">
                    No documents uploaded yet. Upload a PDF first.
                  </div>
                ) : (
                  documents.map(doc => (
                    <SelectItem 
                      key={doc.id} 
                      value={doc.id}
                      className="max-w-full"
                    >
                      <div className="flex items-center justify-between gap-2 max-w-full">
                        <span className="truncate flex-1">
                          {doc.title}
                        </span>
                        <span className="text-muted-foreground text-xs shrink-0">
                          ({doc.metadata?.pages || 0} pages)
                        </span>
                      </div>
                    </SelectItem>
                  ))
                )}
              </SelectContent>
            </Select>
          </div>

          {/* Staff Selection */}
          <div className="space-y-2">
            <Label htmlFor="staff">Staff Member</Label>
            <Select value={selectedStaff} onValueChange={setSelectedStaff}>
              <SelectTrigger id="staff" className="w-full">
                <SelectValue placeholder="Select a staff member" />
              </SelectTrigger>
              <SelectContent className="max-w-[90vw] w-full">
                {staffMembers.map(staff => (
                  <SelectItem 
                    key={staff.id} 
                    value={staff.id}
                    className="max-w-full"
                  >
                    <div className="flex items-center gap-2 max-w-full">
                      <span className="truncate flex-1">{staff.name}</span>
                      <span className="text-muted-foreground text-xs shrink-0">- {staff.department}</span>
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Pass Threshold */}
          <div className="space-y-2">
            <Label htmlFor="threshold">Pass Threshold (%)</Label>
            <Input
              id="threshold"
              type="number"
              min="1"
              max="100"
              value={passThreshold}
              onChange={(e) => setPassThreshold(e.target.value)}
              placeholder="70"
            />
            <p className="text-xs text-muted-foreground">
              Minimum score required to pass (1-100)
            </p>
          </div>

          {/* Deadline */}
          <div className="space-y-2">
            <Label htmlFor="deadline">Deadline (days from now)</Label>
            <Input
              id="deadline"
              type="number"
              min="1"
              value={deadlineDays}
              onChange={(e) => setDeadlineDays(e.target.value)}
              placeholder="7"
            />
            <p className="text-xs text-muted-foreground">
              Number of days until this assignment is due
            </p>
          </div>

          {/* Submit Button */}
          <Button 
            onClick={handleSubmit} 
            className="w-full" 
            disabled={submitting || !selectedDocument || !selectedStaff}
          >
            {submitting ? 'Creating Assignment...' : 'Create Assignment'}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
