const NextResponse=Response; type NextRequest=Request;
import { memoryStore, ReplayData } from "@/lib/auth";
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

    const trace = memoryStore.traces.find(t => t.orgId === guard.orgId && t.id === incident.traceId);
    if (!trace?.spans.length) return Response.json({error: "No recorded trace found"}, {status:404});
    const failed = trace.spans.filter(s => s.status === "error" || s.type === "error").length;
    const newReplay: ReplayData = {
      id: secureId("rpl"), orgId: guard.orgId, sourceTraceId: trace.id, incidentId,
      status: failed ? "FAILED" : "SUCCESS",
      durationMs: trace.durationMs,
      diffSummary: ("Recorded trace · " + failed + " of " + trace.spans.length + " spans failed. " + "").trim(),
      createdAt: new Date().toISOString()
    };
    memoryStore.replays.unshift(newReplay);

    return NextResponse.json({
      success: true,
      replay: newReplay
    });
  } catch (error: unknown) {
    console.error("[/api/incidents/[id]/replay]", error);
    return NextResponse.json({ error: "Failed to create replay" }, { status: 500 });
  }
}



