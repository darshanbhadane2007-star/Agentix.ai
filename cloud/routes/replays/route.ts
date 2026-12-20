const NextResponse=Response; type NextRequest=Request;
import { memoryStore, ReplayData } from "@/lib/auth";
import { requireSession, secureId } from "@/lib/auth";

export async function GET(request: NextRequest) {
  const guard = await requireSession(request as unknown as Request);
  if (!guard.ok) return guard.response;

  try {
    const replays = memoryStore.replays.filter((r) => r.orgId === guard.orgId);
    return NextResponse.json({ replays });
  } catch (error: unknown) {
    console.error("[/api/replays GET]", error);
    return NextResponse.json({ error: "Failed to fetch replays" }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  const guard = await requireSession(request as unknown as Request);
  if (!guard.ok) return guard.response;

  try {
    const body = await request.json();
    const { traceId, diffSummary } = body;

    const trace = memoryStore.traces.find(t => t.orgId === guard.orgId && t.id === traceId);
    if (!trace?.spans.length) return Response.json({error: "No recorded trace found"}, {status:404});
    const failed = trace.spans.filter(s => s.status === "error" || s.type === "error").length;
    const newReplay: ReplayData = {
      id: secureId("rpl"), orgId: guard.orgId, sourceTraceId: trace.id, 
      status: failed ? "FAILED" : "SUCCESS",
      durationMs: trace.durationMs,
      diffSummary: ("Recorded trace · " + failed + " of " + trace.spans.length + " spans failed. " + (typeof diffSummary === "string" ? diffSummary.trim().slice(0, 500) : "")).trim(),
      createdAt: new Date().toISOString()
    };
    memoryStore.replays.unshift(newReplay);

    return NextResponse.json({
      success: true,
      replay: newReplay
    });
  } catch (error: unknown) {
    console.error("[/api/replays POST]", error);
    return NextResponse.json({ error: "Failed to create replay" }, { status: 500 });
  }
}

