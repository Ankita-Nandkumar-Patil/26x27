import { useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Download,
  MessageCircle,
  Plus,
  Printer,
  Sparkles,
  X,
} from 'lucide-react';
import {
  type CustomHabit,
  DEFAULT_HABIT_SELECTIONS,
  HABIT_ROWS,
  computeArchetype,
} from '../data/presets';
import { playReceiptTick } from '../utils/audio';
import { downloadStoryPng, shareStoryOnWhatsApp } from '../utils/exportImage';
import { SITE_URL } from '../utils/site';
import { CssBarcode } from './CssBarcode';
import { NominationExportModal } from './NominationExportModal';
import { StoryPosterFrame } from './StoryPosterFrame';

interface BillTabProps {
  name: string;
  onNameChange: (val: string) => void;
  onPrint?: (survivalScore: string) => void;
  onGoToStamp: () => void;
  onWhatsAppShare?: () => void;
  onStoryDownload?: (includeNominations: boolean) => void;
}

const SPRING_BUTTON = { type: 'spring' as const, stiffness: 420, damping: 26 };

interface ReceiptCardProps {
  displayName: string;
  partnerName: string;
  archetype: {
    badge: string;
    auditNote: string;
    survivalScore: string;
  };
  lineItems: Array<{ id: string; label: string; value: string }>;
}

function ReceiptCard({ displayName, partnerName, archetype, lineItems }: ReceiptCardProps) {
  const auditNote = partnerName
    ? `${archetype.auditNote} Co-sponsored by ${partnerName}.`
    : archetype.auditNote;
  return (
    <div className="w-full drop-shadow-[4px_4px_0px_#111111]">
      <div className="receipt-zig-top" />
      <article className="thermal-paper px-5 py-5 border-x border-[#111111]/15 text-[#111111]">
        {/* Header */}
        <div className="text-center">
          <div className="font-bold text-[15px] sm:text-base tracking-wider leading-tight whitespace-nowrap">
            === 26 × 27 : 2026 BILL ===
          </div>
          <div className="text-[10px] tracking-wide opacity-75 mt-1.5 whitespace-nowrap">
            FINAL BILLING • 31 DEC 2026 • 23:59 IST
          </div>
        </div>

        <div className="border-b border-dashed border-[#111111]/55 my-3" />

        {/* Customer + Dynamic Archetype */}
        <div className="text-center space-y-2.5">
          <div className="text-[11px] sm:text-xs font-bold tracking-wider leading-tight">
            CUSTOMER: <span className="underline break-words">{displayName}</span>
          </div>
          <div className="inline-flex items-center justify-center gap-1.5 px-2.5 py-1.5 bg-[#111111] text-[#FFB703] text-[9.5px] sm:text-[10px] font-bold tracking-[0.01em] max-w-full leading-none text-center overflow-hidden">
            <Sparkles className="w-3 h-3 shrink-0" />
            <span className="whitespace-nowrap">{archetype.badge}</span>
          </div>
        </div>

        <div className="border-b border-dashed border-[#111111]/55 my-3.5" />

        {/* Line Items */}
        <div className="space-y-2.5 text-[11px] sm:text-[12px] leading-tight">
          {lineItems.map((item) => (
            <div key={item.id} className="flex items-end w-full gap-2 min-w-0">
              <span className="flex-1 min-w-0 truncate">
                1x {item.label}
              </span>
              <span className="dotted-leader" />
              <span className="shrink-0 whitespace-nowrap font-bold text-right">
                {item.value}
              </span>
            </div>
          ))}
        </div>

        <div className="border-b-2 border-dashed border-[#111111] my-3.5" />

        {/* Net Survival Score */}
        <div className="flex items-center justify-between gap-3 text-[12px] sm:text-sm font-bold leading-tight">
          <span className="shrink-0 whitespace-nowrap">NET SURVIVAL SCORE:</span>
          <span className="bg-[#FFB703] px-2 py-1 border border-[#111111] shrink-0 whitespace-nowrap">
            {archetype.survivalScore}
          </span>
        </div>

        {/* Dynamic Witty Audit Note */}
        <div className="mt-3 p-3 bg-[#F3EFE4] border border-dashed border-[#111111]/50 text-[10.5px] sm:text-[11px] leading-relaxed">
          <span className="font-bold">AUDIT NOTE: </span>
          {auditNote}
        </div>

        {/* Barcode */}
        <div className="mt-4 pt-1">
          <CssBarcode />
          <div className="text-center text-[10px] tracking-[0.2em] opacity-70 mt-1.5">
            26X27-3112-2026-IST
          </div>
        </div>

        {/* Footer */}
        <div className="mt-3 text-center text-[11px] font-bold tracking-wider whitespace-nowrap">
          *** NO REFUNDS ON 2026 ***
        </div>
      </article>
      <div className="receipt-zig-bottom" />
    </div>
  );
}

export function BillTab({
  name,
  onNameChange,
  onPrint,
  onGoToStamp,
  onWhatsAppShare,
  onStoryDownload,
}: BillTabProps) {
  const [selections, setSelections] = useState<Record<string, string>>(
    DEFAULT_HABIT_SELECTIONS
  );
  const [partnerName, setPartnerName] = useState('');
  const [customHabits, setCustomHabits] = useState<CustomHabit[]>([]);
  const [showCustomForm, setShowCustomForm] = useState(false);
  const [customName, setCustomName] = useState('');
  const [customCount, setCustomCount] = useState('');
  const [printKey, setPrintKey] = useState(1);
  const [hasPrinted, setHasPrinted] = useState(false);
  const [exporting, setExporting] = useState(false);
  const [exportDone, setExportDone] = useState(false);
  const [sharing, setSharing] = useState(false);
  const [showNominationModal, setShowNominationModal] = useState(false);
  const [includeNominations, setIncludeNominations] = useState(false);

  const storyExportRef = useRef<HTMLDivElement>(null);
  const receiptSectionRef = useRef<HTMLDivElement>(null);

  const displayName = (name.trim() || 'ROHAN').toUpperCase();
  const displayPartner = (partnerName.trim() || '').toUpperCase();

  const archetype = useMemo(
    () => computeArchetype(selections, customHabits.length),
    [selections, customHabits.length]
  );

  const lineItems = useMemo(() => {
    const presetItems = HABIT_ROWS.map((row) => {
      const picked =
        row.options.find((o) => o.id === selections[row.id]) ?? row.options[0];
      return {
        id: row.id,
        label: row.receiptLabel,
        value: picked.receiptValue,
      };
    });
    const customItems = customHabits.map((c) => ({
      id: c.id,
      label: c.name.toUpperCase(),
      value: c.count.toUpperCase(),
    }));
    const partnerItem = displayPartner
      ? [{ id: 'partner', label: 'CO-CONSPIRATOR (BAD IDEAS)', value: displayPartner }]
      : [];
    return [...presetItems, ...partnerItem, ...customItems];
  }, [selections, customHabits, displayPartner]);

  const safeSlug = (name.trim() || '2026').toLowerCase().replace(/\s+/g, '-');
  const storyFilename = `26x27-bill-story-${safeSlug}.png`;

  const handleSelectOption = (rowId: string, optionId: string) => {
    setSelections((prev) => ({ ...prev, [rowId]: optionId }));
  };

  const handleAddCustom = () => {
    const n = customName.trim();
    const c = customCount.trim();
    if (!n || !c) return;
    setCustomHabits((prev) => [
      ...prev,
      { id: `custom-${Date.now()}`, name: n, count: c },
    ]);
    setCustomName('');
    setCustomCount('');
    setShowCustomForm(false);
  };

  const handleRemoveCustom = (id: string) => {
    setCustomHabits((prev) => prev.filter((item) => item.id !== id));
  };

  const handlePrint = () => {
    setHasPrinted(true);
    setPrintKey((k) => k + 1);
    onPrint?.(archetype.survivalScore);
    playReceiptTick();
    setTimeout(() => {
      receiptSectionRef.current?.scrollIntoView({
        behavior: 'smooth',
        block: 'nearest',
      });
    }, 80);
  };

  const performDownloadStory = async (withNominations: boolean) => {
    onStoryDownload?.(withNominations);
    setIncludeNominations(withNominations);
    setShowNominationModal(false);
    setExporting(true);
    setExportDone(false);
    // allow React to render the chosen export layout before capture
    await new Promise<void>((r) => requestAnimationFrame(() => requestAnimationFrame(() => r())));
    const ok = await downloadStoryPng(storyExportRef.current, storyFilename);
    setExporting(false);
    if (ok) {
      setExportDone(true);
      setTimeout(() => setExportDone(false), 2400);
    }
  };

  const handleDownloadStory = () => {
    if (exporting) return;
    setShowNominationModal(true);
  };

  const handleShareWhatsApp = async () => {
    onWhatsAppShare?.();
    setSharing(true);
    const shareUrl = SITE_URL;
    const message = displayPartner
      ? `🧾 My official 2026 Damage Report is out—and I officially blamed ${displayPartner} on the receipt 😭 Print yours before midnight 👇 ${shareUrl}`
      : `🧾 My 2026 Final Bill just printed: "${archetype.badge}" (${archetype.survivalScore} survival score). No refunds on 2026! Print yours at ${shareUrl}`;
    await shareStoryOnWhatsApp(storyExportRef.current, storyFilename, message);
    setSharing(false);
  };

  return (
    <div className="space-y-6 lg:space-y-0 lg:grid lg:grid-cols-12 lg:gap-8 lg:items-start">
      {/* Left 5 columns: Input Form Card */}
      <div className="lg:col-span-5 brutal-card p-4 sm:p-5 space-y-5">
        {/* Name Input */}
        <div>
          <label
            htmlFor="bill-name"
            className="block font-mono text-xs font-bold uppercase tracking-wider mb-1.5 text-[#111111]"
          >
            Your Name
          </label>
          <input
            id="bill-name"
            type="text"
            value={name}
            onChange={(e) => onNameChange(e.target.value)}
            placeholder="Rohan"
            maxLength={28}
            className="brutal-input w-full px-3.5 py-2.5 text-sm sm:text-base font-bold text-[#111111] placeholder:text-[#111111]/40 placeholder:font-medium"
          />
        </div>

        {/* Partner in Crime */}
        <div>
          <label
            htmlFor="partner-name"
            className="block font-mono text-xs font-bold uppercase tracking-wider mb-1.5 text-[#111111]"
          >
            Partner in Crime <span className="opacity-60">(Optional)</span>
          </label>
          <input
            id="partner-name"
            type="text"
            value={partnerName}
            onChange={(e) => setPartnerName(e.target.value)}
            placeholder="e.g., Amit (for bad ideas)"
            maxLength={28}
            className="brutal-input w-full px-3.5 py-2.5 text-sm sm:text-base font-bold text-[#111111] placeholder:text-[#111111]/40 placeholder:font-medium"
          />
        </div>

        {/* Habit Rows */}
        <div className="space-y-4">
          {HABIT_ROWS.map((row) => (
            <div key={row.id}>
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-xs sm:text-[13px] font-bold text-[#111111]">
                  {row.title}
                </span>
              </div>
              <div className={`grid gap-1.5 sm:gap-2 ${row.options.length > 3 ? 'grid-cols-2 sm:grid-cols-3' : 'grid-cols-3'}`}>
                {row.options.map((opt) => {
                  const active = selections[row.id] === opt.id;
                  return (
                    <motion.button
                      key={opt.id}
                      type="button"
                      onClick={() => handleSelectOption(row.id, opt.id)}
                      whileHover={{ y: -2 }}
                      whileTap={{ x: 2, y: 2, scale: 0.98 }}
                      transition={SPRING_BUTTON}
                      className={`cursor-pointer px-2 py-2 text-left border-2 border-[#111111] transition-colors min-w-0 ${
                        active
                          ? 'bg-[#FFB703] text-[#111111] shadow-[2px_2px_0px_#111111]'
                          : 'bg-[#FDFBF7] text-[#111111] shadow-[3px_3px_0px_#111111] hover:bg-[#FFB703]/20'
                      }`}
                    >
                      <div className="text-[11px] sm:text-xs font-bold leading-tight break-words">
                        {opt.label}
                      </div>
                      <div className="font-mono text-[9.5px] sm:text-[10px] opacity-80 mt-0.5 leading-tight break-words">
                        {opt.value}
                      </div>
                    </motion.button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Added Custom Habits Chips */}
        {customHabits.length > 0 && (
          <div className="flex flex-wrap gap-2 pt-1">
            {customHabits.map((item) => (
              <span
                key={item.id}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#111111] text-[#FFB703] font-mono text-[11px] font-bold border-2 border-[#111111]"
              >
                <span>
                  {item.name}: {item.count}
                </span>
                <button
                  type="button"
                  onClick={() => handleRemoveCustom(item.id)}
                  className="cursor-pointer hover:text-white p-0.5"
                  aria-label={`Remove ${item.name}`}
                >
                  <X className="w-3 h-3" />
                </button>
              </span>
            ))}
          </div>
        )}

        {/* Dashed + Add Custom Habit Toggle */}
        <div>
          <button
            type="button"
            onClick={() => setShowCustomForm((s) => !s)}
            className="cursor-pointer w-full py-2 px-3 border-2 border-dashed border-[#111111] bg-[#FDFBF7] hover:bg-[#FFB703]/20 text-xs font-bold flex items-center justify-center gap-1.5 transition-colors"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>
              {showCustomForm ? 'Close Custom Habit' : 'Add Custom Habit'}
            </span>
          </button>

          <AnimatePresence initial={false}>
            {showCustomForm && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.2 }}
                className="overflow-hidden"
              >
                <div className="pt-2.5 space-y-2">
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="text"
                      value={customName}
                      onChange={(e) => setCustomName(e.target.value)}
                      placeholder="Habit Name (e.g., Maggi)"
                      maxLength={24}
                      className="brutal-input px-2.5 py-2 text-xs font-bold placeholder:text-[#111111]/40 placeholder:font-medium"
                    />
                    <input
                      type="text"
                      value={customCount}
                      onChange={(e) => setCustomCount(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') handleAddCustom();
                      }}
                      placeholder="Daily/Weekly Vibe"
                      maxLength={18}
                      className="brutal-input px-2.5 py-2 text-xs font-bold placeholder:text-[#111111]/40 placeholder:font-medium"
                    />
                  </div>
                  <motion.button
                    type="button"
                    onClick={handleAddCustom}
                    whileTap={{ x: 2, y: 2, scale: 0.98 }}
                    className="brutal-pill cursor-pointer w-full py-2 bg-[#111111] text-[#FFB703] text-xs font-bold uppercase tracking-wider"
                  >
                    + Add to Receipt
                  </motion.button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Primary Print Button */}
        <motion.button
          type="button"
          onClick={handlePrint}
          whileHover={{ y: -2 }}
          whileTap={{ x: 2, y: 2, scale: 0.98 }}
          transition={SPRING_BUTTON}
          className="brutal-btn cursor-pointer w-full py-3.5 px-4 bg-[#FFB703] text-[#111111] font-bold text-sm sm:text-base tracking-wide flex items-center justify-center gap-2"
        >
          <Printer className="w-4 h-4 stroke-[2.4]" />
          <span>
            {hasPrinted ? 'RE-PRINT MY 2026 BILL →' : 'PRINT MY 2026 BILL →'}
          </span>
        </motion.button>
      </div>

      {/* Right 7 columns: Sticky Receipt Printer Slot + Output Preview */}
      <div
        ref={receiptSectionRef}
        className="lg:col-span-7 lg:sticky lg:top-6 pt-1 lg:pt-0"
      >
        <div className="max-w-[30rem] mx-auto">
          {/* Printer slot bar */}
          <div className="mx-auto w-[98%] h-4 bg-[#111111] rounded-t-md border-2 border-[#111111] flex items-center justify-center px-4 relative z-10">
            <div className="w-full h-1.5 bg-[#2A2A2A] rounded-full" />
          </div>

          {/* Animated unroll wrapper (outer) */}
          <motion.div
            key={printKey}
            initial={
              hasPrinted
                ? { clipPath: 'inset(0 0 100% 0)', y: -20 }
                : { clipPath: 'inset(0 0 0% 0)', y: 0 }
            }
            animate={{ clipPath: 'inset(0 0 0% 0)', y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto w-[97%]"
          >
            <div className="py-2 flex flex-col items-center">
              <ReceiptCard
                displayName={displayName}
                partnerName={displayPartner}
                archetype={archetype}
                lineItems={lineItems}
              />
            </div>
          </motion.div>

          {/* Clean 2-Button Share Bar */}
          <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <motion.button
              type="button"
              onClick={handleShareWhatsApp}
              disabled={sharing}
              whileHover={{ y: -2 }}
              whileTap={{ x: 2, y: 2, scale: 0.98 }}
              transition={SPRING_BUTTON}
              className="brutal-btn cursor-pointer py-3 px-3.5 bg-[#25D366] text-[#111111] font-bold text-xs sm:text-sm flex items-center justify-center gap-2 disabled:opacity-60"
            >
              <MessageCircle className="w-4 h-4 stroke-[2.4]" />
              <span>{sharing ? 'Preparing...' : 'Share on WhatsApp'}</span>
            </motion.button>

            <motion.button
              type="button"
              onClick={handleDownloadStory}
              disabled={exporting}
              whileHover={{ y: -2 }}
              whileTap={{ x: 2, y: 2, scale: 0.98 }}
              transition={SPRING_BUTTON}
              className="brutal-btn cursor-pointer py-3 px-3.5 bg-[#FFB703] text-[#111111] font-bold text-xs sm:text-sm flex items-center justify-center gap-2 disabled:opacity-60"
            >
              <Download className="w-4 h-4 stroke-[2.4]" />
              <span>
                {exporting
                  ? 'Saving 9:16...'
                  : exportDone
                    ? 'Saved 9:16 Story!'
                    : 'Save 9:16 Story Image'}
              </span>
            </motion.button>
          </div>

          {/* Nudge Card */}
          <div className="mt-5 brutal-card p-4 bg-[#FAF6EB] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <div className="text-sm font-bold text-[#111111]">
                Don't repeat this bill in 2027 →
              </div>
              <div className="text-xs text-[#111111]/75 mt-0.5">
                Lock in a witness-backed promise on e-Stamp paper.
              </div>
            </div>
            <motion.button
              type="button"
              onClick={onGoToStamp}
              whileHover={{ y: -2 }}
              whileTap={{ x: 2, y: 2, scale: 0.98 }}
              transition={SPRING_BUTTON}
              className="brutal-pill cursor-pointer shrink-0 px-4 py-2 bg-[#0D6E6E] text-[#FAF7EE] font-bold text-xs flex items-center justify-center gap-1.5"
            >
              <span>2027 STAMP</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </motion.button>
          </div>
        </div>
      </div>

      {/* Dedicated Offscreen 540x960 (1080x1920 @2x) 9:16 Story Poster Export Frame */}
      <StoryPosterFrame
        ref={storyExportRef}
        scale={
          includeNominations
            ? lineItems.length > 8
              ? 0.84
              : lineItems.length > 6
                ? 0.92
                : 0.98
            : lineItems.length > 8
              ? 0.94
              : 1
        }
      >
        <div className="w-[488px]">
          <ReceiptCard
            displayName={displayName}
            partnerName={displayPartner}
            archetype={archetype}
            lineItems={lineItems}
          />
          {includeNominations && (
            <div className="mt-3 border-2 border-[#111111] bg-[#FAF6EB] shadow-[4px_4px_0px_#111111] p-3 text-[#111111]">
              <div className="font-mono text-[10px] font-bold tracking-wider text-center uppercase mb-2.5 whitespace-nowrap">
                NOMINATE 3 FRIENDS TO SETTLE THEIR 2026 BILL 👇
              </div>
              <div className="grid grid-cols-3 gap-2">
                {['@________', '@________', '@________'].map((slot, i) => (
                  <div
                    key={i}
                    className="h-8 border-2 border-dashed border-[#111111] bg-white flex items-center justify-center font-mono text-[10px] font-bold text-[#111111]/60 whitespace-nowrap"
                  >
                    {slot}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </StoryPosterFrame>

      <NominationExportModal
        open={showNominationModal}
        onAdd={() => void performDownloadStory(true)}
        onSkip={() => void performDownloadStory(false)}
        onClose={() => setShowNominationModal(false)}
      />
    </div>
  );
}
