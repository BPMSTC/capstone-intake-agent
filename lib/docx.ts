import { AlignmentType, BorderStyle, Document, Footer, Header, HeadingLevel, Packer, PageNumber, Paragraph, ShadingType, Table, TableCell, TableRow, TextRun, WidthType } from "docx";
import type { ProjectOverview } from "./intake";

const green = "28624A";
const soft = "E5F0EA";

const text = (value: string, bold = false) => new TextRun({ text: value || "Not provided", bold, font: "Arial", size: 20 });
const heading = (value: string) => new Paragraph({ text: value, heading: HeadingLevel.HEADING_1, spacing: { before: 210, after: 70 }, keepNext: true, run: { font: "Arial", color: green, bold: true, size: 28 } });
const para = (value: string) => new Paragraph({ children: [text(value)], spacing: { after: 90, line: 260 } });
const bullet = (value: string) => new Paragraph({ children: [text(value)], bullet: { level: 0 }, keepNext: true, spacing: { after: 35, line: 245 } });

function table(rows: Array<[string, string]>) {
  return new Table({ width: { size: 9360, type: WidthType.DXA }, rows: [new TableRow({ children: ["Field", "Details"].map((value) => new TableCell({ shading: { fill: green, type: ShadingType.CLEAR }, children: [new Paragraph({ children: [new TextRun({ text: value, bold: true, color: "FFFFFF", font: "Arial", size: 19 })] })] })) }), ...rows.map(([left, right]) => new TableRow({ children: [left, right].map((value) => new TableCell({ children: [new Paragraph({ children: [text(value, left === value)] })] })) }))] });
}

export async function createOverviewDocx(overview: ProjectOverview): Promise<Buffer> {
  const header = new Header({ children: [new Paragraph({ alignment: AlignmentType.RIGHT, children: [new TextRun({ text: `${overview.courseName} - ${overview.courseTerm}`, italics: true, color: "6B746F", font: "Arial", size: 18 })] })] });
  const footer = new Footer({ children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ children: ["Page ", PageNumber.CURRENT], font: "Arial", size: 18 })] })] });
  const children: (Paragraph | Table)[] = [
    new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 80 }, children: [new TextRun({ text: overview.projectTitle || "Capstone Project Overview", bold: true, color: green, font: "Arial", size: 42 })] }),
    new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 40 }, children: [new TextRun({ text: overview.organizationName || "Project Sponsor", color: "6B746F", font: "Arial", size: 26 })] }),
    new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 300 }, children: [new TextRun({ text: "Preliminary Capstone Project Overview", color: "8A928D", font: "Arial", size: 22 })] }),
    heading("Project Overview"),
    para(overview.projectIdea || "The sponsor has not yet provided a detailed project description. Students should clarify the problem, proposed direction, and expected value during requirements gathering."),
    para(overview.desiredOutcome ? `Expected value or outcome: ${overview.desiredOutcome}` : "Expected value and success measures remain open questions for later requirements gathering."),
    heading("Contact and Key Stakeholders"),
    table([["Primary contact", overview.contactName || "Not provided"], ["Contact role", overview.contactRole || "Not provided"], ["Organization", overview.organizationName || "Not provided"]]),
    heading("Current Process and Pain Points"),
    para(overview.currentProcess || "The current process has not been described yet. Students should document the existing workflow, tools, manual steps, and pain points with the sponsor."),
    heading("Business and Operating Context"),
    para(overview.organizationName ? `${overview.organizationName} is the sponsoring organization for this preliminary opportunity. The sponsor should confirm the operating scale, locations, volume, timing, and domain terminology that will shape the project.` : "The organization context and operating scale remain to be confirmed with the sponsor."),
    heading("Users, Stakeholders, and Workflow"),
    para(overview.usersAndStakeholders || "User roles and stakeholder involvement remain to be confirmed."),
    heading("Existing Work and Available Resources"),
    para(overview.availableResources || "Available files, sample data, prior work, domain experts, equipment, and access requirements remain to be confirmed."),
    heading("Data, Business Rules, and Integrations"),
    para(overview.availableResources ? `Potential data or resource inputs identified so far: ${overview.availableResources}` : "Students should confirm the inputs, outputs, stored data, business rules, external systems, devices, APIs, file formats, and access constraints during requirements gathering."),
    heading("Preliminary Scope and Technical Opportunities"),
    bullet("High priority: clarify the smallest useful outcome that can be demonstrated within one capstone term."),
    bullet("Medium priority: identify supporting workflows, reports, imports, exports, integrations, and usability needs."),
    bullet("Future possibilities: defer advanced automation, broad integrations, analytics, or expansion until the core outcome is understood."),
    para("Potential technical areas should be selected after requirements gathering. Depending on the project, students may explore data modeling, business rules, responsive interfaces, document or report generation, integrations, security, accessibility, or deployment."),
    heading("Design, Usability, and Accessibility"),
    para("The final experience should fit the intended users, devices, and workflow. Students should confirm technical comfort, accessibility needs, mobile or desktop expectations, language, visual guidance, and any brand or presentation requirements with the sponsor."),
    heading("Technical Challenges and Learning Opportunities"),
    bullet("Translate a real-world process into a clear, testable software workflow."),
    bullet("Design a maintainable data model and business rules from incomplete initial information."),
    bullet("Balance a useful minimum outcome against future ideas and integration complexity."),
    heading("Important Considerations, Risks, and Constraints"),
    para(overview.constraints || "Constraints, dependencies, privacy concerns, data availability, licensing, and access requirements remain to be confirmed."),
    heading("Scope Boundaries and Recommended Team Size"),
    para("Recommended team size: to be determined after the scope, technical depth, and available sponsor support are confirmed. Students and the instructor should agree on the minimum demonstrable outcome before implementation planning."),
    heading("Questions for Student Requirements Gathering"),
    ...(overview.openQuestions.length ? overview.openQuestions.map((question) => bullet(question)) : [bullet("What are the primary user roles and most important workflows?"), bullet("What data, files, systems, devices, or integrations are required?"), bullet("What is the minimum outcome for the capstone term?"), bullet("How will the sponsor evaluate whether the result is useful?")]),
    heading("Recommended Next Steps"),
    ...overview.recommendedNextSteps.map((step) => bullet(step)),
    new Paragraph({ keepLines: true, spacing: { before: 150, after: 60 }, shading: { fill: soft, type: ShadingType.CLEAR }, border: { left: { style: BorderStyle.SINGLE, size: 16, color: green } }, children: [new TextRun({ text: overview.preliminaryNotice, bold: true, font: "Arial", size: 18, color: "184A37" })] }),
  ];
  const document = new Document({ sections: [{ headers: { default: header }, footers: { default: footer }, properties: {}, children }], styles: { default: { document: { run: { font: "Arial", size: 21 }, paragraph: { spacing: { line: 276 } } } } } });
  return Packer.toBuffer(document);
}
