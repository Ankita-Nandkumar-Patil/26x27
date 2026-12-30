import { toPng } from 'html-to-image';

const STORY_WIDTH = 540;
const STORY_HEIGHT = 960;
const STORY_PIXEL_RATIO = 2; // 540x960 * 2 = exact 1080x1920 (9:16)

async function renderStoryDataUrl(element: HTMLElement): Promise<string> {
  if (document.fonts?.ready) {
    await document.fonts.ready;
  }

  return toPng(element, {
    cacheBust: true,
    width: STORY_WIDTH,
    height: STORY_HEIGHT,
    pixelRatio: STORY_PIXEL_RATIO,
    backgroundColor: '#FFB703',
    style: {
      transform: 'none',
      opacity: '1',
      margin: '0',
    },
  });
}

function dataUrlToBlob(dataUrl: string): Blob {
  const [header, base64] = dataUrl.split(',');
  const mimeMatch = header.match(/:(.*?);/);
  const mime = mimeMatch ? mimeMatch[1] : 'image/png';
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  return new Blob([bytes], { type: mime });
}

export async function downloadStoryPng(
  element: HTMLElement | null,
  filename: string
): Promise<boolean> {
  if (!element) return false;
  try {
    const dataUrl = await renderStoryDataUrl(element);
    const link = document.createElement('a');
    link.download = filename;
    link.href = dataUrl;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    return true;
  } catch (err) {
    console.error('Failed to export 9:16 story PNG:', err);
    return false;
  }
}

export async function shareStoryOnWhatsApp(
  element: HTMLElement | null,
  filename: string,
  message: string
): Promise<'shared' | 'whatsapp' | 'error'> {
  try {
    if (element && typeof navigator !== 'undefined' && typeof navigator.canShare === 'function') {
      const dataUrl = await renderStoryDataUrl(element);
      const blob = dataUrlToBlob(dataUrl);
      const file = new File([blob], filename, { type: 'image/png' });

      if (navigator.canShare({ files: [file] })) {
        await navigator.share({
          files: [file],
          title: '26 × 27',
          text: message,
        });
        return 'shared';
      }
    }
  } catch (err) {
    // If user canceled native share dialog, do not force fallback popup
    if (err instanceof DOMException && err.name === 'AbortError') {
      return 'shared';
    }
    console.warn('Native file share unavailable, falling back to WhatsApp link:', err);
  }

  try {
    const waUrl = `https://wa.me/?text=${encodeURIComponent(message)}`;
    window.open(waUrl, '_blank', 'noopener,noreferrer');
    return 'whatsapp';
  } catch (err) {
    console.error('Failed to open WhatsApp share link:', err);
    return 'error';
  }
}

export function openWhatsAppText(message: string): void {
  const waUrl = `https://wa.me/?text=${encodeURIComponent(message)}`;
  window.open(waUrl, '_blank', 'noopener,noreferrer');
}
