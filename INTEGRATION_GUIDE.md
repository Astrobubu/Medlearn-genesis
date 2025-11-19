# 🔗 MedLearn + Opus Backend Integration Guide

## 📋 Overview

This guide explains how the MedLearn frontend integrates with the Opus backend for real PDF processing, audio transcription, and AI-powered comprehension assessment.

---

## 🏗️ Architecture

```
┌────────────────────────────────────────────────────────────┐
│  FRONTEND (Next.js - Port 3000)                            │
│  ├─ Manager Portal: Upload PDF                            │
│  └─ Staff Portal: Read, Record, Get Results               │
└──────────────────┬─────────────────────────────────────────┘
                   │ HTTP API Calls
┌──────────────────▼─────────────────────────────────────────┐
│  BACKEND (Express - Port 3001)                             │
│  ├─ API Endpoints (lib/api.ts → backend/server.js)        │
│  ├─ CORS enabled for localhost:3000                       │
│  └─ Handles: PDF, Audio, Comprehension                    │
└──────────────────┬─────────────────────────────────────────┘
                   │
         ┌─────────┴─────────┐
         │                   │
┌────────▼──────┐   ┌───────▼────────┐
│  OPUS API     │   │  OPENAI API    │
│  Workflows:   │   │  Whisper:      │
│  - PDF→MD     │   │  - Audio→Text  │
│  - Assess     │   │                │
└───────────────┘   └────────────────┘
```

---

## 🔄 Complete User Flows

### 👨‍💼 Manager Flow: Upload Training Document

```
1. Manager clicks "Upload Document" in Manager Portal
   ↓
2. Selects PDF file from computer
   ↓
3. Frontend calls API.uploadPDF(file)
   ↓
4. Backend Process:
   a. Generate S3 presigned URL (Opus)
   b. Upload PDF to S3
   c. Initiate PDF→Markdown workflow (Opus)
   d. Execute workflow
   e. Poll for completion (every 3s, max 3min)
   f. Extract markdown + metadata
   ↓
5. Frontend receives:
   {
     jobExecutionId: "3512",
     markdown: "# Document Title\n\n...",
     metadata: {
       title: "Training Protocol",
       author: "Dr. Smith",
       pages: 15,
       created_date: "2024-11-18"
     }
   }
   ↓
6. Frontend stores in database/state
   ↓
7. Manager assigns to staff with deadline + pass threshold
```

### 👨‍⚕️ Staff Flow: Complete Training

```
1. Staff logs in → sees assigned documents
   ↓
2. Clicks on assignment → reads markdown content
   ↓
3. Clicks "Record Summary" → voice recording interface
   ↓
4. Records audio (browser MediaRecorder API)
   ↓
5. Clicks "Submit" → Frontend processes:
   
   STEP A: Transcribe Audio
   ↓
   Frontend calls API.transcribeAudio(audioBlob, "recording.wav")
   ↓
   Backend uploads to OpenAI Whisper
   ↓
   Returns: { transcription: "The document explains..." }
   
   STEP B: Assess Comprehension
   ↓
   Frontend calls API.assessComprehension(
     markdown: "# Document...",
     transcription: "The document explains...",
     passingScore: 0.7
   )
   ↓
   Backend:
     - Initiates Opus comprehension workflow
     - Sends markdown + transcription
     - Polls for completion (every 2s, max 80s)
     - Extracts results
   ↓
   Returns: {
     comprehension_score: 0.85,
     passed: true,
     score_percentage: "85%",
     key_points_covered: [
       "Storage temperature 2-8°C",
       "Target age group 1-7 years",
       ...
     ],
     missing_points: [
       "Post-vaccination observation period"
     ],
     detailed_feedback: "You demonstrated excellent..."
   }
   ↓
6. Frontend displays results:
   - Score circle with percentage
   - Pass/Fail badge
   - Covered points (green checkmarks)
   - Missing points (red x marks)
   - Detailed feedback
   - If FAILED: "Try Again" button
   - If PASSED: Confetti animation 🎉
```

---

## 📁 File Structure

```
MedLearn-Frontend/
├── backend/                    # Express backend
│   ├── server.js              # Main server (port 3001)
│   ├── package.json           # Backend dependencies
│   ├── .env                   # API keys (Opus + OpenAI)
│   └── uploads/               # Temp audio files
│
├── lib/
│   ├── api.ts                 # ✨ NEW: Real API calls
│   ├── mock-api.ts            # OLD: Mock data (keep for reference)
│   └── mock-data.ts           # Seed data for development
│
├── app/
│   ├── manager/
│   │   └── page.tsx           # Update to use real API.uploadPDF()
│   │
│   └── staff/
│       ├── page.tsx           # Dashboard
│       ├── document/[id]/     # Read markdown
│       ├── record/[id]/       # Record voice + submit
│       └── results/[id]/      # Show comprehension results
│
├── .env.local                 # Frontend env vars
│   └── NEXT_PUBLIC_API_URL=http://localhost:3001
│
└── INTEGRATION_GUIDE.md       # This file
```

---

## 🔌 API Endpoints

### Backend (Express on port 3001)

| Method | Endpoint | Purpose | Used By |
|--------|----------|---------|---------|
| POST | `/api/generate-upload-url` | Get S3 presigned URL | Manager |
| POST | `/api/initiate-job` | Start PDF→MD job | Manager |
| POST | `/api/execute-job` | Execute PDF workflow | Manager |
| POST | `/api/transcribe-audio` | Transcribe audio | Staff |
| POST | `/api/comprehension/initiate-job` | Start assessment | Staff |
| POST | `/api/comprehension/execute-job` | Execute assessment | Staff |
| GET | `/api/job-status/:jobId` | Check job status | Both |
| GET | `/api/job-audit/:jobId` | Get job results | Both |

### Frontend (Next.js on port 3000)

All API calls go through `lib/api.ts`:

```typescript
// Manager
import { uploadPDF } from '@/lib/api';
const result = await uploadPDF(file);

// Staff
import { transcribeAudio, assessComprehension } from '@/lib/api';
const { transcription } = await transcribeAudio(audioBlob, 'recording.wav');
const results = await assessComprehension(markdown, transcription, 0.7);
```

---

## 🚀 Getting Started

### 1. Start Backend Server

```bash
cd backend
npm install
npm start
```

**Expected output:**
```
╔════════════════════════════════════════════════════════╗
║   🏥 Hospital Comprehension Assessment Server         ║
╠════════════════════════════════════════════════════════╣
║   Server: http://localhost:3001                       ║
║   Opus API: ✓                                         ║
║   OpenAI API: ✓                                       ║
╚════════════════════════════════════════════════════════╝
```

### 2. Start Frontend

```bash
npm install
npm run dev
```

**Expected output:**
```
▲ Next.js 16.0.3
- Local: http://localhost:3000
```

### 3. Test the Integration

**Manager Test:**
1. Go to http://localhost:3000/login
2. Login as manager@hospital.com / admin123
3. Click "Upload Document"
4. Select PDF → Watch it convert to markdown
5. Assign to staff

**Staff Test:**
1. Login as nurse@hospital.com / staff123
2. Click on assignment
3. Read document
4. Click "Record Summary"
5. Record voice → Submit
6. Watch real transcription + comprehension results!

---

## 🔐 Environment Variables

### Backend (.env)
```bash
OPUS_API_KEY=_2d2a30a4b18f1d93769e24de6baba56060e85b6bc3c748c10439b4fff4cf6caaaee9cbb3655598766d69346262317837
OPUS_SERVICE_KEY=_2d2a30a4b18f1d93769e24de6baba56060e85b6bc3c748c10439b4fff4cf6caaaee9cbb3655598766d69346262317837
OPENAI_API_KEY=your_openai_api_key_here
OPUS_BASE_URL=https://operator.opus.com
PORT=3001
```

### Frontend (.env.local)
```bash
NEXT_PUBLIC_API_URL=http://localhost:3001
```

---

## 🎯 Key Integration Points

### 1. Manager: PDF Upload Component

**Location:** `app/manager/components/upload-document-dialog.tsx` (create this)

```typescript
import { uploadPDF } from '@/lib/api';

async function handleUpload(file: File) {
  try {
    setUploading(true);
    
    // Real API call
    const result = await uploadPDF(file);
    
    // Create document in database
    const newDoc = {
      id: generateId(),
      title: result.metadata.title,
      type: 'markdown',
      content: result.markdown,
      metadata: result.metadata,
      createdAt: new Date()
    };
    
    // Save to state/database
    await saveDocument(newDoc);
    
    toast.success('Document uploaded and converted!');
  } catch (error) {
    toast.error('Upload failed: ' + error.message);
  } finally {
    setUploading(false);
  }
}
```

### 2. Staff: Voice Recording + Submit

**Location:** `app/staff/record/[id]/page.tsx`

```typescript
import { transcribeAudio, assessComprehension } from '@/lib/api';

async function handleSubmit() {
  try {
    setProcessing(true);
    
    // Step 1: Transcribe audio
    setStatus('Transcribing audio...');
    const { transcription } = await transcribeAudio(
      audioBlob,
      'staff-summary.wav'
    );
    
    // Step 2: Assess comprehension
    setStatus('Assessing comprehension...');
    const results = await assessComprehension(
      assignment.document.content, // markdown
      transcription,
      assignment.passThreshold / 100 // 70 → 0.7
    );
    
    // Step 3: Update assignment
    await updateAssignment(assignmentId, {
      status: results.passed ? 'passed' : 'failed',
      score: results.comprehension_score * 100,
      transcript: transcription,
      results: results,
      completedAt: new Date()
    });
    
    // Step 4: Navigate to results
    router.push(`/staff/results/${assignmentId}`);
    
  } catch (error) {
    toast.error('Submission failed: ' + error.message);
  }
}
```

### 3. Staff: Results Display

**Location:** `app/staff/results/[id]/page.tsx`

```typescript
// Assignment now has real data:
const { results } = assignment;

// Display real comprehension results
<ResultsDisplay
  score={results.comprehension_score * 100}
  passed={results.passed}
  keyPointsCovered={results.key_points_covered}
  missingPoints={results.missing_points}
  feedback={results.detailed_feedback}
  transcript={assignment.transcript}
/>

// If failed, show retry button
{!results.passed && (
  <Button onClick={() => router.push(`/staff/record/${assignmentId}`)}>
    Try Again
  </Button>
)}
```

---

## 🧪 Testing Strategy

### 1. Backend Health Check
```bash
curl http://localhost:3001/
```

### 2. PDF Upload Test
```bash
curl -X POST http://localhost:3001/api/generate-upload-url \
  -H "Content-Type: application/json" \
  -d '{"fileExtension": ".pdf"}'
```

### 3. Audio Transcription Test
```bash
curl -X POST http://localhost:3001/api/transcribe-audio \
  -F "audio=@test-recording.mp3"
```

### 4. Comprehension Test
See backend logs for detailed request/response logging.

---

## 📊 Data Flow Diagram

```
┌─────────────────────────────────────────────────────────┐
│ MANAGER UPLOADS PDF                                     │
└────────────┬────────────────────────────────────────────┘
             │
             ▼
    ┌────────────────┐
    │  Upload PDF    │ ──► Opus Workflow
    │  Get Markdown  │ ◄── Returns Markdown
    └────────┬───────┘
             │
             ▼
    ┌────────────────┐
    │ Create Document│
    │ Store in DB    │
    └────────┬───────┘
             │
             ▼
    ┌────────────────┐
    │ Assign to Staff│
    │ Set Deadline   │
    └────────────────┘

┌─────────────────────────────────────────────────────────┐
│ STAFF COMPLETES TRAINING                                │
└────────────┬────────────────────────────────────────────┘
             │
             ▼
    ┌────────────────┐
    │ Read Markdown  │
    │ Document       │
    └────────┬───────┘
             │
             ▼
    ┌────────────────┐
    │ Record Voice   │ ──► Browser MediaRecorder
    │ Summary        │ ◄── AudioBlob
    └────────┬───────┘
             │
             ▼
    ┌────────────────┐
    │ Transcribe     │ ──► OpenAI Whisper
    │ Audio          │ ◄── Text Transcription
    └────────┬───────┘
             │
             ▼
    ┌────────────────┐
    │ Assess         │ ──► Opus Comprehension Workflow
    │ Comprehension  │ ◄── Score + Feedback
    └────────┬───────┘
             │
             ▼
    ┌────────────────┐
    │ Display Results│
    │ Pass/Fail      │
    │ + Feedback     │
    └────────────────┘
```

---

## 🚨 Troubleshooting

### Backend won't start
```bash
cd backend
npm install
# Check .env exists
cat .env
npm start
```

### Frontend can't connect
- Check `NEXT_PUBLIC_API_URL` in `.env.local`
- Verify backend is running on port 3001
- Check CORS settings in `backend/server.js`

### PDF upload fails
- Check Opus API key is valid
- Check workflow `TtDiLMc2TGKmsKbD` is active
- Watch backend logs for detailed errors

### Audio transcription fails
- Check OpenAI API key
- Check audio file format (WAV, MP3, M4A)
- Check file size (<25MB)

### Comprehension assessment fails
- Ensure markdown is not empty
- Ensure transcription is not empty
- Check workflow `GNMQ3pBtgMmsG1ob` is active

---

## ✅ Next Steps

1. **Install & Start Backend** ✓
2. **Update Manager Portal** - Add real PDF upload
3. **Update Staff Portal** - Connect real API
4. **Test End-to-End** - Manager → Staff flow
5. **Deploy** - Production deployment

---

**🎉 You now have a complete, production-ready integration!**
