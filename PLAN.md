# Working Plan

## Confirmed product outcome

Build a public, no-login web application for people and organizations proposing projects to the Software Development Capstone course. The application conducts a structured preliminary intake and generates a polished, downloadable Word project overview for offline delivery to Brent.

The current course label is **Software Development Capstone — Fall 2026**. The term is configuration, not a permanent hardcoded value, because it changes each semester.

## What this product is

- A guided project-sponsor intake.
- A way to collect enough initial context for students to understand and compare possible capstone projects.
- A generator for a comprehensive preliminary project overview comparable to or more complete than the three supplied examples.
- A scope, feasibility, ambiguity, and risk check before Brent distributes a project opportunity.

## What this product is not

- It is not the students' detailed requirements-gathering process.
- It is not an approval system.
- It is not a student submission portal.
- It has no authentication, instructor dashboard, reviewer workflow, or server-side project database.
- It does not promise that a project will be selected, approved, completed, or delivered.

## Product rules

- Ask only for information needed to create the preliminary project overview.
- Use focused follow-up questions when a response is vague, inconsistent, technically unrealistic, or missing a material section.
- Distinguish reported facts, generated summaries, recommendations, assumptions, and unresolved questions.
- Never invent clients, business rules, features, integrations, available data, constraints, team size, or technical capabilities.
- If the proposer cannot answer a question, preserve it as an explicit item for later student requirements gathering.
- Recommend scope priorities, but label them as preliminary recommendations unless the proposer explicitly supplied the priority.
- Encourage fictional, de-identified, or non-sensitive examples. Do not request passwords, protected student records, confidential client data, or regulated personal information.
- Generate DOCX as the required MVP artifact. PDF may be added later, but it cannot replace Word output.

## Minimum output standard

`docs/OUTPUT_CONTRACT.md` is the binding artifact contract. It uses the union of meaningful content in all three examples, rather than copying the shortest example.

The generated document should normally be approximately four to six substantive pages, but completeness is measured by content rather than forced page count. It must include every applicable required section, give unknowns a visible home, and avoid padding.

## Technical direction

| Area | Direction |
|---|---|
| Application | Next.js with TypeScript |
| Experience | Accessible form-first intake with optional conversational guidance and live outline |
| AI | Server-only OpenAI Responses API |
| Model output | Strict structured output validated by the application schema |
| Course references | Approved local source files; add OpenAI file search only if course-rule retrieval becomes necessary |
| State | Active browser session; optional explicit browser-local recovery |
| Server persistence | None for project intakes or generated documents |
| Export | Server-generated DOCX download |
| Course/term | Environment or deployment configuration |
| Hosting | Public hosted web application with secrets kept server-side |

## Implementation phases

### Phase 0 — Lock the intake and document contracts

Deliverables:

- Preserve and register the three example project overviews.
- Define the union of required document sections and completeness rules.
- Define a structured application schema that can render every section without relying on free-form chat text.
- Define labels for reported fact, recommendation, assumption, and open question.
- Create representative test scenarios: business workflow, data-heavy generator, constrained scheduling problem, vague idea, oversized idea, underspecified idea, and project with sensitive-data risk.

Exit criteria:

- Every substantive section in the examples maps to a schema field or an intentional conditional section.
- Missing information produces a follow-up or open question, never fabricated content.
- The preliminary nature of the document is explicit.

### Phase 1 — Runnable vertical slice

Deliverables:

- Scaffold the Next.js and TypeScript application.
- Create an accessible, responsive sponsor intake screen.
- Accept a project idea and basic sponsor/project identity.
- Add a server-only model route that returns validated structured project data.
- Ask one focused follow-up question at a time.
- Display a live project-outline preview and section completeness state.
- Keep all intake state in the active browser session for the first slice.

Exit criteria:

- A proposer can move from a short idea to a validated preliminary project record.
- The assistant acknowledges supplied information and does not repeat questions.
- Unknown values remain null, empty, or explicitly unresolved.
- Tests cover schema validation, section completeness, question selection, and prohibited approval/promise language.

### Phase 2 — Comprehensive intake behavior

Deliverables:

- Add guided coverage for organization context, scale, current process, users, workflows, data, integrations, existing resources, constraints, and stakeholders.
- Add preliminary prioritization for high, medium, and future requirements with clear provenance.
- Add feasibility, technical depth, learning opportunities, scope concerns, dependencies, and risk checks.
- Add design, usability, accessibility, and deployment considerations where applicable.
- Add assumptions and student requirements-gathering questions as first-class sections.
- Add a configurable Software Development Capstone term label.

Exit criteria:

- All applicable sections in the output contract can be populated through the intake.
- The agent recognizes projects that are too small, too broad, dependent on unavailable resources, or unsuitable for a semester project.
- Generated priorities are clearly recommendations rather than confirmed client requirements.

### Phase 3 — Word document generation

Deliverables:

- Implement deterministic server-side DOCX generation from validated structured data.
- Use a professional, readable project-overview design with consistent headings, tables, lists, headers, footers, and page numbering.
- Include the configured course and term in the document header.
- Include a preliminary-overview note and a clear list of items for later student requirements gathering.
- Generate a safe filename from the project title.
- Stream the DOCX to the browser and remove any temporary server artifact after the response.
- Add structural and visual regression fixtures based on the three examples.

Exit criteria:

- Each representative test scenario produces a readable DOCX.
- The document is at least as complete as the applicable content found across the examples.
- No clipping, overlap, broken tables, orphaned headings, or blank trailing pages appear in rendered QA.
- The download contains no hidden secrets, tool tokens, chat transcript, or unsupported claims.

### Phase 4 — Quality, privacy, and deployment

Deliverables:

- Add keyboard, screen-reader, contrast, validation, and mobile testing.
- Add clear session/data-use language and a one-click reset.
- Add rate limiting, request-size limits, error handling, logging without intake content, and model-cost controls.
- Add prompt and output evaluations for completeness, non-fabrication, scope judgment, and preliminary-language boundaries.
- Deploy with server-side secrets and configurable course term.
- Write a short handoff guide covering deployment, semester updates, model configuration, and adding new examples or course rules.

Exit criteria:

- No authentication or server-side project storage is introduced.
- Temporary files are deleted after generation.
- The deployed experience passes the end-to-end sponsor-to-DOCX path.
- Brent can update the displayed semester without a source-code rewrite.

## First implementation slice

The first code slice will prove the core contract before visual polish or advanced intake branching:

1. Proposer enters a project title, organization, contact, and initial idea.
2. The assistant identifies the most consequential missing section.
3. The proposer answers focused follow-up questions.
4. The server returns a strict structured project object.
5. The browser renders the live outline and completeness state.
6. A basic DOCX is generated from that same object.

## Verification strategy

- Unit tests for schema rules, completeness, priority provenance, and safe filenames.
- Contract tests for structured model output, refusal handling, and missing-field behavior.
- Evaluation cases for vague, contradictory, oversized, undersized, sensitive, and technically unrealistic ideas.
- Snapshot tests for document section ordering and required labels.
- Render tests for all document pages, tables, headers, footers, and page breaks.
- End-to-end test from initial idea through downloaded DOCX.
- Accessibility checks plus manual keyboard and screen-reader review.

## MVP completion checklist

- [ ] Anyone can use the application without an account.
- [ ] The intake targets project sponsors rather than students.
- [ ] The configured heading reads Software Development Capstone — Fall 2026 for the current deployment.
- [ ] Follow-up questions are focused and do not repeat supplied facts.
- [ ] Structured output validates before rendering or export.
- [ ] Known facts, recommendations, assumptions, and open questions remain distinguishable.
- [ ] Applicable document sections meet or exceed the three examples.
- [ ] The Word document explains that detailed requirements gathering still remains for students.
- [ ] The application never approves, guarantees selection, or promises delivery.
- [ ] No account, dashboard, submission repository, or persistent server-side intake storage exists.
- [ ] DOCX download works and passes visual QA.
- [ ] Secrets and temporary generated files remain server-side and are cleaned up.
