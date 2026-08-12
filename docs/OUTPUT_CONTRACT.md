# Generated Project Overview Contract

## Purpose

This contract defines the minimum structured data and rendered Word content for every generated Software Development Capstone project overview. It combines the substantive coverage found across all three supplied examples and adds clearer handling for assumptions, open questions, provenance, scope, and privacy.

The document is preliminary. It helps students understand a project opportunity before selection and detailed requirements gathering. It is not a completed requirements specification, approval, contract, or delivery promise.

## Completeness principle

The examples range from four to five pages. The generated overview should normally be four to six substantive pages, but a page count alone is not the acceptance test.

A document passes when:

- every applicable section below is present;
- material unknowns appear as open questions instead of disappearing;
- recommendations are not presented as client-confirmed facts;
- feature priorities include descriptions and provenance;
- the document gives students enough context to judge the domain, likely scope, technical depth, available support, and next discovery work;
- irrelevant sections are omitted or marked not applicable without padding the document.

## Information provenance

Every material field should carry or inherit one of these statuses:

| Status | Meaning | Document treatment |
|---|---|---|
| `reported` | Explicitly supplied by the proposer | State directly and neutrally |
| `inferred` | Reasonable interpretation of supplied information | Label as an assumption needing confirmation |
| `recommended` | Scope, priority, risk, or technical suggestion from the assistant | Label as a preliminary recommendation |
| `unresolved` | Information is missing, conflicting, or requires later discovery | Place in open questions or requirements-gathering items |

The model may improve wording but must not silently promote an inference or recommendation to a reported fact.

## Structured project object

The implementation schema may use different TypeScript names, but it must represent at least the following information:

```text
documentMetadata
  courseName
  courseTerm
  projectTitle
  organizationName
  projectSubtitle
  generatedDate

projectOverview
  organizationContext
  currentProblem
  proposedDirection
  expectedValue

contact
  name
  role
  optionalContactDetails

businessContext
  businessOrMissionDescription
  productsOrServices
  operatingScale[]
  currentProcessSteps[]
  painPoints[]

existingResources
  priorWork[]
  availableData[]
  documentsAndAssets[]
  domainExpertise[]
  equipmentLicensesAndAccess[]

stakeholders[]
  nameOrGroup
  role
  involvement
  provenance

usersAndRoles[]
  role
  goals
  capabilities[]
  accessConsiderations[]
  provenance

solutionContext
  majorWorkflows[]
  inputs[]
  outputs[]
  storedData[]
  integrations[]
  businessRulesAndConstraints[]

prioritizedRequirements[]
  title
  description
  priority: high | medium | future
  provenance: reported | inferred | recommended | unresolved
  rationale

coreTechnicalAreas[]
  area
  expectedCapabilities[]
  complexityNotes

designAndUsability
  targetDevices[]
  userExperienceNeeds[]
  accessibilityNeeds[]
  visualOrBrandGuidance[]

technicalChallengesAndLearningOpportunities[]
  challenge
  whyItMatters
  possibleLearningValue

importantConsiderations[]
  topic
  detail
  impact
  provenance

scope
  minimumViableOutcome[]
  laterPossibilities[]
  explicitlyOutOfScope[]

risks[]
  risk
  likelihood: low | medium | high | unknown
  impact: low | medium | high | unknown
  mitigationOrDiscoveryStep
  provenance

assumptions[]
  assumption
  confirmationNeededFrom

openQuestions[]
  question
  whyItMatters
  suggestedOwner
  stage: sponsor_follow_up | student_requirements_gathering | instructor_review

recommendedTeamSize
  value
  rationale
  provenance

nextSteps[]
  action
  ownerOrParticipant
  timingOrTrigger
```

Unknown scalar values remain null. Unknown collections remain empty. The system does not create plausible filler merely to satisfy a visual template.

## Required Word document structure

### Opening block

- Header: `Software Development Capstone — {configured term}`
- Project title
- Organization or sponsor name
- `Capstone Project Overview`
- Generated date or version metadata in a restrained location

### 1. Project Overview

Two concise parts:

1. Organization and current problem or opportunity.
2. Proposed project direction and expected value.

The overview must explain why the project exists, not only list desired software features.

### 2. Contact and Key Stakeholders

- Primary contact name and role.
- Stakeholder table when multiple people or groups matter.
- Optional contact details only when the proposer chooses to include them.

### 3. Business or Operating Context

Include applicable content such as:

- mission, products, services, or affected program;
- approximate operating scale;
- users, locations, transaction volumes, schedules, or time horizon;
- domain terminology needed to understand the opportunity.

Use a compact metric table only when the information is genuinely comparable.

### 4. Current Process and Pain Points

- Numbered current workflow when sequence matters.
- Specific pain points, errors, delays, duplication, cost, capacity limits, or user friction.
- Existing tools such as spreadsheets, forms, email, documents, or manual coordination.

Avoid generic statements such as “the process is inefficient” without the mechanism or consequence.

### 5. Existing Work and Available Resources

- Prior proposals, mockups, code, sample files, datasets, APIs, subject-matter expertise, equipment, or licenses.
- Availability and limitations of each resource.
- A warning when students must validate prior work rather than treat it as final.

### 6. Users, Roles, and Major Workflows

- User-role table with goals or capabilities when the project has multiple roles.
- Major user or business workflows.
- Access, privacy, or permission considerations without inventing a security design.

### 7. Business Rules, Constraints, Data, and Integrations

- Important rules or decision logic.
- Inputs, outputs, stored data, and data sensitivity.
- External systems, devices, APIs, files, or services.
- Known access, licensing, reliability, or availability constraints.

Unknown rules must become later requirements-gathering questions.

### 8. Prioritized Requirements

Render a readable table or grouped list with:

- `High`: likely minimum project outcome;
- `Medium`: valuable but negotiable scope;
- `Future`: expansion possibilities beyond the initial capstone scope.

Each requirement needs a short title and meaningful description. Priorities supplied by the proposer are reported facts. Priorities suggested by the assistant must be introduced as preliminary recommendations.

### 9. Core Technical Areas

Describe the technical capabilities the project is likely to require, such as:

- data modeling and storage;
- business logic or algorithms;
- web or mobile interface;
- document/report generation;
- integrations and imports/exports;
- security, privacy, or authorization;
- deployment and operations.

Do not prescribe a technology stack unless the proposer identifies a real constraint or the document labels it as an option for student evaluation.

### 10. Design, Usability, and Accessibility Requirements

Include applicable device targets, user skill levels, accessibility needs, workflow simplicity, visual guidance, and brand considerations.

This section cannot be reduced to a color preference when the real concern is usability for a particular audience.

### 11. Technical Challenges and Learning Opportunities

Explain the meaningful technical depth students may encounter and why it is educationally valuable. Examples include algorithms, complex date logic, data imports, document generation, rule engines, role-based experiences, responsive interfaces, or integration reliability.

Do not exaggerate complexity to make a project appear more substantial.

### 12. Important Considerations, Risks, and Scope Boundaries

- Greenfield versus existing codebase.
- Dependencies on sponsor availability, data, accounts, vendors, APIs, feedback, or equipment.
- Feasibility and one-semester scope concerns.
- MVP boundaries and explicitly deferred work.
- Material privacy, security, accessibility, legal, or ethical concerns.
- Recommended mitigation or discovery action.

### 13. Assumptions and Questions for Later Requirements Gathering

This is a required improvement over the samples.

- List assumptions that influenced the overview.
- List unresolved business rules, workflows, data details, success measures, constraints, or stakeholder decisions.
- Identify which questions should be answered by the sponsor, students, or Brent.

The section makes the boundary between preliminary intake and detailed student discovery visible.

### 14. Recommended Team Size

Provide a value only when supported. `To be determined` is acceptable and preferable to an invented number. Any model suggestion must include a brief rationale and be labeled preliminary.

### 15. Next Steps if Selected

Use three to eight concrete actions, normally beginning with a detailed requirements-gathering session. Include relevant steps such as validating prior materials, obtaining sample data, confirming business rules, narrowing scope, evaluating architecture, and creating UI/UX artifacts.

### Closing note

Include a concise statement equivalent to:

> This document is a preliminary project overview. Project selection and approval remain instructor decisions. Students will validate and refine requirements with the project sponsor before implementation planning.

The exact wording may be improved, but those boundaries may not be removed.

## Layout and accessibility contract

- US Letter portrait with consistent margins.
- Professional title block and restrained course accent color.
- Clear Heading 1, Heading 2, and body hierarchy.
- Real Word lists and table structures, not visually simulated text.
- Repeating headers for multi-page tables.
- Intentional column widths based on content.
- No clipped text, fixed-height rows, orphaned headings, overlapping objects, or empty trailing pages.
- Page header with course and term; footer with page number.
- Sufficient contrast and readable body type.
- Tables used only for repeated comparable records.
- Metadata and generated-document properties scrubbed of unnecessary personal information.

## Acceptance checks

For each generated document, verify:

- [ ] Project title, sponsor, course, and configured term are correct.
- [ ] The overview covers organization, problem, direction, and value.
- [ ] Current process and pain points are specific.
- [ ] Existing resources and limitations are recorded.
- [ ] Users, workflows, business rules, data, and integrations are addressed or explicitly unresolved.
- [ ] High, medium, and future requirements include descriptions and provenance.
- [ ] Technical areas and learning opportunities are credible.
- [ ] Scope, dependencies, and material risks are visible.
- [ ] Assumptions and later requirements-gathering questions are present.
- [ ] Next steps are concrete.
- [ ] Preliminary, selection, and approval boundaries are explicit.
- [ ] No unsupported facts or promises appear.
- [ ] Rendered pages pass visual inspection.
