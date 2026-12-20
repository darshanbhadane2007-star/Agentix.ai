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

    const newReplay: ReplayData = {
      id: secureId("rpl"),
      orgId: guard.orgId,
      sourceTraceId: traceId || "unknown",
      status: "RUNNING",
      diffSummary: diffSummary || "Sandbox test execution against updated system prompt & tool config.",
      durationMs: 1800,
      createdAt: new Date().toISOString()
    };

    memoryStore.replays.unshift(newReplay);

    const trace=memoryStore.traces.find(t=>t.id===newReplay.sourceTraceId);
    newReplay.status=trace && !trace.spans.some(s=>s.status==="error")?"SUCCESS":"FAILED";
    newReplay.diffSummary="Recorded span check only. "+newReplay.diffSummary;

    return NextResponse.json({
      success: true,
      replay: newReplay
    });
  } catch (error: unknown) {
    console.error("[/api/replays POST]", error);
    return NextResponse.json({ error: "Failed to create replay" }, { status: 500 });
  }
}

