import { type MouseEvent, useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ArrowRight, Stamp } from 'lucide-react';
import { CssBarcode } from './CssBarcode';
import { FomoTicker } from './FomoTicker';
import { GuillocheHeader } from './GuillocheHeader';

interface HeroSectionProps {
  billsCount: number;
  stampsCount: number;
  onOpenBill: () => void;
  onOpenStamp: () => void;
}

const SPRING_BUTTON = { type: 'spring' as const, stiffness: 420, damping: 26 };

export function HeroSection({ billsCount, stampsCount, onOpenBill, onOpenStamp }: HeroSectionProps) {
  const collageRef = useRef<HTMLDivElement>(null);

  // Desktop mouse-move parallax values
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const smoothX = useSpring(mouseX, { stiffness: 180, damping: 22 });
  const smoothY = useSpring(mouseY, { stiffness: 180, damping: 22 });

  const receiptX = useTransform(smoothX, [-1, 1], [-14, 14]);
  const receiptY = useTransform(smoothY, [-1, 1], [-10, 10]);
  const receiptRotate = useTransform(smoothX, [-1, 1], [-6, -1]);

  const stampX = useTransform(smoothX, [-1, 1], [12, -12]);
  const stampY = useTransform(smoothY, [-1, 1], [10, -10]);
  const stampRotate = useTransform(smoothX, [-1, 1], [1, 6]);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = collageRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const y = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    mouseX.set(Math.max(-1, Math.min(1, x)));
    mouseY.set(Math.max(-1, Math.min(1, y)));
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <section
      id="top"
      className="w-full max-w-6xl mx-auto px-4 sm:px-6 pt-4 pb-8 lg:py-12"
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10 items-center">
        {/* Left Column: Copy + CTAs */}
        <div className="flex flex-col items-start text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#FFB703] border-2 border-[#111111] shadow-[3px_3px_0px_#111111] font-mono text-xs font-bold uppercase mb-4">
            <span>YEAR-END AUDIT &amp; PACT</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-[3.75rem] font-bold leading-[0.98] tracking-[-0.03em] text-[#111111]">
            2026 IS OVER.
            <br />
            <span className="inline-block bg-[#FFB703] px-2 -mx-1 mt-1 border-2 border-[#111111] shadow-[4px_4px_0px_#111111]">
              SETTLE THE BILL.
            </span>
          </h1>

          <p className="mt-5 text-base sm:text-lg text-[#111111]/85 font-medium max-w-lg leading-relaxed">
            Print your 2026 habit receipt in 15 seconds &amp; lock in a 2027
            promise with a witness on official e-Stamp paper.
          </p>

          <FomoTicker billsCount={billsCount} stampsCount={stampsCount} />

          {/* Compact mobile preview card above the fold */}
          <div className="lg:hidden w-full my-6 flex items-center justify-center">
            <div className="relative w-full max-w-[340px] h-[215px]">
              {/* Stamp Card */}
              <div className="animate-float-delayed absolute right-0 top-4 w-[62%] rotate-[3deg] border-2 border-[#0D6E6E] shadow-[4px_4px_0px_#111111] bond-paper overflow-hidden">
                <GuillocheHeader compact />
                <div className="p-2.5 text-[9px] font-mono leading-snug text-[#111111]">
                  <p className="font-bold text-[#0D6E6E]">NO JUNK FOOD</p>
                  <p className="mt-1 opacity-75">DEADLINE: 01 FEB 2027</p>
                  <div className="mt-2 flex items-center justify-between">
                    <span className="px-1.5 py-0.5 bg-[#0D6E6E]/10 border border-[#0D6E6E] text-[8px] font-bold">
                      1 PLATE BIRYANI
                    </span>
                    <span className="w-8 h-8 rounded-full border-2 border-[#D90429] text-[#D90429] text-[6px] font-bold flex items-center justify-center text-center leading-tight -rotate-12">
                      PAKKA
                      <br />
                      SEAL
                    </span>
                  </div>
                </div>
              </div>

              {/* Mini Receipt */}
              <div className="animate-float absolute left-0 top-0 w-[56%] -rotate-[3deg] drop-shadow-[4px_4px_0px_#111111]">
                <div className="receipt-zig-top" />
                <div className="thermal-paper px-3 py-2.5 border-x border-[#111111]/15 text-[9px] leading-tight">
                  <div className="text-center font-bold tracking-wider">
                    === 26×27 BILL ===
                  </div>
                  <div className="border-b border-dashed border-[#111111]/40 my-1.5" />
                  <div className="flex justify-between gap-1">
                    <span className="shrink-0">GYM</span>
                    <span className="font-bold truncate">0 DAYS (STREAK)</span>
                  </div>
                  <div className="flex justify-between gap-1 mt-1">
                    <span className="shrink-0">REELS</span>
                    <span className="font-bold truncate">THUMB MARATHON</span>
                  </div>
                  <div className="flex justify-between gap-1 mt-1">
                    <span className="shrink-0">WORK</span>
                    <span className="font-bold truncate">MEETING SURVIVOR</span>
                  </div>
                  <div className="border-b border-dashed border-[#111111]/40 my-1.5" />
                  <CssBarcode compact />
                </div>
                <div className="receipt-zig-bottom" />
              </div>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="w-full sm:w-auto flex flex-col sm:flex-row gap-3 mt-1 lg:mt-7">
            <motion.button
              type="button"
              onClick={onOpenBill}
              whileHover={{ y: -2 }}
              whileTap={{ x: 2, y: 2, scale: 0.98 }}
              transition={SPRING_BUTTON}
              className="brutal-btn cursor-pointer w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#FFB703] text-[#111111] font-bold text-sm sm:text-base tracking-wide"
            >
              <span>PRINT MY 2026 BILL</span>
              <ArrowRight className="w-4 h-4 stroke-[2.5]" />
            </motion.button>

            <motion.button
              type="button"
              onClick={onOpenStamp}
              whileHover={{ y: -2 }}
              whileTap={{ x: 2, y: 2, scale: 0.98 }}
              transition={SPRING_BUTTON}
              className="brutal-btn cursor-pointer w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#0D6E6E] text-[#FAF7EE] font-bold text-sm sm:text-base tracking-wide"
            >
              <Stamp className="w-4 h-4 stroke-[2.2]" />
              <span>STAMP 2027 PROMISE</span>
            </motion.button>
          </div>
        </div>

        {/* Right Column: Desktop Interactive Floating Collage */}
        <div
          ref={collageRef}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          className="hidden lg:flex items-center justify-center relative min-h-[400px] select-none"
        >
          {/* Decorative background blob badge */}
          <div className="absolute right-8 top-4 w-20 h-20 rounded-full bg-[#FFB703] border-2 border-[#111111] shadow-[3px_3px_0px_#111111] flex flex-col items-center justify-center font-mono text-[10px] font-bold text-center leading-tight rotate-12">
            <span>NO</span>
            <span>REFUNDS</span>
            <span>2026</span>
          </div>

          {/* e-Stamp Card (+3deg tilt) */}
          <motion.div
            style={{
              x: stampX,
              y: stampY,
              rotate: stampRotate,
            }}
            className="animate-float-delayed absolute right-4 bottom-8 w-[290px] border-2 border-[#0D6E6E] shadow-[6px_6px_0px_#111111] bond-paper overflow-hidden z-10 cursor-pointer"
            onClick={onOpenStamp}
            whileHover={{ scale: 1.02 }}
          >
            <GuillocheHeader compact />
            <div className="p-4 font-mono text-[11px] text-[#111111]">
              <div className="flex justify-between text-[9px] text-[#0D6E6E] font-bold mb-2">
                <span>26X27-2027-0101</span>
                <span>01 JAN 2027</span>
              </div>
              <p className="leading-relaxed">
                I hereby promise{' '}
                <strong className="bg-[#FFB703]/40 px-1">
                  Wake Before 7 AM
                </strong>{' '}
                until <strong>01 Feb 2027</strong>.
              </p>
              <div className="mt-3 p-2 border border-dashed border-[#0D6E6E] bg-white/70 text-[10px]">
                <div>
                  <span className="text-[#D90429] font-bold">FAIL:</span> Owe
                  Amit 1 Plate Biryani
                </div>
                <div className="mt-0.5">
                  <span className="text-[#0D6E6E] font-bold">WIN:</span> Amit
                  owes Victory Treat
                </div>
              </div>
              <div className="mt-3 flex items-center justify-between pt-1">
                <span className="text-[9px] font-bold text-[#1D4ED8] border border-[#1D4ED8] rounded-full px-2 py-1 -rotate-6">
                  SIGNED 31 DEC
                </span>
                <span className="w-12 h-12 rounded-full border-2 border-dashed border-[#D90429] text-[#D90429] text-[8px] font-bold flex items-center justify-center text-center leading-tight -rotate-12 bg-[#D90429]/5">
                  PAKKA
                  <br />
                  PROMISE
                </span>
              </div>
            </div>
          </motion.div>

          {/* Mini Thermal Receipt (-3deg tilt) */}
          <motion.div
            style={{
              x: receiptX,
              y: receiptY,
              rotate: receiptRotate,
            }}
            className="animate-float absolute left-6 top-8 w-[245px] drop-shadow-[6px_6px_0px_#111111] z-20 cursor-pointer"
            onClick={onOpenBill}
            whileHover={{ scale: 1.03 }}
          >
            <div className="receipt-zig-top" />
            <div className="thermal-paper px-4 py-4 border-x border-[#111111]/15 text-[11px] text-[#111111]">
              <div className="text-center font-bold tracking-wider">
                === 26 × 27 BILL ===
              </div>
              <div className="text-center text-[9px] opacity-70 mt-0.5">
                31 DEC 2026 • 23:59 IST
              </div>
              <div className="text-center mt-2">
                <span className="inline-block px-2 py-0.5 bg-[#111111] text-[#FFB703] text-[8.5px] font-bold tracking-wide whitespace-nowrap">
                  CERTIFIED "KAL SE PAKKA" LEGEND
                </span>
              </div>
              <div className="border-b border-dashed border-[#111111]/50 my-2.5" />
              <div className="space-y-1.5 text-[10px]">
                <div className="flex items-end gap-2">
                  <span className="shrink-0">WORK / HUSTLE</span>
                  <span className="dotted-leader" />
                  <span className="font-bold whitespace-nowrap">9 TO 5 + OVERTHINKING</span>
                </div>
                <div className="flex items-end gap-2">
                  <span className="shrink-0">LIFE</span>
                  <span className="dotted-leader" />
                  <span className="font-bold whitespace-nowrap">CANCELLED PLANS</span>
                </div>
                <div className="flex items-end gap-2">
                  <span className="shrink-0">GYM / YOGA</span>
                  <span className="dotted-leader" />
                  <span className="font-bold whitespace-nowrap">0 DAYS (STREAK INTACT)</span>
                </div>
                <div className="flex items-end gap-2">
                  <span className="shrink-0">REELS</span>
                  <span className="dotted-leader" />
                  <span className="font-bold whitespace-nowrap">THUMB MARATHON</span>
                </div>
              </div>
              <div className="border-b border-dashed border-[#111111]/50 my-2.5" />
              <div className="flex justify-between font-bold text-[10.5px] mb-2.5">
                <span>SURVIVAL SCORE</span>
                <span className="text-[#0D6E6E]">37.1%</span>
              </div>
              <CssBarcode compact />
              <div className="text-center text-[8px] font-bold mt-2 tracking-wider opacity-75">
                *** NO REFUNDS ON 2026 ***
              </div>
            </div>
            <div className="receipt-zig-bottom" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
