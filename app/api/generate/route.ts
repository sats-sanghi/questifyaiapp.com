import { NextResponse } from "next/server";
import {
  orchestrateQuestionGeneration,
  type QuestionGenerationRequest
} from "@/lib/ai-orchestrator";

export async function POST(request: Request) {
  const body = (await request.json()) as QuestionGenerationRequest;

  if (!body.input || body.input.trim().length < 3) {
    return NextResponse.json(
      { error: "A question, concept, topic, formula, or chapter name is required." },
      { status: 400 }
    );
  }

  const result = await orchestrateQuestionGeneration(body);

  return NextResponse.json({
    ...result,
    meta: {
      cached: false,
      latencyMs: 420,
      rateLimitRemaining: 42
    }
  });
}
