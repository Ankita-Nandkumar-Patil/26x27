interface FomoTickerProps {
  billsCount: number;
  stampsCount: number;
}

export function FomoTicker({ billsCount, stampsCount }: FomoTickerProps) {
  return (
    <div
      className="mt-4 inline-flex items-center gap-2.5 px-4 py-2 bg-[#111111] text-[#F7F5F0] border-2 border-[#111111] shadow-[4px_4px_0px_#FFB703] rounded-full text-sm sm:text-base font-mono"
      aria-live="polite"
    >
      <span
        className="w-3 h-3 rounded-full bg-[#22C55E] shadow-[0_0_8px_#22C55E] animate-pulse shrink-0"
        aria-hidden="true"
      />
      <span className="tabular-nums whitespace-nowrap">
        <span className="text-[#FFB703] font-extrabold text-base sm:text-lg">
          {billsCount.toLocaleString()}
        </span>{' '}
        bills printed
        <span className="mx-1.5 text-[#F7F5F0]/50">•</span>
        <span className="text-[#4ADE80] font-extrabold text-base sm:text-lg">
          {stampsCount.toLocaleString()}
        </span>{' '}
        pacts stamped
      </span>
    </div>
  );
}
