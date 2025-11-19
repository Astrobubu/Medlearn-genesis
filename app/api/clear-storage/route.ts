/**
 * API route to clear storage
 * This is a helper endpoint for development/testing
 */

import { NextResponse } from 'next/server';

export async function POST() {
  // This endpoint just returns instructions since localStorage is client-side
  return NextResponse.json({
    success: true,
    message: 'To clear storage, run this in browser console:',
    commands: {
      clearAll: 'localStorage.removeItem("medlearn_documents"); localStorage.removeItem("medlearn_assignments"); location.reload();',
      clearDocuments: 'localStorage.removeItem("medlearn_documents"); location.reload();',
      clearAssignments: 'localStorage.removeItem("medlearn_assignments"); location.reload();'
    }
  });
}

export async function GET() {
  return NextResponse.json({
    info: 'Use POST method to get clear storage commands',
    note: 'localStorage is client-side only'
  });
}
