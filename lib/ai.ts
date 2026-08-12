import type { IntakeInput } from "./intake";

const fallback = "What is the single most important outcome this project should demonstrate by the end of the capstone term?";

export async function nextFollowUpQuestion(input: IntakeInput): Promise<string> {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) return fallback;
  const prompt = [
    "You are a capstone project intake assistant.",
    "Ask exactly one focused follow-up question that would most improve a preliminary project overview.",
    "Do not ask for passwords, protected records, confidential data, or student IDs.",
    "Do not approve the project or promise selection.",
    "Avoid asking for information already supplied.",
    `Project intake:\n${JSON.stringify(input, null, 2)}`,
    "Return only the question.",
  ].join("\n\n");
  try {
    const response = await fetch("https://api.openai.com/v1/responses", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({ model: process.env.OPENAI_MODEL || "gpt-5.6-terra", input: prompt, max_output_tokens: 160 }),
    });
    if (!response.ok) return fallback;
    const data = await response.json() as { output_text?: string; output?: Array<{ content?: Array<{ text?: string }> }> };
    const question = data.output_text || data.output?.flatMap((item) => item.content || []).map((item) => item.text || "").join(" ") || "";
    return question.trim() || fallback;
  } catch {
    return fallback;
  }
}
