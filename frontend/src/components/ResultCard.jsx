import React, { useRef } from "react";
import Tilt from "react-parallax-tilt";
import html2canvas from "html2canvas";
import { Download, Link2, Sparkles, TrendingUp, Coins, Gavel } from "lucide-react";
import { formatINR, toCroreLakh } from "../lib/calculator";
import { toast } from "sonner";

function funnyLine(kind, total) {
  const lines = {
    dowry: [
      "Not bad. Consult your local aunty before finalizing.",
      "Your grandmother would still say 'kam hai'.",
      "The astrologer says this Mars is looking good.",
      "Passable in Tier-2. Tier-1 might negotiate hard.",
      "Investment banker energy. Approach with confidence.",
    ],
    alimony: [
      "Consider a prenup next time. Or a therapist.",
      "That's a lot of coffee dates you're funding.",
      "Legally speaking — talk to a real lawyer.",
      "Somewhere, a mediator is sharpening a pencil.",
      "The court hasn't heard your side yet. Deep breath.",
    ],
  };
  const idx = Math.floor((total % 100) / 20) % lines[kind].length;
  return lines[kind][idx];
}

export default function ResultCard({ kind, result, snapshot }) {
  const ref = useRef(null);
  if (!result) return null;

  const isDowry = kind === "dowry";
  const primaryValue = isDowry ? result.total : result.monthly;
  const primaryLabel = isDowry ? "Estimated Dowry" : "Estimated Alimony (monthly)";

  const handleDownload = async () => {
    if (!ref.current) return;
    try {
      const canvas = await html2canvas(ref.current, {
        backgroundColor: "#ffffff",
        scale: 2,
        useCORS: true,
      });
      const link = document.createElement("a");
      link.download = `shaadi-maths-${kind}-${Date.now()}.png`;
      link.href = canvas.toDataURL("image/png");
      link.click();
      toast.success("Downloaded your result card");
    } catch (e) {
      toast.error("Could not generate image");
    }
  };

  const handleShare = async () => {
    try {
      const params = new URLSearchParams({ k: kind, ...snapshot });
      const url = `${window.location.origin}${window.location.pathname}?${params.toString()}`;
      await navigator.clipboard.writeText(url);
      toast.success("Share link copied to clipboard");
    } catch (e) {
      toast.error("Could not copy link");
    }
  };

  return (
    <div className="space-y-4">
      <Tilt
        tiltMaxAngleX={4}
        tiltMaxAngleY={4}
        glareEnable
        glareMaxOpacity={0.12}
        glareColor="#FACC15"
        glarePosition="all"
        transitionSpeed={800}
      >
        <div
          ref={ref}
          className="bg-white dark:bg-zinc-900 border-2 border-zinc-900 dark:border-zinc-100 p-8 md:p-10 relative overflow-hidden result-shadow"
          data-testid="result-card"
        >
          <div className="absolute -top-8 -right-8 w-40 h-40 bg-[#FACC15] rotate-12" />
          <div className="relative">
            <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.28em] text-zinc-500 dark:text-zinc-400 font-semibold">
              {isDowry ? <Coins className="w-3.5 h-3.5" /> : <Gavel className="w-3.5 h-3.5" />}
              {isDowry ? "Dowry Estimate" : "Alimony Estimate"}
              <span className="ml-auto flex items-center gap-1 text-zinc-900 dark:text-zinc-100">
                <Sparkles className="w-3.5 h-3.5" strokeWidth={2} /> Satire
              </span>
            </div>

            <h3 className="mt-6 text-xs uppercase tracking-[0.22em] font-semibold text-zinc-500 dark:text-zinc-400">
              {primaryLabel}
            </h3>
            <div className="mt-2 flex items-baseline gap-4 flex-wrap">
              <div
                className="font-display font-black tracking-tighter text-5xl sm:text-6xl md:text-7xl tnum"
                data-testid="result-primary-amount"
              >
                {formatINR(primaryValue)}
              </div>
              <div className="text-lg text-zinc-600 dark:text-zinc-400 tnum">
                ≈ {toCroreLakh(primaryValue)}
              </div>
            </div>

            {!isDowry && (
              <div className="mt-4 inline-flex items-center gap-2 border border-zinc-900 dark:border-zinc-100 px-3 py-1.5">
                <TrendingUp className="w-3.5 h-3.5" strokeWidth={2} />
                <span className="text-xs uppercase tracking-[0.18em] font-semibold">
                  One-time lump sum: {formatINR(result.lumpSum)} ({toCroreLakh(result.lumpSum)})
                </span>
              </div>
            )}

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {result.breakdown.map((b) => (
                <div
                  key={b.label}
                  className="flex items-center justify-between border-b border-zinc-200 dark:border-zinc-800 py-2"
                >
                  <span className="text-xs uppercase tracking-[0.14em] text-zinc-600 dark:text-zinc-400">
                    {b.label}
                  </span>
                  <span className="text-sm font-semibold tnum">
                    {formatINR(b.value)}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-8 border-t-2 border-zinc-900 dark:border-zinc-100 pt-4 flex items-start gap-3">
              <div className="w-1.5 h-1.5 mt-2 bg-[#FACC15] shrink-0" />
              <p className="text-sm text-zinc-700 dark:text-zinc-300 italic leading-relaxed">
                "{funnyLine(kind, primaryValue)}"
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-dashed border-zinc-300 dark:border-zinc-700 flex items-center justify-between">
              <span className="text-[10px] uppercase tracking-[0.28em] text-zinc-500 dark:text-zinc-400">
                shaadi.maths
              </span>
              <span className="text-[10px] uppercase tracking-[0.28em] text-zinc-500 dark:text-zinc-400">
                Satire — Not Legal Advice
              </span>
            </div>
          </div>
        </div>
      </Tilt>

      <div className="grid grid-cols-2 gap-3">
        <button
          onClick={handleDownload}
          data-testid="download-result-btn"
          className="brutal-hover bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 h-12 flex items-center justify-center gap-2 uppercase tracking-[0.18em] text-xs font-bold border-2 border-zinc-900 dark:border-white"
        >
          <Download className="w-4 h-4" strokeWidth={2} />
          Download PNG
        </button>
        <button
          onClick={handleShare}
          data-testid="share-result-btn"
          className="brutal-hover bg-[#FACC15] text-zinc-900 h-12 flex items-center justify-center gap-2 uppercase tracking-[0.18em] text-xs font-bold border-2 border-zinc-900 dark:border-[#FACC15]"
        >
          <Link2 className="w-4 h-4" strokeWidth={2} />
          Copy Share Link
        </button>
      </div>
    </div>
  );
}
