export type FomoKind = 'bill' | 'stamp';

export interface FomoCounts {
  bills: number;
  stamps: number;
}

const BASE = 'https://abacus.jasoncameron.dev';
const NAMESPACE = '26x27-live';

export const BILLS_OFFSET = 420;
export const STAMPS_OFFSET = 185;

const BILLS_LOCAL_KEY = '26x27_abacus_bills';
const STAMPS_LOCAL_KEY = '26x27_abacus_stamps';

function localKey(kind: FomoKind) {
  return kind === 'bill' ? BILLS_LOCAL_KEY : STAMPS_LOCAL_KEY;
}

function offsetFor(kind: FomoKind) {
  return kind === 'bill' ? BILLS_OFFSET : STAMPS_OFFSET;
}

function readLocal(kind: FomoKind): number {
  if (typeof window === 'undefined') return 0;
  const raw = window.localStorage.getItem(localKey(kind));
  const n = raw ? Number.parseInt(raw, 10) : 0;
  return Number.isFinite(n) && n > 0 ? n : 0;
}

function writeLocal(kind: FomoKind, value: number) {
  if (typeof window === 'undefined') return;
  window.localStorage.setItem(localKey(kind), String(Math.max(0, Math.floor(value))));
}

async function readAbacusValue(kind: FomoKind, action: 'get' | 'hit'): Promise<number | null> {
  const name = kind === 'bill' ? 'bills' : 'stamps';
  try {
    const res = await fetch(`${BASE}/${action}/${NAMESPACE}/${name}`, {
      method: 'GET',
      cache: 'no-store',
    });
    if (!res.ok) return null;
    const data = (await res.json()) as { value?: unknown };
    const value = Number(data?.value);
    return Number.isFinite(value) ? value : null;
  } catch {
    return null;
  }
}

export function getInitialCounts(): FomoCounts {
  return {
    bills: BILLS_OFFSET + readLocal('bill'),
    stamps: STAMPS_OFFSET + readLocal('stamp'),
  };
}

export async function fetchInitialCounts(): Promise<FomoCounts> {
  const [billsValue, stampsValue] = await Promise.all([
    readAbacusValue('bill', 'get'),
    readAbacusValue('stamp', 'get'),
  ]);
  return {
    bills: BILLS_OFFSET + (billsValue ?? readLocal('bill')),
    stamps: STAMPS_OFFSET + (stampsValue ?? readLocal('stamp')),
  };
}

export async function hitCounter(kind: FomoKind): Promise<number | null> {
  const value = await readAbacusValue(kind, 'hit');
  if (value === null) {
    writeLocal(kind, readLocal(kind) + 1);
    return null;
  }
  writeLocal(kind, 0);
  return offsetFor(kind) + value;
}

export function formatFomoCount(n: number): string {
  return n.toLocaleString();
}
