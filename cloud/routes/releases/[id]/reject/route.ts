const NextResponse=Response; type NextRequest=Request;
import { memoryStore } from "@/lib/auth";
import { requireAdmin, secureId } from "@/lib/auth";

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const guard = await requireAdmin(request as unknown as Request);
  if (!guard.ok) return guard.response;

  try {
    const releaseId = (await params).id;
    const release = memoryStore.releases.find(
      (r) => r.id === releaseId && r.orgId === guard.orgId
    );

    if (!release) {
      return NextResponse.json({ error: "Release not found" }, { status: 404 });
    }

    if (release.status !== "PENDING") return Response.json({error:"This release was already decided"}, {status:409});
    release.status = "REJECTED";

    memoryStore.auditLogs.unshift({
      id: secureId("aud"),
      timestamp: new Date().toISOString(),
      userEmail: guard.session.user.email ?? "unknown",
      action: `Rejected release ${releaseId}`,
      resourceId: releaseId
    });

    return NextResponse.json({
      success: true,
      release
    });
  } catch (error: unknown) {
    console.error("[/api/releases/[id]/reject]", error);
    return NextResponse.json({ error: "Failed to reject release" }, { status: 500 });
  }
}



