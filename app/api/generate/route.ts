import { NextResponse } from "next/server";
import { createOverviewDocx } from "../../../lib/docx";
import { buildOverview, parseIntake } from "../../../lib/intake";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const overview = buildOverview(parseIntake(body));
    const buffer = await createOverviewDocx(overview);
    const filename = `${(overview.projectTitle || "capstone-project-overview").replace(/[^a-z0-9]+/gi, "-").replace(/^-|-$/g, "").toLowerCase() || "capstone-project-overview"}.docx`;
    return new NextResponse(new Uint8Array(buffer), { status: 200, headers: { "Content-Type": "application/vnd.openxmlformats-officedocument.wordprocessingml.document", "Content-Disposition": `attachment; filename="${filename}"`, "Cache-Control": "no-store" } });
  } catch {
    return NextResponse.json({ error: "Unable to generate the project overview." }, { status: 400 });
  }
}
