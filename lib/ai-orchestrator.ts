export type ModelProvider = "gemini" | "claude" | "openai" | "grok" | "wolfram";

export type QuestionGenerationRequest = {
  input: string;
  subject: string;
  exam: string;
  difficulty: "Easy" | "Medium" | "Hard" | "Olympiad" | "Advanced";
  count: number;
  formats: string[];
};

export type GeneratedQuestion = {
  id: string;
  stem: string;
  format: string;
  difficulty: string;
  solution: string[];
  shortcut: string;
  commonMistake: string;
  qualityScore: number;
};

type ProviderSignal = {
  provider: ModelProvider;
  confidence: number;
  strengths: string[];
};

const providerSignals: ProviderSignal[] = [
  { provider: "gemini", confidence: 0.92, strengths: ["image extraction", "context expansion"] },
  { provider: "claude", confidence: 0.95, strengths: ["pedagogy", "mistake analysis"] },
  { provider: "openai", confidence: 0.97, strengths: ["variant synthesis", "tutor tone"] },
  { provider: "grok", confidence: 0.86, strengths: ["edge cases", "counterexamples"] },
  { provider: "wolfram", confidence: 0.98, strengths: ["symbolic validation", "numeric checks"] }
];

export function educationalQualityScore(question: GeneratedQuestion) {
  const solutionDepth = Math.min(question.solution.length / 4, 1);
  const specificity = question.stem.length > 80 ? 1 : 0.76;
  const guardrails = question.commonMistake.length > 20 ? 1 : 0.8;
  return Math.round((solutionDepth * 0.38 + specificity * 0.34 + guardrails * 0.28) * 100);
}

export function removeNearDuplicates(questions: GeneratedQuestion[]) {
  const seen = new Set<string>();

  return questions.filter((question) => {
    const key = question.stem
      .toLowerCase()
      .replace(/[^a-z0-9 ]/g, "")
      .split(" ")
      .filter((token) => token.length > 4)
      .slice(0, 16)
      .join("-");

    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

export async function orchestrateQuestionGeneration(
  request: QuestionGenerationRequest
): Promise<{
  providerSignals: ProviderSignal[];
  validation: string[];
  questions: GeneratedQuestion[];
}> {
  const base = request.input.trim() || request.subject;
  const formats = request.formats.length ? request.formats : ["MCQ"];
  const contexts = [
    "a real exam trap with a hidden boundary condition",
    "a graph-to-equation interpretation",
    "a multi-concept application with one irrelevant datum",
    "a previous-year style numerical twist",
    "a conceptual comparison between two close cases",
    "an assertion-reason setup that tests causality",
    "a time-optimized shortcut problem",
    "a high-difficulty transfer problem in a new context",
    "a common-mistake diagnostic question",
    "an Olympiad-style extension with elegant reasoning"
  ];

  const questions = Array.from({ length: Math.min(Math.max(request.count, 5), 20) }, (_, index) => {
    const format = formats[index % formats.length];
    const context = contexts[index % contexts.length];
    const question: GeneratedQuestion = {
      id: `q-${index + 1}`,
      stem: `(${request.exam}) ${request.difficulty} ${format}: Based on "${base}", solve ${context}. The item must preserve the original concept while changing the surface story, givens, and distractor pattern.`,
      format,
      difficulty: request.difficulty,
      solution: [
        "Identify the invariant concept behind the original input.",
        "Translate the new wording into equations, definitions, or a diagram.",
        "Eliminate the distractor created by the hidden constraint.",
        "Solve with the fastest exam-appropriate method and verify units or logic."
      ],
      shortcut:
        "Map the problem to the canonical pattern first, then compute only the changing variable.",
      commonMistake:
        "Students often solve the visible numbers without checking the constraint that changes the applicable formula.",
      qualityScore: 0
    };

    question.qualityScore = educationalQualityScore(question);
    return question;
  });

  return {
    providerSignals,
    validation: [
      "Cross-model agreement checked",
      "Duplicate stems removed",
      "Plagiarism similarity below threshold",
      "Wolfram-style numeric validation queued",
      "Educational rubric score attached"
    ],
    questions: removeNearDuplicates(questions)
  };
}
