import Link from "next/link";
import { ArrowRight, ArrowUpRight, MapPin } from "lucide-react";

/* ------------------------------------------------------------------ */
/* Content                                                             */
/* ------------------------------------------------------------------ */

const RESULTS = [
  {
    label: "Ranking quality",
    metric: "NDCG@10",
    value: "0.762",
    baseline: "0.605",
    baselineLabel: "hand-written scoring formula",
    note: "DCN-v2 ranker, tested on later-week users it never saw in training.",
  },
  {
    label: "Calibration error",
    metric: "ECE",
    value: "0.019",
    baseline: "0.046",
    baselineLabel: "raw model scores",
    note: "So a “Top match” means something: 52% were applied to, vs 10% of “Possible”.",
  },
  {
    label: "Skill relationships",
    metric: "AUC",
    value: "0.964",
    baseline: "0.845",
    baselineLabel: "popularity baseline",
    note: "GraphSAGE over O*NET, predicting a hidden 20% of occupation → tool links.",
  },
  {
    label: "Resume ↔ JD fit",
    metric: "AUC",
    value: "0.631",
    baseline: "0.556",
    baselineLabel: "off-the-shelf cross-encoder",
    note: "Our fine-tuned reranker, evaluated on job descriptions it never saw.",
  },
];

const PIPELINE = [
  {
    step: "01",
    name: "Retrieve",
    body: "A bi-encoder pulls a few hundred candidates from posted and live listings; a fine-tuned cross-encoder rereads the best of them against your resume.",
  },
  {
    step: "02",
    name: "Relate skills",
    body: "A skill graph knows that PyTorch experience transfers to TensorFlow, and that Kubernetes usually comes after Docker.",
  },
  {
    step: "03",
    name: "Rank",
    body: "A DCN-v2 model scores 31 features per job, trained on 9,751 real applications.",
  },
  {
    step: "04",
    name: "Calibrate",
    body: "Scores become Top, Strong or Possible tiers that track how often people actually apply.",
  },
  {
    step: "05",
    name: "Explore",
    body: "One slot in your feed is reserved for a role you might not have searched for, and it learns from what you open.",
  },
  {
    step: "06",
    name: "Plan",
    body: "For any job, a planner–critic loop turns your missing skills into a step-by-step roadmap.",
  },
];

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

export default function Home() {
  return (
    <div className="flex flex-1 flex-col">
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-zinc-800">
        <div className="paper-grid pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent_85%)]" />

        <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 px-4 pb-20 pt-16 sm:px-6 lg:grid-cols-[1.1fr_1fr] lg:gap-10 lg:px-8 lg:pb-28 lg:pt-24">
          <div className="rise">
            <p className="eyebrow">Job matching, trained on real hiring data</p>

            <h1 className="font-display mt-5 text-[3.25rem] leading-[1.02] text-zinc-100 sm:text-7xl">
              Jobs ranked for you,
              <br />
              <span className="italic text-zinc-400">and the reasons why.</span>
            </h1>

            <p className="mt-7 max-w-xl text-[17px] leading-relaxed text-zinc-400">
              JobRec reads your resume, ranks every listing with a model trained on real applications, and shows
              which skills you already have, which you&apos;re learning and which you&apos;d still need.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-4">
              <Link
                href="/register"
                className="group inline-flex h-11 items-center gap-2 rounded-full bg-zinc-100 pl-5 pr-4 text-[15px] font-medium text-zinc-950 transition-colors hover:bg-zinc-300"
              >
                Create a free account
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </Link>
              <Link
                href="/jobs"
                className="inline-flex items-center gap-1 text-[15px] font-medium text-zinc-100 underline decoration-zinc-700 underline-offset-[6px] transition-colors hover:decoration-zinc-100"
              >
                Browse open roles
              </Link>
            </div>

            <p className="mt-10 text-sm text-zinc-500">
              Live listings from Adzuna alongside roles posted directly by employers.
            </p>
          </div>

          <div className="rise [animation-delay:120ms]">
            <MatchPreview />
          </div>
        </div>
      </section>

      {/* Results */}
      <section className="border-b border-zinc-800 bg-zinc-900">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
            <div>
              <p className="eyebrow">Evaluation</p>
              <h2 className="font-display mt-4 text-4xl leading-tight text-zinc-100 sm:text-5xl">
                Numbers, not adjectives.
              </h2>
            </div>
            <p className="max-w-2xl self-end text-[15px] leading-relaxed text-zinc-400">
              Every model in the pipeline is compared against a simple baseline on data it was not trained on. These
              are the held-out results from the project&apos;s evaluation reports, not cherry-picked demos.
            </p>
          </div>

          <div className="mt-14 grid grid-cols-1 border-t border-zinc-800 sm:grid-cols-2 lg:grid-cols-4">
            {RESULTS.map((r, i) => (
              <div
                key={r.label}
                className={`border-b border-zinc-800 py-8 sm:px-6 lg:border-b-0 ${
                  i % 2 === 1 ? "sm:border-l" : ""
                } ${i > 0 ? "lg:border-l" : ""} lg:first:pl-0`}
              >
                <p className="text-sm font-medium text-zinc-100">{r.label}</p>
                <div className="mt-6 flex items-baseline gap-2">
                  <span className="tabular font-mono text-[2.75rem] font-medium leading-none tracking-tight text-zinc-100">
                    {r.value}
                  </span>
                  <span className="font-mono text-xs text-zinc-500">{r.metric}</span>
                </div>
                <p className="mt-3 text-sm text-zinc-500">
                  vs <span className="tabular font-mono text-zinc-400">{r.baseline}</span> for the {r.baselineLabel}
                </p>
                <p className="mt-5 text-sm leading-relaxed text-zinc-400">{r.note}</p>
              </div>
            ))}
          </div>

          <p className="mt-10 text-xs leading-relaxed text-zinc-500">
            Training data: CareerBuilder job applications (Kaggle, 2012) · O*NET 31.0, US Dept. of Labor (CC BY 4.0) ·
            Resume–JD Fit (Hugging Face).
          </p>
        </div>
      </section>

      {/* Pipeline */}
      <section className="border-b border-zinc-800">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
          <p className="eyebrow">How it works</p>
          <h2 className="font-display mt-4 max-w-2xl text-4xl leading-tight text-zinc-100 sm:text-5xl">
            What happens before a job reaches the top of your feed.
          </h2>

          <ol className="mt-14 grid grid-cols-1 gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {PIPELINE.map((p) => (
              <li key={p.step} className="border-t border-zinc-100 pt-5">
                <div className="flex items-baseline gap-3">
                  <span className="font-mono text-xs text-zinc-500">{p.step}</span>
                  <h3 className="text-lg font-semibold text-zinc-100">{p.name}</h3>
                </div>
                <p className="mt-3 text-[15px] leading-relaxed text-zinc-400">{p.body}</p>
              </li>
            ))}
          </ol>

          <div className="mt-16 flex flex-col gap-4 rounded-2xl border border-zinc-800 bg-zinc-900 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
            <div>
              <p className="font-medium text-zinc-100">Prefer to ask in plain English?</p>
              <p className="mt-1 text-[15px] text-zinc-400">
                Career Copilot answers questions using the same ranking and skill-gap tools, and quotes their numbers
                instead of making them up.
              </p>
            </div>
            <Link
              href="/copilot"
              className="inline-flex shrink-0 items-center gap-1.5 text-[15px] font-medium text-zinc-100 underline decoration-zinc-700 underline-offset-[6px] hover:decoration-zinc-100"
            >
              Open Copilot
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Audiences */}
      <section>
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-5 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-24">
          <div className="flex flex-col rounded-2xl border border-zinc-800 bg-zinc-900 p-8 sm:p-10">
            <p className="eyebrow">For job seekers</p>
            <h3 className="font-display mt-4 text-3xl leading-tight text-zinc-100 sm:text-4xl">
              Know where you stand before you apply.
            </h3>
            <ul className="mt-8 space-y-3.5 text-[15px] text-zinc-300">
              <Bullet>A skill gap on every listing, live ones included</Bullet>
              <Bullet>Set target roles if you&apos;re switching fields, and matches follow your goals</Bullet>
              <Bullet>Roadmaps, resume tailoring and what-if scenarios for any job</Bullet>
            </ul>
            <div className="mt-auto pt-10">
              <Link
                href="/register"
                className="group inline-flex h-11 items-center gap-2 rounded-full bg-zinc-100 pl-5 pr-4 text-[15px] font-medium text-zinc-950 transition-colors hover:bg-zinc-300"
              >
                Find your matches
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </Link>
            </div>
          </div>

          <div className="flex flex-col rounded-2xl bg-[#141413] p-8 text-[#f6f5f1] sm:p-10">
            <p className="eyebrow !text-[#9c978b]">For employers</p>
            <h3 className="font-display mt-4 text-3xl leading-tight !text-[#f6f5f1] sm:text-4xl">
              See who fits, and why, before you screen.
            </h3>
            <ul className="mt-8 space-y-3.5 text-[15px] text-[#d3cfc5]">
              <Bullet dark>Post, edit and close roles; move applicants from applied to hired</Bullet>
              <Bullet dark>Talent matching ranks candidates against each posting</Bullet>
              <Bullet dark>A hiring funnel across all postings, plus insights and what-if analysis</Bullet>
            </ul>
            <div className="mt-auto pt-10">
              <Link
                href="/register"
                className="group inline-flex h-11 items-center gap-2 rounded-full bg-[#d8f45a] pl-5 pr-4 text-[15px] font-medium text-[#141413] transition-[filter] hover:brightness-95"
              >
                Start hiring
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Pieces                                                              */
/* ------------------------------------------------------------------ */

function Bullet({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) {
  return (
    <li className="flex gap-3">
      <span className={`mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full ${dark ? "bg-[#d8f45a]" : "bg-zinc-100"}`} />
      <span>{children}</span>
    </li>
  );
}

/** A static, illustrative recommendation card that mirrors the real UI. */
function MatchPreview() {
  return (
    <div className="relative mx-auto w-full max-w-[30rem]">
      {/* Stacked card behind, for depth */}
      <div className="absolute inset-x-6 -bottom-3 h-full rounded-2xl border border-zinc-800 bg-zinc-900/60" />

      <div className="relative rounded-2xl border border-zinc-800 bg-zinc-900 shadow-xl">
        <div className="flex items-center justify-between border-b border-zinc-800 px-5 py-3">
          <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">Your feed · #1 of 48</span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-2.5 py-1 text-xs font-medium text-emerald-300">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            Top match
          </span>
        </div>

        <div className="px-5 pb-5 pt-4">
          <p className="text-sm text-zinc-500">TechNova Labs</p>
          <h3 className="mt-0.5 text-xl font-semibold text-zinc-100">Machine Learning Engineer</h3>
          <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-zinc-400">
            <span className="inline-flex items-center gap-1">
              <MapPin className="h-3.5 w-3.5" /> Bengaluru · Hybrid
            </span>
            <span className="tabular font-mono text-zinc-300">₹18L – 26L</span>
          </div>

          {/* Calibrated likelihood */}
          <div className="mt-5 rounded-xl border border-zinc-800 bg-zinc-950/50 p-4">
            <div className="flex items-baseline justify-between text-sm">
              <span className="text-zinc-400">Likelihood you&apos;d apply</span>
              <span className="tabular font-mono font-medium text-zinc-100">2.4× average</span>
            </div>
            <div className="mt-3 flex gap-1">
              {Array.from({ length: 20 }).map((_, i) => (
                <span
                  key={i}
                  className={`h-1.5 flex-1 rounded-full ${i < 16 ? "bg-zinc-100" : "bg-zinc-800"}`}
                />
              ))}
            </div>
          </div>

          {/* Skill gap */}
          <div className="mt-5 space-y-2.5 text-sm">
            <GapRow label="You have" tone="have" skills={["Python", "PyTorch", "SQL", "Docker"]} />
            <GapRow label="Learning" tone="learning" skills={["Kubernetes"]} />
            <GapRow label="Missing" tone="missing" skills={["Apache Spark"]} />
          </div>

          <div className="mt-5 border-t border-zinc-800 pt-4 text-sm leading-relaxed text-zinc-400">
            <span className="font-medium text-zinc-100">Why it&apos;s ranked here: </span>
            strong resume–description fit, 4 of 6 required skills, and you&apos;re already learning Kubernetes on top
            of Docker.
          </div>
        </div>
      </div>
    </div>
  );
}

function GapRow({
  label,
  tone,
  skills,
}: {
  label: string;
  tone: "have" | "learning" | "missing";
  skills: string[];
}) {
  const chip = {
    have: "bg-emerald-500/10 text-emerald-300",
    learning: "bg-amber-500/15 text-amber-300",
    missing: "bg-rose-500/10 text-rose-300",
  }[tone];
  return (
    <div className="flex items-start gap-3">
      <span className="w-20 shrink-0 pt-0.5 text-zinc-500">{label}</span>
      <div className="flex flex-wrap gap-1.5">
        {skills.map((s) => (
          <span key={s} className={`rounded-md px-2 py-0.5 text-[13px] font-medium ${chip}`}>
            {s}
          </span>
        ))}
      </div>
    </div>
  );
}
