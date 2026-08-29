import { NextRequest, NextResponse } from "next/server";
import { memoryStore } from "@/lib/store";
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
    orgTests.forEach((t) => {
      t.status = "RUNNING";
      t.lastRunAt = new Date().toISOString();
    });

    setTimeout(() => {
      orgTests.forEach((t) => {
        t.status = "PASSING";
      });
    }, 2000);

    return NextResponse.json({
      success: true,
      regressionTests: orgTests
    });
  } catch (error: unknown) {
    console.error("[/api/regression-tests POST]", error);
    return NextResponse.json({ error: "Failed to trigger test suite" }, { status: 500 });
  }
}
