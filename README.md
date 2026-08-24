# BridgeTheGap — AI Resume Analyzer & Career Action System

BridgeTheGap helps students upload a resume, get AI-backed gap analysis, and (with explicit permission) receive practical career actions and skill roadmaps. Hiring teams get a separate leaderboard workflow (UI placeholders are included in this milestone).

## Tech Stack

- Frontend: Next.js (App Router) + TypeScript + Tailwind CSS + Shadcn UI + Lucide React
- Backend: FastAPI (Python) + Pydantic
- AI: Gemini 1.5 Flash (via `google-generativeai`)

## Repo Layout

- `frontend/`: Next.js web app
- `backend/`: FastAPI API (`/health`, `POST /analyze`)

## Prerequisites

- Node.js (for the frontend)
- Python 3.12+ (for the backend)
- A Gemini API key

## Backend Setup (FastAPI)

1. Install dependencies:

   ```powershell
   cd "c:\Users\Saiyam Bansal\Downloads\resume checker\backend"
   python -m pip install -r requirements.txt
   ```

2. Set your Gemini API key:

   ```powershell
   $env:GEMINI_API_KEY="YOUR_GEMINI_API_KEY"
   ```

   Optional: set a specific Gemini model alias (otherwise we use `gemini-flash-latest`):

   ```powershell
   $env:GEMINI_MODEL="gemini-flash-latest"
   ```

3. Run the API server:

   ```powershell
   uvicorn app.main:app --reload --port 8000
   ```

Backend health check:

```powershell
curl http://localhost:8000/health
```

## Frontend Setup (Next.js)

1. Install dependencies:

   ```powershell
   cd "c:\Users\Saiyam Bansal\Downloads\resume checker\frontend"
   npm install
   ```

2. Configure the API base URL.

   Create `frontend/.env.local`:

   ```bash
   NEXT_PUBLIC_API_BASE_URL=http://localhost:8000
   ```

3. Run the web app:

   ```powershell
   npm run dev
   ```

Open: `http://localhost:3000`

## API: Resume Analysis

### `POST /analyze`

Accepts `multipart/form-data`:

- `file` (required): Resume file (`.pdf` or `.docx`)
- `target_role` (optional): Role to tailor the analysis (e.g., `Backend Engineer`)
- `allow_actions` (optional): If `true`, return `career_actions`. If omitted/false, return gaps only.

Returns a structured JSON object validated with Pydantic:

- `overall_summary`
- `strengths`
- `gaps`
- `gap_clarification_questions`
- `actions_required_permission` (the frontend gates career actions behind an explicit opt-in)
- `career_actions` (skill roadmap actions)
- `confidence` (`low` | `medium` | `high`)

Example request (PowerShell):

```powershell
$filePath = "C:\path\to\resume.pdf"
Invoke-RestMethod `
  -Method Post `
  -Uri "http://localhost:8000/analyze" `
  -Form @{
    file = Get-Item $filePath
    target_role = "Backend Engineer"
    allow_actions = $false
  }
```

## Notes / Limitations (This Milestone)

- The backend does a basic PDF/DOCX text extraction first, then sends the extracted text to Gemini for analysis.
- The backend enforces the permission gate: when `allow_actions` is `false`, it returns `career_actions` as an empty list.

## Next Milestones (From Your Roadmap)

- Student “Test Your Skill” module with browser webcam feed (basic proctoring UI)
- Hiring team portal leaderboard sorted by skill test scores
- Monitization UI wiring (Free Trial / Gold / Diamond)

