"use client";

import { useMemo, useState } from "react";

type Intake = {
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

const initial: Intake = {
  projectTitle: "",
  organizationName: "",
  contactName: "",
  contactRole: "",
  projectIdea: "",
  currentProcess: "",
  usersAndStakeholders: "",
  desiredOutcome: "",
  availableResources: "",
  constraints: "",
};

const sections = [
  ["Project identity", "Title, organization, and contact"],
  ["Project opportunity", "The problem and proposed direction"],
  ["Operating context", "Current process, people, and resources"],
  ["Scope and constraints", "Outcome, boundaries, and known limits"],
  ["Later discovery", "Questions students will answer next"],
];

export default function Home() {
  const [intake, setIntake] = useState<Intake>(initial);
  const [status, setStatus] = useState("");
  const [question, setQuestion] = useState("");
  const completed = useMemo(() => {
    return [
      intake.projectTitle,
      intake.organizationName,
      intake.contactName,
      intake.projectIdea,
      intake.currentProcess,
      intake.usersAndStakeholders,
      intake.desiredOutcome,
      intake.availableResources,
      intake.constraints,
    ].filter((value) => value.trim().length > 0).length;
  }, [intake]);
  const progress = Math.round((completed / 9) * 100);
  const update = (key: keyof Intake, value: string) => setIntake((current) => ({ ...current, [key]: value }));

  async function downloadDocument() {
    setStatus("Preparing your Word overview...");
    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(intake),
      });
      if (!response.ok) throw new Error("The document could not be generated.");
      const blob = await response.blob();
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `${(intake.projectTitle || "capstone-project-overview").replace(/[^a-z0-9]+/gi, "-").replace(/^-|-$/g, "").toLowerCase() || "capstone-project-overview"}.docx`;
      link.click();
      URL.revokeObjectURL(url);
      setStatus("Word overview downloaded. Detailed requirements gathering comes next if the project is selected.");
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "The document could not be generated.");
    }
  }

  async function getNextQuestion() {
    setQuestion("Finding the most useful next question...");
    try {
      const response = await fetch("/api/follow-up", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(intake) });
      const data = await response.json() as { question?: string };
      setQuestion(data.question || "What is the single most important outcome this project should demonstrate by the end of the capstone term?");
    } catch {
      setQuestion("What is the single most important outcome this project should demonstrate by the end of the capstone term?");
    }
  }

  return (
    <main className="shell">
      <header className="topbar">
        <div className="brand"><span className="brand-mark">CI</span><span>Capstone Intake</span></div>
        <div className="term">Software Development Capstone · Fall 2026</div>
      </header>
      <section className="hero">
        <p className="eyebrow">Preliminary project overview</p>
        <h1>Turn a project idea into a capstone opportunity students can understand.</h1>
        <p className="hero-copy">Share what you know about the problem, the people involved, and the outcome you want. This guided intake creates a complete starting document for offline review. Students will conduct detailed requirements gathering later.</p>
      </section>
      <section className="workspace">
        <div className="card form-card">
          <p className="section-kicker">Step 1 · Tell us about the opportunity</p>
          <h2>Project intake</h2>
          <p className="intro">You do not need to know the final technology or every requirement. Give concrete examples where you can and leave unknowns for the students to investigate.</p>
          <div className="field-grid">
            <Field label="Project title" hint="A working title is fine." value={intake.projectTitle} onChange={(value) => update("projectTitle", value)} placeholder="Example: Community Garden Volunteer Hub" />
            <Field label="Organization or sponsor" value={intake.organizationName} onChange={(value) => update("organizationName", value)} placeholder="Organization name" />
            <Field label="Primary contact name" value={intake.contactName} onChange={(value) => update("contactName", value)} placeholder="Name" />
            <Field label="Contact role" hint="For example, program coordinator or owner." value={intake.contactRole} onChange={(value) => update("contactRole", value)} placeholder="Role or relationship" />
            <Field full label="What is the project idea?" hint="Describe the product, service, workflow, or decision the students might improve." value={intake.projectIdea} onChange={(value) => update("projectIdea", value)} placeholder="We currently... We would like a system that..." area />
            <Field full label="How is this handled today?" hint="Include tools, steps, delays, duplication, errors, or manual work." value={intake.currentProcess} onChange={(value) => update("currentProcess", value)} placeholder="Today, people receive information by... then they..." area />
            <Field full label="Who uses or depends on this?" hint="Name roles, groups, customers, staff, or other stakeholders." value={intake.usersAndStakeholders} onChange={(value) => update("usersAndStakeholders", value)} placeholder="The main people involved are..." area />
            <Field full label="What would a useful outcome look like?" hint="Describe the improvement, not a promise of a finished system." value={intake.desiredOutcome} onChange={(value) => update("desiredOutcome", value)} placeholder="A useful outcome would help us..." area />
            <Field full label="What resources are available?" hint="Existing files, sample data, domain experts, mockups, equipment, or prior work." value={intake.availableResources} onChange={(value) => update("availableResources", value)} placeholder="We can provide..." area />
            <Field full label="Known constraints or concerns" hint="Include timing, privacy, access, licensing, data, integrations, or scope concerns." value={intake.constraints} onChange={(value) => update("constraints", value)} placeholder="Students should know that..." area />
          </div>
          <div className="notice">Please do not include passwords, protected student records, confidential client data, or other sensitive information. Unknown details will be listed as questions for later requirements gathering.</div>
          <div className="actions"><button className="primary" onClick={downloadDocument}>Download Word overview</button><button className="secondary" onClick={getNextQuestion}>Ask me one question</button><button className="secondary" onClick={() => { setIntake(initial); setStatus(""); setQuestion(""); }}>Start over</button></div>
          {status && <p className="intro" role="status">{status}</p>}
          {question && <div className="notice" role="status"><strong>Focused follow-up:</strong> {question}</div>}
        </div>
        <aside className="card preview-card" aria-label="Live project overview preview">
          <p className="section-kicker">Step 2 · Review the shape</p>
          <div className="preview-title">{intake.projectTitle || "Your project title"}</div>
          <p className="preview-subtitle">{intake.organizationName || "Organization or sponsor"} · Preliminary overview for Software Development Capstone, Fall 2026</p>
          <div className="progress-row"><strong>Intake completeness</strong><span className="progress-label">{completed} of 9 key fields</span></div>
          <div className="progress-bar" aria-label={`${progress}% complete`}><span style={{ width: `${progress}%` }} /></div>
          <div className="outline" style={{ marginTop: 22 }}>{sections.map(([title, detail], index) => <div className="outline-item" key={title}><span className={`status-dot ${index < Math.ceil(completed / 2) ? "done" : ""}`} /><div><strong>{title}</strong><small>{detail}</small></div></div>)}</div>
          <div className="notice">The generated document will include scope recommendations, technical opportunities, risks, assumptions, and concrete questions students should answer next.</div>
        </aside>
      </section>
      <footer className="footer">This tool creates a preliminary project overview. It does not approve projects, guarantee selection, or replace student-led requirements gathering.</footer>
    </main>
  );
}

function Field({ label, hint, value, onChange, placeholder, area, full }: { label: string; hint?: string; value: string; onChange: (value: string) => void; placeholder: string; area?: boolean; full?: boolean }) {
  return <div className={`field ${full ? "full" : ""}`}><label>{label}{hint && <span className="hint"> {hint}</span>}</label>{area ? <textarea value={value} onChange={(event) => onChange(event.target.value)} placeholder={placeholder} /> : <input value={value} onChange={(event) => onChange(event.target.value)} placeholder={placeholder} />}</div>;
}
