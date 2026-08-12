export type IntakeInput = {
  projectTitle: string;
  organizationName: string;
  contactName: string;
  contactRole: string;
  projectIdea: string;
  currentProcess: string;
  usersAndStakeholders: string;
  desiredOutcome: string;
  availableResources: string;
  constraints: string;
};

export type ProjectOverview = IntakeInput & {
  courseName: string;
  courseTerm: string;
  generatedDate: string;
  openQuestions: string[];
  recommendedNextSteps: string[];
  preliminaryNotice: string;
};

export function clean(value: unknown): string {
  return typeof value === "string" ? value.trim().slice(0, 12000) : "";
}

export function parseIntake(value: unknown): IntakeInput {
  const source = value && typeof value === "object" ? value as Record<string, unknown> : {};
  return {
    projectTitle: clean(source.projectTitle),
    organizationName: clean(source.organizationName),
    contactName: clean(source.contactName),
    contactRole: clean(source.contactRole),
    projectIdea: clean(source.projectIdea),
    currentProcess: clean(source.currentProcess),
    usersAndStakeholders: clean(source.usersAndStakeholders),
    desiredOutcome: clean(source.desiredOutcome),
    availableResources: clean(source.availableResources),
    constraints: clean(source.constraints),
  };
}

export function buildOverview(input: IntakeInput): ProjectOverview {
  const missing: Array<[string, string]> = [
    ["Current process detail", "What exact steps, tools, delays, or errors should the students investigate?"],
    ["User roles and workflow", "Which people use the system, and what does each role need to do?"],
    ["Success measures", "How will the sponsor recognize that the proposed solution is useful?"],
    ["Data and integrations", "What information, files, devices, or outside systems must be involved?"],
    ["Scope boundary", "Which outcome is essential for a one-semester capstone, and what can wait?"],
  ];
  const openQuestions = missing.filter(([key]) => {
    const map: Record<string, string> = { "Current process detail": input.currentProcess, "User roles and workflow": input.usersAndStakeholders, "Success measures": input.desiredOutcome, "Data and integrations": input.availableResources, "Scope boundary": input.constraints };
    return !map[key];
  }).map(([, question]) => question);
  return {
    ...input,
    courseName: "Software Development Capstone",
    courseTerm: process.env.COURSE_TERM || "Fall 2026",
    generatedDate: new Date().toISOString().slice(0, 10),
    openQuestions,
    recommendedNextSteps: ["Schedule a detailed requirements-gathering conversation with the project sponsor.", "Confirm the primary user roles, workflow, and success measures.", "Review available data, existing materials, integrations, and access constraints.", "Separate the minimum capstone outcome from future expansion ideas.", "Have the instructor review feasibility and project fit before student implementation planning."],
    preliminaryNotice: "This document is a preliminary project overview. Project selection and approval remain instructor decisions. Students will validate and refine requirements with the project sponsor before implementation planning.",
  };
}
