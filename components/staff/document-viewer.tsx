'use client';

import { Document } from '@/types';
import { StoredDocument } from '@/lib/document-store';
import { Card, CardContent } from '@/components/ui/card';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

interface DocumentViewerProps {
  document: Document | StoredDocument;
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

  // Markdown viewer with proper styling
  return (
    <Card>
      <CardContent className="p-8">
        <div className="prose prose-slate dark:prose-invert max-w-none 
          prose-headings:font-bold prose-headings:tracking-tight
          prose-h1:text-3xl prose-h1:mb-4 prose-h1:mt-6
          prose-h2:text-2xl prose-h2:mb-3 prose-h2:mt-5
          prose-h3:text-xl prose-h3:mb-2 prose-h3:mt-4
          prose-p:text-base prose-p:leading-7 prose-p:mb-4
          prose-ul:my-4 prose-ul:list-disc prose-ul:pl-6
          prose-ol:my-4 prose-ol:list-decimal prose-ol:pl-6
          prose-li:my-1
          prose-strong:font-semibold prose-strong:text-foreground
          prose-em:italic
          prose-blockquote:border-l-4 prose-blockquote:border-primary prose-blockquote:pl-4 prose-blockquote:italic
          prose-code:bg-muted prose-code:px-1 prose-code:py-0.5 prose-code:rounded prose-code:text-sm
          prose-pre:bg-muted prose-pre:p-4 prose-pre:rounded-lg
          prose-table:border-collapse prose-table:w-full
          prose-th:border prose-th:border-border prose-th:bg-muted prose-th:px-4 prose-th:py-2 prose-th:text-left prose-th:font-semibold
          prose-td:border prose-td:border-border prose-td:px-4 prose-td:py-2
          prose-hr:border-border prose-hr:my-8
          prose-a:text-primary prose-a:underline hover:prose-a:text-primary/80
        ">
          <ReactMarkdown 
            remarkPlugins={[remarkGfm]}
            components={{
              // Custom components for better rendering
              h1: ({node, ...props}) => <h1 className="text-foreground" {...props} />,
              h2: ({node, ...props}) => <h2 className="text-foreground" {...props} />,
              h3: ({node, ...props}) => <h3 className="text-foreground" {...props} />,
              h4: ({node, ...props}) => <h4 className="text-foreground" {...props} />,
              h5: ({node, ...props}) => <h5 className="text-foreground" {...props} />,
              h6: ({node, ...props}) => <h6 className="text-foreground" {...props} />,
              p: ({node, ...props}) => <p className="text-foreground" {...props} />,
              li: ({node, ...props}) => <li className="text-foreground" {...props} />,
              strong: ({node, ...props}) => <strong className="text-foreground font-bold" {...props} />,
              em: ({node, ...props}) => <em className="text-foreground" {...props} />,
              td: ({node, ...props}) => <td className="text-foreground" {...props} />,
              th: ({node, ...props}) => <th className="text-foreground" {...props} />,
            }}
          >
            {document.content || ('markdown' in document ? document.markdown : '') || ''}
          </ReactMarkdown>
        </div>
      </CardContent>
    </Card>
  );
}
