require('dotenv').config();
const express = require('express');
const path = require('path');
const fetch = require('node-fetch');
const multer = require('multer');
const FormData = require('form-data');
const fs = require('fs');
const OpenAI = require('openai');

const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3001; // Changed to 3001 to avoid conflict with Next.js

// Enable CORS for Next.js frontend
app.use(cors({
    origin: ['http://localhost:3000', 'http://localhost:3001'],
    credentials: true
}));

const OPUS_API_KEY = process.env.OPUS_API_KEY || process.env.OPUS_SERVICE_KEY;
const OPUS_BASE_URL = 'https://operator.opus.com';
const PDF_WORKFLOW_ID = 'TtDiLMc2TGKmsKbD';
const COMPREHENSION_WORKFLOW_ID = 'GNMQ3pBtgMmsG1ob';

// Initialize OpenAI
const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY
});

// Configure multer for file uploads
const upload = multer({ dest: 'uploads/' });

// Middleware
app.use(express.json());
app.use(express.static('public'));

// Helper function for Opus API calls
async function opusAPI(endpoint, method = 'GET', body = null) {
    console.log('\n🔷 OPUS API CALL');
    console.log(`   Method: ${method}`);
    console.log(`   Endpoint: ${endpoint}`);
    if (body) {
        console.log(`   Body:`, JSON.stringify(body, null, 2).substring(0, 500));
    }

    const options = {
        method,
        headers: {
            'x-service-key': OPUS_API_KEY,
            'Content-Type': 'application/json',
        },
    };

    if (body) {
        options.body = JSON.stringify(body);
    }

    const response = await fetch(`${OPUS_BASE_URL}${endpoint}`, options);
    
    console.log(`   Response Status: ${response.status} ${response.statusText}`);
    
    if (!response.ok) {
        const error = await response.text();
        console.error(`   ❌ ERROR:`, error);
        throw new Error(`Opus API error: ${response.status} - ${error}`);
    }
    
    const result = await response.json();
    console.log(`   ✅ Success:`, JSON.stringify(result, null, 2).substring(0, 300));
    
    return result;
}

// ============== AUDIO TRANSCRIPTION ==============

app.post('/api/transcribe-audio', upload.single('audio'), async (req, res) => {
    console.log('\n🎙️ ========== AUDIO TRANSCRIPTION REQUEST ==========');
    
    try {
        if (!req.file) {
            console.error('❌ No audio file provided');
            return res.status(400).json({ error: 'No audio file provided' });
        }

        console.log(`📁 File received:`);
        console.log(`   Name: ${req.file.originalname}`);
        console.log(`   Size: ${(req.file.size / 1024).toFixed(2)} KB`);
        console.log(`   Type: ${req.file.mimetype}`);
        console.log(`   Path: ${req.file.path}`);

        // OpenAI Whisper requires a file object with proper filename
        // Create a File-like object with the correct extension
        const extension = req.file.originalname.split('.').pop() || 'webm';
        const properFilename = `recording.${extension}`;
        
        console.log(`📝 Processing as: ${properFilename}`);
        console.log('\n🔄 Calling OpenAI Whisper API...');
        
        // Read the file buffer
        const fileBuffer = fs.readFileSync(req.file.path);
        
        // Create a File object (OpenAI SDK expects this format)
        const fileForWhisper = new File([fileBuffer], properFilename, {
            type: req.file.mimetype || `audio/${extension}`
        });
        
        // Transcribe using OpenAI Whisper
        const transcription = await openai.audio.transcriptions.create({
            file: fileForWhisper,
            model: 'whisper-1',
            response_format: 'text'
        });

        console.log(`✅ Transcription successful!`);
        console.log(`   Length: ${transcription.length} characters`);
        console.log(`   Preview: "${transcription.substring(0, 100)}..."`);

        // Clean up uploaded file
        fs.unlinkSync(req.file.path);
        console.log('🗑️  Temporary file cleaned up');

        res.json({ 
            transcription: transcription,
            filename: req.file.originalname
        });
        
        console.log('✅ Response sent to client');
        console.log('='.repeat(60));
    } catch (error) {
        console.error('\n❌ TRANSCRIPTION ERROR:', error.message);
        console.error('Stack:', error.stack);
        
        // Clean up file if it exists
        if (req.file && req.file.path) {
            try {
                if (fs.existsSync(req.file.path)) {
                    fs.unlinkSync(req.file.path);
                    console.log('🗑️  Temporary file cleaned up after error');
                }
            } catch (e) {
                console.log('⚠️  Cleanup error (ignoring):', e.message);
            }
        }
        
        res.status(500).json({ error: error.message });
        console.log('='.repeat(60));
    }
});

// ============== PDF TO MARKDOWN (ORIGINAL WORKING VERSION) ==============

app.post('/api/generate-upload-url', async (req, res) => {
    console.log('\n📄 ========== PDF UPLOAD URL REQUEST ==========');
    
    try {
        const { fileExtension } = req.body;
        console.log('📤 Generating presigned URL for PDF upload...');
        
        const result = await opusAPI('/job/file/upload', 'POST', {
            fileExtension: fileExtension || '.pdf',
            accessScope: 'organization'
        });
        
        console.log('✅ Presigned URL generated');
        console.log('='.repeat(60));
        
        res.json(result);
    } catch (error) {
        console.error('❌ Generate upload URL error:', error.message);
        console.log('='.repeat(60));
        res.status(500).json({ error: error.message });
    }
});

app.post('/api/initiate-job', async (req, res) => {
    console.log('\n📄 ========== INITIATE PDF JOB ==========');
    
    try {
        const { title, description } = req.body;
        console.log(`📝 Job Title: "${title || 'PDF to Markdown Conversion'}"`);
        console.log(`🔧 Workflow ID: ${PDF_WORKFLOW_ID}`);
        
        const result = await opusAPI('/job/initiate', 'POST', {
            workflowId: PDF_WORKFLOW_ID,
            title: title || 'PDF to Markdown Conversion',
            description: description || 'Convert PDF document to markdown format'
        });
        
        console.log(`✅ Job initiated! ID: ${result.jobExecutionId}`);
        console.log('='.repeat(60));
        
        res.json(result);
    } catch (error) {
        console.error('❌ Initiate job error:', error.message);
        console.log('='.repeat(60));
        res.status(500).json({ error: error.message });
    }
});

app.post('/api/execute-job', async (req, res) => {
    console.log('\n📄 ========== EXECUTE PDF JOB ==========');
    
    try {
        const { jobExecutionId, fileUrl } = req.body;
        console.log(`🆔 Job ID: ${jobExecutionId}`);
        console.log(`📎 File URL: ${fileUrl.substring(0, 80)}...`);
        
        const result = await opusAPI('/job/execute', 'POST', {
            jobExecutionId,
            jobPayloadSchemaInstance: {
                pdf_document_file: {
                    type: 'file',
                    value: fileUrl
                }
            }
        });
        
        console.log('✅ Job execution started!');
        console.log('⏳ Job is now processing...');
        console.log('='.repeat(60));
        
        res.json(result);
    } catch (error) {
        console.error('❌ Execute job error:', error.message);
        console.log('='.repeat(60));
        res.status(500).json({ error: error.message });
    }
});

// ============== COMPREHENSION ASSESSMENT ==============

app.post('/api/comprehension/initiate-job', async (req, res) => {
    console.log('\n🎯 ========== INITIATE COMPREHENSION JOB ==========');
    
    try {
        const { title } = req.body;
        console.log(`📝 Job Title: "${title || 'Comprehension Assessment'}"`);
        console.log(`🔧 Workflow ID: ${COMPREHENSION_WORKFLOW_ID}`);
        
        const result = await opusAPI('/job/initiate', 'POST', {
            workflowId: COMPREHENSION_WORKFLOW_ID,
            title: title || 'Comprehension Assessment',
            description: 'Assess staff understanding of document'
        });
        
        console.log(`✅ Comprehension job initiated! ID: ${result.jobExecutionId}`);
        console.log('='.repeat(60));
        
        res.json(result);
    } catch (error) {
        console.error('❌ Initiate comprehension job error:', error.message);
        console.log('='.repeat(60));
        res.status(500).json({ error: error.message });
    }
});

app.post('/api/comprehension/execute-job', async (req, res) => {
    console.log('\n🎯 ========== EXECUTE COMPREHENSION JOB ==========');
    
    try {
        const { jobExecutionId, originalDocument, staffResponse, passingScore } = req.body;
        
        console.log(`🆔 Job ID: ${jobExecutionId}`);
        console.log(`📄 Original Document: ${originalDocument.length} characters`);
        console.log(`   Preview: "${originalDocument.substring(0, 100)}..."`);
        console.log(`💬 Staff Response: ${staffResponse.length} characters`);
        console.log(`   Preview: "${staffResponse.substring(0, 100)}..."`);
        console.log(`🎯 Passing Score: ${passingScore || 0.7} (${(passingScore || 0.7) * 100}%)`);
        
        const result = await opusAPI('/job/execute', 'POST', {
            jobExecutionId,
            jobPayloadSchemaInstance: {
                original_document_content: {
                    type: 'str',
                    value: originalDocument
                },
                staff_response: {
                    type: 'str',
                    value: staffResponse
                },
                ...(passingScore && {
                    passing_score: {
                        type: 'float',
                        value: parseFloat(passingScore)
                    }
                })
            }
        });
        
        console.log('✅ Comprehension assessment started!');
        console.log('⏳ Analyzing comprehension...');
        console.log('='.repeat(60));
        
        res.json(result);
    } catch (error) {
        console.error('❌ Execute comprehension job error:', error.message);
        console.log('='.repeat(60));
        res.status(500).json({ error: error.message });
    }
});

// ============== SHARED JOB STATUS ENDPOINTS ==============

app.get('/api/job-status/:jobId', async (req, res) => {
    const { jobId } = req.params;
    console.log(`\n⏱️  Checking job status: ${jobId}`);
    
    try {
        const result = await opusAPI(`/job/${jobId}/status`);
        console.log(`   Status: ${result.status}`);
        res.json(result);
    } catch (error) {
        console.error('❌ Get job status error:', error.message);
        res.status(500).json({ error: error.message });
    }
});

app.get('/api/job-audit/:jobId', async (req, res) => {
    const { jobId } = req.params;
    console.log(`\n📊 ========== GETTING JOB AUDIT LOG: ${jobId} ==========`);
    
    try {
        const result = await opusAPI(`/job/${jobId}/audit`);
        
        console.log(`📈 Job Statistics:`);
        console.log(`   Total Nodes: ${result.nb_nodes}`);
        console.log(`   Executed: ${result.nb_executed_nodes}`);
        console.log(`   Failed: ${result.nb_failed_nodes}`);
        console.log(`   Remaining: ${result.remaining_nodes_to_execute.length}`);
        
        if (result.executed_nodes && result.executed_nodes.length > 0) {
            console.log(`\n✅ Executed Nodes:`);
            result.executed_nodes.forEach(node => console.log(`   - ${node}`));
        }
        
        if (result.failed_nodes && result.failed_nodes.length > 0) {
            console.log(`\n❌ Failed Nodes:`);
            result.failed_nodes.forEach(node => console.log(`   - ${node}`));
        }
        
        // Check for workflow output
        if (result.audit && result.audit.nodes_execution_data) {
            const outputNode = result.audit.nodes_execution_data['Workflow Output'];
            if (outputNode && outputNode.execution_output) {
                console.log(`\n🎉 WORKFLOW OUTPUT FOUND:`);
                const output = outputNode.execution_output[0];
                if (output.comprehension_score !== undefined) {
                    console.log(`   📊 Score: ${output.comprehension_score} (${output.score_percentage})`);
                    console.log(`   ${output.passed ? '✅ PASSED' : '❌ FAILED'}`);
                    console.log(`   ✓ Covered: ${output.key_points_covered?.length || 0} points`);
                    console.log(`   ✗ Missing: ${output.missing_points?.length || 0} points`);
                }
                if (output.document_markdown) {
                    console.log(`   📄 Markdown: ${output.document_markdown.length} characters`);
                }
            }
        }
        
        console.log('='.repeat(60));
        res.json(result);
    } catch (error) {
        console.error('❌ Get job audit error:', error.message);
        console.log('='.repeat(60));
        res.status(500).json({ error: error.message });
    }
});

// Serve test page
app.get('/test', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'test-comprehension.html'));
});

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Start server
app.listen(PORT, () => {
    console.log(`
╔════════════════════════════════════════════════════════╗
║   🏥 Hospital Comprehension Assessment Server         ║
╠════════════════════════════════════════════════════════╣
║   Server: http://localhost:${PORT}                     ║
║   Test Page: http://localhost:${PORT}/test             ║
║                                                        ║
║   PDF Workflow: ${PDF_WORKFLOW_ID}                    ║
║   Comprehension: ${COMPREHENSION_WORKFLOW_ID}          ║
║                                                        ║
║   Opus API: ${OPUS_API_KEY ? '✓' : '✗'}                              ║
║   OpenAI API: ${process.env.OPENAI_API_KEY ? '✓' : '✗'}                            ║
╚════════════════════════════════════════════════════════╝
    `);
    
    if (!OPUS_API_KEY) {
        console.error('⚠️  WARNING: OPUS_API_KEY not found!');
    }
    if (!process.env.OPENAI_API_KEY) {
        console.error('⚠️  WARNING: OPENAI_API_KEY not found!');
    }
});
