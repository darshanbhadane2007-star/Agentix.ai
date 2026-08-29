import { NextRequest, NextResponse } from "next/server";
import { memoryStore, ReleaseData } from "@/lib/store";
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

    const newRelease: ReleaseData = {
      id: secureId("REL"),
      orgId: guard.orgId,
      title: title || "Candidate Agent Release Build",
      status: "PENDING",
      qualityScore: qualityScore || 95.2,
      safetyScore: safetyScore || 99.4,
      latencyMs: latencyMs || 1350,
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
