# AI Resume Analyzer

A **frontend-centric SPA** that analyzes resumes using **Puter AI**. Users upload a PDF resume, the app converts it to an image, runs AI analysis, and shows structured feedback (ATS score, strengths, improvements).

---

## Tech Stack

- **React 19 + React Router v7** (SPA, SSR disabled)
- **TypeScript + Vite**
- **Tailwind CSS v4**
- **Zustand** (state management)
- **Puter.js SDK** (auth, file system, KV store, AI)
- **pdfjs-dist** (PDF → PNG conversion)

---

## Key Structure

```
app/
├── root.tsx # App shell, Puter init
├── routes.ts # Route map
├── routes/ # home, auth, upload, resume
├── components/ # UI components
├── lib/
│ ├── puter.ts # Zustand + Puter SDK wrapper
│ └── pdfToImage.ts
├── constants/ # AI prompts & schemas
├── types/ # Type definitions

```

---

## Core Responsibilities

### Frontend
- SPA routing and UI rendering
- Auth gating using Puter auth
- Resume upload and preview

### State & Integration
- Zustand store wraps Puter APIs
- Handles auth, FS, KV, and AI calls

### Resume Processing
1. Upload PDF → Puter FS  
2. Convert first page to PNG  
3. Store metadata in KV (`resume:{id}`)  
4. Run AI analysis (Claude 3.7 Sonnet)  
5. Save feedback and display results  

---

## Data Model

**Resume (KV)**
- id, resumePath, imagePath
- companyName, jobTitle, jobDescription
- feedback (AI result)

**Feedback**
- overallScore
- ATS score & tips
- content, structure, skills insights

---

## Flow Diagram
<img width="1024" height="1536" alt="ChatGPT Image Dec 22, 2025, 11_56_53 AM" src="https://github.com/user-attachments/assets/0e056935-b617-4a33-9642-ec5760e7ccbf" />

## Run Locally

### Prerequisites
- Node.js **18+**
- npm or pnpm


### Steps

```bash
# Clone this repo
git clone https://github.com/Devleena2003/AI-Resume-Analyzer.git
cd AI-Resume-Analyzer

# Install dependencies
npm install

# Start dev server
npm run dev

