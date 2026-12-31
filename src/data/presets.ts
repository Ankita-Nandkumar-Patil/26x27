export interface HabitOption {
  id: string;
  label: string;
  value: string;
  receiptValue: string;
  chaosWeight: number;
}

export interface HabitRow {
  id: string;
  title: string;
  receiptLabel: string;
  options: HabitOption[];
}

export interface CustomHabit {
  id: string;
  name: string;
  count: string;
}

export const HABIT_ROWS: HabitRow[] = [
  {
    id: 'gym',
    title: 'Gym / Yoga',
    receiptLabel: 'GYM / YOGA',
    options: [
      {
        id: 'gym-0',
        label: 'Consistent',
        value: '4 DAYS / WK',
        receiptValue: '4 DAYS / WK',
        chaosWeight: 0,
      },
      {
        id: 'gym-1',
        label: 'Paid & Ghosted',
        value: '1 DAY / WK',
        receiptValue: 'PAID DONATION',
        chaosWeight: 1,
      },
      {
        id: 'gym-2',
        label: 'Kal Se Pakka',
        value: '0 DAYS / WK',
        receiptValue: '0 DAYS (STREAK INTACT)',
        chaosWeight: 2,
      },
    ],
  },
  {
    id: 'reels',
    title: 'Reels & Shorts',
    receiptLabel: 'REELS & SHORTS',
    options: [
      {
        id: 'reels-0',
        label: 'Light Scroll',
        value: '20 MINS / DAY',
        receiptValue: '20 MINS / DAY',
        chaosWeight: 0,
      },
      {
        id: 'reels-1',
        label: '"Just 5 Mins"',
        value: '1.5 HRS / DAY',
        receiptValue: '1.5 HRS / DAY',
        chaosWeight: 1,
      },
      {
        id: 'reels-2',
        label: 'Thumb Athlete',
        value: '3.5+ HRS / DAY',
        receiptValue: 'THUMB MARATHON',
        chaosWeight: 2,
      },
    ],
  },
  {
    id: 'drinks',
    title: 'Whiskey, Beer & Drinks',
    receiptLabel: 'WHISKEY, BEER & DRINKS',
    options: [
      {
        id: 'drinks-0',
        label: 'Zero / Mocktails',
        value: '0 DRINKS / WK',
        receiptValue: 'HOLY HYDRATION',
        chaosWeight: 0,
      },
      {
        id: 'drinks-1',
        label: 'Social Sips',
        value: '1–2 NIGHTS / MONTH',
        receiptValue: 'SOCIAL SIPPER',
        chaosWeight: 0,
      },
      {
        id: 'drinks-2',
        label: 'Weekend Hangouts',
        value: '1–2 NIGHTS / WK',
        receiptValue: 'WEEKEND POUR DECISIONS',
        chaosWeight: 1,
      },
    ],
  },
  {
    id: 'work',
    title: 'Work / Hustle',
    receiptLabel: 'WORK / HUSTLE',
    options: [
      {
        id: 'work-0',
        label: 'Locked In & Grinding',
        value: 'LOCKED IN & GRINDING',
        receiptValue: 'LOCKED IN & GRINDING',
        chaosWeight: 0,
      },
      {
        id: 'work-1',
        label: 'Meeting Survivor',
        value: 'MEETING SURVIVOR',
        receiptValue: 'MEETING SURVIVOR',
        chaosWeight: 1,
      },
      {
        id: 'work-2',
        label: 'Pretending to Work',
        value: 'PRETENDING TO WORK',
        receiptValue: 'PRETENDING TO WORK',
        chaosWeight: 2,
      },
      {
        id: 'work-3',
        label: 'Side Project Graveyard',
        value: 'SIDE PROJECT GRAVEYARD',
        receiptValue: 'SIDE PROJECT GRAVEYARD',
        chaosWeight: 2,
      },
      {
        id: 'work-4',
        label: '9 to 5 + Overthinking',
        value: '9 TO 5 + OVERTHINKING',
        receiptValue: '9 TO 5 + OVERTHINKING',
        chaosWeight: 1,
      },
    ],
  },
  {
    id: 'sleep',
    title: 'Sleep Schedule',
    receiptLabel: 'SLEEP SCHEDULE',
    options: [
      {
        id: 'sleep-0',
        label: '8 Hours',
        value: '8 HRS / NIGHT',
        receiptValue: 'BEAUTY SLEEP ERA',
        chaosWeight: 0,
      },
      {
        id: 'sleep-1',
        label: 'Revenge Bedtime',
        value: '1:30 AM AVG',
        receiptValue: 'REVENGE BEDTIME',
        chaosWeight: 1,
      },
      {
        id: 'sleep-2',
        label: '3 AM Thinker',
        value: '4.5 HRS / NIGHT',
        receiptValue: 'VAMPIRE SHIFT',
        chaosWeight: 2,
      },
    ],
  },
  {
    id: 'life',
    title: 'Life',
    receiptLabel: 'LIFE',
    options: [
      {
        id: 'life-0',
        label: 'Main Character Energy',
        value: 'MAIN CHARACTER ENERGY',
        receiptValue: 'MAIN CHARACTER ENERGY',
        chaosWeight: 0,
      },
      {
        id: 'life-1',
        label: 'Winging It Daily',
        value: 'WINGING IT DAILY',
        receiptValue: 'WINGING IT DAILY',
        chaosWeight: 1,
      },
      {
        id: 'life-2',
        label: 'Solo Mode',
        value: 'SOLO MODE',
        receiptValue: 'SOLO MODE',
        chaosWeight: 1,
      },
      {
        id: 'life-3',
        label: "'On My Way' (In Bed)",
        value: "'ON MY WAY' (IN BED)",
        receiptValue: "'ON MY WAY' (IN BED)",
        chaosWeight: 2,
      },
      {
        id: 'life-4',
        label: 'Cancelled Plans',
        value: 'CANCELLED PLANS',
        receiptValue: 'CANCELLED PLANS',
        chaosWeight: 2,
      },
    ],
  },
  {
    id: 'cravings',
    title: 'Late Night Cravings',
    receiptLabel: 'LATE NIGHT CRAVINGS',
    options: [
      {
        id: 'cravings-0',
        label: 'Diet Starts Tomorrow',
        value: 'DIET STARTS TOMORROW',
        receiptValue: 'DIET STARTS TOMORROW',
        chaosWeight: 1,
      },
      {
        id: 'cravings-1',
        label: '2 AM Maggi / Biryani',
        value: '2 AM MAGGI / BIRYANI',
        receiptValue: '2 AM MAGGI / BIRYANI',
        chaosWeight: 2,
      },
      {
        id: 'cravings-2',
        label: 'Swiggy / Zomato VIP',
        value: 'SWIGGY / ZOMATO VIP',
        receiptValue: 'SWIGGY / ZOMATO VIP',
        chaosWeight: 2,
      },
      {
        id: 'cravings-3',
        label: 'UPI Tap-Happy',
        value: 'UPI TAP-HAPPY',
        receiptValue: 'UPI TAP-HAPPY',
        chaosWeight: 1,
      },
      {
        id: 'cravings-4',
        label: 'Broke by the 10th',
        value: 'BROKE BY THE 10TH',
        receiptValue: 'BROKE BY THE 10TH',
        chaosWeight: 2,
      },
    ],
  },
];

export const DEFAULT_HABIT_SELECTIONS: Record<string, string> = {
  gym: 'gym-2',
  reels: 'reels-2',
  drinks: 'drinks-2',
  work: 'work-4',
  sleep: 'sleep-2',
  life: 'life-4',
  cravings: 'cravings-1',
};

export interface ArchetypeResult {
  badge: string;
  auditNote: string;
  survivalScore: string;
}

export const MAX_CHAOS = 13;
export const CUSTOM_HABIT_CHAOS_WEIGHT = 0.5;

function pickOption(rowId: string, selections: Record<string, string>): HabitOption {
  const row = HABIT_ROWS.find((r) => r.id === rowId);
  if (!row) {
    return { id: 'x', label: '', value: '', receiptValue: '', chaosWeight: 0 };
  }
  return row.options.find((o) => o.id === selections[rowId]) ?? row.options[0];
}

function buildAuditNote(selections: Record<string, string>, rawScore: number): string {
  const reels = pickOption('reels', selections);
  const sleep = pickOption('sleep', selections);
  const work = pickOption('work', selections);
  const gym = pickOption('gym', selections);
  const cravings = pickOption('cravings', selections);

  if (rawScore < 40) {
    return "Survived on caffeine, 2 AM Maggi, and 'kal se pakka' energy. 2027 needs a miracle.";
  }
  if (reels.chaosWeight >= 2 || sleep.chaosWeight >= 2) {
    return 'Sleep was optional, plans were cancelled, and your thumb outworked your gym membership.';
  }
  if (work.chaosWeight >= 2 || (work.chaosWeight >= 1 && cravings.chaosWeight >= 2)) {
    return 'Overworked, under-slept, and fueled by bad decisions. Pay the tab and log off.';
  }
  if (rawScore > 70) {
    return "Suspiciously disciplined for 2026. Either you're lying on this receipt or ready for 2027.";
  }
  if (gym.chaosWeight >= 2) {
    return 'Zero gym days, elite excuse-making, and questionable 2 AM cravings. Classic 2026 behavior.';
  }
  return 'Chaotic vibes, selective effort, and premium excuses. Classic 2026 behavior.';
}

export function computeArchetype(
  selections: Record<string, string>,
  customCount: number
): ArchetypeResult {
  let totalChaos = customCount * CUSTOM_HABIT_CHAOS_WEIGHT;
  for (const row of HABIT_ROWS) {
    const picked = pickOption(row.id, selections);
    totalChaos += picked.chaosWeight;
  }

  const rawScore = 99.9 - (totalChaos / MAX_CHAOS) * 78.5;
  const clampedScore = Math.min(99.9, Math.max(18.5, rawScore));
  const survivalScore = `${clampedScore.toFixed(1)}%`;
  const auditNote = buildAuditNote(selections, rawScore);

  if (rawScore >= 80) {
    return {
      badge: 'ACTUALLY FUNCTIONAL HUMAN',
      auditNote,
      survivalScore,
    };
  }
  if (rawScore >= 50) {
    return {
      badge: 'BALANCED CHAOS SURVIVOR',
      auditNote,
      survivalScore,
    };
  }
  return {
    badge: 'CERTIFIED "KAL SE PAKKA" LEGEND',
    auditNote,
    survivalScore,
  };
}

export const PROMISE_PRESETS = [
  'No Junk Food',
  'Save ₹5k/Month',
  'Wake Before 7 AM',
  'Under 1hr Reels',
] as const;

export const WITNESS_STAKE_PRESETS = [
  '1 Plate Biryani',
  'Chai-Samosa',
  '₹500 UPI',
  'Full Dinner',
] as const;

export const SELF_REWARD_PRESETS = [
  'Guilt-Free Cheat Meal',
  'Buy Wishlist Item',
  'Solo Chill Day',
] as const;

export const SELF_PENALTY_PRESETS = [
  'Donate ₹500',
  '1 Wk No Social Media',
  'Treat Friends to Chai',
] as const;

export function makeCertNo(rawName: string): string {
  const cleaned = rawName
    .trim()
    .toUpperCase()
    .replace(/[^A-Z0-9]/g, '')
    .slice(0, 8);
  return `26X27-2027-0101-${cleaned || 'GUEST'}`;
}
