// Mock AI grading logic
// In production, this would call an actual AI service

export interface GradingResult {
  score: number;
  transcript: string;
  passed: boolean;
  feedback?: string;
}

export function mockGradeRecording(
  duration: number, // in seconds
  passThreshold: number
): GradingResult {
  // Base score calculation
  let baseScore = 50;
  
  // Optimal duration is 60-120 seconds
  if (duration >= 60 && duration <= 120) {
    baseScore += 30;
  } else if (duration >= 30 && duration < 60) {
    baseScore += 20;
  } else if (duration > 120 && duration <= 180) {
    baseScore += 25;
  } else if (duration < 30) {
    baseScore += 10; // Too short
  } else {
    baseScore += 15; // Too long
  }
  
  // Add random variation (±10 points)
  const randomFactor = Math.floor(Math.random() * 20) - 10;
  let finalScore = Math.min(100, Math.max(0, baseScore + randomFactor));
  
  // Round to nearest integer
  finalScore = Math.round(finalScore);
  
  const passed = finalScore >= passThreshold;
  
  // Generate mock transcript
  const mockTranscripts = [
    "In this training, I learned about the updated protocols for patient care. The key points include proper hygiene procedures, medication administration guidelines, and emergency response protocols. It's important to follow the five rights of medication administration and always verify patient identity using two identifiers. I also learned about the importance of documenting everything accurately and in a timely manner.",
    
    "The document covered important safety measures we need to implement in our daily practice. I understand the importance of hand hygiene at the five critical moments: before patient contact, before aseptic procedures, after body fluid exposure, after patient contact, and after touching patient surroundings. The proper technique involves using either alcohol-based hand rub or soap and water for at least 20 seconds.",
    
    "This training emphasized the critical nature of emergency responses, particularly code blue situations. I learned the specific steps for cardiac arrest management, including high-quality CPR techniques with proper compression depth and rate, proper AED usage, and the importance of minimizing interruptions. Team coordination during resuscitation efforts is crucial, and documentation must be thorough throughout the process.",
    
    "The main takeaways from this protocol are centered around patient safety and quality care delivery. I now understand the enhanced precautions needed for high-alert medications like insulin, heparin, and opioids. The independent double-check process is essential, and I learned how to properly document medication administration, including the time, dose, route, and patient response.",
    
    "This document outlined comprehensive fall prevention strategies. I learned how to identify high-risk patients using the fall risk assessment tool, and the importance of implementing universal fall precautions for all patients. Key interventions include keeping call lights within reach, maintaining clear pathways, using bed alarms for high-risk patients, and providing frequent rounding every 1-2 hours.",
  ];
  
  const transcript = mockTranscripts[Math.floor(Math.random() * mockTranscripts.length)];
  
  // Generate feedback based on score
  let feedback = '';
  if (passed) {
    if (finalScore >= 90) {
      feedback = 'Excellent demonstration of comprehension! You clearly understand the key concepts and their practical applications.';
    } else if (finalScore >= 80) {
      feedback = 'Great job! You showed strong understanding of the material and covered the main points effectively.';
    } else {
      feedback = 'Good work! You met the requirements and demonstrated adequate understanding of the content.';
    }
  } else {
    if (finalScore >= 60) {
      feedback = 'You\'re close! Review the key concepts and focus on the main protocols. Pay attention to specific procedures and requirements.';
    } else {
      feedback = 'Please review the material more thoroughly. Focus on understanding the core concepts, procedures, and their rationale.';
    }
  }
  
  return {
    score: finalScore,
    transcript,
    passed,
    feedback,
  };
}
