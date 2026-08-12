import { NextResponse } from "next/server";
import { nextFollowUpQuestion } from "../../../lib/ai";
import { parseIntake } from "../../../lib/intake";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    const question = await nextFollowUpQuestion(parseIntake(await request.json()));
    return NextResponse.json({ question });
  } catch {
    return NextResponse.json({ question: "What is the single most important outcome this project should demonstrate by the end of the capstone term?" });
  }
}
