/**
 * Real API Integration with Opus Backend
 * Replaces mock-api.ts with actual API calls
 */

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001';

// ============== MANAGER: PDF UPLOAD ==============

export interface PDFUploadResult {
  jobExecutionId: string;
  markdown: string;
  metadata: {
    title: string;
    author: string;
    pages: number;
    created_date: string;
  };
}

/**
 * Upload PDF and convert to markdown
 * Manager uploads training document
 */
export async function uploadPDF(file: File): Promise<PDFUploadResult> {
  try {
    // Step 1: Generate upload URL
    const uploadUrlRes = await fetch(`${API_URL}/api/generate-upload-url`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ fileExtension: '.pdf' })
    });
    
    if (!uploadUrlRes.ok) throw new Error('Failed to generate upload URL');
    const { presignedUrl, fileUrl } = await uploadUrlRes.json();
    
    // Step 2: Upload PDF to S3
    const uploadRes = await fetch(presignedUrl, {
      method: 'PUT',
      body: file,
      headers: { 'Content-Type': 'application/pdf' }
    });
    
    if (!uploadRes.ok) throw new Error('Failed to upload PDF');
    
    // Step 3: Initiate Opus job
    const initiateRes = await fetch(`${API_URL}/api/initiate-job`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ 
        title: file.name,
        description: 'Training document for staff'
      })
    });
    
    if (!initiateRes.ok) throw new Error('Failed to initiate job');
    const { jobExecutionId } = await initiateRes.json();
    
    // Step 4: Execute job
    const executeRes = await fetch(`${API_URL}/api/execute-job`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ jobExecutionId, fileUrl })
    });
    
    if (!executeRes.ok) throw new Error('Failed to execute job');
    
    // Step 5: Poll for completion
    let attempts = 0;
    const maxAttempts = 60;
    
    while (attempts < maxAttempts) {
      await sleep(3000);
      
      const statusRes = await fetch(`${API_URL}/api/job-status/${jobExecutionId}`);
      if (!statusRes.ok) throw new Error('Failed to get status');
      
      const { status } = await statusRes.json();
      
      if (status === 'COMPLETED' || status === 'WAITING') {
        const auditRes = await fetch(`${API_URL}/api/job-audit/${jobExecutionId}`);
        if (!auditRes.ok) throw new Error('Failed to get results');
        
        const audit = await auditRes.json();
        const convertNode = audit.audit.nodes_execution_data['Convert Text to Markdown'];
        const metadataNode = audit.audit.nodes_execution_data['Extract PDF Metadata'];
        
        if (convertNode?.execution_output && metadataNode?.execution_output) {
          return {
            jobExecutionId,
            markdown: convertNode.execution_output[0].document_markdown,
            metadata: {
              title: metadataNode.execution_output[0].document_title || file.name,
              author: metadataNode.execution_output[0].author || 'Unknown',
              pages: metadataNode.execution_output[0].number_of_pages || 0,
              created_date: metadataNode.execution_output[0].creation_date || new Date().toISOString()
            }
          };
        }
      } else if (status === 'FAILED') {
        throw new Error('PDF conversion failed');
      }
      
      attempts++;
    }
    
    throw new Error('PDF conversion timed out');
  } catch (error) {
    console.error('PDF upload error:', error);
    throw error;
  }
}

// ============== STAFF: AUDIO TRANSCRIPTION ==============

export interface TranscriptionResult {
  transcription: string;
  filename: string;
}

/**
 * Transcribe audio using OpenAI Whisper
 * Staff submits voice summary
 */
export async function transcribeAudio(audioBlob: Blob, filename: string): Promise<TranscriptionResult> {
  try {
    console.log('🎙️ Transcribing audio:', {
      filename,
      type: audioBlob.type,
      size: audioBlob.size,
      sizeKB: (audioBlob.size / 1024).toFixed(2) + ' KB'
    });
    
    const formData = new FormData();
    formData.append('audio', audioBlob, filename);
    
    const response = await fetch(`${API_URL}/api/transcribe-audio`, {
      method: 'POST',
      body: formData
    });
    
    if (!response.ok) {
      const error = await response.json();
      console.error('❌ Transcription failed:', error);
      throw new Error(error.error || 'Transcription failed');
    }
    
    const result = await response.json();
    console.log('✅ Transcription successful');
    return result;
  } catch (error) {
    console.error('Transcription error:', error);
    throw error;
  }
}

// ============== STAFF: COMPREHENSION ASSESSMENT ==============

export interface ComprehensionResult {
  comprehension_score: number;
  passed: boolean;
  score_percentage: string;
  key_points_covered: string[];
  missing_points: string[];
  detailed_feedback: string;
}

/**
 * Assess staff comprehension
 * Compare markdown document with audio transcription
 */
export async function assessComprehension(
  markdown: string,
  transcription: string,
  passingScore: number = 0.7
): Promise<ComprehensionResult> {
  try {
    // Step 1: Initiate comprehension job
    const initiateRes = await fetch(`${API_URL}/api/comprehension/initiate-job`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ 
        title: 'Staff Comprehension Assessment'
      })
    });
    
    if (!initiateRes.ok) throw new Error('Failed to initiate assessment');
    const { jobExecutionId } = await initiateRes.json();
    
    // Step 2: Execute job
    const executeRes = await fetch(`${API_URL}/api/comprehension/execute-job`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        jobExecutionId,
        originalDocument: markdown,
        staffResponse: transcription,
        passingScore
      })
    });
    
    if (!executeRes.ok) throw new Error('Failed to execute assessment');
    
    // Step 3: Poll for completion
    let attempts = 0;
    const maxAttempts = 40;
    
    while (attempts < maxAttempts) {
      await sleep(2000);
      
      const statusRes = await fetch(`${API_URL}/api/job-status/${jobExecutionId}`);
      if (!statusRes.ok) throw new Error('Failed to get status');
      
      const { status } = await statusRes.json();
      
      if (status === 'COMPLETED') {
        const auditRes = await fetch(`${API_URL}/api/job-audit/${jobExecutionId}`);
        if (!auditRes.ok) throw new Error('Failed to get results');
        
        const audit = await auditRes.json();
        const output = audit.audit.nodes_execution_data['Workflow Output'];
        
        if (output?.execution_output) {
          return output.execution_output[0];
        }
      } else if (status === 'FAILED') {
        throw new Error('Comprehension assessment failed');
      }
      
      attempts++;
    }
    
    throw new Error('Assessment timed out');
  } catch (error) {
    console.error('Comprehension assessment error:', error);
    throw error;
  }
}

// ============== HELPER ==============

function sleep(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms));
}

// ============== HEALTH CHECK ==============

export async function checkBackendHealth(): Promise<boolean> {
  try {
    const response = await fetch(`${API_URL}/`);
    return response.ok;
  } catch (error) {
    console.error('Backend health check failed:', error);
    return false;
  }
}
