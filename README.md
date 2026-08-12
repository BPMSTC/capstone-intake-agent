# Capstone Project Intake Assistant

A standalone public web application that helps prospective capstone project sponsors turn an early project idea into a comprehensive preliminary project overview for Software Development Capstone students.

## Current status

The product direction is confirmed and the reference documents have been added. The repository now contains a revised implementation plan, a minimum document-output contract, and three reviewed examples. Application scaffolding is the next phase.

## Product boundaries

- The primary user is the person or organization proposing a project, not the student.
- The experience is a structured intake workflow, not a general-purpose chatbot.
- The output is a preliminary project overview that gives students enough context to evaluate the opportunity and begin later requirements gathering.
- The application must not pretend that detailed requirements gathering has already occurred.
- The application never approves a project or promises that students will select or deliver it.
- There is no authentication, instructor dashboard, submission workflow, or server-side project database.
- OpenAI credentials and document generation stay server-side; the completed Word document is downloaded and delivered to Brent offline.

## Project documents

- [PROJECT_HANDOFF.md](PROJECT_HANDOFF.md): source product specification
- [PLAN.md](PLAN.md): revised build plan and completion gates
- [docs/DISCOVERY.md](docs/DISCOVERY.md): confirmed decisions and remaining questions
- [docs/OUTPUT_CONTRACT.md](docs/OUTPUT_CONTRACT.md): minimum structured-data and Word-document contract
- [knowledge-source/README.md](knowledge-source/README.md): knowledge-file intake process
- [knowledge-source/SOURCE_REGISTRY.md](knowledge-source/SOURCE_REGISTRY.md): authority and usage record for examples and future sources

## Working technical direction

The application baseline is Next.js with TypeScript, server-only OpenAI Responses API calls, Structured Outputs, and server-side DOCX generation. The browser holds the active intake session. Optional browser-local recovery may be added, but the application will not maintain user accounts or a server-side submission repository.

## Next action

Run `pnpm dev` and open `http://localhost:3000`. The first vertical slice is now present: project idea entry, focused follow-up questions, validated structured project data, a live outline, and downloadable Word output based on the minimum contract.

If Next.js reports that port 3000 is already in use, use the local URL it prints, usually `http://localhost:3001`, or run `pnpm dev -- -p 3001`. Port 3000 may be occupied by another local application; that is not an application build error.

## Local configuration

Copy `.env.example` to `.env.local` when you want to configure the course term or enable the optional server-side OpenAI follow-up question. Without `OPENAI_API_KEY`, the app uses a deterministic safe fallback question and remains fully usable for document generation.
