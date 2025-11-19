/**
 * Document Storage System
 * Stores uploaded PDFs and their markdown content
 */

import { Document } from '@/types';

const DOCUMENTS_KEY = 'medlearn_documents';

export interface StoredDocument extends Document {
  markdown: string;
  metadata: {
    author: string;
    pages: number;
    created_date: string;
  };
}

// Get all documents
export function getAllDocuments(): StoredDocument[] {
  if (typeof window === 'undefined') return [];
  
  const stored = localStorage.getItem(DOCUMENTS_KEY);
  if (!stored) return [];
  
  try {
    return JSON.parse(stored);
  } catch (e) {
    console.error('Error parsing documents:', e);
    return [];
  }
}

// Get document by ID
export function getDocumentById(id: string): StoredDocument | null {
  const documents = getAllDocuments();
  return documents.find(doc => doc.id === id) || null;
}

// Save document
export function saveDocument(document: StoredDocument): void {
  const documents = getAllDocuments();
  
  // Check if document already exists
  const existingIndex = documents.findIndex(doc => doc.id === document.id);
  
  if (existingIndex >= 0) {
    // Update existing
    documents[existingIndex] = document;
  } else {
    // Add new
    documents.push(document);
  }
  
  localStorage.setItem(DOCUMENTS_KEY, JSON.stringify(documents));
  console.log('✅ Document saved:', document.id);
}

// Delete document
export function deleteDocument(id: string): void {
  const documents = getAllDocuments();
  const filtered = documents.filter(doc => doc.id !== id);
  localStorage.setItem(DOCUMENTS_KEY, JSON.stringify(filtered));
  console.log('🗑️ Document deleted:', id);
}

// Clear all documents (for testing)
export function clearAllDocuments(): void {
  localStorage.removeItem(DOCUMENTS_KEY);
  console.log('🗑️ All documents cleared');
}
