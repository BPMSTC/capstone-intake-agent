# Discovery Decisions and Remaining Questions

This file records confirmed product decisions separately from remaining implementation choices.

## Confirmed decisions from Brent

### Course and term

- Course: **Software Development Capstone**
- Current deployment term: **Fall 2026**
- The term changes each semester and must be configuration rather than permanently embedded in code.

### Intended user and purpose

- The user is the person or organization proposing a capstone project.
- The generated overview gives students an initial body of information about a possible project.
- Students perform detailed requirements gathering later if the project moves forward.

### Access and storage

- No authentication will be used now or later.
- No instructor dashboard is needed.
- No online review or submission workflow is needed.
- The application should not maintain a server-side database of projects or generated documents.

### Deliverable workflow

- The application generates a downloadable document.
- The proposer gives that document to Brent offline.
- DOCX is the required MVP format because the supplied target examples are Word documents.

### Quality floor

- The three supplied project overviews are minimum completeness examples.
- The generated document may improve organization, clarity, provenance, open-question handling, and visual consistency.
- It may not remove substantive coverage found across the examples merely to make the document shorter.

## Reviewed examples

1. `knowledge-source/examples/Events_with_a_Zest_Overview.docx`
2. `knowledge-source/examples/Course_Timetable_Generator_Overview.docx`
3. `knowledge-source/examples/NCSRU_Referee_Scheduler_Overview.docx`

The examples are design and completeness references. Their project facts, Spring 2026 course label, feature choices, and priorities are not reusable course rules.

## Planning defaults

- Intake state remains in the current browser session.
- An explicit browser-local recovery option may be added if it can be cleared and is not represented as secure storage.
- Server processing is transient: validate input, call the model, generate the DOCX, stream it to the user, and remove temporary artifacts.
- The application displays and exports the configured term, currently Fall 2026.
- The assistant asks one focused question at a time and provides a visible completeness outline.
- The assistant labels its own scope and priority suggestions as recommendations.
- Unavailable details become open questions for later student requirements gathering.

## Remaining build questions

These choices can be resolved during implementation without changing the confirmed product direction:

1. Should the proposer be able to save an encrypted or plain browser-local draft, or should closing the page always discard the intake?
2. Should the final download include DOCX only, or also offer a PDF copy as a convenience?
3. Should the document use one neutral course color palette or derive an accent color from a limited set of approved choices?
4. Should the contact section include only name and role, or also optional email/phone fields?
5. What public hosting account or organization will own the deployed application?

## Decision log

| Date | Decision | Rationale |
|---|---|---|
| 2026-08-12 | Initialize a planning-first Git repository | Preserve product decisions before application scaffolding |
| 2026-08-12 | Reframe the primary user from student to project sponsor | Sponsors provide preliminary information; students gather detailed requirements later |
| 2026-08-12 | Use no authentication or dashboard | The artifact is downloaded and delivered to Brent offline |
| 2026-08-12 | Avoid persistent server-side project storage | It is unnecessary for the confirmed handoff workflow and reduces privacy risk |
| 2026-08-12 | Make DOCX the required MVP export | All three target examples are Word project overviews |
| 2026-08-12 | Treat the union of examples as the completeness floor | A generated overview must not become less informative than the samples |
