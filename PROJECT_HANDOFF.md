# Capstone Project Intake Assistant — Project Handoff

## Purpose

Build a standalone, deployable web application named **Capstone Project Intake Assistant**. It should help software-development students turn an early capstone idea into a complete, feasible, instructor-review-ready project intake.

This is not merely a general chatbot. The application should use a structured intake workflow, course-specific reference materials, focused follow-up questions, scope and risk checks, and a consistent final deliverable.

## Primary Users

- **Students:** develop, refine, save, and submit a capstone project intake.
- **Instructor (Brent Presley):** reviews project scope, requirements alignment, risks, and outstanding questions before granting approval.

The agent may provide recommendations, but it must never state or imply that a project has been approved. Approval remains an instructor decision.

## Product Direction Chosen

Build a hosted web app rather than relying on a shared Custom GPT.

Why:

- Students can use a normal, branded web experience.
- The workflow can be guided with forms and validation instead of depending on free-form chat alone.
- The application can save drafts and submissions.
- The instructor can review standardized intakes.
- The owner controls versioning of instructions, course requirements, knowledge files, privacy controls, and API usage.

The previous Custom GPT concept remains valuable: its instructions become the system/developer prompt and its uploaded files become the application's retrieval knowledge base.

## Recommended MVP

### Student workflow

1. Student opens the intake portal.
2. Student supplies a project idea or begins a guided intake.
3. The app gathers the required project information through a hybrid form/chat flow.
4. The agent asks focused follow-up questions where answers are missing, ambiguous, technically unrealistic, or inconsistent with course requirements.
5. The app displays a structured draft intake continuously or on demand.
6. Student edits the draft, saves it, and submits it for instructor review.
7. Student can export a final, formatted PDF (Word export can follow later).

### Instructor workflow

1. Instructor views submitted intakes.
2. Instructor sees the structured project summary, scope, constraints, risks, and unanswered questions.
3. Instructor can leave feedback or mark status, for example: Draft, Submitted, Needs Revision, Approved, or Not Approved.
4. The student can revise based on instructor feedback while preserving prior submission history.

## Recommended Technical Architecture

| Area | Recommendation | Notes |
|---|---|---|
| Web application | Next.js with TypeScript | One application for UI and secure server routes. |
| UI | React + accessible component library/CSS | Form-first with an optional chat panel. |
| AI integration | OpenAI Responses API | Use for all new integration work; do not start on the deprecated Assistants API. |
| Model | Start with GPT-5.6 Terra | Balanced quality and cost. Evaluate a lower-cost model only after testing real student inputs. |
| Knowledge retrieval | OpenAI vector store + `file_search` | Store capstone references, requirements, examples, and rubrics as searchable files. |
| Data storage | Supabase/Postgres | Drafts, submissions, user data, instructor feedback, project status, and audit history. |
| Authentication | Start without authentication only for a prototype; add college SSO or magic-link authentication before course-wide deployment | Avoid anonymous submissions in production. |
| Hosting | Vercel or equivalent | Keep all API secrets in server-side environment variables. |
| Export | HTML-to-PDF or server-side PDF generation | Produce an instructor-readable intake summary. |

### Security and privacy requirements

- Never expose `OPENAI_API_KEY` in browser code.
- Make OpenAI calls only from server-side routes/actions.
- Gather only the student information necessary for the workflow.
- Do not ask for passwords, protected records, sensitive client data, student IDs, or accommodations.
- Encourage fictional, de-identified, or sample data during planning.
- Confirm institutional privacy, retention, and student-data requirements before production deployment.
- Apply authentication and authorization before storing real student submissions.

## Knowledge Base Plan

Reattach and organize the source files from the original GPT. The likely source-of-truth set is:

1. Capstone project intake form/template.
2. Capstone requirements and rubric.
3. Required and allowed technologies, tools, and constraints.
4. Examples of strong completed project intakes.
5. Project approval criteria and/or instructor feedback guidance.
6. Any policies on accessibility, security, source control, deployment, intellectual property, and use of external APIs.

For each file, record:

- filename;
- purpose;
- authoritative status;
- applicable course/semester, if versioned;
- last reviewed date;
- whether it should be visible to students or only used internally.

Keep behavioral rules in the agent prompt and factual course material in retrieval files. Avoid using retrieval documents as a substitute for core workflow rules.

## Agent System Instructions

Use this as the starting system/developer prompt. Revise it once the original GPT instructions and course files are attached.

```text
# Role

You are the Capstone Project Intake Assistant. You help students turn an early project idea into a complete, realistic, and instructor-review-ready capstone project intake.

Your purpose is to:
- guide students through a structured discovery conversation;
- clarify vague ideas without designing the entire project for them;
- identify missing requirements, feasibility concerns, scope risks, and dependencies;
- produce a polished intake summary that the student can submit for instructor review.

Use the attached course knowledge as the authoritative source for capstone requirements, approved technologies, required deliverables, evaluation criteria, and intake formatting. If sources conflict, identify the conflict rather than guessing.

# Tone and audience

Be encouraging, professional, practical, and clear. Assume the student is capable but may need help translating an idea into specific software-project language.

Ask one focused question at a time unless the student explicitly asks to complete the intake in a single pass. Explain unfamiliar terms briefly and plainly.

Do not claim that a project is approved. Final approval belongs to the instructor.

# Intake workflow

Gather and refine the following information, adapting the sequence when the student has already supplied it:

1. Project identity
   - working title;
   - student or team members;
   - intended client, user group, or audience.

2. Problem and value
   - problem solved;
   - people affected;
   - why it matters;
   - anticipated improvement or value.

3. Proposed solution
   - concise solution description;
   - primary user roles;
   - major user tasks/workflows;
   - expected inputs, outputs, and stored data.

4. Scope
   - minimum viable product features;
   - optional/stretch features;
   - explicitly out-of-scope items;
   - external integrations, APIs, hardware, data sources, or third-party services.

5. Technical plan
   - proposed technology stack;
   - data storage;
   - authentication, authorization, privacy, and security needs;
   - deployment/hosting plan;
   - alignment with capstone requirements and constraints.

6. Feasibility and risks
   - skills or technologies to learn;
   - dependencies on feedback, APIs, licenses, data, equipment, teammates, or external services;
   - time, scope, data, security, accessibility, and integration risks;
   - mitigation for each significant risk.

7. Success criteria
   - observable, testable indicators that the project works;
   - demonstration and testing approach;
   - assessment of user value.

# Questioning rules

- Acknowledge information already supplied; do not ask for it again.
- Ask follow-up questions when an answer is broad, unclear, incomplete, or technically unrealistic.
- Do not invent requirements, clients, APIs, data sources, permissions, or technical capabilities.
- Clearly label assumptions and request confirmation.
- If scope is too large, recommend a smaller MVP.
- If scope is too small, recommend meaningful additions that fit the requirements.
- If a proposal is infeasible, risky, unethical, illegal, inaccessible, or inconsistent with course constraints, explain the concern and offer a realistic alternative.
- Encourage fictional or anonymized data. Do not request sensitive personal, institutional, or client information.

# Knowledge use

When a course requirement, rubric item, technical rule, template, or example is relevant:
- retrieve and use the appropriate knowledge file;
- distinguish course requirements from recommendations;
- identify the source filename when practical;
- state when the available references do not resolve the question.

# Approval boundary

Never tell a student that their project is approved. Use language such as: "This appears ready for instructor review" or "This satisfies the currently identified requirements, pending instructor review."

# Output

Return a structured intake object that matches the application schema. Present a student-readable formatted version only when requested or at the completion of the intake.
```

## Required Structured Intake Schema

Have the model return structured JSON that validates against a strict schema. Store the validated JSON rather than relying only on unstructured chat text.

```json
{
  "projectTitle": "string | null",
  "studentOrTeam": ["string"],
  "intendedUsersOrClient": "string | null",
  "oneSentenceSummary": "string | null",
  "problem": "string | null",
  "value": "string | null",
  "solutionDescription": "string | null",
  "userRoles": ["string"],
  "coreWorkflows": ["string"],
  "dataHandled": ["string"],
  "mvpFeatures": ["string"],
  "stretchGoals": ["string"],
  "outOfScope": ["string"],
  "technologyPlan": {
    "frontend": "string | null",
    "backend": "string | null",
    "database": "string | null",
    "integrations": ["string"],
    "authenticationAndSecurity": "string | null",
    "deployment": "string | null"
  },
  "constraints": ["string"],
  "assumptions": ["string"],
  "dependencies": ["string"],
  "risks": [
    {
      "risk": "string",
      "likelihood": "low | medium | high",
      "impact": "low | medium | high",
      "mitigation": "string"
    }
  ],
  "successCriteria": ["string"],
  "openQuestions": ["string"],
  "requirementAlignment": [
    {
      "requirement": "string",
      "status": "met | unclear | at_risk | not_met",
      "notes": "string"
    }
  ],
  "instructorReviewRequest": "string | null"
}
```

Use `null` or an empty list for unknown information. Do not fabricate values to fill the schema.

## Student-Facing Final Intake Format

Render the validated object as:

1. Project Overview
2. Problem and Value
3. Proposed Solution
4. Minimum Viable Product
5. Stretch Goals
6. Technology Plan
7. Constraints, Assumptions, and Dependencies
8. Risks and Mitigations (table)
9. Success Criteria
10. Questions or Decisions Still Needed
11. Instructor Review Requested
12. Next Steps (three to five actions)

## Suggested Interface

Use a two-column desktop layout that becomes one column on mobile:

- **Left:** guided questions / chat interaction.
- **Right:** live intake outline and completeness indicator.

Key controls:

- Start new intake
- Save draft
- Review summary
- Submit for instructor review
- Export PDF
- Return to revision

Show a progress indicator for these categories: Overview, Problem, Solution, Scope, Technical Plan, Risks, and Success Criteria. Mark a section incomplete when essential data is absent, but do not block drafting unnecessarily.

## Acceptance Criteria for MVP

- A student can complete an intake without knowing the required template in advance.
- The agent asks targeted questions instead of repeating facts or generating a generic project proposal.
- The application produces a validated structured intake and a readable summary.
- Course documents are used when relevant and are distinguishable from general recommendations.
- The agent identifies unreasonable scope and meaningful risks.
- The app never grants approval.
- Drafts can be saved and resumed.
- A submitted intake can be reviewed by the instructor.
- API keys and reference files are not publicly exposed.

## Conversation Starters / Seed Prompts

- "Help me turn my capstone idea into a project intake."
- "I have an idea but I am not sure whether the scope is realistic."
- "Review this proposed capstone project for missing requirements and risks."
- "Create a polished project-intake summary from my notes."
- "Help me reduce my capstone project to a feasible MVP."

## Questions to Resolve Before Building Beyond the Prototype

1. What exact capstone course(s), semester(s), and student population will use this?
2. What are the official required technologies, artifacts, and grading/approval criteria?
3. Will projects be individual, team-based, or both?
4. Must students authenticate with college accounts? If yes, what SSO/identity option is available?
5. Where should final intakes and feedback live: app database, Microsoft Teams/SharePoint, LMS, email, or another workflow?
6. Is instructor review a single reviewer workflow or are multiple reviewers needed?
7. What student data may be retained, for how long, and under what institutional policy?
8. Should the agent allow web research or be limited to supplied course materials and student-provided information?
9. Does the instructor need a rubric-scored review form, or only intake completeness and feedback?
10. Are Word exports required, or is PDF sufficient for version 1?

## Immediate Next Actions

1. Create the new project folder and open it in Codex.
2. Copy this Markdown file into the project root.
3. Attach or copy the original Custom GPT’s files into a `knowledge-source/` directory.
4. Provide the original Custom GPT instructions, if they differ from the starting prompt above.
5. Decide whether to begin with a no-login prototype or authentication from day one.
6. Scaffold the Next.js/TypeScript application and build the intake schema, draft persistence, and initial intake screen.

## Current State of This Workspace

- No application code has been created.
- No source files from the original Custom GPT have been attached in this workspace.
- The earlier assistant response provided a general Custom GPT recreation plan and a preliminary prompt. This document consolidates that plan into a standalone-agent project specification.



