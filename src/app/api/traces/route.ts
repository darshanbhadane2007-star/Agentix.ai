import { NextRequest, NextResponse } from "next/server";
import { memoryStore } from "@/lib/store";
import { requireSession } from "@/lib/auth";

export async function GET(request: NextRequest) {
  const guard = await requireSession(request as unknown as Request);
  if (!guard.ok) return guard.response;

  try {
    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get("page") || "1", 10);
    const limit = Math.min(parseInt(searchParams.get("limit") || "10", 10) || 10, 100);
    const status = searchParams.get("status") || "ALL";
    const agentName = searchParams.get("agentName") || "ALL";
    const search = (searchParams.get("search") || "").toLowerCase();

    // Scope to the caller's org
    let filtered = memoryStore.traces.filter((t) => t.orgId === guard.orgId);

    if (status !== "ALL") {
      filtered = filtered.filter((t) => t.status.toUpperCase() === status.toUpperCase());
    }

    if (agentName !== "ALL") {
      filtered = filtered.filter((t) => t.agentName.toLowerCase() === agentName.toLowerCase());
    }

    if (search) {
      filtered = filtered.filter(
        (t) =>
          t.id.toLowerCase().includes(search) ||
          t.agentName.toLowerCase().includes(search) ||
          t.spans.some((s) => s.name.toLowerCase().includes(search))
      );
    }

    const total = filtered.length;
    const startIndex = (page - 1) * limit;
    const paginated = filtered.slice(startIndex, startIndex + limit);

    return NextResponse.json({
      traces: paginated,
      total,
      page,
      limit
    });
  } catch (error: unknown) {
    console.error("[/api/traces]", error);
    return NextResponse.json({ error: "Failed to fetch traces" }, { status: 500 });
  }
}
