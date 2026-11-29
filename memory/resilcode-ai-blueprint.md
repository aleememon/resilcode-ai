# ResilCode AI - Final Year Project Technical Blueprint

## Project Overview
ResilCode AI is an automated web security platform for full-stack developers and "vibe coders." It uses deterministic, rule-based static analysis (Semgrep) in an offline container.

## Target Vulnerability Categories
- **Injection (A03/A05:2025)**: SQL injection, dynamic string concatenation in queries, command injection
- **Cryptographic Failures & Hardcoded Secrets (A02/A04:2025)**: Plaintext API keys, hardcoded JWT secrets, unhashed passwords
- **Security Misconfigurations (A05/A02:2025)**: Permissive CORS (origin: '*'), exposed debug flags (debug=True in production), insecure cookie attributes

## Target Languages
- JavaScript/TypeScript: Node.js, Express, Next.js
- Python: Flask, FastAPI, Django

## Technology Stack

### Frontend
- **Framework**: Next.js 14 (App Router), React 18, TypeScript
- **Styling**: Tailwind CSS, Lucide React, Radix UI
- **Code Editor**: Monaco Editor (@monaco-editor/react)
- **Charts**: Recharts
- **Color Scheme**: Deep Royal Blue (#0F2043), Soft Gray (#F8FAFC), Pure White (#FFFFFF)

### Backend
- **Runtime**: Node.js (v18+), Express.js / Next.js API Routes
- **Database**: PostgreSQL, Drizzle ORM / Prisma
- **Task Queue**: BullMQ, Redis / Inngest
- **Static Analysis**: Semgrep CLI with a custom local rule set

### AI/ML
- **SDK**: Vercel AI SDK (ai package)
- **Model Orchestration**: Models to be selected at the start of FYP-II

### Git & Deployment
- **GitHub SDK**: Octokit (GitHub REST SDK)
- **Archive Handling**: adm-zip, unzipper

### Protocols & Auth
- **Auth**: NextAuth.js / Passport.js, SSE (Server-Sent Events), TLS 1.3
- **OAuth**: Dual OAuth (Google & GitHub)

## Screen Architecture (5-Screen Interface)

### Screen 1: Landing Page & Product Showcase
- Header & Navigation with branding
- Hero Section: Automated vulnerability detection; AI-assisted patching planned for FYP-II
- Feature Grid with 5 key feature cards

### Screen 2: Authentication Modal
- Dual-Auth Selection: "Sign in with Google" vs "Connect with GitHub"
- Session Persistence with encrypted OAuth tokens (AES-256)

### Screen 3: Code Ingestion Workspace
- Dual-Tab Switcher: "Upload Local Project" vs "Import GitHub Repository"
- Drag-and-Drop Zone for .zip files with validation
- GitHub Repository Selector with search and branch selection

### Screen 4: Active Scan Execution & Interactive Diff
- Execution Progress Bar (Ingestion → Semgrep → review)
- Scan log built from polled scan status (streamed logs planned for FYP-II)
- Interactive Code Diff Editor (Monaco side-by-side)
- Consensus Badge Header
- Action Footer: Download patched .zip or Open GitHub PR

### Screen 5: Findings Dashboard (built) / Security Posture (planned for FYP-II)
- Findings list with category and severity filters
- File count and warnings shown for each scan
- Filters for category and severity (built); scan history planned for FYP-II

## End-to-End Workflow (5 Steps)

1. **INGESTION LAYER**: User drops .zip archive OR selects GitHub repository
2. **DETERMINISTIC SCAN**: Semgrep CLI runs 34 custom rules on JS/TS and Python
3. **AI PATCH GENERATION (planned for FYP-II)**: Vercel AI SDK dispatches to selected models
4. **CONSENSUS & TRIAGE LAYER**: 
   - Step A: Re-scan patches with Semgrep
   - Step B: Evaluator LLM (Judge) scores surviving patches
5. **INTERACTIVE DIFF & DELIVERY (planned for FYP-II)**: User reviews diff, downloads .zip or opens GitHub PR

## Project Milestones (10% Increments)

| Milestone | % Completion | Description |
|-----------|-------------|-------------|
| 1 | 10% | Foundation, Database & Dual-Auth: Next.js App Router, Express server, PostgreSQL, Drizzle ORM, Google/GitHub OAuth |
| 2 | 20% | Local Code Ingestion & In-Memory Extraction: drag-and-drop workspace UI, stream extraction middleware |
| 3 | 30% | GitHub Repository Sync & Async Task Queues: Octokit REST API, BullMQ/Redis worker queues |
| 4 | 40% | Deterministic AST Scanning Engine: Semgrep CLI integration with custom rulesets |
| 5 | 50% | Multi-Model Parallel Generation Engine: AST prompt wrappers, Vercel AI SDK parallel calls |
| 6 | 60% | Consensus Evaluation Layer (LLM-as-a-Judge): automated triage pipeline with Semgrep re-scan |
| 7 | 70% | Scan Log & Code Diff Viewer (planned): polled log, Monaco diff viewer |
| 8 | 80% | Patched Export (planned): line splicing modules, compressible .zip exports |
| 9 | 90% | Automated GitHub Pull Request Pipeline: Octokit workflows for branching, committing, PR creation |
| 10 | 100% | Posture Dashboard & Final System Polish: Security Posture Dashboard, Deep Royal Blue styling |

## Key Features Summary
- Deterministic, rule-based static analysis (Semgrep); detection and false-positive rates are measured on a benchmark
- Multi-model consensus patching — planned for FYP-II
- Local .zip extraction to an isolated folder; automatic deletion is planned
- GitHub PR automation with formatted changelog — planned for FYP-II
- Streamed log viewing via SSE — planned for FYP-II
- Interactive side-by-side code diff visualization — planned for FYP-II
- Findings dashboard with filters (built); posture analytics planned for FYP-II