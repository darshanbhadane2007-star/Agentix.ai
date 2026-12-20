const NextResponse=Response; type NextRequest=Request;
import { memoryStore, ReleaseData } from "@/lib/auth";
import { requireSession, secureId } from "@/lib/auth";

export async function GET(request: NextRequest) {
  const guard = await requireSession(request as unknown as Request);
  if (!guard.ok) return guard.response;

  try {
    const releases = memoryStore.releases.filter((r) => r.orgId === guard.orgId);
    return NextResponse.json({ releases });
  } catch (error: unknown) {
    console.error("[/api/releases GET]", error);
    return NextResponse.json({ error: "Failed to fetch releases" }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  const guard = await requireSession(request as unknown as Request);
  if (!guard.ok) return guard.response;

  try {
    const body = await request.json();
    const { title, qualityScore, safetyScore, latencyMs } = body;

    if (typeof title !== "string" || !title.trim() || title.length > 180 ||
        ![qualityScore, safetyScore].every(s => Number.isFinite(s) && s >= 0 && s <= 100) ||
        !Number.isFinite(latencyMs) || latencyMs < 0) {
      return Response.json({error:"Supply a title, scores from 0 to 100 and a nonnegative latency"}, {status:400});
    }
    const newRelease: ReleaseData = {
      id: secureId("REL"),
      orgId: guard.orgId,
      title: title.trim(),
      status: "PENDING",
      qualityScore,
      safetyScore,
      latencyMs,
      createdAt: new Date().toISOString()
    };

    memoryStore.releases.unshift(newRelease);

    return NextResponse.json({
      success: true,
      release: newRelease
    });
  } catch (error: unknown) {
    console.error("[/api/releases POST]", error);
    return NextResponse.json({ error: "Failed to create release" }, { status: 500 });
  }
}

