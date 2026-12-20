const NextResponse=Response; type NextRequest=Request;
import { memoryStore } from "@/lib/auth";
import { requireSession } from "@/lib/auth";

export async function GET(request: NextRequest) {
  const guard = await requireSession(request as unknown as Request);
  if (!guard.ok) return guard.response;

  try {
    const traces = memoryStore.traces.filter((t) => t.orgId === guard.orgId);
    const incidents = memoryStore.incidents.filter((i) => i.orgId === guard.orgId);
    const replays = memoryStore.replays.filter((r) => r.orgId === guard.orgId);

    const totalTraces = traces.length;
    const openIncidents = incidents.filter(
      (inc) => inc.status === "OPEN" || inc.status === "INVESTIGATING"
    ).length;
    const safeReplays = replays.filter((r) => r.status === "SUCCESS").length;
    const securityBlocks = traces.filter(t=>t.spans.some(s=>s.type==="policy" && s.status==="error")).length;

    // Generate last 7 days metrics for charts — use deterministic placeholder
    // values so the UI renders consistently without a real metrics backend.
    const now = new Date();
    const incidentsOverTime = [];
    const traceVolumeOverTime = [];

    for (let i = 6; i >= 0; i--) {
      const d = new Date(now);
      d.setDate(now.getDate() - i);
      const dateStr = d.toLocaleDateString("en-US", { month: "short", day: "numeric" });

      incidentsOverTime.push({
        date: dateStr,
        count: incidents.filter(t=>t.createdAt.slice(0,10)===d.toISOString().slice(0,10)).length
      });

      traceVolumeOverTime.push({
        date: dateStr,
        count: traces.filter(t=>t.createdAt.slice(0,10)===d.toISOString().slice(0,10)).length
      });
    }

    return NextResponse.json({
      totalTraces,
      openIncidents,
      safeReplays,
      securityBlocks,
      incidentsOverTime,
      traceVolumeOverTime,
      recentIncidents: incidents.slice(0, 5)
    });
  } catch (error: unknown) {
    console.error("[/api/overview/stats]", error);
    return NextResponse.json({ error: "Failed to fetch stats" }, { status: 500 });
  }
}

