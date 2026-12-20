const NextResponse=Response; type NextRequest=Request;
import { memoryStore } from "@/lib/auth";
import { requireSession } from "@/lib/auth";

export async function GET(request: NextRequest) {
  const guard = await requireSession(request as unknown as Request);
  if (!guard.ok) return guard.response;

  try {
    const tests = memoryStore.regressionTests.filter((t) => t.orgId === guard.orgId);
    return NextResponse.json({ regressionTests: tests });
  } catch (error: unknown) {
    console.error("[/api/regression-tests GET]", error);
    return NextResponse.json({ error: "Failed to fetch regression tests" }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  const guard = await requireSession(request as unknown as Request);
  if (!guard.ok) return guard.response;

  try {
    // Run all tests action — only run the org's tests
    const orgTests = memoryStore.regressionTests.filter((t) => t.orgId === guard.orgId);
    const incidents = new Map(memoryStore.incidents.filter(i => i.orgId === guard.orgId).map(i => [i.id,i.traceId]));
    const traces = new Map(memoryStore.traces.filter(t => t.orgId === guard.orgId).map(t => [t.id,t]));
    for (const test of orgTests) {
      const trace = traces.get(incidents.get(test.incidentId));
      if (!trace?.spans.length) return Response.json({error:"Missing recorded spans for this suite"}, {status:409});
      test.status = trace.spans.some(s => s.type === "error" || s.status === "error") ? "FAILING" : "PASSING";
      test.lastRunAt = new Date().toISOString();
    }
    return NextResponse.json({
      success: true,
      regressionTests: orgTests
    });
  } catch (error: unknown) {
    console.error("[/api/regression-tests POST]", error);
    return NextResponse.json({ error: "Failed to trigger test suite" }, { status: 500 });
  }
}

