import { NextResponse } from "next/server";

import { auth } from "@/auth";
import { dismissDecision } from "@/lib/api";

export async function POST(
  _request: Request,
  context: { params: Promise<{ decisionId: string }> },
) {
  const session = await auth();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { decisionId } = await context.params;
    const result = await dismissDecision(decisionId);
    return NextResponse.json(result);
  } catch (error) {
    const detail = error instanceof Error ? error.message : "Unknown error";
    return NextResponse.json({ error: detail }, { status: 500 });
  }
}
