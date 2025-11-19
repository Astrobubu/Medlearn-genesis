/**
 * Clear Storage Utility
 * Run this in browser console to clear all stored data
 */

export function clearAllData() {
  localStorage.removeItem('medlearn_documents');
  localStorage.removeItem('medlearn_assignments');
  console.log('✅ All documents and assignments cleared!');
  console.log('Refresh the page to see the changes.');
}

export function clearDocuments() {
  localStorage.removeItem('medlearn_documents');
  console.log('✅ All documents cleared!');
}

export function clearAssignments() {
  localStorage.removeItem('medlearn_assignments');
  console.log('✅ All assignments cleared!');
}

// Expose to window for easy console access
if (typeof window !== 'undefined') {
  (window as any).clearAllData = clearAllData;
  (window as any).clearDocuments = clearDocuments;
  (window as any).clearAssignments = clearAssignments;
}
