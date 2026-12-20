const NextResponse=Response; type NextRequest=Request;
import { memoryStore } from "@/lib/auth";
import { requireAdmin, secureId } from "@/lib/auth";

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  // requireAdmin enforces both session + ADMIN role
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
    release.status = "APPROVED";

    memoryStore.auditLogs.unshift({
      id: secureId("aud"),
      timestamp: new Date().toISOString(),
      userEmail: guard.session.user.email ?? "unknown",
      action: `Approved release ${releaseId}`,
      resourceId: releaseId
    });

    return NextResponse.json({
      success: true,
      release
    });
  } catch (error: unknown) {
    console.error("[/api/releases/[id]/approve]", error);
    return NextResponse.json({ error: "Failed to approve release" }, { status: 500 });
  }
}



