const NextResponse=Response; type NextRequest=Request;
import { z } from "zod";
import { memoryStore, TraceData } from "@/lib/auth";
import { requireSession } from "@/lib/auth";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";
import { secureId, secureShortId } from "@/lib/auth";

const SpanSchema = z.object({
  id: z.string().optional(),
  type: z.enum(["llm", "tool", "retrieval", "policy", "error"]),
  name: z.string().trim().min(1).max(200),
  durationMs: z.number().finite().nonnegative(),
  status: z.enum(["ok", "warning", "error"]),
  input: z.string().optional(),
  output: z.string().optional(),
  model: z.string().optional(),
  inputTokens: z.number().int().nonnegative().safe().optional(),
  outputTokens: z.number().int().nonnegative().safe().optional()
});

const IngestSchema = z.object({
  agentName: z.string().trim().min(1).max(120),
  spans: z.array(SpanSchema).min(1).max(500),
  durationMs: z.number().finite().positive(),
  costUsd: z.number().finite().nonnegative(),
  inputTokens: z.number().int().nonnegative().safe(),
  outputTokens: z.number().int().nonnegative().safe()
});

export async function POST(request: NextRequest) {
  // Rate limit: 30 requests per minute per IP for ingestion
  const ip = getClientIp(request);
  if (checkRateLimit(`ingest:${ip}`, 30, 60_000)) {
    return NextResponse.json(
      { error: "Too Many Requests. Please slow down." },
      { status: 429 }
    );
  }

  // Auth guard
  const guard = await requireSession(request as unknown as Request);
  if (!guard.ok) return guard.response;

  try {
    const body = await request.json();
    const validated = IngestSchema.parse(body);

    const ids = validated.spans.flatMap(s => s.id ? [s.id] : []);
    if (new Set(ids).size !== ids.length) return Response.json({error:"Duplicate span ID"}, {status:400});
    const hasError = validated.spans.some((s) => s.status === "error" || s.type === "error");
    const hasWarning = validated.spans.some((s) => s.status === "warning");

    const status: TraceData["status"] = hasError ? "INCIDENT" : hasWarning ? "WARNING" : "OK";

    const newTrace: TraceData = {
      id: secureId("trc"),
      orgId: guard.orgId,
      agentName: validated.agentName,
      status,
      durationMs: validated.durationMs,
      costUsd: validated.costUsd,
      inputTokens: validated.inputTokens,
      outputTokens: validated.outputTokens,
      spans: validated.spans.map((s, idx) => ({
        ...s,
        id: s.id || secureId("span")
      })),
      createdAt: new Date().toISOString()
    };

    memoryStore.traces.unshift(newTrace);

    // If an incident status was detected, automatically log an incident
    if (status === "INCIDENT") {
      memoryStore.incidents.unshift({
        id: secureShortId("INC"),
        orgId: guard.orgId,
        traceId: newTrace.id,
        title: `Trace error in ${newTrace.agentName}`,
        severity: "SEV2",
        status: "OPEN",
        rootCause: `Ingestion detected error span in trace execution: ${validated.spans.find((s) => s.status === "error")?.name || "Span error"}`,
        createdAt: new Date().toISOString()
      });
    }

    return NextResponse.json({
      success: true,
      traceId: newTrace.id,
      status: newTrace.status
    });
  } catch (error: unknown) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: "Invalid payload format", details: error.errors }, { status: 400 });
    }
    console.error("[/api/ingest]", error);
    return NextResponse.json({ error: "Ingestion failed" }, { status: 500 });
  }
}

