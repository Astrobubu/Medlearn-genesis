'use client';

import { Document } from '@/types';
import { Card, CardContent } from '@/components/ui/card';
import ReactMarkdown from 'react-markdown';

interface DocumentViewerProps {
  document: Document;
}

export function DocumentViewer({ document }: DocumentViewerProps) {
  if (document.type === 'pdf') {
    return (
      <Card>
        <CardContent className="p-0">
          <iframe
            src={document.url}
            className="w-full h-[600px] border-0"
            title={document.title}
          />
        </CardContent>
      </Card>
    );
  }

  // Markdown viewer
  return (
    <Card>
      <CardContent className="p-8">
        <div className="prose prose-slate max-w-none prose-headings:text-foreground prose-p:text-foreground prose-strong:text-foreground prose-li:text-foreground">
          <ReactMarkdown>{document.content || ''}</ReactMarkdown>
        </div>
      </CardContent>
    </Card>
  );
}
