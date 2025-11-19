'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { toast } from 'sonner';
import { Loader2, Upload, CheckCircle, FileText } from 'lucide-react';

interface UploadDocumentDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function UploadDocumentDialog({ open, onOpenChange }: UploadDocumentDialogProps) {
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState('');
  const [progressStep, setProgressStep] = useState(0);
  const [error, setError] = useState('');
  const [uploadedDoc, setUploadedDoc] = useState<{
    title: string;
    pages: number;
    markdown: string;
  } | null>(null);

  async function handleFileSelect(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.type !== 'application/pdf') {
      toast.error('Please select a PDF file');
      return;
    }

    if (file.size > 50 * 1024 * 1024) { // 50MB limit
      toast.error('File too large. Maximum size is 50MB');
      return;
    }

    try {
      setUploading(true);
      setError('');
      setProgressStep(1);
      setProgress('Step 1/5: Generating upload URL...');
      
      // Import API dynamically
      const { uploadPDF } = await import('@/lib/api');
      
      // Track progress manually since we can't hook into the API
      setProgressStep(2);
      setProgress('Step 2/5: Uploading PDF to cloud storage...');
      
      await new Promise(resolve => setTimeout(resolve, 500)); // Small delay to show progress
      
      setProgressStep(3);
      setProgress('Step 3/5: Initiating conversion workflow...');
      
      await new Promise(resolve => setTimeout(resolve, 500));
      
      setProgressStep(4);
      setProgress('Step 4/5: Converting PDF to Markdown (this may take a minute)...');
      
      // Call real API
      const result = await uploadPDF(file);
      
      setProgressStep(5);
      setProgress('Step 5/5: Finalizing...');
      
      // Show success
      setUploadedDoc({
        title: result.metadata.title,
        pages: result.metadata.pages,
        markdown: result.markdown
      });
      
      // Save document to storage
      const { saveDocument } = await import('@/lib/document-store');
      const { useAuth } = await import('@/hooks/use-mock-auth');
      
      const newDocument = {
        id: `doc-${Date.now()}`,
        title: result.metadata.title,
        type: 'markdown' as const,
        url: '', // Not needed for markdown
        content: result.markdown, // Store markdown as content
        markdown: result.markdown,
        metadata: {
          author: result.metadata.author,
          pages: result.metadata.pages,
          created_date: result.metadata.created_date
        },
        createdBy: 'manager-1', // TODO: Get from auth context
        createdAt: new Date()
      };
      
      saveDocument(newDocument);
      
      console.log('✅ Document saved to storage:', newDocument.id);
      
      toast.success('Document uploaded and ready to assign!');
      
      // Reset form after 3 seconds
      setTimeout(() => {
        setUploadedDoc(null);
        setProgress('');
        setProgressStep(0);
        setError('');
        onOpenChange(false);
      }, 3000);
      
    } catch (error) {
      console.error('Upload error:', error);
      const errorMessage = (error as Error).message;
      setError(errorMessage);
      toast.error('Upload failed: ' + errorMessage);
      setProgress('');
      setProgressStep(0);
    } finally {
      setUploading(false);
    }
  }

  function handleClose() {
    if (!uploading) {
      setUploadedDoc(null);
      setProgress('');
      setProgressStep(0);
      setError('');
      onOpenChange(false);
    }
  }
  
  function handleRetry() {
    setError('');
    setProgress('');
    setProgressStep(0);
  }

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>Upload Training Document</DialogTitle>
          <DialogDescription>
            Upload a PDF file. It will be automatically converted to markdown for staff training.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">
          {!uploading && !uploadedDoc && (
            <div className="space-y-4">
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-primary transition-colors">
                <input
                  type="file"
                  accept="application/pdf"
                  onChange={handleFileSelect}
                  disabled={uploading}
                  className="hidden"
                  id="pdf-upload"
                />
                <label htmlFor="pdf-upload" className="cursor-pointer">
                  <Upload className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                  <p className="text-sm font-medium mb-1">Click to upload PDF</p>
                  <p className="text-xs text-muted-foreground">Maximum file size: 50MB</p>
                </label>
              </div>
              
              <div className="text-xs text-muted-foreground space-y-1">
                <p className="font-medium">Supported files:</p>
                <ul className="list-disc list-inside ml-2">
                  <li>PDF documents (.pdf)</li>
                  <li>Training manuals and protocols</li>
                  <li>Policy documents</li>
                </ul>
              </div>
            </div>
          )}

          {uploading && (
            <div className="flex flex-col items-center justify-center py-8 space-y-4">
              <Loader2 className="h-12 w-12 animate-spin text-primary" />
              <div className="text-center space-y-3 w-full">
                <p className="font-medium">{progress}</p>
                
                {/* Progress Bar */}
                <div className="w-full bg-gray-200 rounded-full h-2.5">
                  <div 
                    className="bg-primary h-2.5 rounded-full transition-all duration-500"
                    style={{ width: `${(progressStep / 5) * 100}%` }}
                  ></div>
                </div>
                
                <div className="space-y-1">
                  <p className="text-sm text-muted-foreground">
                    This may take 1-2 minutes for large documents.
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Please don't close this window.
                  </p>
                </div>
              </div>
            </div>
          )}
          
          {error && !uploading && (
            <div className="flex flex-col items-center justify-center py-8 space-y-4">
              <div className="bg-red-50 border-2 border-red-200 rounded-lg p-6 w-full">
                <div className="flex items-start gap-3">
                  <div className="flex-shrink-0">
                    <svg className="h-6 w-6 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-sm font-semibold text-red-800 mb-1">Upload Failed</h3>
                    <p className="text-sm text-red-700">{error}</p>
                    
                    {error.includes('500') && (
                      <div className="mt-3 text-xs text-red-600 bg-red-100 p-2 rounded">
                        <p className="font-medium">Opus server error detected:</p>
                        <p>The PDF conversion service is temporarily unavailable. Please try again in 1-2 minutes.</p>
                      </div>
                    )}
                    
                    {error.includes('timeout') && (
                      <div className="mt-3 text-xs text-red-600 bg-red-100 p-2 rounded">
                        <p className="font-medium">Timeout error:</p>
                        <p>The document is taking too long to process. Large PDFs may exceed the timeout limit.</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
              
              <div className="flex gap-2">
                <Button onClick={handleRetry} variant="outline">
                  Try Another File
                </Button>
                <Button onClick={handleClose} variant="ghost">
                  Close
                </Button>
              </div>
            </div>
          )}

          {uploadedDoc && (
            <div className="flex flex-col items-center justify-center py-8 space-y-4">
              <CheckCircle className="h-16 w-16 text-green-500" />
              <div className="text-center space-y-2">
                <p className="text-xl font-semibold text-green-600">Upload Successful!</p>
                <div className="bg-green-50 border border-green-200 rounded-lg p-4 text-left">
                  <div className="flex items-start gap-3">
                    <FileText className="h-5 w-5 text-green-600 mt-0.5" />
                    <div className="space-y-1">
                      <p className="font-medium text-sm">{uploadedDoc.title}</p>
                      <p className="text-xs text-muted-foreground">{uploadedDoc.pages} pages • Converted to markdown</p>
                    </div>
                  </div>
                </div>
                <p className="text-xs text-muted-foreground">
                  You can now assign this document to staff members
                </p>
              </div>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
