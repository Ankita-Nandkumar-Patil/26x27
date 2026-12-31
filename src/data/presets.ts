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
  options: [HabitOption, HabitOption, HabitOption];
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
        receiptValue: '1 DAY / WK',
        chaosWeight: 1,
      },
      {
        id: 'gym-2',
        label: 'Kal Se Pakka',
        value: '0 DAYS / WK',
        receiptValue: '0 DAYS / WK',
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
        receiptValue: '3.5+ HRS / DAY',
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
        receiptValue: '0 DRINKS / WK',
        chaosWeight: 0,
      },
      {
        id: 'drinks-1',
        label: 'Social Sips',
        value: '1–2 NIGHTS / MONTH',
        receiptValue: '1–2 NIGHTS / MO',
        chaosWeight: 0,
      },
      {
        id: 'drinks-2',
        label: 'Weekend Hangouts',
        value: '1–2 NIGHTS / WK',
        receiptValue: '1–2 NIGHTS / WK',
        chaosWeight: 1,
      },
    ],
  },
  {
    id: 'study',
    title: 'Study / Upskill',
    receiptLabel: 'STUDY / UPSKILL',
    options: [
      {
        id: 'study-0',
        label: 'Locked In',
        value: '1 HR / DAY',
        receiptValue: '1 HR / DAY',
        chaosWeight: 0,
      },
      {
        id: 'study-1',
        label: 'Last-Minute Panic',
        value: 'WEEKEND PANIC',
        receiptValue: 'WEEKEND PANIC',
        chaosWeight: 1,
      },
      {
        id: 'study-2',
        label: '47 Tabs Open',
        value: '0 MINS / DAY',
        receiptValue: '0 MINS / DAY',
        chaosWeight: 2,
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
        receiptValue: '8 HRS / NIGHT',
        chaosWeight: 0,
      },
      {
        id: 'sleep-1',
        label: 'Revenge Bedtime',
        value: '1:30 AM AVG',
        receiptValue: '1:30 AM AVG',
        chaosWeight: 1,
      },
      {
        id: 'sleep-2',
        label: '3 AM Thinker',
        value: '4.5 HRS / NIGHT',
        receiptValue: '4.5 HRS / NIGHT',
        chaosWeight: 2,
      },
    ],
  },
  {
    id: 'love',
    title: 'Love Life',
    receiptLabel: 'LOVE LIFE',
    options: [
      {
        id: 'love-0',
        label: 'Thriving',
        value: '100% PEACE',
        receiptValue: '100% PEACE',
        chaosWeight: 0,
      },
      {
        id: 'love-1',
        label: 'Situationship',
        value: 'COMPLICATED',
        receiptValue: 'COMPLICATED',
        chaosWeight: 1,
      },
      {
        id: 'love-2',
        label: '404 Not Found',
        value: 'SOLO MODE',
        receiptValue: 'SOLO MODE',
        chaosWeight: 1,
      },
    ],
  },
];

export const DEFAULT_HABIT_SELECTIONS: Record<string, string> = {
  gym: 'gym-2',
  reels: 'reels-1',
  drinks: 'drinks-2',
  study: 'study-2',
  sleep: 'sleep-1',
  love: 'love-2',
};

export interface ArchetypeResult {
  badge: string;
  auditNote: string;
  survivalScore: string;
}

export const MAX_CHAOS = 10;
export const CUSTOM_HABIT_CHAOS_WEIGHT = 0.5;

export function computeArchetype(
  selections: Record<string, string>,
  customCount: number
): ArchetypeResult {
  let totalChaos = customCount * CUSTOM_HABIT_CHAOS_WEIGHT;
  for (const row of HABIT_ROWS) {
    const picked =
      row.options.find((o) => o.id === selections[row.id]) ?? row.options[0];
    totalChaos += picked.chaosWeight;
  }

  const rawScore = 99.9 - (totalChaos / MAX_CHAOS) * 78.5;
  const clampedScore = Math.min(99.9, Math.max(18.5, rawScore));
  const survivalScore = `${clampedScore.toFixed(1)}%`;

  if (rawScore >= 80) {
    return {
      badge: 'ACTUALLY FUNCTIONAL HUMAN',
      auditNote:
        'Suspiciously disciplined year. Auditors checked twice—no major penalties found.',
      survivalScore,
    };
  }
  if (rawScore >= 50) {
    return {
      badge: 'BALANCED CHAOS SURVIVOR',
      auditNote:
        "Survived 2026 on daily routines, 'just 5 mins' of reels, and last-minute miracles.",
      survivalScore,
    };
  }
  return {
    badge: 'CERTIFIED "KAL SE PAKKA" LEGEND',
    auditNote:
      'Screen time was high, sleep schedule was optional, and 2027 needs a serious reset.',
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
