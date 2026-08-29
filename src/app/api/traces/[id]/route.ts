import { NextRequest, NextResponse } from "next/server";
import { memoryStore } from "@/lib/store";
import { requireSession } from "@/lib/auth";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const guard = await requireSession(request as unknown as Request);
  if (!guard.ok) return guard.response;

  try {
    const traceId = (await params).id;
    // Org-scoped: a user from Org A cannot read Org B's trace.
    const trace = memoryStore.traces.find(
      (t) => t.id === traceId && t.orgId === guard.orgId
    );

    if (!trace) {
      return NextResponse.json({ error: "Trace not found" }, { status: 404 });
    }

    const incident = memoryStore.incidents.find(
      (inc) => inc.traceId === traceId && inc.orgId === guard.orgId
    );

    return NextResponse.json({
      trace,
      incident: incident || null
    });
  } catch (error: unknown) {
    console.error("[/api/traces/[id]]", error);
    return NextResponse.json({ error: "Failed to fetch trace" }, { status: 500 });
  }
}


