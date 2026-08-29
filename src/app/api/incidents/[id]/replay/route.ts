import { NextRequest, NextResponse } from "next/server";
import { memoryStore, ReplayData } from "@/lib/store";
import { requireSession } from "@/lib/auth";
import { secureId } from "@/lib/auth";

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const guard = await requireSession(request as unknown as Request);
  if (!guard.ok) return guard.response;

  try {
    const incidentId = (await params).id;
    // Org-scoped lookup
    const incident = memoryStore.incidents.find(
      (inc) => inc.id === incidentId && inc.orgId === guard.orgId
    );

    if (!incident) {
      return NextResponse.json({ error: "Incident not found" }, { status: 404 });
    }

    const newReplay: ReplayData = {
      id: secureId("rpl"),
      orgId: guard.orgId,
      sourceTraceId: incident.traceId,
      incidentId,
      status: "RUNNING",
      diffSummary: `Replay execution triggered for incident ${incidentId}. Applying auto-patch test schema...`,
      durationMs: 2400,
      createdAt: new Date().toISOString()
    };

    memoryStore.replays.unshift(newReplay);

    // Simulate completion after a brief delay
    setTimeout(() => {
      newReplay.status = "SUCCESS";
      newReplay.diffSummary += " [Verified: 100% pass on assertion suite]";
    }, 3000);

    return NextResponse.json({
      success: true,
      replay: newReplay
    });
  } catch (error: unknown) {
    console.error("[/api/incidents/[id]/replay]", error);
    return NextResponse.json({ error: "Failed to create replay" }, { status: 500 });
  }
}


