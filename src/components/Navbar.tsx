import { Sparkles } from 'lucide-react';

export function Navbar() {
  return (
    <header className="w-full max-w-6xl mx-auto px-4 sm:px-6 pt-5 pb-3 flex items-center justify-between gap-3">
      <a
        href="#top"
        className="whitespace-nowrap inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-[#111111] text-[#FFB703] font-bold tracking-tight text-lg border-2 border-[#111111] shadow-[3px_3px_0px_#FFB703] select-none"
      >
        <span>26</span>
        <span>×</span>
        <span>27</span>
      </a>

      <div className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white text-[#111111] font-mono text-[11px] sm:text-xs font-bold border-2 border-[#111111] shadow-[3px_3px_0px_#111111] whitespace-nowrap">
        <Sparkles className="w-3.5 h-3.5 text-[#0D6E6E]" />
        <span>31 DEC 2026 • ZERO LOGIN</span>
      </div>
    </header>
  );
}
