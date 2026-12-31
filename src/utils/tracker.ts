const SHEET_WEB_APP_URL =
  'https://script.google.com/macros/s/AKfycbzlNSmjzKolNIMWEkOBVVXgh6QQOK9KVuF4NROxnY43xs51VKhkzWf60z-e67TVPIrQ/exec';
const VISITOR_ID_KEY = '26x27_vid';

function createRandomId(): string {
  return Math.random()
    .toString(36)
    .slice(2, 10)
    .padEnd(8, '0')
    .slice(0, 8);
}

function getVisitorId(): string {
  const fallback = createRandomId();
  try {
    const existing = window.localStorage.getItem(VISITOR_ID_KEY);
    if (existing) return existing;
    window.localStorage.setItem(VISITOR_ID_KEY, fallback);
    return fallback;
  } catch {
    return fallback;
  }
}

export function trackSheetEvent(event: string, details: string = ''): void {
  try {
    const visitorId = getVisitorId();
    const device = /Mobi|Android|iPhone/i.test(navigator.userAgent)
      ? 'Mobile'
      : 'Desktop';
    void fetch(SHEET_WEB_APP_URL, {
      method: 'POST',
      mode: 'no-cors',
      keepalive: true,
      headers: { 'Content-Type': 'text/plain' },
      body: JSON.stringify({ event, visitorId, details, device }),
    }).catch(() => {});
  } catch {
    // Tracking must never block the UI or throw errors
  }
}
