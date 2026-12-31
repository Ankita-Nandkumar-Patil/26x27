import { useRef, useState } from 'react';
import confetti from 'canvas-confetti';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  Download,
  MessageCircle,
  Send,
  Stamp,
  UserCheck,
  Users,
} from 'lucide-react';
import {
  PROMISE_PRESETS,
  SELF_PENALTY_PRESETS,
  SELF_REWARD_PRESETS,
  WITNESS_STAKE_PRESETS,
  makeCertNo,
} from '../data/presets';
import { playStampSlam } from '../utils/audio';
import {
  downloadStoryPng,
  openWhatsAppText,
  shareStoryOnWhatsApp,
} from '../utils/exportImage';
import { SITE_URL } from '../utils/site';
import { GuillocheHeader } from './GuillocheHeader';
import { NominationExportModal } from './NominationExportModal';
import { PakkaStampSeal } from './PakkaStampSeal';
import { StoryPosterFrame } from './StoryPosterFrame';

interface StampTabProps {
  name: string;
  onNameChange: (val: string) => void;
  onStampCreated?: (goal?: string) => void;
  onWitnessSigned?: (promisor: string, witness: string) => void;
  onWhatsAppShare?: () => void;
  onStoryDownload?: (includeNominations: boolean) => void;
}

type PactMode = 'witness' | 'self';
type WitnessSignedParam = null | '0' | '1';

const SPRING_BUTTON = { type: 'spring' as const, stiffness: 420, damping: 26 };

function readInitialStampParams() {
  const params = new URLSearchParams(window.location.search);
  const signedParam = params.get('signed');
  const signed: WitnessSignedParam =
    signedParam === '0' || signedParam === '1' ? signedParam : null;
  return {
    u: params.get('u') ?? '',
    w: params.get('w') ?? '',
    g: params.get('g') ?? '',
    s: params.get('s') ?? '',
    signed,
  };
}

interface StampCertificateCardProps {
  certNo: string;
  displayName: string;
  displayWitness: string;
  activePromise: string;
  mode: PactMode;
  activeStake: string;
  activeReward: string;
  activePenalty: string;
  witnessPending: boolean;
  stampKey: number;
  hasStamped: boolean;
  animateStamp?: boolean;
}

function StampCertificateCard({
  certNo,
  displayName,
  displayWitness,
  activePromise,
  mode,
  activeStake,
  activeReward,
  activePenalty,
  witnessPending,
  stampKey,
  hasStamped,
  animateStamp = true,
}: StampCertificateCardProps) {
  return (
    <article className="relative w-full bond-paper border-[3px] border-[#1B4332] shadow-[5px_5px_0px_#111111] overflow-hidden">
      <GuillocheHeader certNo={certNo} />

      {/* Outer frame padding + Inner 1px pinstripe ornamental border */}
      <div className="p-2.5 sm:p-3.5">
        <div className="relative border border-[#0D6E6E] outline outline-1 outline-offset-2 outline-[#1B4332] p-3.5 sm:p-4 space-y-4 font-mono text-[#111111] overflow-hidden">
          {/* Corner diamond ornaments on inner pinstripe frame */}
          <span
            aria-hidden="true"
            className="absolute top-1 left-1 w-2 h-2 border-t border-l border-[#0D6E6E]"
          />
          <span
            aria-hidden="true"
            className="absolute top-1 right-1 w-2 h-2 border-t border-r border-[#0D6E6E]"
          />
          <span
            aria-hidden="true"
            className="absolute bottom-1 left-1 w-2 h-2 border-b border-l border-[#0D6E6E]"
          />
          <span
            aria-hidden="true"
            className="absolute bottom-1 right-1 w-2 h-2 border-b border-r border-[#0D6E6E]"
          />

          {/* Subtle Center Circular Emblem Watermark (opacity-[0.05]) */}
          <div
            aria-hidden="true"
            className="absolute inset-0 flex items-center justify-center pointer-events-none select-none z-0"
          >
            <svg
              viewBox="0 0 220 220"
              className="w-48 h-48 sm:w-56 sm:h-56 opacity-[0.05] text-[#0D6E6E]"
              fill="none"
            >
              <circle
                cx="110"
                cy="110"
                r="100"
                stroke="currentColor"
                strokeWidth="4"
              />
              <circle
                cx="110"
                cy="110"
                r="84"
                stroke="currentColor"
                strokeWidth="2"
                strokeDasharray="6 4"
              />
              <circle
                cx="110"
                cy="110"
                r="62"
                stroke="currentColor"
                strokeWidth="2"
              />
              <path
                d="M110 26 L122 86 L182 110 L122 134 L110 194 L98 134 L38 110 L98 86 Z"
                stroke="currentColor"
                strokeWidth="2"
              />
              <text
                x="110"
                y="108"
                textAnchor="middle"
                fill="currentColor"
                fontSize="24"
                fontWeight="700"
                fontFamily="monospace"
              >
                26 × 27
              </text>
              <text
                x="110"
                y="128"
                textAnchor="middle"
                fill="currentColor"
                fontSize="10"
                fontWeight="700"
                letterSpacing="3"
                fontFamily="monospace"
              >
                OFFICIAL SEAL
              </text>
            </svg>
          </div>

          {/* Foreground Bond Content */}
          <div className="relative z-10 space-y-4">
            {/* Meta row */}
            <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] border-b border-dashed border-[#0D6E6E]/45 pb-2">
              <div className="whitespace-nowrap text-[#0D6E6E] font-bold tracking-wider">
                EXECUTED: <span className="text-[#111111]">31 DEC 2026</span>
              </div>
              <div className="whitespace-nowrap text-[10px] sm:text-xs px-2.5 py-1 bg-[#0D6E6E]/10 border border-[#0D6E6E]/45 text-[#0D6E6E] font-bold tracking-wider">
                {witnessPending ? 'AWAITING CO-SIGN' : 'VERIFIED BOND'}
              </div>
            </div>

            {/* Agreement Body */}
            <div className="text-xs sm:text-[12.5px] leading-relaxed">
              <p>
                This novelty bond certifies that{' '}
                <strong className="underline">{displayName}</strong> hereby
                commits to the following 2027 resolution:
              </p>
              <div className="my-2.5 px-3 py-2.5 bg-[#FFB703]/30 border-2 border-[#111111] text-center font-sans font-bold text-sm sm:text-base text-[#111111]">
                “{activePromise}”
              </div>
              <p className="text-[11px] opacity-85">
                Effective <strong>01 Jan 2027</strong> until the checkpoint
                deadline of <strong>01 Feb 2027</strong>.
              </p>
            </div>

            {/* Two-Way Terms Box */}
            <div className="border-2 border-[#0D6E6E] bg-white/75 divide-y divide-dashed divide-[#0D6E6E]/45 text-[11px] leading-snug">
              {mode === 'witness' ? (
                <div className="p-2.5 space-y-1.5">
                  <div className="flex items-start gap-2">
                    <span className="shrink-0 px-1.5 py-0.5 bg-[#D90429] text-white font-bold text-[9px]">
                      THE DEAL
                    </span>
                    <span className="font-bold">
                      Loser treats the winner to{' '}
                      <strong className="text-[#D90429]">{activeStake}</strong>{' '}
                      (Checked on 01 Feb 2027).
                    </span>
                  </div>
                  <div className="text-[10px] opacity-80 pl-1">
                    If <strong>{displayName}</strong> keeps the promise →{' '}
                    <strong>{displayWitness}</strong> pays. If{' '}
                    <strong>{displayName}</strong> flakes →{' '}
                    <strong>{displayName}</strong> pays.
                  </div>
                </div>
              ) : (
                <>
                  <div className="p-2.5 flex items-start gap-2">
                    <span className="shrink-0 px-1.5 py-0.5 bg-[#0D6E6E] text-white font-bold text-[9px]">
                      VICTORY
                    </span>
                    <span>
                      Reward myself with{' '}
                      <strong className="text-[#0D6E6E]">{activeReward}</strong>
                      .
                    </span>
                  </div>
                  <div className="p-2.5 flex items-start gap-2">
                    <span className="shrink-0 px-1.5 py-0.5 bg-[#D90429] text-white font-bold text-[9px]">
                      FAILURE
                    </span>
                    <span>
                      Penalty:{' '}
                      <strong className="text-[#D90429]">
                        {activePenalty}
                      </strong>
                      .
                    </span>
                  </div>
                </>
              )}
            </div>

            {/* Bottom Signature Block with Caveat Cursive Signatures + Overlapping Rubber Ink Stamps */}
            <div className="grid grid-cols-2 gap-6 pt-4 pb-1 items-end">
              {/* Left: Promisor + Overlapping Blue Stamp */}
              <div className="relative flex flex-col justify-end min-h-[115px]">
                <PakkaStampSeal
                  variant="signed"
                  className="absolute left-12 sm:left-16 -top-1 z-10 pointer-events-none opacity-90 w-28 h-28"
                />

                <div className="relative z-20 font-['Caveat',cursive] text-4xl font-bold leading-none text-[#111111] pb-1 pl-1 truncate max-w-full">
                  {displayName
                    .toLowerCase()
                    .replace(/\b\w/g, (c) => c.toUpperCase())}
                </div>

                <div className="w-full border-t border-[#111111] pt-1">
                  <div className="text-[9px] text-[#0D6E6E] font-bold tracking-wider">
                    PROMISOR
                  </div>
                  <div className="text-[10.5px] font-bold truncate">
                    {displayName}
                  </div>
                </div>
              </div>

              {/* Right: Witness / Self-Attested + Overlapping Tilted Crimson Stamp */}
              <div className="relative flex flex-col justify-end min-h-[115px] text-right">
                {witnessPending ? (
                  <>
                    <div className="absolute right-0 -top-1 w-[72px] h-[72px] rounded-full border-2 border-dashed border-[#D90429]/60 text-[#D90429]/80 bg-[#D90429]/5 flex flex-col items-center justify-center text-center leading-[1.15] text-[6.5px] font-bold -rotate-6 select-none pointer-events-none z-10 p-1">
                      <span>WAITING</span>
                      <span>FOR</span>
                      <span>STAMP</span>
                    </div>

                    <div className="relative z-20 font-mono text-[10px] font-bold text-[#D90429] pb-1.5 pr-2 animate-pulse">
                      WAITING FOR {displayWitness}...
                    </div>
                  </>
                ) : (
                  <>
                    {animateStamp ? (
                      <motion.div
                        key={stampKey}
                        initial={
                          hasStamped
                            ? { scale: 2.5, opacity: 0 }
                            : { scale: 1, opacity: 0.9 }
                        }
                        animate={{ scale: 1, opacity: 0.9 }}
                        transition={{
                          type: 'spring',
                          stiffness: 500,
                          damping: 22,
                        }}
                        className="absolute right-0 -top-1 w-28 h-28 z-10 pointer-events-none"
                      >
                        <PakkaStampSeal
                          variant={mode === 'witness' ? 'witness' : 'self'}
                          className="w-full h-full"
                        />
                      </motion.div>
                    ) : (
                      <PakkaStampSeal
                        variant={mode === 'witness' ? 'witness' : 'self'}
                        className="absolute right-0 -top-1 z-10 pointer-events-none opacity-90 w-28 h-28"
                      />
                    )}

                    <div className="relative z-20 font-['Caveat',cursive] text-4xl font-bold leading-none text-[#111111] pb-1 pl-1 truncate max-w-full">
                      {mode === 'witness'
                        ? displayWitness
                            .toLowerCase()
                            .replace(/\b\w/g, (c) => c.toUpperCase())
                        : 'Self-Attested'}
                    </div>
                  </>
                )}

                <div className="w-full border-t border-[#111111] pt-1">
                  <div className="text-[9px] text-[#0D6E6E] font-bold tracking-wider">
                    {mode === 'witness' ? 'WITNESS' : 'ATTESTATION'}
                  </div>
                  <div className="text-[10.5px] font-bold truncate">
                    {mode === 'witness'
                      ? witnessPending
                        ? `WAITING FOR ${displayWitness}...`
                        : displayWitness
                      : 'SELF-ATTESTED'}
                  </div>
                </div>
              </div>
            </div>

            {/* Novelty disclaimer */}
            <div className="text-center text-[8.5px] opacity-60 pt-1 tracking-wide">
              26 × 27 • NOVELTY PACT PAPER FOR FRIENDS • NOT A LEGAL DOCUMENT
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}

export function StampTab({
  name,
  onNameChange,
  onStampCreated,
  onWitnessSigned,
  onWhatsAppShare,
  onStoryDownload,
}: StampTabProps) {
  const [initialParams] = useState(readInitialStampParams);

  const [selectedPromise, setSelectedPromise] = useState<string>(() => {
    if (
      initialParams.g &&
      PROMISE_PRESETS.includes(
        initialParams.g as (typeof PROMISE_PRESETS)[number]
      )
    ) {
      return initialParams.g;
    }
    return PROMISE_PRESETS[0];
  });
  const [isCustomPromise, setIsCustomPromise] = useState(() =>
    Boolean(
      initialParams.g &&
        !PROMISE_PRESETS.includes(
          initialParams.g as (typeof PROMISE_PRESETS)[number]
        )
    )
  );
  const [customPromiseText, setCustomPromiseText] = useState(() =>
    initialParams.g &&
    !PROMISE_PRESETS.includes(
      initialParams.g as (typeof PROMISE_PRESETS)[number]
    )
      ? initialParams.g
      : ''
  );

  const [mode, setMode] = useState<PactMode>('witness');
  const [witnessName, setWitnessName] = useState(initialParams.w);

  // Witness mode stake
  const [selectedStake, setSelectedStake] = useState<string>(() => {
    if (
      initialParams.s &&
      WITNESS_STAKE_PRESETS.includes(
        initialParams.s as (typeof WITNESS_STAKE_PRESETS)[number]
      )
    ) {
      return initialParams.s;
    }
    return WITNESS_STAKE_PRESETS[0];
  });
  const [isCustomStake, setIsCustomStake] = useState(() =>
    Boolean(
      initialParams.s &&
        !WITNESS_STAKE_PRESETS.includes(
          initialParams.s as (typeof WITNESS_STAKE_PRESETS)[number]
        )
    )
  );
  const [customStakeText, setCustomStakeText] = useState(() =>
    initialParams.s &&
    !WITNESS_STAKE_PRESETS.includes(
      initialParams.s as (typeof WITNESS_STAKE_PRESETS)[number]
    )
      ? initialParams.s
      : ''
  );

  // Self-attested mode rewards & penalties
  const [selectedReward, setSelectedReward] = useState<string>(
    SELF_REWARD_PRESETS[0]
  );
  const [isCustomReward, setIsCustomReward] = useState(false);
  const [customRewardText, setCustomRewardText] = useState('');

  const [selectedPenalty, setSelectedPenalty] = useState<string>(
    SELF_PENALTY_PRESETS[0]
  );
  const [isCustomPenalty, setIsCustomPenalty] = useState(false);
  const [customPenaltyText, setCustomPenaltyText] = useState('');

  // Witness Co-Sign URL state: null = normal creator mode, '0' = pending witness stamp, '1' = witness stamped!
  const [witnessSigned, setWitnessSigned] = useState<WitnessSignedParam>(
    initialParams.signed
  );

  const [stampKey, setStampKey] = useState(0);
  const [hasStamped, setHasStamped] = useState(false);
  const [exporting, setExporting] = useState(false);
  const [exportDone, setExportDone] = useState(false);
  const [sharing, setSharing] = useState(false);
  const [showNominationModal, setShowNominationModal] = useState(false);
  const [includeNominations, setIncludeNominations] = useState(false);

  const storyExportRef = useRef<HTMLDivElement>(null);
  const certSectionRef = useRef<HTMLDivElement>(null);

  const activePromise = isCustomPromise
    ? customPromiseText.trim() || 'My 2027 Custom Promise'
    : selectedPromise;
  const activeStake = isCustomStake
    ? customStakeText.trim() || 'Victory Treat'
    : selectedStake;
  const activeReward = isCustomReward
    ? customRewardText.trim() || 'Personal Reward'
    : selectedReward;
  const activePenalty = isCustomPenalty
    ? customPenaltyText.trim() || 'Self Penalty'
    : selectedPenalty;

  const displayName = (name.trim() || 'ROHAN').toUpperCase();
  const displayWitness = (witnessName.trim() || 'AMIT').toUpperCase();
  const displayWitnessTitle = witnessName.trim() || 'Amit';
  const certNo = makeCertNo(name);
  const safeSlug = (name.trim() || '2027').toLowerCase().replace(/\s+/g, '-');
  const storyFilename = `26x27-stamp-story-${safeSlug}.png`;

  const buildWitnessUrl = (signedValue: '0' | '1') => {
    const params = new URLSearchParams({
      tab: 'stamp',
      u: name.trim() || 'Rohan',
      w: witnessName.trim() || 'Amit',
      g: activePromise,
      s: activeStake,
      signed: signedValue,
    });
    return `${SITE_URL}/?${params.toString()}`;
  };

  const updateBrowserUrl = (signedValue: '0' | '1' | null) => {
    if (signedValue === null) {
      window.history.replaceState({}, '', `${window.location.pathname}`);
      return;
    }
    const url = buildWitnessUrl(signedValue);
    window.history.replaceState({}, '', url);
  };

  const fireConfetti = () => {
    try {
      confetti({
        particleCount: 80,
        spread: 72,
        origin: { y: 0.6 },
        colors: ['#FFB703', '#0D6E6E', '#D90429'],
        disableForReducedMotion: true,
      });
    } catch {
      // Ignore confetti errors
    }
  };

  const handleStampPact = () => {
    setHasStamped(true);
    setStampKey((k) => k + 1);
    onStampCreated?.(activePromise);
    playStampSlam();
    fireConfetti();
    setTimeout(() => {
      certSectionRef.current?.scrollIntoView({
        behavior: 'smooth',
        block: 'nearest',
      });
    }, 60);
  };

  const handleSendToWitness = () => {
    onWhatsAppShare?.();
    const url = buildWitnessUrl('0');
    const message = `🚨 OFFICIAL 2027 DARE (26×27) 🚨\n\nI just put ${activeStake} on the line that I will ${activePromise} until 01 Feb 2027.\n\n${displayWitnessTitle}, you're my official Witness—tap below to slam your stamp on this bond (if you dare) 👇\n${url}`;
    openWhatsAppText(message);
  };

  const handleSlamWitnessStamp = () => {
    onWitnessSigned?.(displayName, displayWitness);
    setHasStamped(true);
    setStampKey((k) => k + 1);
    onStampCreated?.();
    setWitnessSigned('1');
    updateBrowserUrl('1');
    playStampSlam();
    fireConfetti();
  };

  const handleSendSignedBack = async () => {
    onWhatsAppShare?.();
    setSharing(true);
    const url = buildWitnessUrl('1');
    const message = `✅ STAMPED! ${displayWitnessTitle} officially co-signed ${name.trim() || 'Rohan'}'s 2027 promise ("${activePromise}") on 26×27. Stake: ${activeStake}. View the signed e-Stamp 👇 ${url}`;
    await shareStoryOnWhatsApp(storyExportRef.current, storyFilename, message);
    setSharing(false);
  };

  const performDownloadStory = async (withNominations: boolean) => {
    onStoryDownload?.(withNominations);
    setIncludeNominations(withNominations);
    setShowNominationModal(false);
    setExporting(true);
    setExportDone(false);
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
    const shareUrl = `${SITE_URL}/?tab=stamp`;
    const message =
      mode === 'witness'
        ? `🚨 OFFICIAL 2027 DARE (26×27) 🚨\n\nI just put ${activeStake} on the line that I will ${activePromise} until 01 Feb 2027.\n\n${displayWitnessTitle}, you're my official Witness—tap below to slam your stamp on this bond (if you dare) 👇\n${shareUrl}`
        : `📜 MY 2027 PAKKA PROMISE (26×27)\n\nGoal: ${activePromise} (by 01 Feb 2027)\n✅ If I succeed: ${activeReward}\n❌ If I fail: ${activePenalty}\n\nMake your own 2026 Bill & 2027 Stamp before midnight 👇\n${shareUrl}`;
    await shareStoryOnWhatsApp(storyExportRef.current, storyFilename, message);
    setSharing(false);
  };

  const handleExitWitnessView = () => {
    setWitnessSigned(null);
    updateBrowserUrl(null);
  };

  // Dedicated Witness Co-Sign View (triggered when ?signed=0 or ?signed=1 is in URL)
  if (witnessSigned !== null) {
    const isPending = witnessSigned === '0';

    return (
      <div ref={certSectionRef} className="max-w-lg mx-auto space-y-4">
        {/* Status Banner */}
        <div
          className={`brutal-card-sm px-4 py-3 text-center font-mono text-xs font-bold tracking-wide ${
            isPending
              ? 'bg-[#FFB703] text-[#111111]'
              : 'bg-[#0D6E6E] text-[#FAF6EB]'
          }`}
        >
          {isPending
            ? `OFFICIAL WITNESS REQUEST FOR ${displayWitness}`
            : `WITNESS STAMP VERIFIED BY ${displayWitness}`}
        </div>

        {/* Authentic Vintage e-Stamp Certificate */}
        <StampCertificateCard
          certNo={certNo}
          displayName={displayName}
          displayWitness={displayWitness}
          activePromise={activePromise}
          mode="witness"
          activeStake={activeStake}
          activeReward={activeReward}
          activePenalty={activePenalty}
          witnessPending={isPending}
          stampKey={stampKey}
          hasStamped={hasStamped}
        />

        {/* Witness Action CTAs */}
        {isPending ? (
          <motion.button
            type="button"
            onClick={handleSlamWitnessStamp}
            whileHover={{ y: -2 }}
            whileTap={{ x: 2, y: 2, scale: 0.98 }}
            transition={SPRING_BUTTON}
            className="brutal-btn cursor-pointer w-full py-4 px-5 bg-[#D90429] text-white font-bold text-base sm:text-lg tracking-wider uppercase flex items-center justify-center gap-2.5"
          >
            <Stamp className="w-5 h-5 stroke-[2.5]" />
            <span>STAMP &amp; WITNESS THIS PROMISE</span>
          </motion.button>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <motion.button
              type="button"
              onClick={handleSendSignedBack}
              disabled={sharing}
              whileHover={{ y: -2 }}
              whileTap={{ x: 2, y: 2, scale: 0.98 }}
              transition={SPRING_BUTTON}
              className="brutal-btn cursor-pointer py-3 px-3.5 bg-[#25D366] text-[#111111] font-bold text-xs sm:text-sm flex items-center justify-center gap-2 disabled:opacity-60"
            >
              <MessageCircle className="w-4 h-4 stroke-[2.4]" />
              <span>
                {sharing
                  ? 'Preparing...'
                  : 'Send Signed Stamp Back on WhatsApp'}
              </span>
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
        )}

        {/* Back to Creator Mode */}
        <div className="text-center pt-1">
          <button
            type="button"
            onClick={handleExitWitnessView}
            className="cursor-pointer inline-flex items-center gap-1.5 font-mono text-[11px] font-bold text-[#111111]/70 hover:text-[#111111] underline underline-offset-2"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Editor / Create Your Own Pact</span>
          </button>
        </div>

        {/* Dedicated Offscreen 540x960 (1080x1920 @2x) 9:16 Story Poster Export Frame */}
        <StoryPosterFrame ref={storyExportRef} scale={includeNominations ? 0.88 : 0.96}>
          <div className="w-[440px] shrink-0" style={{ width: 440 }}>
            <StampCertificateCard
              certNo={certNo}
              displayName={displayName}
              displayWitness={displayWitness}
              activePromise={activePromise}
              mode="witness"
              activeStake={activeStake}
              activeReward={activeReward}
              activePenalty={activePenalty}
              witnessPending={isPending}
              stampKey={stampKey}
              hasStamped={false}
              animateStamp={false}
            />
            {includeNominations && (
              <div className="mt-4 border-2 border-[#0D6E6E] bg-[#FAF6EB] shadow-[4px_4px_0px_#111111] p-3 text-[#111111]">
                <div className="font-mono text-[10px] font-bold tracking-wider text-center uppercase mb-2.5">
                  NOMINATE 3 FRIENDS TO SETTLE THEIR 2026 BILL 👇
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {['@________', '@________', '@________'].map((slot, i) => (
                    <div
                      key={i}
                      className="h-8 border-2 border-dashed border-[#111111] bg-white flex items-center justify-center font-mono text-[10px] font-bold text-[#111111]/60"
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

  return (
    <div className="space-y-6 lg:space-y-0 lg:grid lg:grid-cols-12 lg:gap-8 lg:items-start">
      {/* Left 5 columns: Input Form Card */}
      <div className="lg:col-span-5 brutal-card p-4 sm:p-5 space-y-5">
        {/* 1. Pick Your 2027 Promise */}
        <div>
          <label className="block font-mono text-xs font-bold uppercase tracking-wider mb-2 text-[#111111]">
            1. Pick Your 2027 Promise
          </label>
          <div className="flex flex-wrap gap-2">
            {PROMISE_PRESETS.map((preset) => {
              const active = !isCustomPromise && selectedPromise === preset;
              return (
                <motion.button
                  key={preset}
                  type="button"
                  onClick={() => {
                    setIsCustomPromise(false);
                    setSelectedPromise(preset);
                  }}
                  whileHover={{ y: -2 }}
                  whileTap={{ x: 2, y: 2, scale: 0.98 }}
                  transition={SPRING_BUTTON}
                  className={`brutal-pill cursor-pointer px-3 py-1.5 text-xs font-bold ${
                    active
                      ? 'bg-[#0D6E6E] text-[#FAF7EE]'
                      : 'bg-[#FAF6EB] text-[#111111] hover:bg-[#0D6E6E]/10'
                  }`}
                >
                  {preset}
                </motion.button>
              );
            })}
            <motion.button
              type="button"
              onClick={() => setIsCustomPromise(true)}
              whileHover={{ y: -2 }}
              whileTap={{ x: 2, y: 2, scale: 0.98 }}
              transition={SPRING_BUTTON}
              className={`brutal-pill cursor-pointer px-3 py-1.5 text-xs font-bold border-dashed ${
                isCustomPromise
                  ? 'bg-[#0D6E6E] text-[#FAF7EE]'
                  : 'bg-white text-[#111111] hover:bg-[#0D6E6E]/10'
              }`}
            >
              + Custom
            </motion.button>
          </div>
          <AnimatePresence initial={false}>
            {isCustomPromise && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="overflow-hidden"
              >
                <input
                  type="text"
                  value={customPromiseText}
                  onChange={(e) => setCustomPromiseText(e.target.value)}
                  placeholder="Write your 2027 promise..."
                  maxLength={50}
                  className="brutal-input w-full mt-2.5 px-3 py-2 text-xs sm:text-sm font-bold placeholder:text-[#111111]/40 placeholder:font-medium"
                />
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* 2. Pact Mode Toggle */}
        <div>
          <label className="block font-mono text-xs font-bold uppercase tracking-wider mb-2 text-[#111111]">
            2. Pact Mode
          </label>
          <div className="grid grid-cols-2 gap-2">
            <motion.button
              type="button"
              onClick={() => setMode('witness')}
              whileHover={{ y: -2 }}
              whileTap={{ x: 2, y: 2, scale: 0.98 }}
              transition={SPRING_BUTTON}
              className={`brutal-pill cursor-pointer py-2.5 px-3 text-xs font-bold flex items-center justify-center gap-1.5 ${
                mode === 'witness'
                  ? 'bg-[#0D6E6E] text-[#FAF7EE]'
                  : 'bg-white text-[#111111]'
              }`}
            >
              <Users className="w-3.5 h-3.5" />
              <span>With a Witness</span>
            </motion.button>

            <motion.button
              type="button"
              onClick={() => setMode('self')}
              whileHover={{ y: -2 }}
              whileTap={{ x: 2, y: 2, scale: 0.98 }}
              transition={SPRING_BUTTON}
              className={`brutal-pill cursor-pointer py-2.5 px-3 text-xs font-bold flex items-center justify-center gap-1.5 ${
                mode === 'self'
                  ? 'bg-[#0D6E6E] text-[#FAF7EE]'
                  : 'bg-white text-[#111111]'
              }`}
            >
              <UserCheck className="w-3.5 h-3.5" />
              <span>Self-Attested</span>
            </motion.button>
          </div>
        </div>

        {/* 3. Names */}
        <div
          className={`grid gap-3 ${
            mode === 'witness' ? 'grid-cols-1 sm:grid-cols-2' : 'grid-cols-1'
          }`}
        >
          <div>
            <label
              htmlFor="stamp-name"
              className="block font-mono text-xs font-bold uppercase tracking-wider mb-1.5 text-[#111111]"
            >
              Your Name
            </label>
            <input
              id="stamp-name"
              type="text"
              value={name}
              onChange={(e) => onNameChange(e.target.value)}
              placeholder="Rohan"
              maxLength={28}
              className="brutal-input w-full px-3 py-2 text-sm font-bold placeholder:text-[#111111]/40 placeholder:font-medium"
            />
          </div>

          {mode === 'witness' && (
            <div>
              <label
                htmlFor="witness-name"
                className="block font-mono text-xs font-bold uppercase tracking-wider mb-1.5 text-[#111111]"
              >
                Witness Name
              </label>
              <input
                id="witness-name"
                type="text"
                value={witnessName}
                onChange={(e) => setWitnessName(e.target.value)}
                placeholder="Amit"
                maxLength={28}
                className="brutal-input w-full px-3 py-2 text-sm font-bold placeholder:text-[#111111]/40 placeholder:font-medium"
              />
            </div>
          )}
        </div>

        {/* 4. Stakes (Effective 01 Jan 2027 until 01 Feb 2027) */}
        <div className="space-y-3">
          <div className="flex items-center justify-between flex-wrap gap-1">
            <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#111111]">
              4. Stakes
            </span>
            <span className="font-mono text-[10px] font-bold text-[#0D6E6E]">
              01 Jan 2027 → 01 Feb 2027
            </span>
          </div>

          {mode === 'witness' ? (
            <div>
              <div className="flex flex-wrap gap-2">
                {WITNESS_STAKE_PRESETS.map((stake) => {
                  const active = !isCustomStake && selectedStake === stake;
                  return (
                    <motion.button
                      key={stake}
                      type="button"
                      onClick={() => {
                        setIsCustomStake(false);
                        setSelectedStake(stake);
                      }}
                      whileHover={{ y: -2 }}
                      whileTap={{ x: 2, y: 2, scale: 0.98 }}
                      transition={SPRING_BUTTON}
                      className={`brutal-pill cursor-pointer px-3 py-1.5 text-xs font-bold ${
                        active
                          ? 'bg-[#D90429] text-white'
                          : 'bg-[#FAF6EB] text-[#111111]'
                      }`}
                    >
                      {stake}
                    </motion.button>
                  );
                })}
                <motion.button
                  type="button"
                  onClick={() => setIsCustomStake(true)}
                  whileHover={{ y: -2 }}
                  whileTap={{ x: 2, y: 2, scale: 0.98 }}
                  transition={SPRING_BUTTON}
                  className={`brutal-pill cursor-pointer px-3 py-1.5 text-xs font-bold border-dashed ${
                    isCustomStake
                      ? 'bg-[#D90429] text-white'
                      : 'bg-white text-[#111111]'
                  }`}
                >
                  + Custom
                </motion.button>
              </div>
              <AnimatePresence initial={false}>
                {isCustomStake && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="overflow-hidden"
                  >
                    <input
                      type="text"
                      value={customStakeText}
                      onChange={(e) => setCustomStakeText(e.target.value)}
                      placeholder="e.g., Cold Coffee Treat"
                      maxLength={32}
                      className="brutal-input w-full mt-2 px-3 py-2 text-xs font-bold placeholder:text-[#111111]/40 placeholder:font-medium"
                    />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ) : (
            <div className="space-y-3.5">
              {/* Victory Reward */}
              <div>
                <div className="text-[11px] font-bold text-[#0D6E6E] mb-1.5">
                  Victory Reward (If I Succeed)
                </div>
                <div className="flex flex-wrap gap-2">
                  {SELF_REWARD_PRESETS.map((reward) => {
                    const active = !isCustomReward && selectedReward === reward;
                    return (
                      <motion.button
                        key={reward}
                        type="button"
                        onClick={() => {
                          setIsCustomReward(false);
                          setSelectedReward(reward);
                        }}
                        whileHover={{ y: -2 }}
                        whileTap={{ x: 2, y: 2, scale: 0.98 }}
                        transition={SPRING_BUTTON}
                        className={`brutal-pill cursor-pointer px-2.5 py-1.5 text-xs font-bold ${
                          active
                            ? 'bg-[#0D6E6E] text-[#FAF7EE]'
                            : 'bg-[#FAF6EB] text-[#111111]'
                        }`}
                      >
                        {reward}
                      </motion.button>
                    );
                  })}
                  <motion.button
                    type="button"
                    onClick={() => setIsCustomReward(true)}
                    whileHover={{ y: -2 }}
                    whileTap={{ x: 2, y: 2, scale: 0.98 }}
                    transition={SPRING_BUTTON}
                    className={`brutal-pill cursor-pointer px-2.5 py-1.5 text-xs font-bold border-dashed ${
                      isCustomReward
                        ? 'bg-[#0D6E6E] text-[#FAF7EE]'
                        : 'bg-white text-[#111111]'
                    }`}
                  >
                    + Custom
                  </motion.button>
                </div>
                <AnimatePresence initial={false}>
                  {isCustomReward && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="overflow-hidden"
                    >
                      <input
                        type="text"
                        value={customRewardText}
                        onChange={(e) => setCustomRewardText(e.target.value)}
                        placeholder="e.g., Weekend Road Trip"
                        maxLength={32}
                        className="brutal-input w-full mt-2 px-3 py-2 text-xs font-bold placeholder:text-[#111111]/40 placeholder:font-medium"
                      />
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Failure Penalty */}
              <div>
                <div className="text-[11px] font-bold text-[#D90429] mb-1.5">
                  Failure Penalty (If I Fail)
                </div>
                <div className="flex flex-wrap gap-2">
                  {SELF_PENALTY_PRESETS.map((penalty) => {
                    const active =
                      !isCustomPenalty && selectedPenalty === penalty;
                    return (
                      <motion.button
                        key={penalty}
                        type="button"
                        onClick={() => {
                          setIsCustomPenalty(false);
                          setSelectedPenalty(penalty);
                        }}
                        whileHover={{ y: -2 }}
                        whileTap={{ x: 2, y: 2, scale: 0.98 }}
                        transition={SPRING_BUTTON}
                        className={`brutal-pill cursor-pointer px-2.5 py-1.5 text-xs font-bold ${
                          active
                            ? 'bg-[#D90429] text-white'
                            : 'bg-[#FAF6EB] text-[#111111]'
                        }`}
                      >
                        {penalty}
                      </motion.button>
                    );
                  })}
                  <motion.button
                    type="button"
                    onClick={() => setIsCustomPenalty(true)}
                    whileHover={{ y: -2 }}
                    whileTap={{ x: 2, y: 2, scale: 0.98 }}
                    transition={SPRING_BUTTON}
                    className={`brutal-pill cursor-pointer px-2.5 py-1.5 text-xs font-bold border-dashed ${
                      isCustomPenalty
                        ? 'bg-[#D90429] text-white'
                        : 'bg-white text-[#111111]'
                    }`}
                  >
                    + Custom
                  </motion.button>
                </div>
                <AnimatePresence initial={false}>
                  {isCustomPenalty && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="overflow-hidden"
                    >
                      <input
                        type="text"
                        value={customPenaltyText}
                        onChange={(e) => setCustomPenaltyText(e.target.value)}
                        placeholder="e.g., 50 Burpees"
                        maxLength={32}
                        className="brutal-input w-full mt-2 px-3 py-2 text-xs font-bold placeholder:text-[#111111]/40 placeholder:font-medium"
                      />
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          )}
        </div>

        {/* Action Buttons */}
        <div className="space-y-2.5">
          {mode === 'witness' ? (
            <>
              <motion.button
                type="button"
                onClick={handleSendToWitness}
                whileHover={{ y: -2 }}
                whileTap={{ x: 2, y: 2, scale: 0.98 }}
                transition={SPRING_BUTTON}
                className="brutal-btn cursor-pointer w-full py-3.5 px-4 bg-[#25D366] text-[#111111] font-bold text-sm sm:text-[15px] tracking-wide flex items-center justify-center gap-2"
              >
                <Send className="w-4 h-4 stroke-[2.4]" />
                <span>
                  Send to {displayWitnessTitle} on WhatsApp to Stamp
                </span>
              </motion.button>

              {/* <button
                type="button"
                onClick={handlePreviewWitnessLink}
                className="cursor-pointer w-full py-1.5 text-center font-mono text-[11px] font-bold text-[#0D6E6E] hover:text-[#111111] flex items-center justify-center gap-1.5 underline underline-offset-2"
              >
                <Eye className="w-3.5 h-3.5" />
                <span>Preview Witness Link</span>
              </button> */}

              <motion.button
                type="button"
                onClick={handleStampPact}
                whileHover={{ y: -2 }}
                whileTap={{ x: 2, y: 2, scale: 0.98 }}
                transition={SPRING_BUTTON}
                className="brutal-btn cursor-pointer w-full py-2.5 px-4 bg-[#0D6E6E] text-[#FAF7EE] font-bold text-xs sm:text-sm tracking-wide flex items-center justify-center gap-2"
              >
                <Stamp className="w-4 h-4 stroke-[2.3]" />
                <span>
                  {hasStamped ? 'RE-STAMP & SLAM SEAL' : 'STAMP & CO-SIGN NOW'}
                </span>
              </motion.button>
            </>
          ) : (
            <motion.button
              type="button"
              onClick={handleStampPact}
              whileHover={{ y: -2 }}
              whileTap={{ x: 2, y: 2, scale: 0.98 }}
              transition={SPRING_BUTTON}
              className="brutal-btn cursor-pointer w-full py-3.5 px-4 bg-[#0D6E6E] text-[#FAF7EE] font-bold text-sm sm:text-base tracking-wide flex items-center justify-center gap-2"
            >
              <Stamp className="w-4 h-4 stroke-[2.4]" />
              <span>
                {hasStamped
                  ? 'RE-STAMP & SLAM SEAL'
                  : 'STAMP MY 2027 PROMISE'}
              </span>
            </motion.button>
          )}
        </div>
      </div>

      {/* Right 7 columns: Sticky e-Stamp Certificate Output Preview */}
      <div
        ref={certSectionRef}
        className="lg:col-span-7 lg:sticky lg:top-6 pt-1 lg:pt-0"
      >
        <div className="max-w-lg mx-auto">
          <StampCertificateCard
            certNo={certNo}
            displayName={displayName}
            displayWitness={displayWitness}
            activePromise={activePromise}
            mode={mode}
            activeStake={activeStake}
            activeReward={activeReward}
            activePenalty={activePenalty}
            witnessPending={false}
            stampKey={stampKey}
            hasStamped={hasStamped}
          />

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
        </div>
      </div>

      {/* Dedicated Offscreen 540x960 (1080x1920 @2x) 9:16 Story Poster Export Frame */}
      <StoryPosterFrame ref={storyExportRef} scale={includeNominations ? 0.86 : 0.94}>
        <div className="w-[440px] shrink-0" style={{ width: 440 }}>
          <StampCertificateCard
            certNo={certNo}
            displayName={displayName}
            displayWitness={displayWitness}
            activePromise={activePromise}
            mode={mode}
            activeStake={activeStake}
            activeReward={activeReward}
            activePenalty={activePenalty}
            witnessPending={false}
            stampKey={stampKey}
            hasStamped={false}
            animateStamp={false}
          />
          {includeNominations && (
            <div className="mt-4 border-2 border-[#0D6E6E] bg-[#FAF6EB] shadow-[4px_4px_0px_#111111] p-3 text-[#111111]">
              <div className="font-mono text-[10px] font-bold tracking-wider text-center uppercase mb-2.5">
                NOMINATE 3 FRIENDS TO SETTLE THEIR 2026 BILL 👇
              </div>
              <div className="grid grid-cols-3 gap-2">
                {['@________', '@________', '@________'].map((slot, i) => (
                  <div
                    key={i}
                    className="h-8 border-2 border-dashed border-[#111111] bg-white flex items-center justify-center font-mono text-[10px] font-bold text-[#111111]/60"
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
