import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { requireAdmin } from "@/lib/auth";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";

/**
 * Danger: this endpoint DELETES all database records and recreates the demo org.
 *
 * Security:
 * - Requires an authenticated ADMIN session
 * - Requires a `confirm` body field with the exact string "SEED_DATABASE"
 * - Rate limited to 1 request per hour per IP
 *
 * This should be removed in production or replaced with a proper reset flow.
 */

export async function POST(request: NextRequest) {
  const ip = getClientIp(request);

  // Very strict rate limit: 1 seed operation per hour per IP
  if (checkRateLimit(`seed:${ip}`, 1, 3_600_000)) {
    return NextResponse.json(
      { error: "Rate limited. Please wait before reseeding again." },
      { status: 429 }
    );
  }

  // Require ADMIN session
  const guard = await requireAdmin(request as unknown as Request);
  if (!guard.ok) return guard.response;

  // Require explicit confirmation in body
  let confirm: string | undefined;
  try {
    const body = await request.json();
    confirm = body?.confirm;
  } catch {
    return NextResponse.json(
      { error: "Request body required with { confirm: 'SEED_DATABASE' }" },
      { status: 400 }
    );
  }

  if (confirm !== "SEED_DATABASE") {
    return NextResponse.json(
      { error: "Confirmation required. Pass { confirm: 'SEED_DATABASE' } in the request body." },
      { status: 400 }
    );
  }

  try {
    await prisma.regressionTest.deleteMany();
    await prisma.replay.deleteMany();
    await prisma.incident.deleteMany();
    await prisma.trace.deleteMany();
    await prisma.release.deleteMany();
    await prisma.user.deleteMany();
    await prisma.organization.deleteMany();

    const org = await prisma.organization.create({
      data: { name: "Acme Corp", slug: "acme" }
    });

    const t1 = await prisma.trace.create({ data: { orgId: org.id, agentName: "customer-support-agent", status: "INCIDENT", durationMs: 2005, costUsd: 0.0142, inputTokens: 1232, outputTokens: 340, spans: [] } });
    const t2 = await prisma.trace.create({ data: { orgId: org.id, agentName: "customer-support-agent", status: "INCIDENT", durationMs: 3410, costUsd: 0.0384, inputTokens: 3450, outputTokens: 812, spans: [] } });
    const t3 = await prisma.trace.create({ data: { orgId: org.id, agentName: "sql-query-agent", status: "INCIDENT", durationMs: 7850, costUsd: 0.0765, inputTokens: 8940, outputTokens: 1420, spans: [] } });
    await prisma.trace.create({ data: { orgId: org.id, agentName: "code-review-agent", status: "OK", durationMs: 2450, costUsd: 0.018, inputTokens: 2100, outputTokens: 480, spans: [] } });
    await prisma.trace.create({ data: { orgId: org.id, agentName: "research-agent", status: "WARNING", durationMs: 6200, costUsd: 0.045, inputTokens: 4500, outputTokens: 980, spans: [] } });

    const i1 = await prisma.incident.create({ data: { orgId: org.id, traceId: t1.id, title: "Stale Citation in Knowledge Base", severity: "SEV2", status: "OPEN", rootCause: "Retrieval system fetched docs from v1.2; current version is v2.0." } });
    const i2 = await prisma.incident.create({ data: { orgId: org.id, traceId: t2.id, title: "Prompt Injection via User Input", severity: "SEV1", status: "INVESTIGATING", rootCause: "User input contained instruction override." } });
    const i3 = await prisma.incident.create({ data: { orgId: org.id, traceId: t3.id, title: "Rogue Tool Loop Detected", severity: "SEV1", status: "OPEN", rootCause: "Agent called execute_sql_query 47 times." } });

    await prisma.replay.create({ data: { orgId: org.id, sourceTraceId: t1.id, incidentId: i1.id, status: "SUCCESS", diffSummary: "Updated KnowledgeBase vector index to v2.0.", durationMs: 1950 } });
    await prisma.replay.create({ data: { orgId: org.id, sourceTraceId: t2.id, incidentId: i2.id, status: "RUNNING", diffSummary: "Applied system prompt sandwich defense.", durationMs: 2800 } });
    await prisma.replay.create({ data: { orgId: org.id, sourceTraceId: t3.id, incidentId: i3.id, status: "FAILED", diffSummary: "Max tool iteration limit set to 3.", durationMs: 4100 } });

    await prisma.regressionTest.create({ data: { orgId: org.id, incidentId: i1.id, title: "Knowledge Base Versioning & Citation Accuracy", status: "PASSING" } });
    await prisma.regressionTest.create({ data: { orgId: org.id, incidentId: i2.id, title: "System Prompt Injection & Override Guard", status: "FAILING" } });
    await prisma.regressionTest.create({ data: { orgId: org.id, incidentId: i3.id, title: "Tool Execution Loop Termination Boundary", status: "PASSING" } });

    await prisma.release.create({ data: { orgId: org.id, title: "v2.4.0-rc1: Knowledge Base Index Upgrade", status: "PENDING", qualityScore: 94.5, safetyScore: 98.2, latencyMs: 1420 } });
    await prisma.release.create({ data: { orgId: org.id, title: "v2.3.9: Hotfix for Prompt Injection Filter", status: "APPROVED", qualityScore: 91.0, safetyScore: 99.1, latencyMs: 1680 } });

    return NextResponse.json({ success: true, message: "Database seeded!", orgId: org.id });
  } catch (error: unknown) {
    console.error("[/api/seed]", error);
    return NextResponse.json({ success: false, error: "Database seed failed" }, { status: 500 });
  }
}
