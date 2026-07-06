import React from "react";
import { Scale, ShieldAlert, Github } from "lucide-react";

export default function Footer() {
  return (
    <footer
      className="mt-24 border-t border-zinc-900 dark:border-zinc-100 bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100"
      data-testid="site-footer"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid grid-cols-1 md:grid-cols-12 gap-10">
        <div className="md:col-span-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-9 h-9 bg-zinc-900 dark:bg-[#FACC15] text-white dark:text-zinc-900 grid place-items-center">
              <Scale className="w-5 h-5" strokeWidth={1.75} />
            </div>
            <span className="font-display text-xl font-black tracking-tight">
              SHAADI.MATHS
            </span>
          </div>
          <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed max-w-md">
            A satirical calculator poking fun at outdated social customs.
            Numbers are made up. Feelings, hopefully, are not.
          </p>
        </div>

        <div className="md:col-span-6 md:pl-8 md:border-l border-zinc-200 dark:border-zinc-800">
          <div className="flex items-start gap-3 p-5 border-2 border-zinc-900 bg-[#FACC15]">
            <ShieldAlert className="w-6 h-6 shrink-0 mt-0.5 text-zinc-900" strokeWidth={2} />
            <div>
              <p
                className="text-[10px] sm:text-xs uppercase tracking-[0.25em] font-bold text-zinc-900"
                data-testid="entertainment-disclaimer"
              >
                For entertainment purposes only. This is satire.
              </p>
              <p className="text-xs text-zinc-900 mt-2 leading-relaxed">
                Demanding or giving dowry is a criminal offense in India under the
                Dowry Prohibition Act, 1961. This site does not endorse or promote
                any such practice. Alimony figures are illustrative and not legal
                advice — consult a qualified lawyer.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-zinc-200 dark:border-zinc-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="text-[10px] sm:text-xs uppercase tracking-[0.25em] text-zinc-500 dark:text-zinc-400">
            © {new Date().getFullYear()} Shaadi.Maths — All figures fictional
          </p>
          <a
            href="#top"
            className="text-[10px] sm:text-xs uppercase tracking-[0.25em] text-zinc-900 dark:text-zinc-100 link-under inline-flex items-center gap-2"
            data-testid="back-to-top"
          >
            Back to top
            <Github className="w-3.5 h-3.5" strokeWidth={2} />
          </a>
        </div>
      </div>
    </footer>
  );
}
