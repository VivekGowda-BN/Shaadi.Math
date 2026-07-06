import React, { useEffect, useMemo, useState } from "react";
import Hero3D from "../components/Hero3D";
import Ticker from "../components/Ticker";
import Footer from "../components/Footer";
import { DowryForm, AlimonyForm } from "../components/Forms";
import ResultCard from "../components/ResultCard";
import ThemeToggle from "../components/ThemeToggle";
import { useTheme } from "../lib/theme";
import { calculateDowry, calculateAlimony } from "../lib/calculator";
import { Toaster } from "../components/ui/sonner";
import { motion } from "framer-motion";
import Tilt from "react-parallax-tilt";
import {
  Scale,
  Coins,
  Gavel,
  Sparkles,
  ArrowRight,
  ArrowDown,
  ChevronRight,
  ShieldAlert,
  Zap,
  Layers,
} from "lucide-react";

const defaultDowry = {
  age: 27,
  education: "IIT/IIM/AIIMS",
  profession: "Software Engineer (MAANG)",
  city: "Tier 1 (Mumbai/Delhi/Bengaluru)",
  monthlyIncome: 200000,
  familyStatus: "Business Family",
  height: 175,
  looks: 7,
  hasHouse: false,
  hasCar: false,
  hobbies: "",
};

const defaultAlimony = {
  age: 34,
  marriageYears: 6,
  spouseMonthlyIncome: 250000,
  yourMonthlyIncome: 60000,
  kids: 1,
  city: "Tier 1 (Mumbai/Delhi/Bengaluru)",
  lifestyle: "Comfortable",
  faultLevel: 3,
  education: "Tier-1 University",
};

export default function Home() {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const [kind, setKind] = useState("dowry"); // "dowry" | "alimony"
  const [mode, setMode] = useState("simple"); // "simple" | "detailed"
  const [dowryInputs, setDowryInputs] = useState(defaultDowry);
  const [alimonyInputs, setAlimonyInputs] = useState(defaultAlimony);

  const result = useMemo(() => {
    return kind === "dowry"
      ? calculateDowry(dowryInputs, mode)
      : calculateAlimony(alimonyInputs, mode);
  }, [kind, mode, dowryInputs, alimonyInputs]);

  const snapshot = useMemo(() => {
    const src = kind === "dowry" ? dowryInputs : alimonyInputs;
    const flat = {};
    Object.keys(src).forEach((k) => (flat[k] = String(src[k])));
    flat.mode = mode;
    return flat;
  }, [kind, dowryInputs, alimonyInputs, mode]);

  const scrollToCalc = () => {
    const el = document.getElementById("calculator");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const scrollToResult = () => {
    const el = document.getElementById("result");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  // Prevent hydration mismatch — 3D on client only
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
    // Swallow benign "ResizeObserver loop" warnings from Radix + Tilt that spam CRA overlay
    const handler = (e) => {
      const msg = e.message || e.reason?.message || "";
      if (typeof msg === "string" && msg.includes("ResizeObserver loop")) {
        e.stopImmediatePropagation();
        e.preventDefault?.();
      }
    };
    window.addEventListener("error", handler);
    window.addEventListener("unhandledrejection", handler);
    return () => {
      window.removeEventListener("error", handler);
      window.removeEventListener("unhandledrejection", handler);
    };
  }, []);

  return (
    <div className="App noise-bg relative dark:bg-zinc-950 dark:text-zinc-100" id="top">
      <Toaster position="top-center" theme={isDark ? "dark" : "light"} />

      {/* NAV */}
      <nav className="sticky top-0 z-40 border-b border-zinc-900 dark:border-zinc-100 bg-white/90 dark:bg-zinc-950/90 backdrop-blur">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-zinc-900 dark:bg-[#FACC15] text-white dark:text-zinc-900 grid place-items-center">
              <Scale className="w-4 h-4" strokeWidth={2} />
            </div>
            <span className="font-display font-black tracking-tight text-base sm:text-lg">
              SHAADI<span className="text-[#FACC15]">.</span>MATHS
            </span>
          </div>
          <div className="hidden md:flex items-center gap-6 text-xs uppercase tracking-[0.22em] font-semibold">
            <a href="#calculator" className="link-under">Calculator</a>
            <a href="#how" className="link-under">How it works</a>
            <a href="#disclaimer" className="link-under">Disclaimer</a>
          </div>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <button
              onClick={scrollToCalc}
              data-testid="nav-calc-btn"
              className="brutal-hover border-2 border-zinc-900 dark:border-zinc-100 bg-[#FACC15] text-zinc-900 px-4 h-10 text-xs uppercase tracking-[0.22em] font-bold inline-flex items-center gap-2"
            >
              Calculate
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <section className="relative overflow-hidden border-b border-zinc-900">
        <div className="absolute inset-0 pointer-events-none opacity-100">
          {mounted && <Hero3D />}
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32 min-h-[80vh] flex flex-col justify-between">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="inline-flex items-center gap-2 border-2 border-zinc-900 dark:border-zinc-100 bg-white dark:bg-zinc-900 px-3 py-1.5 text-[10px] uppercase tracking-[0.28em] font-semibold"
            >
              <Sparkles className="w-3.5 h-3.5" strokeWidth={2} />
              Chapter 001 — A Satirical Calculator
            </motion.div>
          </div>

          <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 items-end gap-8">
            <div className="lg:col-span-8">
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, ease: "easeOut" }}
                className="font-display font-black tracking-tighter text-5xl sm:text-6xl md:text-7xl lg:text-8xl leading-[0.9]"
              >
                What's your
                <br />
                <span className="italic font-medium">wedding-day</span>
                <br />
                <span className="inline-flex items-center gap-3 sm:gap-5 flex-wrap">
                  price tag?
                  <span className="inline-block w-6 h-14 sm:h-20 md:h-24 bg-[#FACC15] blink" />
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15, duration: 0.5 }}
                className="mt-6 max-w-xl text-base sm:text-lg text-zinc-700 dark:text-zinc-300 leading-relaxed"
              >
                Two calculators, one uncomfortable mirror. Estimate your
                theoretical <b>dowry</b> or hypothetical <b>alimony</b> in
                Indian rupees. Then remember it's <u>all satire</u>.
              </motion.p>
            </div>

            <div className="lg:col-span-4 flex lg:justify-end">
              <div className="border-2 border-zinc-900 dark:border-zinc-100 bg-white dark:bg-zinc-900 p-5 max-w-xs">
                <div className="text-[10px] uppercase tracking-[0.28em] text-zinc-500 dark:text-zinc-400 font-semibold">
                  Warning label
                </div>
                <div className="mt-2 flex items-start gap-2">
                  <ShieldAlert className="w-4 h-4 mt-0.5 shrink-0" />
                  <p className="text-xs leading-relaxed text-zinc-800 dark:text-zinc-200">
                    Dowry is illegal in India. This is satire, not endorsement.
                    Numbers are made up for laughs.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-14 flex items-center gap-4">
            <button
              onClick={scrollToCalc}
              data-testid="hero-cta"
              className="brutal-hover bg-zinc-900 dark:bg-[#FACC15] text-white dark:text-zinc-900 h-14 px-8 inline-flex items-center gap-3 uppercase tracking-[0.22em] text-xs font-bold border-2 border-zinc-900 dark:border-[#FACC15]"
            >
              Start Calculating
              <ArrowDown className="w-4 h-4" strokeWidth={2} />
            </button>
            <div className="hidden sm:flex items-center gap-2 text-[10px] uppercase tracking-[0.28em] text-zinc-500 dark:text-zinc-400">
              <span className="w-6 h-px bg-zinc-400" />
              No sign-up. Nothing saved.
            </div>
          </div>
        </div>
      </section>

      <Ticker />

      {/* CALCULATOR SECTION */}
      <section
        id="calculator"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28 relative z-10"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5">
            <div className="text-[10px] uppercase tracking-[0.28em] text-zinc-500 font-semibold">
              §02 — The Reckoning
            </div>
            <h2 className="mt-3 font-display font-black tracking-tighter text-4xl sm:text-5xl lg:text-6xl leading-[0.95]">
              Pick your poison
              <br />
              <span className="italic font-medium">of choice.</span>
            </h2>
            <p className="mt-6 text-zinc-700 leading-relaxed max-w-md">
              Tap between the two calculators. Switch to <b>Detailed</b> mode
              for the full satirical experience with height, hobbies, and
              hypothetical fault ratings.
            </p>

            {/* Kind toggle */}
            <div
              className="mt-8 inline-grid grid-cols-2 border-2 border-zinc-900"
              data-testid="kind-toggle"
            >
              <button
                onClick={() => setKind("dowry")}
                data-testid="tab-dowry"
                className={`h-12 px-6 inline-flex items-center gap-2 uppercase tracking-[0.18em] text-xs font-bold border-r-2 border-zinc-900 transition-colors ${
                  kind === "dowry"
                    ? "bg-zinc-900 text-white"
                    : "bg-white text-zinc-900 hover:bg-zinc-100"
                }`}
              >
                <Coins className="w-4 h-4" strokeWidth={2} />
                Dowry
              </button>
              <button
                onClick={() => setKind("alimony")}
                data-testid="tab-alimony"
                className={`h-12 px-6 inline-flex items-center gap-2 uppercase tracking-[0.18em] text-xs font-bold transition-colors ${
                  kind === "alimony"
                    ? "bg-zinc-900 text-white"
                    : "bg-white text-zinc-900 hover:bg-zinc-100"
                }`}
              >
                <Gavel className="w-4 h-4" strokeWidth={2} />
                Alimony
              </button>
            </div>

            {/* Mode toggle */}
            <div className="mt-4 flex items-center gap-3">
              <span className="text-[10px] uppercase tracking-[0.28em] text-zinc-500 dark:text-zinc-400 font-semibold">
                Mode
              </span>
              <div className="inline-grid grid-cols-2 border-2 border-zinc-900 dark:border-zinc-100" data-testid="mode-toggle">
                <button
                  onClick={() => setMode("simple")}
                  data-testid="mode-simple"
                  className={`h-9 px-4 text-[11px] uppercase tracking-[0.18em] font-bold border-r-2 border-zinc-900 dark:border-zinc-100 ${
                    mode === "simple" ? "bg-[#FACC15] text-zinc-900" : "bg-white dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 hover:bg-zinc-100 dark:hover:bg-zinc-700"
                  }`}
                >
                  Simple
                </button>
                <button
                  onClick={() => setMode("detailed")}
                  data-testid="mode-detailed"
                  className={`h-9 px-4 text-[11px] uppercase tracking-[0.18em] font-bold ${
                    mode === "detailed" ? "bg-[#FACC15] text-zinc-900" : "bg-white dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 hover:bg-zinc-100 dark:hover:bg-zinc-700"
                  }`}
                >
                  Detailed
                </button>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-7">
            <div className="border-2 border-zinc-900 dark:border-zinc-100 bg-white dark:bg-zinc-900 p-6 md:p-8 result-shadow">
              <div className="flex items-center gap-2 mb-6">
                <Zap className="w-4 h-4" strokeWidth={2} />
                <span className="text-[10px] uppercase tracking-[0.28em] font-semibold">
                  {kind === "dowry" ? "Groom / Bride Profile" : "Divorce Snapshot"} — {mode}
                </span>
              </div>
              {kind === "dowry" ? (
                <DowryForm inputs={dowryInputs} setInputs={setDowryInputs} mode={mode} />
              ) : (
                <AlimonyForm inputs={alimonyInputs} setInputs={setAlimonyInputs} mode={mode} />
              )}
              <div className="mt-8 pt-6 border-t border-dashed border-zinc-300 dark:border-zinc-700 flex justify-end">
                <button
                  onClick={scrollToResult}
                  data-testid="calculate-btn"
                  className="brutal-hover bg-zinc-900 dark:bg-[#FACC15] text-white dark:text-zinc-900 h-12 px-8 inline-flex items-center gap-3 uppercase tracking-[0.2em] text-xs font-bold border-2 border-zinc-900 dark:border-[#FACC15]"
                >
                  Calculate
                  <ArrowDown className="w-4 h-4" strokeWidth={2} />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* RESULT */}
        <div className="mt-16 scroll-mt-24" id="result">
          <div className="text-[10px] uppercase tracking-[0.28em] text-zinc-500 dark:text-zinc-400 font-semibold flex items-center gap-3">
            <span className="w-8 h-px bg-zinc-400" />
            §03 — The Verdict
          </div>
          <div className="mt-4 grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-8">
              <ResultCard kind={kind} result={result} snapshot={snapshot} />
            </div>
            <div className="lg:col-span-4">
              <div className="sticky top-24 space-y-6">
                <div className="border-2 border-zinc-900 p-6 bg-white" data-testid="fact-card">
                  <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.28em] font-semibold text-zinc-500">
                    <Layers className="w-3.5 h-3.5" />
                    Reality check
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-zinc-800">
                    Every 4 minutes, a woman in India faces cruelty related to
                    dowry. The <b>Dowry Prohibition Act, 1961</b> criminalizes
                    both giving and taking dowry.
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-zinc-800">
                    Alimony in India is decided case-by-case under personal laws.
                    Numbers vary wildly — this is a rough gag, not a formula.
                  </p>
                </div>
                <a
                  href="#disclaimer"
                  className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] font-semibold link-under"
                >
                  Read full disclaimer
                  <ChevronRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how" className="border-t border-zinc-900 bg-zinc-50/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28 grid grid-cols-1 md:grid-cols-3 gap-10">
          {[
            {
              n: "01",
              title: "Fill the profile",
              body: "Age, profession, city — the usual suspects a well-meaning aunty would ask.",
              icon: Coins,
            },
            {
              n: "02",
              title: "Toggle Simple / Detailed",
              body: "Detailed adds height, looks, lifestyle — all invented ratios, zero science.",
              icon: Layers,
            },
            {
              n: "03",
              title: "Share the receipt",
              body: "Download the PNG card or copy a share link. Roast responsibly.",
              icon: Sparkles,
            },
          ].map((s) => (
            <div key={s.n} className="border-t-2 border-zinc-900 pt-6">
              <div className="flex items-center justify-between">
                <span className="font-display font-black tracking-tighter text-5xl">
                  {s.n}
                </span>
                <s.icon className="w-6 h-6" strokeWidth={1.5} />
              </div>
              <h3 className="mt-4 text-2xl font-display font-bold tracking-tight">
                {s.title}
              </h3>
              <p className="mt-3 text-sm text-zinc-700 leading-relaxed">{s.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* DISCLAIMER */}
      <section id="disclaimer" className="border-t border-zinc-900 dark:border-zinc-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5">
            <div className="text-[10px] uppercase tracking-[0.28em] text-zinc-500 dark:text-zinc-400 font-semibold">
              §04 — Fine print
            </div>
            <h2 className="mt-3 font-display font-black tracking-tighter text-4xl sm:text-5xl leading-[0.95] text-zinc-900 dark:text-zinc-50">
              Read this before <br /> you get offended.
            </h2>
          </div>
          <div className="lg:col-span-7 space-y-4 text-sm leading-relaxed text-zinc-800 dark:text-zinc-100">
            <p>
              <b>Shaadi.Maths is satire.</b> Every number here is invented from
              stereotypes to make you laugh — and maybe wince. Nothing on this
              site reflects real market rates, legal advice, or endorsement of
              any custom.
            </p>
            <p>
              <b>Dowry is a crime in India.</b> Sections 3 and 4 of the Dowry
              Prohibition Act, 1961 penalize giving, taking, and demanding dowry.
              If you or someone you know is facing dowry-related harassment,
              please reach out to the National Commission for Women (7827-170-170).
            </p>
            <p>
              <b>Alimony is not a formula.</b> Indian courts consider income,
              conduct, standard of living, dependents, and dozens of other
              factors. Never rely on internet toys. Talk to a real lawyer.
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
