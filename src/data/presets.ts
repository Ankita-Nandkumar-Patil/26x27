export interface HabitOption {
  id: string;
  label: string;
  value: string;
  receiptValue: string;
  score: number; // 0 = chill, 1 = classic, 2 = chaotic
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
    title: 'Gym / Yoga Skipped',
    receiptLabel: 'GYM / YOGA SKIPPED',
    options: [
      {
        id: 'gym-0',
        label: 'Occasional',
        value: '4 weeks',
        receiptValue: '4 WEEKS',
        score: 0,
      },
      {
        id: 'gym-1',
        label: 'Paid & Ghosted',
        value: '22 weeks',
        receiptValue: '22 WEEKS',
        score: 1,
      },
      {
        id: 'gym-2',
        label: 'Kal Se Pakka',
        value: '38 weeks',
        receiptValue: '38 WEEKS',
        score: 2,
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
        value: '90 hrs',
        receiptValue: '90 HRS',
        score: 0,
      },
      {
        id: 'reels-1',
        label: '"Just 5 Mins"',
        value: '420 hrs',
        receiptValue: '420 HRS',
        score: 1,
      },
      {
        id: 'reels-2',
        label: 'Thumb Athlete',
        value: '900+ hrs',
        receiptValue: '900+ HRS',
        score: 2,
      },
    ],
  },
  {
    id: 'chai',
    title: 'Chai & Junk Food',
    receiptLabel: 'CHAI & JUNK FOOD',
    options: [
      {
        id: 'chai-0',
        label: 'Controlled',
        value: '180 cups',
        receiptValue: '180 CUPS',
        score: 0,
      },
      {
        id: 'chai-1',
        label: 'Daily Fuel',
        value: '640 cups',
        receiptValue: '640 CUPS',
        score: 1,
      },
      {
        id: 'chai-2',
        label: 'Survived On It',
        value: '1,400+ cups',
        receiptValue: '1,400+ CUPS',
        score: 2,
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
        value: '12 courses',
        receiptValue: '12 COURSES',
        score: 0,
      },
      {
        id: 'study-1',
        label: 'Last-Minute Panic',
        value: '14 tabs open',
        receiptValue: '14 TABS',
        score: 1,
      },
      {
        id: 'study-2',
        label: '47 Tabs Open',
        value: '0 finished',
        receiptValue: '0 FINISHED',
        score: 2,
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
        value: '2,900 hrs',
        receiptValue: '2,900 HRS',
        score: 0,
      },
      {
        id: 'sleep-1',
        label: 'Revenge Bedtime',
        value: '1:30 AM avg',
        receiptValue: '1:30 AM AVG',
        score: 1,
      },
      {
        id: 'sleep-2',
        label: '3 AM Thinker',
        value: 'Overthinking',
        receiptValue: 'OVERTHINKING',
        score: 2,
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
        value: '100% Peace',
        receiptValue: '100% PEACE',
        score: 0,
      },
      {
        id: 'love-1',
        label: 'Situationship',
        value: 'Complicated',
        receiptValue: 'COMPLICATED',
        score: 1,
      },
      {
        id: 'love-2',
        label: '404 Not Found',
        value: 'Single',
        receiptValue: 'SINGLE',
        score: 2,
      },
    ],
  },
];

export const DEFAULT_HABIT_SELECTIONS: Record<string, string> = {
  gym: 'gym-2',
  reels: 'reels-1',
  chai: 'chai-2',
  study: 'study-2',
  sleep: 'sleep-1',
  love: 'love-2',
};

export interface ArchetypeResult {
  badge: string;
  auditNote: string;
  survivalScore: string;
}

export function computeArchetype(
  selections: Record<string, string>,
  customCount: number
): ArchetypeResult {
  const sleep = selections.sleep;
  const gym = selections.gym;
  const chai = selections.chai;
  const study = selections.study;
  const reels = selections.reels;

  let totalChaos = 0;
  for (const row of HABIT_ROWS) {
    const picked = row.options.find((o) => o.id === selections[row.id]);
    totalChaos += picked?.score ?? 1;
  }

  if (sleep === 'sleep-2' && reels === 'reels-2') {
    return {
      badge: 'CERTIFIED 2 AM PHILOSOPHER',
      auditNote:
        'Screen time peaked when the rest of the timezone was dreaming. Hydrate immediately.',
      survivalScore: '99.9%',
    };
  }
  if (gym === 'gym-2') {
    return {
      badge: 'PROFESSIONAL "KAL SE PAKKA" ATHLETE',
      auditNote:
        'Cardio was mostly jumping to conclusions and walking to the kitchen for snacks.',
      survivalScore: '99.4%',
    };
  }
  if (chai === 'chai-2') {
    return {
      badge: 'CAFFEINE-POWERED LEGEND',
      auditNote:
        'Bloodstream audited at 60% adrak chai, 30% optimism, and 10% "just one more reel".',
      survivalScore: '99.8%',
    };
  }
  if (study === 'study-2') {
    return {
      badge: 'BROWSER TAB COLLECTOR (PRO)',
      auditNote:
        '47 open tabs counted as productivity. Zero regret fees waived for 2026.',
      survivalScore: '98.7%',
    };
  }
  if (totalChaos <= 3) {
    return {
      badge: 'ACTUALLY FUNCTIONAL HUMAN',
      auditNote:
        'Suspiciously disciplined year. Auditors checked twice—no major penalties found.',
      survivalScore: '100.0%',
    };
  }
  if (customCount > 0 && totalChaos >= 7) {
    return {
      badge: '2026 CHAOS CONNOISSEUR',
      auditNote:
        'Custom line items pushed this ledger into legendary territory. Frame this receipt.',
      survivalScore: '99.9%',
    };
  }
  return {
    badge: '2026 HUSTLE SURVIVOR',
    auditNote:
      'Vibes were immaculate, plans were improvised, and somehow everything worked out.',
    survivalScore: '99.9%',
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
