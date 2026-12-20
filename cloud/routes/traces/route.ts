const NextResponse=Response; type NextRequest=Request;
import { memoryStore } from "@/lib/auth";
import { requireSession } from "@/lib/auth";

export async function GET(request: NextRequest) {
  const guard = await requireSession(request as unknown as Request);
  if (!guard.ok) return guard.response;

  try {
    const { searchParams } = new URL(request.url);
    const page = Number(searchParams.get("page") ?? 1);
    const limit = Number(searchParams.get("limit") ?? 10);
    if (!Number.isSafeInteger(page) || page < 1 || !Number.isInteger(limit) || limit < 1 || limit > 100) {
      return Response.json({error:"Expected a positive page and a limit from 1 to 100"}, {status:400});
    }
    const status = searchParams.get("status") || "ALL";
    const agentName = searchParams.get("agentName") || "ALL";
    const search = (searchParams.get("search") || "").toLowerCase();

    // Scope to the caller's org
    let filtered = memoryStore.traces.filter((t) => t.orgId === guard.orgId);

    const agents = Array.from(new Set(filtered.map(t => t.agentName))).sort();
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
      traces: paginated.map(({spans, ...trace}) => ({...trace, spanCount: spans.length})),
      agents,
      total,
      page,
      limit
    });
  } catch (error: unknown) {
    console.error("[/api/traces]", error);
    return NextResponse.json({ error: "Failed to fetch traces" }, { status: 500 });
  }
}

