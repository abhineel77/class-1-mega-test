import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Calculator,
  Check,
  CircleDashed,
  Eye,
  Globe2,
  RotateCcw,
  X,
} from "lucide-react";
import {
  POINTS_PER_CORRECT,
  QUESTIONS,
  SECTIONS,
  TOTAL_MARKS,
  type Question,
  type Section,
} from "@/data/questions";

export const Route = createFileRoute("/")({ component: Home });

type Phase = "intro" | "quiz" | "results";
type Status = "correct" | "wrong" | "unanswered";
type Filter = "all" | Status;

const LETTERS = ["A", "B", "C", "D"];

const SECTION_ICON: Record<Section, typeof BookOpen> = {
  "English Grammar": BookOpen,
  Maths: Calculator,
  "Sense Organs": Eye,
  "General Knowledge": Globe2,
};

function statusOf(q: Question, pick: number | undefined): Status {
  if (pick === undefined) return "unanswered";
  return pick === q.answer ? "correct" : "wrong";
}

function Home() {
  const [phase, setPhase] = useState<Phase>("intro");
  const [name, setName] = useState("");
  const [klass, setKlass] = useState("");
  const [index, setIndex] = useState(0);
  const [picks, setPicks] = useState<(number | undefined)[]>(() => Array(QUESTIONS.length).fill(undefined));
  const [confirm, setConfirm] = useState(false);
  const [filter, setFilter] = useState<Filter>("all");

  const question = QUESTIONS[index];
  const answered = picks.filter((p) => p !== undefined).length;
  const unanswered = QUESTIONS.length - answered;

  const summary = useMemo(() => {
    let correct = 0;
    let wrong = 0;
    let blank = 0;
    QUESTIONS.forEach((q, i) => {
      const s = statusOf(q, picks[i]);
      if (s === "correct") correct += 1;
      else if (s === "wrong") wrong += 1;
      else blank += 1;
    });
    return { correct, wrong, blank, score: correct * POINTS_PER_CORRECT };
  }, [picks]);

  function choose(option: number) {
    setPicks((prev) => {
      const next = prev.slice();
      next[index] = option;
      return next;
    });
  }

  function restart() {
    setPhase("intro");
    setIndex(0);
    setPicks(Array(QUESTIONS.length).fill(undefined));
    setConfirm(false);
    setFilter("all");
  }

  if (phase === "intro") {
    return (
      <Intro
        name={name}
        klass={klass}
        onName={setName}
        onKlass={setKlass}
        onStart={() => {
          if (!name.trim()) return;
          setPhase("quiz");
        }}
      />
    );
  }

  if (phase === "results") {
    return (
      <Results
        name={name.trim()}
        klass={klass.trim()}
        picks={picks}
        summary={summary}
        filter={filter}
        onFilter={setFilter}
        onRestart={restart}
        onReview={(i) => {
          setIndex(i);
          setPhase("quiz");
        }}
      />
    );
  }

  const Icon = SECTION_ICON[question.section];

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-3xl flex-col px-4 py-6 sm:px-6 sm:py-10">
      <header className="mb-5 flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-bold tracking-wide text-primary uppercase">Class 1 Mega Test</p>
          <p className="mt-1 text-sm text-muted">{name.trim()}</p>
        </div>
        <div className="text-right">
          <p className="font-display text-2xl leading-none text-ink">{answered}<span className="text-base text-muted">/{QUESTIONS.length}</span></p>
          <p className="text-xs font-bold tracking-wide text-muted uppercase">answered</p>
        </div>
      </header>

      <div className="mb-5 h-2 overflow-hidden rounded-full bg-bg-deep">
        <div
          className="h-full rounded-full bg-primary transition-[width] duration-200"
          style={{ width: `${(answered / QUESTIONS.length) * 100}%` }}
        />
      </div>

      <article className="rounded-2xl border border-line bg-surface p-5 shadow-sm sm:p-7">
        <div className="mb-4 flex items-center gap-2 text-sm font-bold text-primary">
          <Icon className="size-4" aria-hidden="true" />
          <span>{question.section}</span>
          <span className="ml-auto font-sans text-muted">Q {question.id}</span>
        </div>
        <h1 className="font-display text-2xl leading-snug text-ink sm:text-3xl">{question.prompt}</h1>
        <ul className="mt-6 grid gap-3">
          {question.options.map((option, i) => {
            const selected = picks[index] === i;
            return (
              <li key={option}>
                <button
                  type="button"
                  onClick={() => choose(i)}
                  className={
                    "flex min-h-14 w-full items-center gap-3 rounded-xl border px-4 py-3 text-left text-lg font-bold transition-colors " +
                    (selected
                      ? "border-primary bg-primary text-primary-ink"
                      : "border-line bg-bg text-ink hover:border-primary")
                  }
                >
                  <span
                    className={
                      "grid size-8 shrink-0 place-items-center rounded-lg text-sm " +
                      (selected ? "bg-primary-ink text-primary" : "bg-surface text-muted")
                    }
                  >
                    {LETTERS[i]}
                  </span>
                  {option}
                </button>
              </li>
            );
          })}
        </ul>
      </article>

      <nav className="mt-4 grid grid-cols-10 gap-1.5" aria-label="Question list">
        {QUESTIONS.map((q, i) => {
          const picked = picks[i] !== undefined;
          const current = i === index;
          return (
            <button
              key={q.id}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`Question ${q.id}${picked ? ", answered" : ", not answered"}`}
              aria-current={current ? "true" : undefined}
              className={
                "grid h-9 place-items-center rounded-md text-xs font-extrabold " +
                (current
                  ? "bg-ink text-surface"
                  : picked
                    ? "bg-primary text-primary-ink"
                    : "bg-bg-deep text-muted")
              }
            >
              {q.id}
            </button>
          );
        })}
      </nav>

      <div className="mt-5 flex items-center gap-3">
        <button
          type="button"
          disabled={index === 0}
          onClick={() => setIndex((n) => n - 1)}
          className="inline-flex min-h-12 items-center gap-2 rounded-xl border border-line bg-surface px-4 font-extrabold text-ink disabled:opacity-40"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          Back
        </button>
        {index < QUESTIONS.length - 1 ? (
          <button
            type="button"
            onClick={() => setIndex((n) => n + 1)}
            className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-xl bg-primary px-4 font-extrabold text-primary-ink"
          >
            Next
            <ArrowRight className="size-4" aria-hidden="true" />
          </button>
        ) : (
          <button
            type="button"
            onClick={() => setConfirm(true)}
            className="inline-flex min-h-12 flex-1 items-center justify-center rounded-xl bg-accent px-4 font-extrabold text-surface"
          >
            Finish test
          </button>
        )}
      </div>
      {index < QUESTIONS.length - 1 && (
        <button
          type="button"
          onClick={() => setConfirm(true)}
          className="mt-3 self-center text-sm font-bold text-muted underline-offset-2 hover:text-ink hover:underline"
        >
          Finish now
        </button>
      )}

      {confirm && (
        <div className="fixed inset-0 z-20 grid place-items-center bg-ink/40 p-4" role="dialog" aria-modal="true" aria-labelledby="finish-title">
          <div className="w-full max-w-md rounded-2xl border border-line bg-surface p-6 shadow-lg">
            <h2 id="finish-title" className="font-display text-2xl">Submit your test?</h2>
            <p className="mt-2 text-muted">
              {unanswered === 0
                ? "Every question has an answer."
                : `${unanswered} question${unanswered === 1 ? " is" : "s are"} still unanswered. Unanswered questions score 0.`}
            </p>
            <div className="mt-5 flex gap-3">
              <button
                type="button"
                onClick={() => setConfirm(false)}
                className="min-h-12 flex-1 rounded-xl border border-line font-extrabold"
              >
                Keep going
              </button>
              <button
                type="button"
                onClick={() => {
                  setConfirm(false);
                  setFilter("all");
                  setPhase("results");
                }}
                className="min-h-12 flex-1 rounded-xl bg-primary font-extrabold text-primary-ink"
              >
                See result
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

function Intro({
  name,
  klass,
  onName,
  onKlass,
  onStart,
}: {
  name: string;
  klass: string;
  onName: (v: string) => void;
  onKlass: (v: string) => void;
  onStart: () => void;
}) {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-3xl flex-col justify-center px-4 py-10 sm:px-6">
      <p className="text-sm font-extrabold tracking-[0.18em] text-primary uppercase">Paper test · 50 questions</p>
      <h1 className="mt-2 font-display text-5xl leading-[0.95] text-ink sm:text-6xl">Class 1 Mega Test</h1>
      <p className="mt-4 max-w-xl text-lg text-muted">
        English grammar, maths, sense organs and general knowledge. Each correct answer is worth {POINTS_PER_CORRECT} marks. Total {TOTAL_MARKS}.
      </p>
      <ul className="mt-6 grid gap-2 sm:grid-cols-2">
        {SECTIONS.map((section) => {
          const Icon = SECTION_ICON[section];
          const count = QUESTIONS.filter((q) => q.section === section).length;
          return (
            <li key={section} className="flex items-center gap-3 rounded-xl border border-line bg-surface px-4 py-3">
              <span className="grid size-10 place-items-center rounded-lg bg-ok-soft text-primary">
                <Icon className="size-5" aria-hidden="true" />
              </span>
              <span>
                <span className="block font-extrabold">{section}</span>
                <span className="text-sm text-muted">{count} questions</span>
              </span>
            </li>
          );
        })}
      </ul>
      <form
        className="mt-6 grid gap-3 rounded-2xl border border-line bg-surface p-5"
        onSubmit={(e) => {
          e.preventDefault();
          onStart();
        }}
      >
        <label className="grid gap-1.5 text-sm font-extrabold">
          Student's name
          <input
            required
            value={name}
            onChange={(e) => onName(e.target.value)}
            className="min-h-12 rounded-xl border border-line bg-bg px-3 text-base font-bold text-ink outline-none focus:border-primary"
            placeholder="Write your name"
            autoComplete="name"
          />
        </label>
        <label className="grid gap-1.5 text-sm font-extrabold">
          Class / section
          <input
            value={klass}
            onChange={(e) => onKlass(e.target.value)}
            className="min-h-12 rounded-xl border border-line bg-bg px-3 text-base font-bold text-ink outline-none focus:border-primary"
            placeholder="Optional"
          />
        </label>
        <button type="submit" className="mt-1 min-h-12 rounded-xl bg-primary font-extrabold text-primary-ink">
          Start test
        </button>
      </form>
    </main>
  );
}

function Results({
  name,
  klass,
  picks,
  summary,
  filter,
  onFilter,
  onRestart,
  onReview,
}: {
  name: string;
  klass: string;
  picks: (number | undefined)[];
  summary: { correct: number; wrong: number; blank: number; score: number };
  filter: Filter;
  onFilter: (f: Filter) => void;
  onRestart: () => void;
  onReview: (index: number) => void;
}) {
  const rows = QUESTIONS.map((q, i) => ({
    q,
    i,
    pick: picks[i],
    status: statusOf(q, picks[i]),
  })).filter((row) => filter === "all" || row.status === filter);

  const filters: { id: Filter; label: string; count: number }[] = [
    { id: "all", label: "All", count: QUESTIONS.length },
    { id: "correct", label: "Correct", count: summary.correct },
    { id: "wrong", label: "Wrong", count: summary.wrong },
    { id: "unanswered", label: "Unanswered", count: summary.blank },
  ];

  return (
    <main className="mx-auto min-h-screen w-full max-w-4xl px-4 py-8 sm:px-6 sm:py-10">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm font-extrabold tracking-wide text-primary uppercase">Result</p>
          <h1 className="font-display text-4xl leading-none text-ink sm:text-5xl">{name}</h1>
          {klass && <p className="mt-1 text-muted">{klass}</p>}
        </div>
        <p className="font-display text-5xl leading-none text-primary">
          {summary.score}
          <span className="text-2xl text-muted">/{TOTAL_MARKS}</span>
        </p>
      </header>
      <p className="mt-2 text-sm text-muted">{POINTS_PER_CORRECT} marks for each correct answer. Wrong and unanswered score 0.</p>

      <div className="mt-6 grid gap-3 sm:grid-cols-3">
        <Stat label="Correct" value={summary.correct} tone="ok" />
        <Stat label="Wrong" value={summary.wrong} tone="bad" />
        <Stat label="Unanswered" value={summary.blank} tone="skip" />
      </div>

      <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Filter answers">
        {filters.map((f) => (
          <button
            key={f.id}
            type="button"
            role="tab"
            aria-selected={filter === f.id}
            onClick={() => onFilter(f.id)}
            className={
              "min-h-11 rounded-full px-4 text-sm font-extrabold " +
              (filter === f.id ? "bg-ink text-surface" : "bg-surface text-ink border border-line")
            }
          >
            {f.label} · {f.count}
          </button>
        ))}
      </div>

      <div className="mt-4 overflow-x-auto rounded-2xl border border-line bg-surface">
        <table className="w-full min-w-[36rem] text-left text-sm">
          <thead className="border-b border-line text-xs font-extrabold tracking-wide text-muted uppercase">
            <tr>
              <th className="px-4 py-3">#</th>
              <th className="px-4 py-3">Question</th>
              <th className="px-4 py-3">Your answer</th>
              <th className="px-4 py-3">Correct answer</th>
              <th className="px-4 py-3">Status</th>
            </tr>
          </thead>
          <tbody>
            {rows.map(({ q, i, pick, status }) => (
              <tr key={q.id} className="border-b border-line last:border-0">
                <td className="px-4 py-3 font-extrabold">{q.id}</td>
                <td className="px-4 py-3">
                  <button type="button" onClick={() => onReview(i)} className="text-left font-bold hover:underline">
                    {q.prompt}
                  </button>
                  <span className="mt-0.5 block text-xs text-muted">{q.section}</span>
                </td>
                <td className="px-4 py-3">{pick === undefined ? "—" : `${LETTERS[pick]}. ${q.options[pick]}`}</td>
                <td className="px-4 py-3">{LETTERS[q.answer]}. {q.options[q.answer]}</td>
                <td className="px-4 py-3">
                  <StatusPill status={status} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <button
        type="button"
        onClick={onRestart}
        className="mt-6 inline-flex min-h-12 items-center gap-2 rounded-xl bg-primary px-5 font-extrabold text-primary-ink"
      >
        <RotateCcw className="size-4" aria-hidden="true" />
        Take the test again
      </button>
    </main>
  );
}

function Stat({ label, value, tone }: { label: string; value: number; tone: "ok" | "bad" | "skip" }) {
  const toneClass =
    tone === "ok"
      ? "bg-ok-soft text-ok"
      : tone === "bad"
        ? "bg-bad-soft text-bad"
        : "bg-skip-soft text-skip";
  return (
    <div className={`rounded-2xl px-5 py-4 ${toneClass}`}>
      <p className="text-sm font-extrabold tracking-wide uppercase">{label}</p>
      <p className="font-display text-4xl leading-none">{value}</p>
    </div>
  );
}

function StatusPill({ status }: { status: Status }) {
  if (status === "correct") {
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-ok-soft px-2.5 py-1 text-xs font-extrabold text-ok">
        <Check className="size-3.5" aria-hidden="true" /> Correct
      </span>
    );
  }
  if (status === "wrong") {
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-bad-soft px-2.5 py-1 text-xs font-extrabold text-bad">
        <X className="size-3.5" aria-hidden="true" /> Wrong
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-skip-soft px-2.5 py-1 text-xs font-extrabold text-skip">
      <CircleDashed className="size-3.5" aria-hidden="true" /> Unanswered
    </span>
  );
}
