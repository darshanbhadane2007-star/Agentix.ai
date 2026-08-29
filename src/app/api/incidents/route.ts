import { NextRequest, NextResponse } from "next/server";
import { memoryStore } from "@/lib/store";
import { requireSession } from "@/lib/auth";

export async function GET(request: NextRequest) {
  const guard = await requireSession(request as unknown as Request);
  if (!guard.ok) return guard.response;

  try {
    const { searchParams } = new URL(request.url);
    const severity = searchParams.get("severity") || "ALL";
    const status = searchParams.get("status") || "ALL";

    // Org-scoped
    let filtered = memoryStore.incidents.filter((inc) => inc.orgId === guard.orgId);

    if (severity !== "ALL") {
      filtered = filtered.filter((inc) => inc.severity === severity);
    }

    if (status !== "ALL") {
      filtered = filtered.filter((inc) => inc.status === status);
    }

    return NextResponse.json({
      incidents: filtered
    });
  } catch (error: unknown) {
    console.error("[/api/incidents]", error);
    return NextResponse.json({ error: "Failed to fetch incidents" }, { status: 500 });
  }
}
