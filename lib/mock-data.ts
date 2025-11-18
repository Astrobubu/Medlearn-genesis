import { User, Document, Assignment } from '@/types';

// Mock Users - Managers
export const MOCK_MANAGERS: User[] = [
  {
    id: 'mgr-001',
    name: 'Dr. Sarah Chen',
    email: 'manager@hospital.com',
    password: 'admin123',
    role: 'manager',
    department: 'Hospital Administration',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah',
  },
  {
    id: 'mgr-002',
    name: 'Michael Rodriguez',
    email: 'michael.r@hospital.com',
    password: 'admin123',
    role: 'manager',
    department: 'Clinical Education',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Michael',
  },
  {
    id: 'mgr-003',
    name: 'Emily Thompson',
    email: 'emily.t@hospital.com',
    password: 'admin123',
    role: 'manager',
    department: 'Quality Assurance',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Emily',
  },
];

// Mock Users - Staff/Nurses
export const MOCK_STAFF: User[] = [
  {
    id: 'staff-001',
    name: 'Jessica Martinez',
    email: 'nurse@hospital.com',
    password: 'staff123',
    role: 'staff',
    department: 'Emergency Department',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Jessica',
  },
  {
    id: 'staff-002',
    name: 'David Kim',
    email: 'david.k@hospital.com',
    password: 'staff123',
    role: 'staff',
    department: 'Intensive Care Unit',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=David',
  },
  {
    id: 'staff-003',
    name: 'Amanda Wilson',
    email: 'amanda.w@hospital.com',
    password: 'staff123',
    role: 'staff',
    department: 'Pediatrics',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Amanda',
  },
  {
    id: 'staff-004',
    name: 'James Brown',
    email: 'james.b@hospital.com',
    password: 'staff123',
    role: 'staff',
    department: 'Surgery',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=James',
  },
  {
    id: 'staff-005',
    name: 'Maria Garcia',
    email: 'maria.g@hospital.com',
    password: 'staff123',
    role: 'staff',
    department: 'Cardiology',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Maria',
  },
  {
    id: 'staff-006',
    name: 'Robert Taylor',
    email: 'robert.t@hospital.com',
    password: 'staff123',
    role: 'staff',
    department: 'Emergency Department',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Robert',
  },
  {
    id: 'staff-007',
    name: 'Lisa Anderson',
    email: 'lisa.a@hospital.com',
    password: 'staff123',
    role: 'staff',
    department: 'Oncology',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Lisa',
  },
  {
    id: 'staff-008',
    name: 'Kevin Patel',
    email: 'kevin.p@hospital.com',
    password: 'staff123',
    role: 'staff',
    department: 'Radiology',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Kevin',
  },
  {
    id: 'staff-009',
    name: 'Rachel Lee',
    email: 'rachel.l@hospital.com',
    password: 'staff123',
    role: 'staff',
    department: 'Neurology',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Rachel',
  },
  {
    id: 'staff-010',
    name: 'Daniel White',
    email: 'daniel.w@hospital.com',
    password: 'staff123',
    role: 'staff',
    department: 'Intensive Care Unit',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Daniel',
  },
];

export const MOCK_USERS = [...MOCK_MANAGERS, ...MOCK_STAFF];

// Mock Documents
export const MOCK_DOCUMENTS: Document[] = [
  {
    id: 'doc-001',
    title: '2025 COVID-19 Vaccination Protocol Update',
    type: 'markdown',
    url: '#',
    content: `# 2025 COVID-19 Vaccination Protocol Update

## Executive Summary
This document outlines the updated COVID-19 vaccination protocols effective January 2025, incorporating the latest CDC guidelines and WHO recommendations.

## Key Changes

### 1. Updated Dosage Guidelines
- **Primary Series**: Two doses of mRNA vaccine, 3-8 weeks apart
- **Booster Eligibility**: All adults 6+ months after primary series
- **High-Risk Groups**: Consider additional booster at 4 months

### 2. New Variant Coverage
The 2025 vaccine formulation targets:
- XBB.1.5 subvariants
- BA.2.86 (Pirola) lineages
- Emerging JN.1 variant

### 3. Administration Protocols
- **Pre-screening**: Review contraindications and allergy history
- **Observation Period**: 15 minutes (30 minutes for allergy history)
- **Documentation**: Update EHR immediately with lot number and site

### 4. Adverse Event Management
Common reactions:
- Injection site pain (mild to moderate)
- Fatigue and headache within 24-48 hours
- Low-grade fever (< 100.4°F)

**Serious adverse events** requiring immediate attention:
- Difficulty breathing or wheezing
- Swelling of face or throat
- Rapid heartbeat
- Severe rash or hives

### 5. Storage Requirements
- **mRNA Vaccines**: -80°C to -60°C (ultra-cold) or 2°C to 8°C (thawed)
- **Shelf Life**: 6 months frozen, 30 days refrigerated
- **Temperature Monitoring**: Check logs twice daily

## Special Populations

### Immunocompromised Patients
- Additional dose recommended 28 days after primary series
- Consult infectious disease specialist for complex cases

### Pregnant/Breastfeeding
- Vaccination recommended in all trimesters
- No waiting period required
- Benefits outweigh theoretical risks

### Pediatric Considerations
- Ages 6 months - 4 years: Three-dose series
- Ages 5-11 years: Two-dose series
- Parental consent required for minors

## Documentation & Reporting
- Complete vaccination record card
- Enter data into state immunization registry within 24 hours
- Report adverse events to VAERS within required timeframe

## Training Requirements
All staff administering vaccines must complete:
- Annual competency assessment
- COVID-19 vaccine module (2 hours)
- Emergency response drill

---

**Effective Date**: January 1, 2025  
**Review Date**: June 1, 2025  
**Approved By**: Dr. Sarah Chen, Hospital Administrator
`,
    createdBy: 'mgr-001',
    createdAt: new Date('2025-11-01'),
  },
  {
    id: 'doc-002',
    title: 'Hand Hygiene Best Practices 2025',
    type: 'markdown',
    url: '#',
    content: `# Hand Hygiene Best Practices 2025

## Introduction
Hand hygiene remains the single most effective method to prevent healthcare-associated infections (HAIs). This updated protocol reflects current evidence-based practices.

## The Five Moments for Hand Hygiene

### 1. Before Patient Contact
- **When**: Before touching any part of patient or their immediate environment
- **Method**: Alcohol-based hand rub (ABHR) or soap and water
- **Duration**: 20-30 seconds

### 2. Before Aseptic Procedure
- **Examples**: IV insertion, wound care, catheter manipulation
- **Method**: ABHR preferred (unless hands visibly soiled)
- **Critical**: Allow hands to dry completely before procedure

### 3. After Body Fluid Exposure Risk
- **Includes**: Contact with mucous membranes, non-intact skin, body fluids
- **Method**: Soap and water required if visible contamination
- **Follow-up**: Use ABHR after handwashing for added protection

### 4. After Patient Contact
- **When**: Immediately after touching patient or their belongings
- **Rationale**: Prevents transfer to other patients or environment
- **Method**: ABHR or soap and water

### 5. After Contact with Patient Surroundings
- **Includes**: Bed rails, IV poles, monitors, bedside table
- **Rationale**: Patient environment is frequently contaminated
- **Method**: ABHR or soap and water

## Technique Guidelines

### Alcohol-Based Hand Rub
1. Apply product to palm of one hand (3-5 mL)
2. Rub hands together, covering all surfaces
3. Focus on: fingertips, thumbs, between fingers, backs of hands
4. Continue until hands are completely dry (20-30 seconds)
5. Do NOT use paper towel to dry

### Soap and Water
1. Wet hands with warm running water
2. Apply soap and lather thoroughly
3. Scrub all surfaces for at least 20 seconds
4. Rinse under running water
5. Dry with single-use towel
6. Use towel to turn off faucet

## Special Considerations

### When Soap and Water is MANDATORY
- Hands visibly soiled or contaminated
- After caring for patients with C. difficile
- After using the restroom
- Before eating

### Glove Use Does NOT Replace Hand Hygiene
- Perform hand hygiene before donning gloves
- Perform hand hygiene immediately after removing gloves
- Change gloves between patient contacts

## Skin Care
- Use hospital-approved moisturizers regularly
- Report any skin irritation or allergic reactions
- Avoid wearing artificial nails or nail polish
- Keep natural nails trimmed short (< 1/4 inch)

## Compliance Monitoring
- Target: > 90% compliance rate
- Random audits conducted monthly
- Individual feedback provided quarterly
- Department-level data displayed publicly

## Consequences of Non-Compliance
Poor hand hygiene leads to:
- Increased HAI rates
- Patient harm and extended hospital stays
- Regulatory violations and penalties
- Damage to hospital reputation

---

**Effective Date**: January 1, 2025  
**Review Date**: January 1, 2026  
**Approved By**: Emily Thompson, Quality Assurance Director
`,
    createdBy: 'mgr-003',
    createdAt: new Date('2025-10-15'),
  },
  {
    id: 'doc-003',
    title: 'Emergency Response Protocol: Cardiac Arrest',
    type: 'markdown',
    url: '#',
    content: `# Emergency Response Protocol: Cardiac Arrest

## Code Blue: Immediate Actions

### Recognition
Signs of cardiac arrest:
- Sudden collapse
- No pulse or breathing
- Unresponsive to verbal or physical stimuli

### Initial Response (First 60 seconds)

#### 1. Activate Emergency System
- **Call**: "Code Blue" + location over PA system
- **Notify**: Call operator (dial 55) with specific room/area
- **Alert**: Inform nearby staff immediately

#### 2. Start CPR Immediately
- **Position**: Place patient on firm, flat surface
- **Compressions**: 
  - Rate: 100-120 per minute
  - Depth: 2-2.4 inches (5-6 cm)
  - Location: Lower half of sternum
  - Allow full chest recoil between compressions
- **Minimize interruptions**: < 10 seconds

#### 3. Retrieve Emergency Equipment
- Crash cart (red cart in each unit)
- AED/Defibrillator
- Backboard if patient on soft surface

### CPR Cycle (Until Code Team Arrives)

#### Compression-Ventilation Ratio
- **Adults**: 30 compressions : 2 breaths
- **Children**: 30:2 (single rescuer) or 15:2 (two rescuers)
- **Infants**: 30:2 (single rescuer) or 15:2 (two rescuers)

#### High-Quality CPR Components
1. **Adequate depth**: Push hard, push fast
2. **Complete recoil**: Lift hands slightly between compressions
3. **Minimize pauses**: < 10 seconds for rhythm check
4. **Avoid excessive ventilation**: 8-10 breaths/minute
5. **Rotate compressors**: Every 2 minutes to prevent fatigue

### AED/Defibrillator Use

#### Shockable Rhythms
- Ventricular fibrillation (VF)
- Pulseless ventricular tachycardia (pVT)

#### Procedure
1. Turn on AED and follow voice prompts
2. Attach pads to bare chest (right upper, left lower)
3. Ensure no one touching patient during analysis
4. If shock advised:
   - Clear area ("Everyone clear!")
   - Deliver shock
   - Resume CPR immediately for 2 minutes
5. If no shock advised:
   - Resume CPR immediately
   - Recheck rhythm every 2 minutes

### Code Team Arrival (Transition)

#### Handoff Information
Provide SBAR report:
- **S**ituation: Patient name, age, code status
- **B**ackground: Reason for hospitalization, relevant history
- **A**ssessment: Time of collapse, initial rhythm, interventions performed
- **R**ecommendation: Current status, medications/treatments needed

#### Support Roles
- **Compressor**: Continue high-quality compressions
- **Airway**: Assist anesthesia with intubation
- **Recorder**: Document all interventions and times
- **Medication**: Prepare and administer drugs as ordered
- **Family liaison**: Update family members, provide support

### Post-Resuscitation Care

#### If ROSC (Return of Spontaneous Circulation)
- Transfer to ICU
- Therapeutic hypothermia if indicated
- Continuous monitoring
- Debrief with team

#### If Unsuccessful
- Time of death documented by physician
- Organ donation discussion with family
- Bereavement support offered
- Team debrief within 24 hours

### Documentation Requirements
- Time of collapse
- Time CPR started
- Time of each rhythm check and shock
- Medications administered (drug, dose, time, route)
- Procedures performed
- Time of ROSC or death
- Names of all team members present

---

**Critical**: Know your unit's crash cart location and check it weekly.

**Effective Date**: January 1, 2025  
**Review Date**: July 1, 2025  
**Approved By**: Dr. Sarah Chen, Hospital Administrator
`,
    createdBy: 'mgr-001',
    createdAt: new Date('2025-09-20'),
  },
  {
    id: 'doc-004',
    title: 'Medication Administration Safety Guidelines',
    type: 'markdown',
    url: '#',
    content: `# Medication Administration Safety Guidelines

## The Rights of Medication Administration

### Traditional Five Rights
1. **Right Patient**: Verify using two identifiers (name + DOB or MRN)
2. **Right Drug**: Check medication name against order
3. **Right Dose**: Calculate carefully, verify high-risk meds
4. **Right Route**: Confirm appropriate administration method
5. **Right Time**: Administer within facility's time window

### Expanded Rights (Modern Practice)
6. **Right Documentation**: Chart immediately after administration
7. **Right Reason**: Know why patient is receiving medication
8. **Right to Refuse**: Respect patient autonomy
9. **Right Response**: Monitor for therapeutic and adverse effects

## Pre-Administration Checks

### Step 1: Verify Order
- Check for complete order (drug, dose, route, frequency)
- Ensure order is current and not expired
- Clarify any unclear orders - NEVER GUESS
- Check for duplicate therapy

### Step 2: Check Patient Identity
- Ask patient to state full name and DOB
- Scan patient armband barcode
- Never rely on room number or bed assignment

### Step 3: Assess Patient
- Review allergies (medication, food, environmental)
- Check vital signs if medication requires
- Evaluate contraindications
- Review recent lab values for relevant medications

### Step 4: Medication Preparation
- Perform three checks:
  1. When removing from storage
  2. When preparing dose
  3. Before returning medication or at bedside
- Never leave medications unattended
- Label all syringes immediately

## High-Alert Medications

### Extra Precautions Required
- Insulin
- Heparin/Anticoagulants
- Opioids
- Chemotherapy agents
- Potassium chloride concentrated
- Neuromuscular blocking agents

### Independent Double-Check Process
1. First nurse prepares medication
2. Second nurse independently verifies:
   - Patient identity
   - Medication name and concentration
   - Dose calculation
   - Route and rate
3. Both nurses sign documentation

## Common Error-Prone Situations

### Look-Alike, Sound-Alike (LASA) Medications
Examples:
- HydrOXYzine vs. hydrALAzine
- CeleXA vs. CeleBREX
- Lamotrigine vs. LamiVUDine

**Prevention**: Use Tall Man lettering, separate storage

### Calculation Errors
- Always use calculator for complex doses
- Know common medication concentrations
- Double-check pediatric and weight-based doses
- Never rely on mental math for high-risk meds

### Pump Programming
- Verify rate matches order
- Use smart pump drug library
- Confirm units (mL/hr vs. mg/hr)
- Check line connections before starting

## Administration Techniques

### Oral Medications
- Ensure patient can swallow safely
- Do not crush extended-release or enteric-coated tablets
- Stay with patient until medication swallowed
- Check mouth afterward if non-compliance suspected

### IV Medications
- Verify line patency and site condition
- Check IV compatibility
- Follow rate guidelines (push, piggyback, continuous)
- Flush before and after administration

### IM/SubQ Injections
- Select appropriate needle length and gauge
- Use proper technique and landmarks
- Rotate injection sites
- Z-track method for irritating medications

## Documentation

### Required Information
- Date and time of administration
- Medication name, dose, route
- Site of injection (if applicable)
- Patient response
- Any deviations or refusals
- Nurse signature and credentials

### Never Document
- Before administration
- Medications given by someone else
- Medications you did not personally verify

## Medication Errors

### If Error Occurs
1. Ensure patient safety first
2. Notify physician immediately
3. Complete incident report
4. Monitor patient closely
5. Document factually (never use word "error" in chart)

### Common Error Types
- Wrong patient
- Wrong medication
- Wrong dose
- Wrong route
- Wrong time
- Omission

## Controlled Substances

### Wasting Procedures
- Requires witness (another licensed nurse)
- Both nurses verify amount wasted
- Both nurses sign wastage form
- Dispose in designated container
- Document reason for waste

---

**Remember**: When in doubt, DON'T. Call pharmacy or supervisor for clarification.

**Effective Date**: January 1, 2025  
**Review Date**: January 1, 2026  
**Approved By**: Michael Rodriguez, Clinical Education Director
`,
    createdBy: 'mgr-002',
    createdAt: new Date('2025-10-01'),
  },
  {
    id: 'doc-005',
    title: 'Patient Fall Prevention Protocol',
    type: 'markdown',
    url: '#',
    content: `# Patient Fall Prevention Protocol

## Overview
Falls are the most common adverse event in hospitals. Every team member plays a role in fall prevention.

## Risk Assessment

### Required Timing
- Within 4 hours of admission
- Daily during hospitalization
- After change in condition
- After any fall or near-fall event

### Risk Factors

#### Patient-Specific
- Age > 65 years
- History of previous falls
- Altered mental status or confusion
- Impaired mobility or gait instability
- Use of assistive devices
- Incontinence or urgency
- Vision or hearing impairment

#### Medication-Related
- Sedatives or hypnotics
- Opioid pain medications
- Antihypertensives
- Diuretics
- Four or more medications

#### Environmental
- Unfamiliar surroundings
- Cluttered room
- Poor lighting
- Wet floors
- Inappropriate footwear

## Universal Fall Precautions (All Patients)

### Environmental Safety
- Keep call light within reach
- Ensure adequate lighting (especially at night)
- Keep bed in lowest position
- Lock bed wheels and wheelchair brakes
- Keep frequently used items within reach
- Clear pathway to bathroom
- Wipe up spills immediately

### Patient Education
- Explain hospital environment
- Demonstrate call light use
- Encourage asking for help
- Discuss medication side effects
- Provide non-skid footwear

## High-Risk Patient Interventions

### Visual Identification
- Yellow arm band
- Yellow star on door sign
- Yellow socks
- Bed/chair alarm activated

### Enhanced Interventions
1. **Frequent Rounding**: Every 1-2 hours
   - Offer toileting assistance
   - Assess pain level
   - Check positioning
   - Ensure call light accessible

2. **Assistive Devices**
   - Ensure walker/cane available
   - Check proper fit and condition
   - Educate on proper use
   - Keep device within reach

3. **Medication Review**
   - Consult pharmacist for high-risk meds
   - Consider dose reduction or alternative
   - Time medications appropriately

4. **Mobility Assistance**
   - Two-person assist if needed
   - Use gait belt for transfers
   - Ambulate with assistance
   - Consider physical therapy referral

5. **Bed/Chair Alarms**
   - Activate and test alarm
   - Ensure staff responds promptly
   - Document alarm use

## Post-Fall Response

### Immediate Actions
1. Stay with patient, do not move
2. Call for help
3. Assess for injuries
4. Check vital signs
5. Notify physician
6. Perform neurological assessment

### Within 1 Hour
- Complete fall incident report
- Photograph any visible injuries
- Update fall risk assessment
- Implement additional interventions
- Notify family

### Follow-Up
- Document in medical record
- Review case with team
- Adjust care plan as needed
- Consider fall huddle to discuss prevention

## Documentation Requirements

### Fall Risk Assessment
- Initial score
- Risk factors identified
- Interventions implemented
- Patient/family education provided

### After Fall Event
- Time and location of fall
- Witnesses present
- Patient activity at time of fall
- Injuries sustained
- Interventions implemented
- Physician notification
- Family notification

## Family Involvement

### Education Topics
- Recognize fall risk factors
- Importance of staff assistance
- When to use call light
- Keep environment clutter-free
- Appropriate footwear
- Signs to report (dizziness, weakness)

### Family Actions
- Keep items within reach
- Alert staff to patient needs
- Avoid encouraging independent mobility
- Keep bed in low position
- Ensure call light accessible

## Staff Responsibilities

### Nurses
- Conduct risk assessments
- Implement prevention strategies
- Round frequently
- Respond promptly to call lights
- Educate patients and families

### Physical Therapists
- Assess mobility and gait
- Recommend assistive devices
- Provide strengthening exercises
- Train in safe transfers

### Environmental Services
- Maintain clean, dry floors
- Ensure adequate lighting
- Remove clutter
- Report hazards immediately

### Unit Leadership
- Monitor fall rates
- Conduct fall huddles
- Provide staff education
- Ensure equipment availability
- Review incidents for trends

## Continuous Quality Improvement

### Metrics Tracked
- Fall rate per 1,000 patient days
- Injurious falls rate
- Repeat falls (same patient)
- Fall risk assessment completion rate

### Target Goals
- Total falls: < 3.5 per 1,000 patient days
- Falls with injury: < 1 per 1,000 patient days
- Risk assessment completion: 100%

---

**Zero falls with harm is our goal. Every fall is preventable.**

**Effective Date**: January 1, 2025  
**Review Date**: June 1, 2025  
**Approved By**: Emily Thompson, Quality Assurance Director
`,
    createdBy: 'mgr-003',
    createdAt: new Date('2025-11-05'),
  },
];

// Helper function to calculate deadline from now
const daysFromNow = (days: number) => {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return date;
};

// Mock Assignments
export const MOCK_ASSIGNMENTS: Assignment[] = [
  // Staff 001 - Jessica Martinez (has 3 assignments)
  {
    id: 'assign-001',
    documentId: 'doc-001',
    staffId: 'staff-001',
    assignedBy: 'mgr-001',
    deadline: daysFromNow(7),
    passThreshold: 70,
    status: 'not_started',
    attempts: 0,
    createdAt: new Date('2025-11-15'),
  },
  {
    id: 'assign-002',
    documentId: 'doc-002',
    staffId: 'staff-001',
    assignedBy: 'mgr-003',
    deadline: daysFromNow(5),
    passThreshold: 75,
    status: 'passed',
    score: 82,
    attempts: 1,
    completedAt: new Date('2025-11-16'),
    createdAt: new Date('2025-11-10'),
  },
  {
    id: 'assign-003',
    documentId: 'doc-003',
    staffId: 'staff-001',
    assignedBy: 'mgr-001',
    deadline: daysFromNow(-2), // Overdue
    passThreshold: 80,
    status: 'failed',
    score: 65,
    attempts: 2,
    createdAt: new Date('2025-11-08'),
  },
  
  // Staff 002 - David Kim
  {
    id: 'assign-004',
    documentId: 'doc-003',
    staffId: 'staff-002',
    assignedBy: 'mgr-001',
    deadline: daysFromNow(10),
    passThreshold: 70,
    status: 'passed',
    score: 88,
    attempts: 1,
    completedAt: new Date('2025-11-17'),
    createdAt: new Date('2025-11-12'),
  },
  {
    id: 'assign-005',
    documentId: 'doc-004',
    staffId: 'staff-002',
    assignedBy: 'mgr-002',
    deadline: daysFromNow(14),
    passThreshold: 75,
    status: 'not_started',
    attempts: 0,
    createdAt: new Date('2025-11-14'),
  },

  // Staff 003 - Amanda Wilson
  {
    id: 'assign-006',
    documentId: 'doc-005',
    staffId: 'staff-003',
    assignedBy: 'mgr-003',
    deadline: daysFromNow(3),
    passThreshold: 70,
    status: 'reading',
    attempts: 0,
    createdAt: new Date('2025-11-13'),
  },

  // Staff 004 - James Brown
  {
    id: 'assign-007',
    documentId: 'doc-001',
    staffId: 'staff-004',
    assignedBy: 'mgr-001',
    deadline: daysFromNow(7),
    passThreshold: 70,
    status: 'passed',
    score: 76,
    attempts: 1,
    completedAt: new Date('2025-11-15'),
    createdAt: new Date('2025-11-10'),
  },
  {
    id: 'assign-008',
    documentId: 'doc-002',
    staffId: 'staff-004',
    assignedBy: 'mgr-003',
    deadline: daysFromNow(12),
    passThreshold: 75,
    status: 'not_started',
    attempts: 0,
    createdAt: new Date('2025-11-14'),
  },

  // Staff 005 - Maria Garcia
  {
    id: 'assign-009',
    documentId: 'doc-004',
    staffId: 'staff-005',
    assignedBy: 'mgr-002',
    deadline: daysFromNow(6),
    passThreshold: 75,
    status: 'not_started',
    attempts: 0,
    createdAt: new Date('2025-11-12'),
  },

  // Staff 006 - Robert Taylor
  {
    id: 'assign-010',
    documentId: 'doc-003',
    staffId: 'staff-006',
    assignedBy: 'mgr-001',
    deadline: daysFromNow(8),
    passThreshold: 80,
    status: 'recorded',
    attempts: 1,
    createdAt: new Date('2025-11-13'),
  },

  // Staff 007 - Lisa Anderson
  {
    id: 'assign-011',
    documentId: 'doc-005',
    staffId: 'staff-007',
    assignedBy: 'mgr-003',
    deadline: daysFromNow(4),
    passThreshold: 70,
    status: 'passed',
    score: 91,
    attempts: 1,
    completedAt: new Date('2025-11-16'),
    createdAt: new Date('2025-11-11'),
  },

  // Staff 008 - Kevin Patel
  {
    id: 'assign-012',
    documentId: 'doc-001',
    staffId: 'staff-008',
    assignedBy: 'mgr-001',
    deadline: daysFromNow(-1), // Overdue
    passThreshold: 70,
    status: 'not_started',
    attempts: 0,
    createdAt: new Date('2025-11-08'),
  },

  // Staff 009 - Rachel Lee
  {
    id: 'assign-013',
    documentId: 'doc-002',
    staffId: 'staff-009',
    assignedBy: 'mgr-003',
    deadline: daysFromNow(9),
    passThreshold: 75,
    status: 'passed',
    score: 79,
    attempts: 1,
    completedAt: new Date('2025-11-17'),
    createdAt: new Date('2025-11-13'),
  },

  // Staff 010 - Daniel White
  {
    id: 'assign-014',
    documentId: 'doc-004',
    staffId: 'staff-010',
    assignedBy: 'mgr-002',
    deadline: daysFromNow(11),
    passThreshold: 75,
    status: 'not_started',
    attempts: 0,
    createdAt: new Date('2025-11-14'),
  },
  {
    id: 'assign-015',
    documentId: 'doc-003',
    staffId: 'staff-010',
    assignedBy: 'mgr-001',
    deadline: daysFromNow(15),
    passThreshold: 80,
    status: 'passed',
    score: 85,
    attempts: 1,
    completedAt: new Date('2025-11-16'),
    createdAt: new Date('2025-11-10'),
  },
];

// Helper function to get user by email
export const getUserByEmail = (email: string): User | undefined => {
  return MOCK_USERS.find(user => user.email === email);
};

// Helper function to get assignments for a staff member
export const getAssignmentsForStaff = (staffId: string): Assignment[] => {
  return MOCK_ASSIGNMENTS.filter(assignment => assignment.staffId === staffId);
};

// Helper function to get document by ID
export const getDocumentById = (documentId: string): Document | undefined => {
  return MOCK_DOCUMENTS.find(doc => doc.id === documentId);
};

// Helper function to get user by ID
export const getUserById = (userId: string): User | undefined => {
  return MOCK_USERS.find(user => user.id === userId);
};

// Helper function to get assignment by ID
export const getAssignmentById = (assignmentId: string): Assignment | undefined => {
  return MOCK_ASSIGNMENTS.find(assignment => assignment.id === assignmentId);
};
