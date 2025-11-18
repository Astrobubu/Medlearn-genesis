# 🏥 MedLearn Compliance

A modern, elegant Hospital Staff Training Compliance System built with Next.js 14, TypeScript, and shadcn/ui.

## ✨ Features

### Manager Portal
- **Dashboard Overview**: Real-time stats showing staff progress, completion rates, and overdue assignments
- **Staff Management**: Comprehensive table view of all staff members with their training status
- **Assignment Creation**: Easily assign training documents to staff members with customizable pass thresholds and deadlines

### Staff Portal
- **Training Dashboard**: Visual card-based view of all assigned documents
- **Document Viewer**: Read training materials in PDF or Markdown format with reading progress tracking
- **Voice Summary**: Record voice summaries using an intuitive microphone interface with waveform animation
- **AI Grading**: Automatic comprehension scoring with pass/fail results
- **Results Page**: Beautiful results display with confetti animation for passed assessments

## 🎨 Design System

- **ElevenLabs-inspired minimalist aesthetic**
- **Medical theme with purple primary (#7C3AED), blue secondary (#3B82F6), and green success (#10B981) colors**
- **Clean, generous whitespace**
- **Smooth animations and micro-interactions**
- **Fully responsive (mobile, tablet, desktop)**

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Navigate to the project directory:
```bash
cd medlearn-compliance
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## 🔐 Demo Credentials

### Manager Account
- **Email**: `manager@hospital.com`
- **Password**: `admin123`

### Staff Account
- **Email**: `nurse@hospital.com`
- **Password**: `staff123`

## 📁 Project Structure

```
medlearn-compliance/
├── app/                          # Next.js App Router pages
│   ├── login/                    # Login page
│   ├── manager/                  # Manager dashboard
│   └── staff/                    # Staff portal
│       ├── document/[id]/       # Document viewer
│       ├── record/[id]/         # Voice recording
│       └── results/[id]/        # Results page
├── components/
│   ├── ui/                      # shadcn/ui components
│   ├── auth/                    # Authentication components
│   ├── manager/                 # Manager-specific components
│   ├── staff/                   # Staff-specific components
│   └── shared/                  # Shared components
├── lib/
│   ├── mock-data.ts            # Mock database
│   ├── mock-api.ts             # Simulated API calls
│   └── grading-logic.ts        # AI grading simulation
├── hooks/
│   ├── use-mock-auth.tsx       # Authentication hook
│   └── use-audio-recorder.ts   # Voice recording hook
└── types/
    └── index.ts                 # TypeScript type definitions
```

## 🧪 Mock Data

The application comes with pre-populated mock data:
- **3 Managers**: Hospital administrators with different departments
- **10 Staff Members**: Nurses and medical staff
- **5 Training Documents**: COVID-19 protocols, hand hygiene, emergency response, medication safety, fall prevention
- **15 Assignments**: Various states (not started, in progress, passed, failed, overdue)

## 🎯 Key Features Demonstrated

### 1. Authentication Flow
- Simple email/password login
- Role-based routing (manager vs staff)
- Persistent sessions using localStorage

### 2. Manager Workflow
- View dashboard statistics
- Monitor staff progress
- Identify overdue assignments
- Track completion rates

### 3. Staff Workflow
1. **View Assignments**: See all assigned documents with deadlines
2. **Read Document**: Full markdown renderer with auto-progressing reading status
3. **Record Summary**: Voice recording with visual waveform feedback
4. **Get Results**: AI-graded comprehension score with pass/fail determination
5. **Retry if Failed**: Encouraging UX with retry option

### 4. Voice Recording
- Mock audio recording (production would use Web Audio API)
- Waveform animation during recording
- Playback controls
- Submit for AI grading

### 5. AI Grading (Mock)
- Duration-based scoring algorithm
- Random variation for realism
- Transcript generation
- Pass/fail determination based on threshold

### 6. Results Display
- Circular progress indicator
- Confetti animation for passed assessments
- Encouraging messages for failures
- Transcript display
- Retry functionality

## 🎨 Design Highlights

### Color Palette
- **Primary**: Purple (#7C3AED) - ElevenLabs inspired
- **Secondary**: Medical Blue (#3B82F6) - Clinical trust
- **Success**: Medical Green (#10B981) - Positive outcomes
- **Destructive**: Red (#EF4444) - Alerts and failures

### Typography
- **Font**: Inter for all text
- **Headings**: 600-700 weight
- **Body**: 400-500 weight

### Components
All UI components from shadcn/ui:
- Cards, Buttons, Badges
- Tables, Progress bars
- Dialogs, Drawers, Toasts
- Sidebar, Avatar, Calendar
- and more...

## 🔧 Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **UI Library**: shadcn/ui + Radix UI primitives
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Animations**: Framer Motion + react-confetti
- **Date Handling**: date-fns
- **Markdown**: react-markdown

## 📝 Future Enhancements

- [ ] Actual PDF file upload and storage
- [ ] Real voice recording using Web Audio API
- [ ] Backend API integration (replaced mock API)
- [ ] OpenAI integration for real AI grading
- [ ] Document assignment form in manager portal
- [ ] Staff detail drawer with full history
- [ ] Email notifications for deadlines
- [ ] Bulk assignment feature
- [ ] Advanced filtering and search
- [ ] Export reports (PDF/CSV)
- [ ] Dark mode support
- [ ] Accessibility improvements (WCAG 2.1 AA)

## 🏗️ Development

### Build for Production
```bash
npm run build
```

### Run Production Build
```bash
npm start
```

### Lint Code
```bash
npm run lint
```

## 📄 License

This is a demonstration project created for educational purposes.

---

**Built with ❤️ using Next.js, TypeScript, and shadcn/ui**
