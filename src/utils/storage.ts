import type { RsvpWish, WeddingConfig } from '../types/wedding';

const CONFIG_STORAGE_KEY = 'undangan_jawa_config_v1';
const WISHES_STORAGE_KEY = 'undangan_jawa_wishes_v1';

export function loadWeddingConfig(fallback: WeddingConfig): WeddingConfig {
  try {
    const raw = window.localStorage.getItem(CONFIG_STORAGE_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as Partial<WeddingConfig>;
    return {
      ...fallback,
      ...parsed,
      bride: { ...fallback.bride, ...(parsed.bride ?? {}) },
      groom: { ...fallback.groom, ...(parsed.groom ?? {}) },
      akad: { ...fallback.akad, ...(parsed.akad ?? {}) },
      resepsi: { ...fallback.resepsi, ...(parsed.resepsi ?? {}) },
      livestream: { ...fallback.livestream, ...(parsed.livestream ?? {}) },
      giftAddress: { ...fallback.giftAddress, ...(parsed.giftAddress ?? {}) },
      stories: Array.isArray(parsed.stories) && parsed.stories.length > 0 ? parsed.stories : fallback.stories,
      gallery: Array.isArray(parsed.gallery) && parsed.gallery.length > 0 ? parsed.gallery : fallback.gallery,
      giftAccounts:
        Array.isArray(parsed.giftAccounts) && parsed.giftAccounts.length > 0
          ? parsed.giftAccounts
          : fallback.giftAccounts,
    };
  } catch {
    return fallback;
  }
}

export function saveWeddingConfig(config: WeddingConfig): boolean {
  try {
    window.localStorage.setItem(CONFIG_STORAGE_KEY, JSON.stringify(config));
    return true;
  } catch {
    return false;
  }
}

export function clearWeddingConfig(): void {
  try {
    window.localStorage.removeItem(CONFIG_STORAGE_KEY);
  } catch {
    // Ignore storage quota or sandbox restrictions.
  }
}

export function loadWishes(fallback: RsvpWish[]): RsvpWish[] {
  try {
    const raw = window.localStorage.getItem(WISHES_STORAGE_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return fallback;
    return parsed as RsvpWish[];
  } catch {
    return fallback;
  }
}

export function saveWishes(wishes: RsvpWish[]): boolean {
  try {
    window.localStorage.setItem(WISHES_STORAGE_KEY, JSON.stringify(wishes));
    return true;
  } catch {
    return false;
  }
}

export async function copyTextToClipboard(text: string): Promise<boolean> {
  if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fall through to legacy textarea copy for restricted iframes.
    }
  }
  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.className = 'fixed -left-[9999px] top-0 opacity-0';
    document.body.appendChild(textarea);
    textarea.select();
    const copied = document.execCommand('copy');
    document.body.removeChild(textarea);
    return copied;
  } catch {
    return false;
  }
}

export function downloadIcsFile(filename: string, content: string): void {
  const blob = new Blob([content], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function compressImageFile(file: File, maxDimension = 960, quality = 0.82): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Gagal membaca file gambar.'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Format gambar tidak dapat dibaca.'));
      img.onload = () => {
        const scale = Math.min(1, maxDimension / Math.max(img.width, img.height));
        const width = Math.max(1, Math.round(img.width * scale));
        const height = Math.max(1, Math.round(img.height * scale));
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          reject(new Error('Kanvas gambar tidak tersedia.'));
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL('image/jpeg', quality));
      };
      img.src = String(reader.result ?? '');
    };
    reader.readAsDataURL(file);
  });
}
