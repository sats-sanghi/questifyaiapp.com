"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import {
  ArrowLeft,
  ArrowRight,
  BarChart3,
  Bell,
  BookMarked,
  BookOpen,
  Bookmark,
  Brain,
  ChevronDown,
  ChevronRight,
  ClipboardList,
  Crown,
  FileText,
  FlaskConical,
  Gauge,
  Home as HomeIcon,
  Layers3,
  LineChart,
  Menu,
  MessageCircle,
  NotebookTabs,
  Plus,
  Search,
  ShieldCheck,
  Sparkles,
  Target,
  TestTube2,
  Timer,
  Trophy,
  Upload,
  UserRound,
  WandSparkles,
  X,
  Zap
} from "lucide-react";
import {
  aiPipeline,
  conceptHeatmap,
  dashboardStats,
  exams,
  generationFormats,
  mentorMessages,
  mocks,
  performance,
  revisionModes,
} from "@/lib/platform-data";
import type { GeneratedQuestion } from "@/lib/ai-orchestrator";

type GenerationResponse = {
  questions: GeneratedQuestion[];
  validation: string[];
  providerSignals: Array<{ provider: string; confidence: number; strengths: string[] }>;
};

type Workspace = "ai" | "revision" | "mocks" | "analysis" | "notebooks" | "community" | "premium" | "admin";

const workspaces: Array<{
  id: Workspace;
  label: string;
  helper: string;
  icon: React.ComponentType<{ className?: string }>;
  badge?: string;
}> = [
  { id: "ai", label: "AI Generator", helper: "Similar questions", icon: WandSparkles },
  { id: "revision", label: "Revision", helper: "Flashcards and notes", icon: BookMarked },
  { id: "mocks", label: "Mock Tests", helper: "Full and sectional", icon: ClipboardList },
  { id: "analysis", label: "Analysis", helper: "Performance map", icon: BarChart3, badge: "NEW" },
  { id: "notebooks", label: "Notebooks", helper: "OCR uploads", icon: NotebookTabs },
  { id: "community", label: "Community", helper: "Doubts and battles", icon: MessageCircle },
  { id: "premium", label: "Premium", helper: "Plans and rewards", icon: Crown },
  { id: "admin", label: "Admin", helper: "Operations", icon: ShieldCheck }
];

const primaryRail = [
  { id: "home", label: "Home", icon: HomeIcon },
  { id: "tests", label: "Tests", icon: ClipboardList },
  { id: "premium", label: "Premium", icon: Crown },
  { id: "notebooks", label: "Notebooks", icon: BookOpen },
  { id: "profile", label: "Profile", icon: UserRound }
];

const subjectsList = [
  { name: "Physics", icon: Target, color: "bg-orange-500", q: "2225 Qs" },
  { name: "Chemistry", icon: FlaskConical, color: "bg-emerald-500", q: "1984 Qs" },
  { name: "Mathematics", icon: Gauge, color: "bg-blue-500", q: "2410 Qs" },
  { name: "Biology", icon: TestTube2, color: "bg-green-500", q: "1872 Qs" }
];

const chapters = [
  { name: "Math in Physics", icon: Plus, done: "6/6 Qs", meta: "2024: 1 Qs | 2023: 1 Qs", color: "text-orange-400" },
  { name: "Units & Dimensions", icon: Layers3, done: "16/16 Qs", meta: "2024: 2 Qs | 2023: 3 Qs", color: "text-emerald-400", active: true },
  { name: "Motion in 1D", icon: ArrowRight, done: "0/18 Qs", meta: "2024: 2 Qs | 2023: 2 Qs", color: "text-blue-400" },
  { name: "Motion in 2D", icon: LineChart, done: "17/28 Qs", meta: "2024: 5 Qs | 2023: 1 Qs", color: "text-violet-400" },
  { name: "Laws of Motion", icon: Target, done: "9/31 Qs", meta: "2024: 4 Qs | 2023: 3 Qs", color: "text-cyan-400" }
];

const flashcards = [
  { title: "Electrostatics formulas", due: "Due now", count: 42, strength: 68 },
  { title: "Organic GOC traps", due: "In 2 hours", count: 31, strength: 54 },
  { title: "Coordinate geometry", due: "Tomorrow", count: 25, strength: 82 }
];

const difficulty = ["Easy", "Medium", "Hard", "Advanced"];
const mobileTabs: Workspace[] = ["ai", "revision", "mocks", "analysis", "notebooks"];

export default function Home() {
  const [workspace, setWorkspace] = useState<Workspace>("ai");
  const [mobileMenu, setMobileMenu] = useState(false);
  const [selectedSubject, setSelectedSubject] = useState("Physics");
  const [selectedExam, setSelectedExam] = useState("BITSAT");
  const [selectedDifficulty, setSelectedDifficulty] = useState("Advanced");
  const [activeFormat, setActiveFormat] = useState("MCQ");
  const [input, setInput] = useState("Units and dimensions PYQ involving dimensional consistency");

  const activeWorkspace = useMemo(
    () => workspaces.find((item) => item.id === workspace) ?? workspaces[0],
    [workspace]
  );

  return (
    <main className="min-h-dvh bg-[#1f252d] text-white">
      <div className="flex h-dvh min-h-dvh overflow-hidden">
        <PrimaryRail setWorkspace={setWorkspace} />
        <SecondaryPanel
          workspace={workspace}
          setWorkspace={setWorkspace}
          selectedSubject={selectedSubject}
          setSelectedSubject={setSelectedSubject}
          mobileMenu={mobileMenu}
          setMobileMenu={setMobileMenu}
        />

        <section className="flex min-w-0 flex-1 flex-col bg-[#20262e] pb-[calc(4.75rem+env(safe-area-inset-bottom))] lg:pb-0">
          <TopBar
            activeWorkspace={activeWorkspace}
            selectedExam={selectedExam}
            setSelectedExam={setSelectedExam}
            setMobileMenu={setMobileMenu}
          />

          <MobileQuickSwitch
            workspace={workspace}
            setWorkspace={setWorkspace}
            selectedSubject={selectedSubject}
            setSelectedSubject={setSelectedSubject}
            selectedExam={selectedExam}
            setSelectedExam={setSelectedExam}
          />

          <div className="min-h-0 flex-1 overflow-y-auto px-3 pb-5 pt-3 sm:px-6 lg:px-8">
            <motion.div
              key={workspace}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.22 }}
              className="mx-auto max-w-7xl"
            >
              {workspace === "ai" && (
                <AiGenerator
                  input={input}
                  setInput={setInput}
                  selectedExam={selectedExam}
                  selectedSubject={selectedSubject}
                  selectedDifficulty={selectedDifficulty}
                  setSelectedDifficulty={setSelectedDifficulty}
                  activeFormat={activeFormat}
                  setActiveFormat={setActiveFormat}
                />
              )}
              {workspace === "revision" && <RevisionVault />}
              {workspace === "mocks" && <MockTests selectedExam={selectedExam} />}
              {workspace === "analysis" && <Analysis />}
              {workspace === "notebooks" && <Notebooks />}
              {workspace === "community" && <Community />}
              {workspace === "premium" && <Premium />}
              {workspace === "admin" && <Admin />}
            </motion.div>
          </div>
        </section>
        <MobileTabBar workspace={workspace} setWorkspace={setWorkspace} />
      </div>
    </main>
  );
}

function PrimaryRail({ setWorkspace }: { setWorkspace: (workspace: Workspace) => void }) {
  return (
    <aside className="hidden w-28 shrink-0 flex-col items-center border-r border-white/8 bg-[#1a2028] py-8 lg:flex">
      <button
        onClick={() => setWorkspace("ai")}
        className="mb-10 grid h-12 w-12 place-items-center rounded-xl bg-blue-500 text-white shadow-[0_16px_38px_rgba(59,130,246,0.34)]"
      >
        <Bookmark className="h-6 w-6 fill-white/25" />
      </button>

      <nav className="flex flex-1 flex-col items-center gap-7">
        {primaryRail.map((item) => (
          <button
            key={item.id}
            onClick={() => {
              if (item.id === "tests") setWorkspace("mocks");
              if (item.id === "premium") setWorkspace("premium");
              if (item.id === "notebooks") setWorkspace("notebooks");
              if (item.id === "home" || item.id === "profile") setWorkspace("analysis");
            }}
            className="group flex w-full flex-col items-center gap-2 text-slate-300 transition hover:text-white"
          >
            <span className="grid h-14 w-14 place-items-center rounded-2xl transition group-hover:bg-white group-hover:text-[#20262e]">
              <item.icon className="h-6 w-6" />
            </span>
            <span className="text-sm font-semibold">{item.label}</span>
          </button>
        ))}
      </nav>
    </aside>
  );
}

function SecondaryPanel({
  workspace,
  setWorkspace,
  selectedSubject,
  setSelectedSubject,
  mobileMenu,
  setMobileMenu
}: {
  workspace: Workspace;
  setWorkspace: (workspace: Workspace) => void;
  selectedSubject: string;
  setSelectedSubject: (subject: string) => void;
  mobileMenu: boolean;
  setMobileMenu: (open: boolean) => void;
}) {
  return (
    <>
      <aside className="hidden w-[29rem] shrink-0 border-r border-white/8 bg-[#20262e] px-7 py-7 xl:block">
        <SideContent
          workspace={workspace}
          setWorkspace={setWorkspace}
          selectedSubject={selectedSubject}
          setSelectedSubject={setSelectedSubject}
        />
      </aside>

      {mobileMenu && (
        <div className="fixed inset-0 z-50 bg-black/50 xl:hidden">
          <aside className="h-full w-[min(92vw,28rem)] bg-[#20262e] px-5 py-5 shadow-2xl">
            <button
              onClick={() => setMobileMenu(false)}
              className="mb-4 grid h-11 w-11 place-items-center rounded-xl bg-white/8"
            >
              <X className="h-5 w-5" />
            </button>
            <SideContent
              workspace={workspace}
              setWorkspace={(next) => {
                setWorkspace(next);
                setMobileMenu(false);
              }}
              selectedSubject={selectedSubject}
              setSelectedSubject={setSelectedSubject}
            />
          </aside>
        </div>
      )}
    </>
  );
}

function SideContent({
  workspace,
  setWorkspace,
  selectedSubject,
  setSelectedSubject
}: {
  workspace: Workspace;
  setWorkspace: (workspace: Workspace) => void;
  selectedSubject: string;
  setSelectedSubject: (subject: string) => void;
}) {
  return (
    <div className="flex h-full flex-col">
      <button className="mb-8 grid h-11 w-11 place-items-center rounded-xl text-white transition hover:bg-white/8">
        <ArrowLeft className="h-7 w-7" />
      </button>

      <div className="mb-8">
        <div className="flex items-center gap-4">
          <div className="grid h-12 w-12 place-items-center rounded-full border border-blue-300/30 bg-blue-500/10">
            <Trophy className="h-7 w-7 text-blue-400" />
          </div>
          <div>
            <h1 className="text-3xl font-bold">Questify</h1>
            <p className="mt-1 text-sm text-blue-200/70">Exam prep cockpit</p>
          </div>
        </div>
        <div className="mt-5 flex gap-5 text-sm font-semibold text-blue-100/80">
          <span>2024 - 2009</span>
          <span className="h-5 w-px bg-white/12" />
          <span>19 Papers</span>
          <span className="h-5 w-px bg-white/12" />
          <span>2225 Qs</span>
        </div>
      </div>

      <div className="space-y-4">
        {subjectsList.map((subject) => (
          <button
            key={subject.name}
            onClick={() => setSelectedSubject(subject.name)}
            className={`flex w-full items-center justify-between rounded-3xl px-6 py-5 text-left text-2xl font-semibold transition ${
              selectedSubject === subject.name
                ? "bg-white text-[#111827]"
                : "bg-transparent text-white hover:bg-white/7"
            }`}
          >
            <span className="flex items-center gap-4">
              <span className={`grid h-9 w-9 place-items-center rounded-xl ${subject.color} text-white`}>
                <subject.icon className="h-5 w-5" />
              </span>
              <span>{subject.name}</span>
            </span>
            <ChevronRight className="h-6 w-6" />
          </button>
        ))}
      </div>

      <div className="mt-8 border-t border-white/8 pt-6">
        <p className="mb-3 text-sm font-bold uppercase tracking-[0.16em] text-slate-400">Tools</p>
        <div className="space-y-2">
          {workspaces.map((item) => (
            <button
              key={item.id}
              onClick={() => setWorkspace(item.id)}
              className={`flex w-full items-center justify-between rounded-2xl px-4 py-3 text-left transition ${
                workspace === item.id ? "bg-blue-500 text-white" : "text-slate-300 hover:bg-white/8 hover:text-white"
              }`}
            >
              <span className="flex items-center gap-3">
                <item.icon className="h-5 w-5" />
                <span>
                  <span className="block font-bold">{item.label}</span>
                  <span className={`text-xs ${workspace === item.id ? "text-blue-100" : "text-slate-500"}`}>{item.helper}</span>
                </span>
              </span>
              {item.badge && <span className="rounded-full bg-rose-400 px-3 py-1 text-xs font-bold text-[#20262e]">{item.badge}</span>}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

function TopBar({
  activeWorkspace,
  selectedExam,
  setSelectedExam,
  setMobileMenu
}: {
  activeWorkspace: (typeof workspaces)[number];
  selectedExam: string;
  setSelectedExam: (exam: string) => void;
  setMobileMenu: (open: boolean) => void;
}) {
  return (
    <header className="shrink-0 border-b border-white/8 bg-[#20262e]/95 px-3 py-3 backdrop-blur sm:px-6 sm:py-4 lg:px-8">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
        <div className="flex min-w-0 items-center gap-3">
          <button onClick={() => setMobileMenu(true)} className="grid h-10 w-10 place-items-center rounded-xl bg-white/8 xl:hidden">
            <Menu className="h-5 w-5" />
          </button>
          <div className="grid h-10 w-10 place-items-center rounded-2xl bg-blue-500/14 text-blue-400 sm:h-12 sm:w-12">
            <activeWorkspace.icon className="h-5 w-5 sm:h-6 sm:w-6" />
          </div>
          <div className="min-w-0">
            <h2 className="truncate text-lg font-bold sm:text-2xl">{activeWorkspace.label}</h2>
            <p className="truncate text-sm text-blue-100/65">{activeWorkspace.helper}</p>
          </div>
        </div>

        <div className="hidden items-center gap-3 md:flex">
          <div className="flex rounded-2xl border border-white/10 bg-[#171d24] p-1">
            {exams.slice(0, 4).map((exam) => (
              <button
                key={exam}
                onClick={() => setSelectedExam(exam)}
                className={`rounded-xl px-4 py-2 text-sm font-bold transition ${
                  selectedExam === exam ? "bg-blue-500 text-white" : "text-slate-300 hover:bg-white/8"
                }`}
              >
                {exam}
              </button>
            ))}
          </div>
          <button className="grid h-11 w-11 place-items-center rounded-xl bg-white/8 text-slate-200">
            <Search className="h-5 w-5" />
          </button>
          <button className="grid h-11 w-11 place-items-center rounded-xl bg-white/8 text-slate-200">
            <Bell className="h-5 w-5" />
          </button>
        </div>
      </div>
    </header>
  );
}

function MobileQuickSwitch({
  workspace,
  setWorkspace,
  selectedSubject,
  setSelectedSubject,
  selectedExam,
  setSelectedExam
}: {
  workspace: Workspace;
  setWorkspace: (workspace: Workspace) => void;
  selectedSubject: string;
  setSelectedSubject: (subject: string) => void;
  selectedExam: string;
  setSelectedExam: (exam: string) => void;
}) {
  return (
    <div className="border-b border-white/8 bg-[#20262e] px-3 py-3 xl:hidden">
      <div className="no-scrollbar flex gap-2 overflow-x-auto pb-2">
        {workspaces.slice(0, 6).map((item) => (
          <button
            key={item.id}
            onClick={() => setWorkspace(item.id)}
            className={`inline-flex shrink-0 items-center gap-2 rounded-2xl px-3 py-2 text-sm font-bold ${
              workspace === item.id ? "bg-blue-500 text-white" : "bg-white/8 text-slate-300"
            }`}
          >
            <item.icon className="h-4 w-4" />
            {item.label.replace(" Generator", "")}
          </button>
        ))}
      </div>
      <div className="no-scrollbar flex gap-2 overflow-x-auto">
        {subjectsList.map((subject) => (
          <button
            key={subject.name}
            onClick={() => setSelectedSubject(subject.name)}
            className={`inline-flex shrink-0 items-center gap-2 rounded-2xl border px-3 py-2 text-sm font-semibold ${
              selectedSubject === subject.name
                ? "border-white bg-white text-[#111827]"
                : "border-white/10 bg-[#171d24] text-slate-300"
            }`}
          >
            <span className={`h-2.5 w-2.5 rounded-full ${subject.color}`} />
            {subject.name}
          </button>
        ))}
        {exams.slice(0, 4).map((exam) => (
          <button
            key={exam}
            onClick={() => setSelectedExam(exam)}
            className={`shrink-0 rounded-2xl border px-3 py-2 text-sm font-bold ${
              selectedExam === exam ? "border-blue-400 bg-blue-500 text-white" : "border-white/10 bg-[#171d24] text-slate-300"
            }`}
          >
            {exam}
          </button>
        ))}
      </div>
    </div>
  );
}

function MobileTabBar({
  workspace,
  setWorkspace
}: {
  workspace: Workspace;
  setWorkspace: (workspace: Workspace) => void;
}) {
  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-[#171d24]/95 px-2 pb-[max(env(safe-area-inset-bottom),0.5rem)] pt-2 shadow-[0_-18px_48px_rgba(0,0,0,0.35)] backdrop-blur-xl lg:hidden">
      <div className="grid grid-cols-5 gap-1">
        {mobileTabs.map((id) => {
          const item = workspaces.find((entry) => entry.id === id) ?? workspaces[0];
          const active = workspace === id;
          return (
            <button
              key={id}
              onClick={() => setWorkspace(id)}
              className={`flex flex-col items-center justify-center gap-1 rounded-2xl px-1 py-2 text-[0.68rem] font-bold ${
                active ? "bg-blue-500 text-white" : "text-slate-400"
              }`}
            >
              <item.icon className="h-5 w-5" />
              <span className="truncate">{item.label.split(" ")[0]}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}

function AiGenerator({
  input,
  setInput,
  selectedExam,
  selectedSubject,
  selectedDifficulty,
  setSelectedDifficulty,
  activeFormat,
  setActiveFormat
}: {
  input: string;
  setInput: (input: string) => void;
  selectedExam: string;
  selectedSubject: string;
  selectedDifficulty: string;
  setSelectedDifficulty: (value: string) => void;
  activeFormat: string;
  setActiveFormat: (value: string) => void;
}) {
  const [questions, setQuestions] = useState<GeneratedQuestion[]>([]);
  const [validation, setValidation] = useState<string[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generationError, setGenerationError] = useState("");

  async function generateQuestions() {
    if (!input.trim()) {
      setGenerationError("Enter a question, topic, formula, or chapter first.");
      return;
    }

    setIsGenerating(true);
    setGenerationError("");

    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          input,
          subject: selectedSubject,
          exam: selectedExam,
          difficulty: selectedDifficulty,
          count: 8,
          formats: [activeFormat]
        })
      });

      const data = (await response.json()) as GenerationResponse | { error: string };

      if (!response.ok || "error" in data) {
        throw new Error("error" in data ? data.error : "Could not generate questions.");
      }

      setQuestions(data.questions);
      setValidation(data.validation);
    } catch (error) {
      setGenerationError(error instanceof Error ? error.message : "Could not generate questions.");
    } finally {
      setIsGenerating(false);
    }
  }

  return (
    <div className="grid gap-4 xl:grid-cols-[0.95fr_1.05fr] xl:gap-5">
      <Panel className="p-4 sm:p-5">
        <div className="mb-5 flex items-center justify-between">
          <div>
            <p className="text-sm font-bold text-blue-300">Question Generator</p>
            <h3 className="mt-1 text-xl font-bold sm:text-2xl">Create similar questions</h3>
          </div>
          <button
            onClick={() => void generateQuestions()}
            disabled={isGenerating}
            className="grid h-11 w-11 place-items-center rounded-2xl bg-blue-500 text-white disabled:opacity-60 sm:h-12 sm:w-12"
            aria-label="Generate questions"
          >
            <Sparkles className="h-5 w-5" />
          </button>
        </div>

        <textarea
          value={input}
          onChange={(event) => setInput(event.target.value)}
          onKeyDown={(event) => {
            if ((event.ctrlKey || event.metaKey) && event.key === "Enter") {
              event.preventDefault();
              void generateQuestions();
            }
          }}
          className="min-h-28 w-full resize-none rounded-2xl border border-white/10 bg-[#171d24] p-4 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-blue-400 sm:min-h-40 sm:text-base"
          placeholder="Paste a question, formula, chapter, PDF text, or concept..."
        />

        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <InfoBox label="Exam" value={selectedExam} />
          <InfoBox label="Subject" value={selectedSubject} />
        </div>

        <div className="mt-5">
          <p className="mb-3 text-sm font-bold text-slate-300">Difficulty</p>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {difficulty.map((item) => (
              <button
                key={item}
                onClick={() => setSelectedDifficulty(item)}
                className={`rounded-2xl border px-3 py-2.5 text-sm font-bold transition sm:px-4 sm:py-3 ${
                  selectedDifficulty === item
                    ? "border-blue-400 bg-blue-500 text-white"
                    : "border-white/10 bg-[#171d24] text-slate-300 hover:border-blue-400"
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-5">
          <p className="mb-3 text-sm font-bold text-slate-300">Format</p>
          <div className="no-scrollbar flex gap-2 overflow-x-auto">
            {generationFormats.map((format) => (
              <button
                key={format}
                onClick={() => setActiveFormat(format)}
                className={`shrink-0 rounded-xl px-4 py-2 text-sm font-bold ${
                  activeFormat === format ? "bg-white text-[#20262e]" : "bg-white/8 text-slate-300"
                }`}
              >
                {format}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-5 grid gap-3 sm:grid-cols-[1fr_auto]">
          <button
            onClick={() => void generateQuestions()}
            disabled={isGenerating}
            className="inline-flex items-center justify-center gap-2 rounded-2xl bg-blue-500 px-5 py-3.5 font-bold text-white shadow-[0_16px_38px_rgba(59,130,246,0.24)] transition disabled:cursor-not-allowed disabled:opacity-60 sm:py-4"
          >
            {isGenerating ? "Generating..." : "Generate Set"} <ArrowRight className="h-5 w-5" />
          </button>
          <label className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-2xl border border-white/10 bg-white/8 px-5 py-3.5 font-bold text-white sm:py-4">
            <input
              type="file"
              className="sr-only"
              accept=".pdf,image/*"
              onChange={(event) => {
                const file = event.target.files?.[0];
                if (file) setInput(`Uploaded source: ${file.name}. Generate exam-style questions from this material.`);
              }}
            />
            <Upload className="h-5 w-5" /> Upload
          </label>
        </div>

        {generationError && (
          <div className="mt-4 rounded-2xl border border-red-400/30 bg-red-500/10 p-4 text-sm font-semibold text-red-200">
            {generationError}
          </div>
        )}

        <div className="mt-5 rounded-2xl border border-white/8 bg-[#171d24] p-4">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h4 className="font-bold">Generated questions</h4>
              <p className="text-sm text-slate-400">Use Generate Set or press Ctrl/Command + Enter.</p>
            </div>
            <span className="rounded-xl bg-blue-500/15 px-3 py-1 text-sm font-bold text-blue-300">
              {questions.length || 0} ready
            </span>
          </div>

          {questions.length === 0 ? (
            <div className="mt-4 rounded-2xl border border-dashed border-white/12 p-5 text-center text-sm text-slate-400">
              Generated questions will appear here with solution steps, shortcuts, and common mistakes.
            </div>
          ) : (
            <div className="mt-4 space-y-3">
              {questions.map((question, index) => (
                <details key={question.id} className="rounded-2xl bg-[#20262e] p-4 open:border open:border-blue-400/40">
                  <summary className="cursor-pointer list-none">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="text-xs font-bold uppercase tracking-[0.14em] text-blue-300">
                          Q{index + 1} · {question.format} · {question.difficulty}
                        </p>
                        <p className="mt-2 font-semibold leading-6">{question.stem}</p>
                      </div>
                      <span className="shrink-0 rounded-xl bg-white px-2 py-1 text-xs font-bold text-[#111827]">
                        {question.qualityScore}
                      </span>
                    </div>
                  </summary>
                  <div className="mt-4 border-t border-white/8 pt-4 text-sm text-slate-300">
                    <p className="font-bold text-white">Solution approach</p>
                    <ol className="mt-2 list-decimal space-y-1 pl-5">
                      {question.solution.map((step) => (
                        <li key={step}>{step}</li>
                      ))}
                    </ol>
                    <p className="mt-3"><span className="font-bold text-blue-300">Shortcut:</span> {question.shortcut}</p>
                    <p className="mt-2"><span className="font-bold text-orange-300">Common mistake:</span> {question.commonMistake}</p>
                  </div>
                </details>
              ))}
            </div>
          )}

          {validation.length > 0 && (
            <div className="mt-4 flex flex-wrap gap-2">
              {validation.map((item) => (
                <span key={item} className="rounded-full bg-emerald-500/12 px-3 py-1 text-xs font-bold text-emerald-300">
                  {item}
                </span>
              ))}
            </div>
          )}
        </div>
      </Panel>

      <div className="space-y-5">
        {questions.length > 0 ? (
          <GeneratedPracticeSet questions={questions} validation={validation} />
        ) : (
          <>
            <HeroCard title={`${selectedSubject} PYQs`} subtitle={`Chapter-wise collection for ${selectedExam}`} />
            <Panel className="p-0">
              <div className="flex items-center justify-between border-b border-white/8 px-5 py-4">
                <div className="flex items-center gap-3">
                  <Layers3 className="h-6 w-6 text-emerald-400" />
                  <div>
                    <h3 className="text-xl font-bold">Units and Dimensions</h3>
                    <button onClick={() => void generateQuestions()} className="text-blue-400">
                      Continue Solving →
                    </button>
                  </div>
                </div>
                <span className="text-lg font-bold text-blue-100">16/16 Qs</span>
              </div>

              <FilterRow />
              <ChapterList />
            </Panel>
          </>
        )}
      </div>
    </div>
  );
}

function GeneratedPracticeSet({
  questions,
  validation
}: {
  questions: GeneratedQuestion[];
  validation: string[];
}) {
  return (
    <Panel className="p-4 sm:p-5">
      <div className="mb-4 flex items-center justify-between gap-3">
        <div>
          <p className="text-sm font-bold text-blue-300">Generated Practice Set</p>
          <h3 className="mt-1 text-xl font-bold sm:text-2xl">{questions.length} questions ready</h3>
        </div>
        <span className="rounded-2xl bg-emerald-500/15 px-3 py-2 text-sm font-bold text-emerald-300">
          Live
        </span>
      </div>

      <div className="space-y-3">
        {questions.map((question, index) => (
          <details
            key={question.id}
            open={index === 0}
            className="rounded-2xl border border-white/8 bg-[#171d24] p-4 open:border-blue-400/40"
          >
            <summary className="cursor-pointer list-none">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-blue-300">
                Q{index + 1} · {question.format} · {question.difficulty}
              </p>
              <p className="mt-2 font-semibold leading-6">{question.stem}</p>
            </summary>
            <div className="mt-4 border-t border-white/8 pt-4 text-sm text-slate-300">
              <p className="font-bold text-white">Solution</p>
              <ol className="mt-2 list-decimal space-y-1 pl-5">
                {question.solution.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ol>
              <p className="mt-3"><span className="font-bold text-blue-300">Shortcut:</span> {question.shortcut}</p>
              <p className="mt-2"><span className="font-bold text-orange-300">Mistake:</span> {question.commonMistake}</p>
            </div>
          </details>
        ))}
      </div>

      {validation.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-2">
          {validation.map((item) => (
            <span key={item} className="rounded-full bg-emerald-500/12 px-3 py-1 text-xs font-bold text-emerald-300">
              {item}
            </span>
          ))}
        </div>
      )}
    </Panel>
  );
}

function RevisionVault() {
  return (
    <div className="grid gap-4 xl:grid-cols-[1fr_0.9fr] xl:gap-5">
      <Panel className="p-4 sm:p-5">
        <div className="mb-5 flex items-center justify-between">
          <div>
            <p className="text-sm font-bold text-blue-300">Revision</p>
            <h3 className="text-xl font-bold sm:text-2xl">Saved flashcards</h3>
          </div>
          <button className="rounded-2xl bg-blue-500 px-3 py-2.5 text-sm font-bold sm:px-4 sm:py-3">New deck</button>
        </div>
        <div className="space-y-3">
          {flashcards.map((deck) => (
            <button key={deck.title} className="flex w-full items-center justify-between rounded-2xl border border-white/8 bg-[#171d24] p-4 text-left transition hover:border-blue-400">
              <div className="flex items-center gap-4">
                <div className="grid h-12 w-12 place-items-center rounded-2xl bg-blue-500/15 text-blue-300">
                  <BookMarked className="h-6 w-6" />
                </div>
                <div>
                  <h4 className="text-lg font-bold">{deck.title}</h4>
                  <p className="text-sm text-slate-400">{deck.due} · {deck.count} cards</p>
                </div>
              </div>
              <div className="text-right">
                <div className="text-lg font-bold text-blue-300">{deck.strength}%</div>
                <div className="text-xs text-slate-500">memory</div>
              </div>
            </button>
          ))}
        </div>
      </Panel>

      <Panel className="p-4 sm:p-5">
        <h3 className="text-xl font-bold sm:text-2xl">Saved notes</h3>
        <div className="mt-5 grid gap-3">
          {["Electrostatics summary", "GOC reaction map", "Matrices last-minute sheet"].map((note) => (
            <button key={note} className="flex items-center justify-between rounded-2xl bg-white p-4 text-left text-[#111827]">
              <span className="flex items-center gap-3 font-bold"><FileText className="h-5 w-5 text-blue-500" /> {note}</span>
              <ChevronRight className="h-5 w-5" />
            </button>
          ))}
        </div>
        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          {revisionModes.slice(0, 4).map((mode) => (
            <div key={mode.title} className="rounded-2xl border border-white/8 bg-[#171d24] p-4">
              <mode.icon className="mb-3 h-5 w-5 text-blue-300" />
              <h4 className="font-bold">{mode.title}</h4>
              <p className="mt-2 text-sm text-slate-400">{mode.detail}</p>
            </div>
          ))}
        </div>
      </Panel>
    </div>
  );
}

function MockTests({ selectedExam }: { selectedExam: string }) {
  const [activeMock, setActiveMock] = useState<string | null>(null);

  return (
    <div>
      <HeroCard title={`${selectedExam} Mock Tests`} subtitle="Full tests, sectional tests, adaptive drills, and rank prediction" />
      {activeMock && (
        <Panel className="mb-4 p-4 sm:p-5">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm font-bold text-blue-300">Mock in progress</p>
              <h3 className="mt-1 text-xl font-bold">{activeMock}</h3>
              <p className="mt-1 text-sm text-slate-400">Timer, negative marking, rank prediction, and review mode are ready for this test.</p>
            </div>
            <div className="flex gap-2">
              <button className="rounded-2xl bg-blue-500 px-4 py-3 font-bold">Begin</button>
              <button onClick={() => setActiveMock(null)} className="rounded-2xl bg-white/8 px-4 py-3 font-bold">Close</button>
            </div>
          </div>
        </Panel>
      )}
      <div className="mt-4 grid gap-3 md:grid-cols-2 xl:mt-5 xl:grid-cols-4 xl:gap-4">
        {mocks.map((mock) => (
          <Panel key={mock.name} className="p-4 sm:p-5">
            <div className="mb-5 flex items-center justify-between">
              <span className="rounded-xl bg-blue-500/15 px-3 py-1 text-sm font-bold text-blue-300">{mock.type}</span>
              <Timer className="h-5 w-5 text-blue-300" />
            </div>
            <h3 className="text-lg font-bold sm:min-h-16 sm:text-xl">{mock.name}</h3>
            <div className="mt-4 flex justify-between text-sm text-slate-400">
              <span>{mock.time}</span>
              <span>{mock.score}</span>
            </div>
            <button
              onClick={() => setActiveMock(mock.name)}
              className="mt-5 w-full rounded-2xl bg-white py-3 font-bold text-[#111827]"
            >
              Start Test
            </button>
          </Panel>
        ))}
      </div>
    </div>
  );
}

function Analysis() {
  return (
    <div className="grid gap-4 xl:grid-cols-[1.1fr_0.9fr] xl:gap-5">
      <Panel className="p-4 sm:p-5">
        <h3 className="text-xl font-bold sm:text-2xl">Performance analysis</h3>
        <div className="mt-4 h-56 sm:mt-5 sm:h-72">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={performance}>
              <defs>
                <linearGradient id="accuracyBlue" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="5%" stopColor="#60a5fa" stopOpacity={0.5} />
                  <stop offset="95%" stopColor="#60a5fa" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid stroke="rgba(255,255,255,0.08)" vertical={false} />
              <XAxis dataKey="day" tickLine={false} axisLine={false} stroke="#94a3b8" />
              <YAxis tickLine={false} axisLine={false} stroke="#94a3b8" />
              <Tooltip contentStyle={{ background: "#171d24", border: "1px solid rgba(255,255,255,0.12)", borderRadius: 14 }} />
              <Area type="monotone" dataKey="accuracy" stroke="#60a5fa" fill="url(#accuracyBlue)" strokeWidth={3} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </Panel>
      <Panel className="p-4 sm:p-5">
        <h3 className="text-xl font-bold sm:text-2xl">Weak concepts</h3>
        <div className="mt-5 grid gap-3">
          {conceptHeatmap.slice(0, 7).map(([concept, score]) => (
            <div key={concept} className="rounded-2xl bg-[#171d24] p-4">
              <div className="mb-2 flex justify-between text-sm font-bold">
                <span>{concept}</span>
                <span className="text-blue-300">{score}%</span>
              </div>
              <div className="h-2 rounded-full bg-white/8">
                <div className="h-full rounded-full bg-blue-500" style={{ width: `${score}%` }} />
              </div>
            </div>
          ))}
        </div>
      </Panel>
    </div>
  );
}

function Notebooks() {
  return (
    <div className="grid gap-4 xl:grid-cols-[0.9fr_1.1fr] xl:gap-5">
      <Panel className="p-4 sm:p-5">
        <h3 className="text-xl font-bold sm:text-2xl">Upload and OCR</h3>
        <div className="mt-4 grid min-h-56 place-items-center rounded-3xl border border-dashed border-blue-300/45 bg-blue-500/8 p-5 text-center sm:mt-5 sm:min-h-72 sm:p-8">
          <div>
            <Upload className="mx-auto h-10 w-10 text-blue-300" />
            <h4 className="mt-4 text-xl font-bold">Drop PDF, screenshot, or handwritten note</h4>
            <p className="mt-2 text-slate-400">Questify extracts concepts and creates quizzes automatically.</p>
            <button className="mt-5 rounded-2xl bg-blue-500 px-5 py-3 font-bold">Choose file</button>
          </div>
        </div>
      </Panel>
      <Panel className="p-4 sm:p-5">
        <h3 className="text-xl font-bold sm:text-2xl">Recent notebooks</h3>
        <div className="mt-5 space-y-3">
          {["Physics formula bank", "Chemistry PYQ notes", "SAT reading vocabulary"].map((item) => (
            <div key={item} className="flex items-center justify-between rounded-2xl bg-[#171d24] p-4">
              <span className="flex items-center gap-3 font-bold"><NotebookTabs className="h-5 w-5 text-blue-300" /> {item}</span>
              <button className="text-blue-300">Open</button>
            </div>
          ))}
        </div>
      </Panel>
    </div>
  );
}

function Community() {
  return (
    <div className="grid gap-4 xl:grid-cols-[0.9fr_1.1fr] xl:gap-5">
      <Panel className="p-4 sm:p-5">
        <h3 className="text-xl font-bold sm:text-2xl">Study battles</h3>
        <div className="mt-5 space-y-3">
          {["Electrostatics 15-min duel", "GOC speed round", "SAT grammar challenge"].map((battle) => (
            <button key={battle} className="flex w-full items-center justify-between rounded-2xl bg-white p-4 text-left font-bold text-[#111827]">
              {battle}
              <Zap className="h-5 w-5 text-blue-500" />
            </button>
          ))}
        </div>
      </Panel>
      <Panel className="p-4 sm:p-5">
        <h3 className="text-xl font-bold sm:text-2xl">Doubt rooms</h3>
        <div className="mt-5 grid gap-3">
          {mentorMessages.map((message) => (
            <div key={message} className="rounded-2xl bg-[#171d24] p-4 text-slate-300">{message}</div>
          ))}
        </div>
      </Panel>
    </div>
  );
}

function Premium() {
  return (
    <div className="grid gap-4 xl:grid-cols-3 xl:gap-5">
      {[
        ["Free", "Limited generations", "Rs 0"],
        ["Premium", "Unlimited AI tutor", "Rs 799"],
        ["Institute", "Admin dashboards", "Custom"]
      ].map(([name, detail, price], index) => (
        <Panel key={name} className={`p-4 sm:p-5 ${index === 1 ? "border-blue-400 bg-blue-500 text-white" : ""}`}>
          <Crown className="mb-5 h-7 w-7" />
          <h3 className="text-2xl font-bold">{name}</h3>
          <p className="mt-2 text-slate-300">{detail}</p>
          <div className="mt-6 text-4xl font-bold">{price}</div>
          <button className={`mt-6 w-full rounded-2xl py-3 font-bold ${index === 1 ? "bg-white text-[#111827]" : "bg-white text-[#111827]"}`}>Select</button>
        </Panel>
      ))}
    </div>
  );
}

function Admin() {
  return (
    <div className="grid gap-4 xl:grid-cols-[1fr_1fr] xl:gap-5">
      <Panel className="p-4 sm:p-5">
        <h3 className="text-xl font-bold sm:text-2xl">System health</h3>
        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          {dashboardStats.map((stat) => (
            <div key={stat.label} className="rounded-2xl bg-[#171d24] p-4">
              <stat.icon className="mb-4 h-5 w-5 text-blue-300" />
              <div className="text-3xl font-bold">{stat.value}</div>
              <div className="text-sm text-slate-400">{stat.label}</div>
            </div>
          ))}
        </div>
      </Panel>
      <Panel className="p-4 sm:p-5">
        <h3 className="text-xl font-bold sm:text-2xl">AI providers</h3>
        <div className="mt-5 space-y-3">
          {aiPipeline.map((model) => (
            <div key={model.name} className="rounded-2xl bg-[#171d24] p-4">
              <div className="flex justify-between font-bold">
                <span>{model.name}</span>
                <span className="text-blue-300">{model.score}</span>
              </div>
              <p className="mt-1 text-sm text-slate-400">{model.role}</p>
            </div>
          ))}
        </div>
      </Panel>
    </div>
  );
}

function HeroCard({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <div className="rounded-3xl border border-white/8 bg-[#1a2028] px-4 py-5 text-center shadow-lift sm:px-5 sm:py-8">
      <h2 className="text-2xl font-bold sm:text-3xl">{title}</h2>
      <p className="mt-2 text-base text-blue-100/80 sm:mt-4 sm:text-xl">{subtitle}</p>
    </div>
  );
}

function FilterRow() {
  const [activeFilter, setActiveFilter] = useState("Weak Chapter");

  return (
    <div className="no-scrollbar flex items-center gap-2 overflow-x-auto px-4 py-4 sm:gap-3 sm:px-5 sm:py-5">
      {["Filter", "All Classes", "All Units", "Not Started", "Weak Chapter"].map((item, index) => (
        <button
          key={item}
          onClick={() => setActiveFilter(item)}
          className={`inline-flex shrink-0 items-center gap-2 rounded-2xl border px-3 py-2.5 text-sm font-semibold sm:px-4 sm:py-3 sm:text-base ${
            activeFilter === item ? "border-orange-400 bg-orange-500/10 text-white" : "border-white/12 bg-white/5 text-slate-200"
          }`}
        >
          {item}
          {index === 1 || index === 2 ? <ChevronDown className="h-4 w-4" /> : null}
        </button>
      ))}
      <button className="ml-auto shrink-0 font-semibold text-blue-400">Sort</button>
    </div>
  );
}

function ChapterList() {
  const [selectedChapter, setSelectedChapter] = useState("Units & Dimensions");
  const [descending, setDescending] = useState(false);
  const visibleChapters = descending ? [...chapters].reverse() : chapters;

  return (
    <div className="px-4 pb-4 sm:px-5 sm:pb-5">
      <p className="mb-3 text-base font-semibold sm:mb-4 sm:text-xl">Showing all chapters (25)</p>
      <div className="space-y-3">
        {visibleChapters.map((chapter) => (
          <button
            key={chapter.name}
            onClick={() => setSelectedChapter(chapter.name)}
            className={`flex w-full items-center justify-between rounded-2xl border px-4 py-4 text-left transition sm:px-5 sm:py-5 ${
              selectedChapter === chapter.name ? "border-blue-400/50 bg-blue-500/8" : "border-white/8 bg-[#20262e] hover:border-blue-400/50"
            }`}
          >
            <span className="flex min-w-0 items-center gap-3 sm:gap-5">
              <chapter.icon className={`h-6 w-6 shrink-0 sm:h-7 sm:w-7 ${chapter.color}`} />
              <span className="truncate text-lg font-bold sm:text-2xl">{chapter.name}</span>
            </span>
            <span className="hidden items-center gap-4 text-blue-100/80 md:flex">
              <span>{chapter.meta}</span>
              <span className="h-5 w-px bg-white/12" />
              <span>{chapter.done}</span>
            </span>
          </button>
        ))}
      </div>
      <button
        onClick={() => setDescending((value) => !value)}
        className="mt-4 w-full rounded-2xl bg-white/8 py-3 font-bold text-blue-300"
      >
        {descending ? "Sort: newest first" : "Sort: default order"}
      </button>
    </div>
  );
}

function InfoBox({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-[#171d24] p-4">
      <p className="text-xs font-bold uppercase tracking-[0.16em] text-slate-500">{label}</p>
      <p className="mt-1 text-lg font-bold">{value}</p>
    </div>
  );
}

function Panel({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`rounded-3xl border border-white/8 bg-[#242b34] shadow-[0_18px_48px_rgba(0,0,0,0.18)] ${className}`}>
      {children}
    </div>
  );
}
